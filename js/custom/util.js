"use strict";

/****************** 사이트별로 변경이 필요한 부분은 수정해서 사용. ***************************************/
let custom = {
    preFileLoading: function() {
        // 파일 로딩 자체가 async로 병렬 처리가 되서,  promise 사용
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {};
            // 임시코드 나중에 지우기
            if (GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === `old-monitoring`) {
                GBL.DESIGN.THEME = `console`;
            }
            if (GBL.DESIGN.THEME === "thync") {
                options = {
                    files: [
                        `/assets/font/google_font_noto.css${ver_string}`,
                        `/assets/font/google_font_bebas.css${ver_string}`,
                        `/assets/font/google_font_roboto.css${ver_string}`,
                        `/assets/font/google_font_inter.css${ver_string}`,
                        `/assets/css/common/font-awesome/css/font-awesome-4.7.0.min.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/custom.css${ver_string}`,
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
            }
            else if (GBL.DESIGN.THEME === "thync-old") {
                options = {
                    files: [
                        `/assets/font/google_font_noto.css${ver_string}`,
                        `/assets/font/google_font_bebas.css${ver_string}`,
                        `/assets/css/common/font-awesome/css/font-awesome-4.7.0.min.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/custom.css${ver_string}`
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
            }
            else {
                options =  {
                    files: [
                        // `https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css${ver_string}`,
                        // `/assets/css/common/bootstrap/bootstrap-3.3.2.min.css${ver_string}`,
                        `/assets/css/common/font-awesome/css/font-awesome-4.7.0.min.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/reset.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/common.css${ver_string}`,
                        // `/assets/css/theme/${GBL.DESIGN.THEME}/style.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/add.css${ver_string}`,
                        // `/js/socket/sockjs-client/1.5.0/sockjs.js`,
                        // `/js/socket/stomp.js/2.3.3/stomp.js`
                        `/js/module/socket/assets/js/sockjs-1.5.0.js${ver_string}`,
                        `/js/module/socket/assets/js/stomp-1.7.1.js${ver_string}`,
                        `/js/util/socketD3/socketD3.js${ver_string}`
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }// 소켓 관련 에러가 계속 나고 있어서, 그냥 무조건 로딩되게 처리
            }

            if(GBL.DEEP_COPY.TYPE === "cloneDeep") {
                options.files.push(`/js/util/lodash/lodash-4.17.21.min.js${ver_string}`);
            }
            if(GBL.API.FAKE !== false) {
                options.files.push(`/js/custom/fake-api-json.js${ver_string}`);
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    },
    process: {
        setWorkerApi: function() {
            if (GBL.CONSTANTS.has(`GLOBAL.WORKER.API`) === false) {
                GBL.CONSTANTS.set(`GLOBAL.WORKER.API`, new Worker( `/js/module/window-worker/worker-api.js${ver_string}` ), true);
            }
        },
        setAddWorkerApi: function() {
            return new Worker( `/js/module/window-worker/worker-api.js${ver_string}` );
        },
        setMenuInfo: function() {
            GBL.CONSTANTS.set(`NOW_CONTROLLER`, GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true), true);
            GBL.CONSTANTS.set(`NOW_ACTION`, GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true), true);
        },
        // getGlobal: async function() {
        //     // 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
        //     ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        //     // 목록은 개별적으로 "MEASUREMENT.LIST.XXX" 설정한다.
        //     const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
        //     const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
        //     const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
        //     SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
        //     let initInfo = {
        //         'SOCKET_CONST': SOCKET_CONST,
        //         'APP.NAME': 'seers',
        //     };
        //     ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        //     GBL.CONSTANTS = GBL.GET_CONSTANTS(initInfo);
        //     custom.process.setMenuInfo();
        //     // custom.process.setWorkerApi();
        // },
        setGlobal: async function() {
            showSiteLoadingLog(`custom util > process - setGlobal`, `#029cb8`, `#d9e6f1`);
            let initInfo = {
                'APP.NAME': 'seers',
            };

            // 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
            initInfo['APP.USER_CONST'] = USER_CONST;
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            GBL.CONSTANTS = GBL.GET_CONSTANTS(initInfo);
        },
        setImportBaseLanguage: async function() {
            // 언어 기본값 로딩
            // 캐쉬때문에 문제가 발생(재로딩시)
            const {CONST: BASE_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/base.js${ver_string}${String.generateRandom(6)}`);
            GBL.CONSTANTS.set(`LANGUAGE`, {'BASE': BASE_LANGUAGE}, true);
        },
        setAppLocal: function(param) {
            // 캐시에 language 저장
            CookieHelper.set('language', param, null);

            // APP.LOCALE 의 공통 처리 부분
            GBL.CONSTANTS.set(`APP.LOCALE`, param, true);
        },
        setGlobalLanguage: async function() {
            // 향후 다국어 처리를 위한 기본값
            const {CONST: LANGUAGE_CONST} = await import(`/js/language/constant.js${ver_string}`);

            let navigatorLanguage = navigator.language;
            if(CookieHelper.get(`language`) !== null && CookieHelper.get(`language`) !== undefined){
                navigatorLanguage = CookieHelper.get(`language`);
            }
            else if (GBL.CONSTANTS.has(`APP.LOCALE`) === true) {
                navigatorLanguage = GBL.CONSTANTS.get(`APP.LOCALE`);
            }
            // GBL.CONSTANTS.set(`APP.LOCALE`, LANGUAGE_CONST.getKey(navigatorLanguage), true);
            custom.process.setAppLocal(LANGUAGE_CONST.getKey(navigatorLanguage));
            GBL.CONSTANTS.set(`APP.TIME.ZONE`, Intl.DateTimeFormat().resolvedOptions().timeZone, true);
            GBL.CONSTANTS.set(`APP.TIME.ZONE.OFFSET`, new Date().getTimezoneOffset() / 60, true);
            await custom.process.setImportBaseLanguage();
        },
        setGlobalEnvironment: async function() {
            GBL.CONSTANTS.set(`GLOBAL.FUNCTION_ENVIRONMENT`, custom.etc.getFunctionEnvironment(), true);

            // 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
            USER_CONST.CHANGE();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        initGlobal: async function() {
            GBL.CONSTANTS.init();
            custom.process.setMenuInfo();
            // custom.process.setWorkerApi();
        },
        init: async function() {
            showSiteLoadingLog(`custom util > process - init`, `#029cb8`, `#d9e6f1`);
            let isAliveBackendServer = null;
            GBL.DESIGN.SET_SITE_NAME();
            GBL.DESIGN.SET_SITE_META_ALL();
            await custom.process.setGlobal();
            // template 헬퍼
            Handlebars.registerHelper('dateParsingForFormat', function(dateString, format) {
                if (dateString !== `-`) {
                    return custom.etc.dateParsingForFormat(dateString, format);
                }
                return dateString;
            });
            Handlebars.registerHelper('genderParsing', function(gender) {
                return custom.etc.genderParsing(gender);
            });

            // Hoisting 처리로 함수는 아래에 정의
            _setInitPreAuth();
            _setHandlebarsHelper();

            // 세션 리뉴 처리
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                if(GBL.SESSION_RENEW.IS_USE === true) {
                    if(GBL.SESSION_RENEW.INTERVAL.START === false && GBL.SESSION_RENEW.OBJ === null) {
                        GBL.SESSION_RENEW.OBJ = setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
                    }
                }
            }

            // 환경설정 처리
            await custom.process.setGlobalEnvironment();

            // 다국어 설정
            await custom.process.setGlobalLanguage();

            // 최초 인증 검사
            if(GBL.SESSION_FIRST_CHECK === false) {
                if (custom.process.isIgnoreAuthController() === false) {
                    if(GBL.ACCOUNT.IS_AUTH() === true) {
                        if(GBL.ACCOUNT.INFO === null) {
                            return "AUTH_FAIL";
                        }
                        else if(GBL.ACCOUNT.INFO.hasOwnProperty("name") === false || GBL.ACCOUNT.INFO.hasOwnProperty("id") === false || GBL.ACCOUNT.INFO.hasOwnProperty("userCode") === false) {
                            return "AUTH_FAIL";
                        }
                        else if(String.isNullOrWhitespace(GBL.ACCOUNT.INFO.name) === true || String.isNullOrWhitespace(GBL.ACCOUNT.INFO.id) === true || String.isNullOrWhitespace(GBL.ACCOUNT.INFO.userCode) === true) {
                            return "AUTH_FAIL";
                        }
                        else {
                            // 간단하게 서버가 살아 있는지 확인 용도
                            // 실제 토큰이 만료면 로그인 창으로 갈테고, 서버가 살아 있지 않다면 반복적으로 실행이 될테고
                            isAliveBackendServer = await _isAliveBackendServer();
                            if (isAliveBackendServer !== null) {
                                return isAliveBackendServer;
                            }

                            // 추가 처리
                            let _r = await _checkPostAuth();
                            if (_r === `AUTH_FAIL`) {
                                return "AUTH_FAIL_AFTER";
                            }
                        }
                    }
                    else {
                        return "AUTH_FAIL";
                    }
                }
                else {

                    // 간단하게 서버가 살아 있는지 확인 용도
                    // 실제 토큰이 만료면 로그인 창으로 갈테고, 서버가 살아 있지 않다면 반복적으로 실행이 될테고
                    _setOnpremiseAuth();
                    const isAliveBackendServer = await _isAliveBackendServer();
                    if (isAliveBackendServer !== null) {
                        return isAliveBackendServer;
                    }
                }
                GBL.SESSION_FIRST_CHECK = true;
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 인증전에 처리할 것이 있으면 추가
            function _setInitPreAuth() {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                // 복잡한 계산인 챠트 데이타 처리는 worker에서 처리되게 수정, 그러기 위해서 chartWorker를 부른다.
                custom.etc.setWorkerChart();

                custom.process.setWorkerApi();
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }

            // const _setHandlebarsHelper = function()
            // 무명 함수로 하면, 호이스팅 처리가 안되서, 위에서 오출시 에러가 난다. 이부분만 유명함수로 처리한다.
            // 최초 접속시 인증이 안되서, 헬퍼가 로딩이 안된다.
            function _setHandlebarsHelper() {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                // 대시보드의 이름 한자 거너뛰어서 O 표시 처리
                Handlebars.registerHelper('maskingName', function(strName, maskingString) {
                    return custom.etc.maskingName(strName, maskingString);
                })
                Handlebars.registerHelper('measurementRespondingStatusParsing', function(RESPONSE_TITLE, responseCode) {
                    if(RESPONSE_TITLE.hasOwnProperty(responseCode) === true) {
                        return RESPONSE_TITLE[responseCode];
                    }
                    return "-";
                })
                Handlebars.registerHelper('runSubscribe', async function(measurementCode, mode) {
                    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
                    const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                    const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
                    // 자동화 툴 접근시 소켓 연결 안함
                    if (GBL.AUTOMATION === true) {
                        return;
                    }
                    if (_m.measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.RECODING_END && _m.measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
                        let _r = true;
                        if (mode === `simple`) {
                            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                                if (MONITORING_CONST.ACTION.MONITORING.REVIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1 || MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                                    _r = false;
                                }
                            }
                        }
                        if (_r === true) {
                            custom.etc.runSubscribe(measurementCode, mode);
                        }
                    }
                })
                Handlebars.registerHelper('ageParsing', function(birthday, age) {
                    return custom.etc.ageParsingForDashboard(birthday, age);
                })
                Handlebars.registerHelper('measurementElapsedTimeParsing', function(startDateTime, endDateTime, type) {
                    return Date.elapsedTime(type, startDateTime, endDateTime);
                })
                Handlebars.registerHelper('leadParsing', function(lead) {
                    return custom.etc.leadParsing(lead);
                })
                Handlebars.registerHelper('userLevelParsing', function(constants, userLevel) {
                    return constants.STRING[userLevel];
                })
                Handlebars.registerHelper('constantsParsing', function(constant, code) {
                    return constant.STRING[code];
                })
                // 장치 목록 분을 d/h/m으로 표시
                Handlebars.registerHelper('parsingForTotalUseTime', function(useTime, capital=null) {
                    if(useTime === 0) {
                        return "-";
                    }
                    if(capital) return Date.elapsedTimeForDurationSeconds("D_H_M", useTime * 60);
                    return Date.elapsedTimeForDurationSeconds("d_h_m", useTime * 60);
                })


                Handlebars.registerHelper('useCa', function(layoutClassName, options) {
                    if (layoutClassName === `layout-12` || layoutClassName === `layout-16` || layoutClassName === `layout-20` || layoutClassName === `layout-18` || layoutClassName === `layout-24` || layoutClassName === `layout-30`) {
                        return options.fn(this);
                    }
                    return options.inverse(this);
                });

                Handlebars.registerHelper('toLocaleStringParsing', function(value) {
                    return custom.etc.toLocaleStringParsing(value);
                });

                Handlebars.registerHelper('selectorToDomParsing', function(value) {
                    return custom.etc.selectorToDomParsing(value);
                });

                Handlebars.registerHelper('termParsing', function(type, dateTime) {
                    return `${Date.elapsedTime(type, dateTime, new Date().toString('yyyy-MM-dd HH:mm:ss'))}d`;
                });

                Handlebars.registerHelper('showNowTime', function(selector, styleForJsonString) {
                    custom.etc.showNowTime(selector, styleForJsonString);
                    return "";
                });
                Handlebars.registerHelper('useEtcBloodPressure', function() {
                    const _e = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`);
                    return _e.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true || _e.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true;
                });
                Handlebars.registerHelper('isTrendCandle', function() {
                    return custom.etc.isTrendCandle();
                });
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                return false;
            }

            // 백엔드 서버 살아있는지 확인
            async function  _isAliveBackendServer() {
                const response = await custom.etc.authCheck();
                showSiteLoadingLog(`backend server check - ${response.result === true ? 'live' : 'die'}`, `#0a5700`, `#d9f1dc`);
                if (response.result === false) {
                    return "BACKEND_SERVER_DIE";
                }
                return null;
            }
            function  _setOnpremiseAuth() {
                if (GBL.ACCOUNT.INFO === null) {
                    GBL.ACCOUNT.INFO = {};
                }
                GBL.ACCOUNT.INFO.userCode = ``;  // 적용시 해당 병원의 유저 코드
                GBL.ACCOUNT.INFO.organizationCode = ``;    // 적용시 해당 병원의 기관 코드
                GBL.ACCOUNT.TOKEN = ``;      // 적용시 사전에 정의한 토큰
            }

            // Handlebars.registerHelper('getLogo', function() {
            //     if(GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC") {
            //         return `<img src="/assets/images/logo/KR_HUMC/logo_dashboard.png" alt="로고">`;
            //     }
            //     else if(GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
            //         return `<img src="/assets/images/logo/SEERS/logo_dashboard.png" alt="하얀색 로고" style="width: 72px; height: 18px;">`;
            //     }
            //     return `<img src="/assets/images/logo/SEERS/logo_dashboard.png" alt="하얀색 로고" style="width: 72px; height: 18px;">`;
            // })
            // Handlebars.registerHelper('choiceDisplay', function(parsingDisplayDatas, displayCode) {
            //     if(parsingDisplayDatas !== null && displayCode !== null) {
            //         if(parsingDisplayDatas.hasOwnProperty(displayCode) === true) {
            //             return ` <small>(${parsingDisplayDatas[displayCode].displayNumber}번 화면)</small>`;
            //         }
            //     }
            //     return null;
            // })
            // Handlebars.registerHelper('dateParsingForUnit', function(dateString, changeUnit) {
            //     if(dateString !== null) {
            //         let timeDate = dateString.split(" ");
            //         return `${timeDate[0].replaceAll("-", changeUnit).substring(2, 10)} ${timeDate[1]}`
            //     }
            //     return null;
            // })
            // Handlebars.registerHelper('randomInt', function(max, min) {
            //     return Number.getRandomInt(max, min);
            // })
            // Handlebars.registerHelper('measurementResponse', function(keyValue) {
            //     return custom.etc.measurementResponse(keyValue);
            // })
            //
            // // 측정의 빨강, 노랑, 파랑 경고 처리
            // Handlebars.registerHelper('setEmergency', function(measurement, type) {
            //     return custom.etc.getEmergency(measurement, type);
            // })
            //
            // // 부정맥 이름
            // Handlebars.registerHelper('getArrhythmiaName', function(names, code) {
            //     return names[code];
            // })
            //
            // // 로고이미지
            // Handlebars.registerHelper('getLogoSrc', function(type, paramDirectory) {
            //     // directory값이 있을 경우 기관 코드 명이 아닌, 파라미터 값으로 처리한다.
            //     let directory = null;
            //     if(GBL.ACCOUNT.INFO !== null) {
            //         directory = GBL.ACCOUNT.INFO.organizationCode
            //     }
            //     if(paramDirectory !== null) {
            //         directory = paramDirectory;
            //     }
            //     if(directory === null) {
            //         return "";
            //     }
            //     return `/assets/images/logo/${directory}/logo_${type}.png`;
            // })
            //
            // /* 시간 날짜 변환 */
            // Handlebars.registerHelper('changeTime', function(time, type) {
            //     if(type == "DAY"){
            //         return new Date(time).toLocaleDateString("euc-KR");
            //     }
            //     else{
            //         return new Date(time).toLocaleTimeString("euc-KR");
            //     }
            // })
            //
            // // 대시보드의 pvc 표시
            // Handlebars.registerHelper('showDisplayPvc', function() {
            //     let _en = custom.etc.getFunctionEnvironment();
            //     if(_en.usePvc === true) {
            //         return "_block";
            //     }
            //     return "none";
            // })

            if (custom.process.isIgnoreAuthController() === false) {
                await custom.etc.initForMeasurementAndSocket();
                // // 측정정보 로딩
                // const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
                // const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
                // let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT();
                // if (_r.result === true) {
                //     // 기본 데이타 설정
                //     if (_r.measurementInfoSimpleList !== null) {
                //         for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
                //             await SOCKET_MEASUREMENT_UTIL.SET_INIT_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j]);
                //         }
                //     }
                // }
                //
                // const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
                // const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
                // const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
                // SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
                // GBL.CONSTANTS.set(`GLOBAL.SOCKET_CONST`, SOCKET_CONST, true);
                // GBL.CONSTANTS.allData();
                //
                // // 소켓 연결을 한다.
                // if(typeof CUSTOM.MODULE['socket'] === "undefined" || CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                //     GBL.MODULE.IS_LOADING['socket'] = await Seers.Loader.moduleLoad("socket", "index");
                //     // 소켓 연결을 최종적으로 연결됐는지 확인(async/await로 파악 불가, 라이브러리 마지막에서 callback 함수로 처리를 했음)
                //     const socketConnectedCheck = function() {
                //         if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null || (CUSTOM.MODULE['socket'].STOMP.CLIENT !== null && CUSTOM.MODULE['socket'].STOMP.CLIENT['DATA_01'].isConnected === false)) {
                //             setTimeout(function() {
                //                 socketConnectedCheck();
                //             }, 100);
                //         }
                //         else {
                //             showSiteLoadingLog(`소켓연결`, `#111111`, `#a5a3a4`);
                //         }
                //     }
                //     socketConnectedCheck();
                // }
            }
            // 1초 실행 interval
            custom.etc.setWorkerIntervalForSeconds.init();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            async function _checkPostAuth() {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                let response = await custom.etc.checkPostAuth(GBL.ACCOUNT.INFO.level, {isUse: true, msg: null});
                return response;
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }
            return `OK`;
        },
        preForOutOfControllerScope: async function(domId = null, parameters = null) {
            showSiteLoadingLog(`custom util > process - preForOutOfControllerScope`, `#029cb8`, `#d9e6f1`);

            // 아래 영역에 코드 작성(공통부분)
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 사이트별 필요한 슈저 전역변수 설정(이전 controller와 같은 경우는 초기화 하지 않는다.
            if (GBL.WINDOW_HISTORY_STATE.URL.length === 0 || GBL.WINDOW_HISTORY_STATE.IS_CHANGE(true) === true) {
                custom.process.initGlobal();
            }
            else if (GBL.CONSTANTS !== null) {
                custom.process.setMenuInfo();
            }

            // 로딩 이미지 레이어 추가
            let checkDomId = GBL.DESIGN.MAIN_DIV_NAME;
            if(domId !== null) {
                checkDomId = domId;
            }
            if($(`${checkDomId}`).length > 0) {
                let isShow = true;
                if (parameters !== null && parameters.hasOwnProperty(`loading`) === true && JSON.parse(parameters.loading) === false) {
                    isShow = false;
                }
                if (isShow === true) {
                    custom.etc.showLoading(checkDomId);
                }
            }

            // 디자인에서 직접 선언을 하지 않고, 다른 controller, model, module에서 선언한 이벤트 제거
            for (let i = 0; i < CUSTOM.EVENT.HTML.length; i++) {
                $(`${CUSTOM.EVENT.HTML[i]}`).unbind();
            }
            CUSTOM.EVENT.HTML = [];

            if (GBL.WINDOW_HISTORY_STATE.URL.length === 0 || GBL.WINDOW_HISTORY_STATE.IS_SUB_CHANGE(true) === true) {
                // 페이지 새로고침 변수 초기화
                if (GBL.CONSTANTS.get(`REFRESH`) !== null) {
                    // timeout은 timoout을 선언한 객체를 재 실행전에 삭제하면, 실행이 안된다.,
                    // 다만! interval로 정의한것은 선언한 객체를 지워도 실행이 계속 된다.
                    // 반드시 clearInterval이 필요하다. 그래서 그냥 공통적으로 같게 clear하는것으로 정리함
                    GBL.CONSTANTS.get(`REFRESH`).clear();
                    GBL.CONSTANTS.del(`REFRESH`);
                }
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 닫지 않은 custom modal, jquery 달력, toast message 을 일괄 닫기
            [`.custom-modal-frame`, `.ui-datepicker`, `.jq-toast-wrap`].forEach(function (item){
                $(item).remove();
            });

            // 소켓 끊기(예외 부분만 설정하고 나머지는 모두 구독 해제)
            // 연결된 구독 해제
            // if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("monitoring") !== -1 || GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("login") !== -1 || GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("logout") !== -1) === false) {
            // 모니터링 부분만 제외하고 모두 구독을 해제 시킨다.
            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("monitoring") === -1) {
                // for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
                //     if(key !== "event" && key !== "consultEvent" && key.length < 30 && key !== "emergencyTransport") {
                //         SOCKET_D3.CHART.setDataUnsubscribeForUnit(key, key);
                //     }
                // }
                if (GBL.CONSTANTS.has(`GLOBAL.WEB_SOCKET`) === true) {
                    const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
                    _s.runAllUnsubscribe();
                    GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
                }
            }

            // 로그인일 경우 구독을 끊는다.(어떤 이유인지 모르겠지만, 로그인 페이지로 이동하여 구독이 남는경우가 있다.)
            else if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("login") !== -1) {
                SOCKET_D3.CHART.setAllDataInit("all");
            }

            // 모니터링에서 검토가 아니면, 10초 스트립 자동 워커 초기화
            const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
            if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.CONSTANTS.get(`NOW_ACTION`) !== `review`) {
                if (GBL.CONSTANTS.get(`WORKER.CHART.10`) !== null) {
                    custom.etc.workerChart.run(GBL.CONSTANTS.get(`WORKER.CHART.10`), function() {
                        GBL.CONSTANTS.get(`WORKER.CHART.10`).terminate();
                        GBL.CONSTANTS.del(`WORKER.CHART.10`);
                    }, {processType: "init"});
                }
            }

            // 측정이력에서 모니터링 > 상세보기로 이동하면, 해당 데이타가 측정 전체 데이타에 남는다.
            // 이후 환자관리, 모니터링에서도 보인다.
            // 그래서 컨트롤러를 변경하면, 상세보기(바이탈) > 목록으로 변경하면, 측정정보에서 종료된것은 삭제 시킨다.
            // 그리고 original code 가 있으면 해당 값으로 다시 세팅해준다.
            // 방식을 변경(2024.08.16)
            // bed_code 에 직접 업데이트를 하지 않고, GLOBAL.HISTORY.MEASUREMENT.SICK_BED 에 업데이트를 하고, 측정정보는 기존 방식으로 한다.
            // 기존 데이타를 접속할 수 있는 모니터링, 환자관리에서 직접 지우게 처리를 변경한다.
            // if(GBL.WINDOW_HISTORY_STATE.IS_CHANGE(true) === true || (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === `index`)) {
            //     const _p = String.getUrlParam(GBL.WINDOW_HISTORY_STATE.URL[0]);
            //     if (_p !== null && _p.hasOwnProperty(`measurementCode`) === true) {
            //         const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_p.measurementCode}`);
            //         if (_m !== null && (_m.measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END || _m.measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED)) {
            //             GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.${_m.measurementCode}`);
            //             GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.SICK_BED.${_m.sickBedCode}`);
            //         }
            //         if (GBL.CONSTANTS.has(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${_m.sickBedCode}`) === true) {
            //             GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${_m.sickBedCode}`, GBL.CONSTANTS.get(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${_m.sickBedCode}`), true);
            //         }
            //     }
            // }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            return `OK`;
        },
        postForOutOfControllerScope: async function() {
            showSiteLoadingLog(`custom util > process - postForOutOfControllerScope`, `#029cb8`, `#d9e6f1`);
            GBL.MODULE.IS_LOADING['popup'] = await Seers.Loader.moduleLoad("popup", "index");
            // 검객 영역의 키워드를 넣는 부분에서 엔터를 치면 submit 이 발생되는 코드가 계속 반복적으로 들어가고 있어, 공통 영역에 추가함
            // form id는 따로 해당 클래스 에서 쓸수도 있으니, 잘 안쓰는 클래스명으로 통일해서 사용하는것으로 함
            // controller에서 비동기로 처리되는 부분이 있어, 그 처리가 끝나는 시점 파악이 어려워 편법으로 진행
            // > 더 좋은 방법을 찾기 위해 계속 조사 필요
            let _t = 0; // 총 2초가 지나도 없으면 실행하지 않게
            const _e = function() {
                _t = _t + 100;
                if ($(`.form-common-search`).length === 1) {
                    CUSTOM.EVENT.HTML.push(`.form-common-search`);
                    $(`.form-common-search`).on('submit', function(e) {
                        etc.stopBubbling(e);
                    });

                    CUSTOM.EVENT.HTML.push(`.form-common-search-keyword`);
                    $(`.form-common-search-keyword`).off(`keyup`).on('keyup', function(e){
                        etc.stopBubbling(e);
                        if ($(`.form-common-search input[type=text]`).length > 1) {
                            if (e.which === GBL.KEYBOARD_KEY.CODE.ENTER) {
                                $(`.form-common-search`).submit();
                            }
                        }
                    })
                    CUSTOM.EVENT.HTML.push(`.form-common-search-button`);
                    $(`.form-common-search-button`).off(`click`).on('click', function(e){
                        etc.stopBubbling(e);
                        $(`.form-common-search`).submit();
                    })
                }
                else {
                    if (_t <= 2000) {
                        setTimeout(function() {
                            _e();
                        }, 100)
                    }
                }
            }
            _e();




            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            return `OK`;
        },
        pre: async function() {
            showSiteLoadingLog(`custom util > pre`, `#029cb8`, `#d9e6f1`);

            // 아래 영역에 코드 작성(공통부분)
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 페이지가 바뀔때마다 신규 호출 개수를 조회한다.(향후 스트림으로 처리를 할 지도 모름)
            // 인증이 됐을 경우에만..
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                // custom.preprocess.getUnReadCallCount();
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            //메뉴 변경 시 액션 처리 전 처리되어야 할 것들..
            if(GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true || GBL.WINDOW_HISTORY_STATE.IS_SUB_CHANGE() === true || GBL.WINDOW_HISTORY_STATE.IS_FULL_CHANGE() === true) {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                // 보고서를 인쇄 창을 열게 되면 ifram 창이 생겨 삭제 해준다.
                $(`#wrap`).removeAttr(`data-html2canvas-ignore`);
                $('iframe').remove();

                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const {CONST: BASE_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/base.js${ver_string}${String.generateRandom(6)}`);
                if(MONITORING_CONST.MENU.NAME.ADMIN_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    const {CONST: USER_LEVEL_CONST} = await import(`/js/custom/constant/user-level.js${ver_string}`);
                    if (GBL.ACCOUNT.INFO.level < USER_LEVEL_CONST.LEVEL.CODE.ADMIN) {
                        custom.etc.customToastForColor(BASE_LANGUAGE.MESSAGE.ADMIN_ONLY, `bgRed`, `top-center`);
                        setTimeout(function() {
                            etc.move("/");
                        }, 1000);
                        return `FAIL`;
                    }
                }

                const result = await custom.etc.preEtcMove(GBL.CONSTANTS.get(`NOW_CONTROLLER`), true, GBL.CONSTANTS.get(`NOW_CONTROLLER`).indexOf(`admin`) !== -1 ? true : false);
                if (result === false) {
                    setTimeout(function() {
                        etc.move("/");
                    }, 1000);
                    return `FAIL`;
                }
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }
            return `OK`;
        },
        post: async function() {
            showSiteLoadingLog(`custom util > post`, `#029cb8`, `#d9e6f1`);

            // 아래 영역에 코드 작성(공통부분)
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 25.01.22 한림성심데모관련 처리, 기관코드 - DEMO_ORG, 모니터링 > 상세, monitoring/vital
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                if (GBL.ACCOUNT.INFO.organizationCode !== undefined && GBL.ACCOUNT.INFO.organizationCode === "DEMO_ORG") {
                    if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.CONSTANTS.get(`NOW_ACTION`) === `vital`) {
                        import(`/js/custom/constant/demo/250122/monitoring-vital.js${ver_string}${String.generateRandom(6)}`);
                    }
                    else {
                        if (GBL.CONSTANTS.has(`GLOBAL.demo-250122.INTERVAL`) === true) {
                            if (GBL.CONSTANTS.get(`GLOBAL.demo-250122.INTERVAL`) !== null) {
                                clearInterval(GBL.CONSTANTS.get(`GLOBAL.demo-250122.INTERVAL`));
                                GBL.CONSTANTS.del(`GLOBAL.demo-250122.INTERVAL`);
                            }
                        }
                    }
                }

                if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
                    // 2025.05.20부터 서울아산병원데모, 대시보드에서 기본으로 소리 나게
                    /*
                    # 소리 설정 방법
                    ==============================
                    1. 크롬 우측 상단 세로 점 3개 클릭
                    2. 펼침 메뉴에서 `설정` 클릭
                    3. 좌측메뉴 `개인 정보 보호 및 보완` 클릭
                    4. 우측 하단 `사이트 설정` 클릭
                    5. 하단 `추가 콘텐츠 설정` 클릭
                    6. 펼침 메뉴에서 `소리` 클릭
                    7. `소리 재생이 허용됨` 영역의 `추가` 클릭
                    8. seersthync.com 추가
                    ==============================
                     */
                    if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                        const _soundTrigger = function() {
                            if ($(`.btn-sound`).length > 0) {
                                $(`.btn-sound`).trigger(`click`);
                            }
                            else {
                                setTimeout(function() {
                                    _soundTrigger();
                                }, 200);
                            }
                        }
                        setTimeout(function() {
                            _soundTrigger();
                        }, 200);
                    }

                    if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.CONSTANTS.get(`NOW_ACTION`) === `review`) {
                        $(`#wrap`).attr(`data-html2canvas-ignore`, `true`);
                        import(`/js/custom/constant/demo/250519-amc/review.js${ver_string}${String.generateRandom(6)}`);
                    }
                    // 페이지 이동후 데이타가 바뀌는 문제가 있어, 억지로 0.1 초마다 실행한다.
                    if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.CONSTANTS.get(`NOW_ACTION`) === `recording`) {
                        $(`#wrap`).attr(`data-html2canvas-ignore`, `true`);
                        // import(`/js/custom/constant/demo/250519-amc/recording.js${ver_string}${String.generateRandom(6)}`);
                        const {UTIL: REPORT_TO_MODAL_UTIL} = await import(`/js/custom/constant/demo/250519-amc/report-to-modal-recording.js${ver_string}`);
                        const _modal_recording_reload = function() {
                            REPORT_TO_MODAL_UTIL.RUN_REVIEW();
                            setTimeout(function() {
                                if (GBL.CONSTANTS.get(`NOW_ACTION`) === `recording`) {
                                    _modal_recording_reload();
                                }
                            }, 100);
                        };
                        setTimeout(function() {
                            _modal_recording_reload();
                        }, 100);
                    }

                    if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && GBL.CONSTANTS.get(`NOW_ACTION`) === `recording`) {
                        const _setEtcAddEvent = async function() {
                            const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
                            if ($(`#chk-alarm-no`).length > 0) {
                                CUSTOM.EVENT.HTML.push(`#chk-alarm-no`);
                                $(`#chk-alarm-no`).off(`change`).change(function (e) {
                                    etc.stopBubbling(e);
                                    if ($(this).is(':checked') === true) {
                                        $(`.search-alarm-no`).prop(`checked`, true);
                                    }
                                    else  {
                                        $(`.search-alarm-no`).prop(`checked`, false);
                                    }
                                    RECORDING_UTIL.SET_CHECK_SEARCH_ALARM();
                                });
                            }
                            else {
                                setTimeout(function() {
                                    _setEtcAddEvent();
                                }, 100);
                            }
                        }
                        setTimeout(function() {
                            _setEtcAddEvent();
                        }, 100);
                    }
                }
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            //메뉴 변경 시 액션 처리 후 처리되어야 할 것들..
            if(GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true && GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER() == "patient") {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                // 무조건 세션 리프레시는 초기화
                GBL.SESSION_RENEW.INTERVAL.START = false;
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }
            return `OK`;
        },
        reset: function() {
            console.log("custom process - reset");
            custom.process.localStorageInit();
            custom.process.sessionStorageInit();

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        afterLogin: async function(parameters = null) {
            console.log("custom process - afterLogin");
            const _e = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`);

            custom.process.setWorkerApi();
            if(GBL.SESSION_RENEW.IS_USE === true) {
                GBL.SESSION_RENEW.OBJ = setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            custom.etc.setWorkerChart();

            // on-premise 를 위한 설정
            // admin* 아이디/권한도 관리자 일 경우 병동을 등록했는지, 계정이 있는지, 중앙모니터를 등록 했는지.. 확인.
            const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
            const {UTIL: INIT_UTIL} = await import(`/js/custom/constant/init/util.js${ver_string}`);
            const ward = await INIT_UTIL.RUN();

            // 전체 관리자가 로그인시 병동 설정이 안됐다면, 병동 목록의 첫번째를 설정해줘서 에러가 안나게 한다.
            if (GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.ADMIN) {
                if (GBL.ACCOUNT.INFO.wardSimple === null) {
                    GBL.ACCOUNT.INFO.wardSimple = parameters.loginResponse.userAccount.wardSimple = ward;
                    CookieHelper.set('userAccount', JSON.stringify(parameters.loginResponse.userAccount), null);
                }
            }

            // 환경설정 처리
            await custom.process.setGlobalEnvironment();

            await custom.etc.initForMeasurementAndSocket();

            // 다국어 설정
            await custom.process.setGlobalLanguage();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        afterLogout: async function() {
            console.log("custom process - afterLogout");
            if(GBL.SESSION_RENEW.IS_USE === true) {
                if(GBL.SESSION_RENEW.INTERVAL.START === true && GBL.SESSION_RENEW.OBJ !== null) {
                    clearTimeout(GBL.SESSION_RENEW.OBJ);
                    GBL.SESSION_RENEW.OBJ = null;
                    GBL.SESSION_RENEW.INTERVAL.START = false;
                }
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // if(typeof SOCKET_D3 !== "undefined") {
            //     SOCKET_D3.CHART.setAllDataInit("all");
            // }
            if (GBL.CONSTANTS.has(`GLOBAL.WEB_SOCKET`) === true) {
                GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`).runAllStreamDisConnect();
            }
            if (GBL.CONSTANTS.has(`GLOBAL.WORKER.API`) === true) {
                GBL.CONSTANTS.get(`GLOBAL.WORKER.API`).terminate();
            }
            if(CUSTOM.CHART.IS_USE === true) {
                if (GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`) !== null) {
                    GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`).terminate();
                }
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // GLOBAL 변수 초기화
            if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.INTERVAL`) === true) {
                let _m_i = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.INTERVAL`);
                for (let key in _m_i) {
                    clearInterval(_m_i[key]);
                }
            }
            if (GBL.CONSTANTS.has(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`) === true) {
                let _i = GBL.CONSTANTS.get(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`);
                if (_i.OBJECT !== null) {
                    etc.intervalUseWorker.end(_i.OBJECT);
                }
            }
            GBL.CONSTANTS.allDeleteIgnoreApp();

            // 환경설정 처리(로그아웃 후 환경 설정값을 날려, 사용하는 부분이 생길때 문제가 생겨 다시 생성함)
            await custom.process.setGlobalEnvironment();
        },
        error: function(data = null) {
            console.log("custom process - error");
            if(GBL.DEBUG.USE === true) {
                // 서버 재시작이라고 간주함
                if(data.responseText === undefined) {
                    custom.request.httpStatusErrorFunction["serverError"](data);
                }
                else {
                    sessionStorage.setItem("etc", JSON.stringify(data));
                    Seers.Loader.directControllerLoad("error", "viewForErrorPage");
                }
            }
            else {
                custom.request.httpStatusErrorFunction["serverError"](data);
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        sessionStorageInit: function() {
            showSiteLoadingLog(`custom util > process - sessionStorageInit`, `#029cb8`, `#d9e6f1`);
            sessionStorage.clear();

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        localStorageInit: function() {
            showSiteLoadingLog(`custom util > process - localStorageInit`, `#029cb8`, `#d9e6f1`);
            localStorage.clear();

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        isIgnoreAuthController: function() {
            const ignoreAuthController = ['onpremise-history', 'onpremise-report']
            if(ignoreAuthController.indexOf(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true)) !== -1) {
                return true;
            }
            return false;
        }
    },
    etc: {
        // 반드시 sync로 처리되는 함수
        changeLanguage: async function(lang = `en-US`) {
            // GBL.CONSTANTS.set(`APP.LOCALE`, lang, true);
            await custom.process.setAppLocal(lang);
            await custom.process.setImportBaseLanguage();
            etc.move(`${location.pathname}${location.search}`, true);
        },
        setHtmlParsing: function(parsingValue) {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // util > setHtmlParsing 에 있던 것을 이동
            parsingValue['LOGO_URL'] =`/assets/images/theme/thync/logo_thync_big.png`;
            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) !== "login"){
                parsingValue['LOGO_URL'] =`${GBL.API.BASE_URL}/Manager/DownloadLogoFile/${GBL.ACCOUNT.INFO.organizationCode}`;
            }
            if (custom.etc.hasOwnProperty(`getFunctionEnvironment`) === true) {
                parsingValue['FUNCTION_ENVIRONMENT'] = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`);
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            return parsingValue;
        },
        reStart: function() {
            setTimeout(function() {
                // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) !== "login" && GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) !== "logout") {
                // 서버가 재시작할때, 서버에 접속을 하지못하고, json 파싱에러가
                try {
                    let date = new Date();
                    let options = {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json;charset=UTF-8",
                            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                            'SX-Client-IP': null
                        },
                        body: JSON.stringify({
                            requester: GBL.ACCOUNT.INFO.userCode,
                            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                            deviceKind: custom.request.getDeviceKindCode(),
                            timezone: "Asia/Seoul",
                            gmtCode: 'GMT' + date.getUTCOffset(),
                            requestDateTime: date.toString('yyyy-MM-dd HH:mm:ss'),
                            systemTime: date.getTime(),
                            countryCode: "Ko",
                            countryName: "Korea",
                            pageNumber: 1,
                            count: 10
                        }),
                    }
                    fetch(`${GBL.API.BASE_URL}/Manager/SelectGatewayInfoPage`, options)
                        .then(
                            (response) => {
                                // console.log("onSuccess", onSuccess);
                                console.log("response:", response);
                                location.reload();
                            }
                        )
                        .catch(
                            (error) => {
                                console.log("error:", error);
                                custom.etc.reStart();
                            }
                        );
                }
                catch (e) {
                    console.log("e:::::::::", e);
                    custom.etc.reStart();
                }
                // }
            }, 1000 * 3);
        },
        authCheck: async function() {
            let passingParams = {
                pageNumber: 1,
                count: 5
            }
            let response = custom.request.api("/Manager/SelectGatewayInfoPage", passingParams);
            // https://dev1.seersthync.com
            return response;
        },
        customAlertForError: function(msg, okCallback = null, buttonObj = null) {
            let modalId = `customAlertForError_${String.generateRandom(10)}`;
            let initParameter = {
                msg: msg,
                id: modalId,
                isBackgroundClickForClose: false,
                button: {
                    cancel: {
                        isUse: false
                    },
                    del: {
                        isUse: false
                    },
                    ok: {
                        callback: [
                            {
                                name: modal.globalClose,
                                params: [modalId]
                            }
                        ]
                    }
                }
            }
            if(okCallback !== null) {
                for(let i = 0; i < okCallback.length; i++) {
                    initParameter.button.ok.callback.push(okCallback[i]);
                }
            }
            if (buttonObj !== null) {
                if (buttonObj.hasOwnProperty(`ok`) === true) {
                    initParameter.button.ok.buttonObj = buttonObj.ok;
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        },
        showLoading: function(selector = null) {
            if (selector !== null) {
                $(selector).append(`
                    <div id="contents-loading-parent" style="z-index: 9999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                        <style>
                        .rotate-img {animation: rotate_image 2s linear infinite;transform-origin: 50% 50%;}
                        @media screen and (min-width:1200px), screen and (max-width:1199px), screen and (max-width:1023px) {
                            #contents-loading-child {
                                width: 500px; height: 500px;
                            }
                            #contents-loading-child img {
                                width: 500px;
                            }
                        }
                        @media screen and (max-width:767px) {
                            #contents-loading-child {
                                width: 300px; height: 300px;
                            }
                            #contents-loading-child img {
                                width: 300px;
                            }
                        }
                        @media screen and (max-width:487px) {
                            #contents-loading-child {
                                width: 200px; height: 200px;
                            }
                            #contents-loading-child img {
                                width: 200px;
                            }
                        }
                        @keyframes rotate_image{
                            100% {
                                transform: rotate(360deg);
                            }
                        }
                        </style>

                        <div id="contents-loading-child" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); box-sizing: border-box; padding: 0px; margin: 0px;">
                            <img src="/assets/images/progress-blue.png" class="rotate-img">    
                        </div>                
                    </div>                
                `);
            }
        },
        removeLoading: function() {
            $(`#contents-loading-parent`).remove();
        },
        customToastForError: function(msg) {
            let passingParameter = {
                time: 3000,
                bg: `bgRed`,
                text: msg,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        },
        customToastForColor: function(msg, color = `bgBlue`, position = `bottom-center`) {
            let passingParameter = {
                time: 3000,
                bg: color,
                text: msg,
                position: position
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        },
        commonDivHide: function() {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 예시) 셀렉트 박스들
            $(".select-box").removeClass("selected");
            $(".select-box").children(".option-list").hide();

            // 환자관리 > 환자 검색
            $(".common-search-input.result").removeClass("result");
            $(".common-search-input").children("search-result-list").hide();
            // 환자관리 > 장비 모달 검색 창
            modal.globalClose("deviceHistoryModal");

            // 모니터링 > 환자 검색
            $(".common-search-input.result").removeClass("result");
            $(`#search-patient`).children(".pop.search_patient").hide();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        excelDownload: async function(fileName, sheetName, header, data, changeColorCallBack = null) {
            const _download = function() {
                // https://github.com/exceljs/exceljs
                // https://codepen.io/jenasapan007/pen/VwpgdVO
                const wb = new ExcelJS.Workbook();
                const workbookName = `${fileName}.xlsx`;
                const worksheetName = sheetName;
                const ws = wb.addWorksheet(worksheetName, {
                        properties: {
                            tabColor: {
                                argb:'FFFF0000'
                            }
                        }
                    }
                );
                ws.columns = header;
                ws.addRows(data);
                if (changeColorCallBack !== null) {
                    changeColorCallBack(ws);
                }
                wb.xlsx.writeBuffer()
                    .then(function(buffer) {
                        const blob = new Blob([buffer], {type: "application/octet-stream"});
                        const link = document.createElement('a');
                        link.href = window.URL.createObjectURL(blob);
                        link.download = workbookName;
                        link.click();
                    });
            }
            new Promise(function(resolve, reject) {
                let loadingEnd = async function() {
                    resolve(true);
                    _download();
                }
                let options = {
                    files: [
                        `/js/util/exceljs/exceljs-4.3.0.min.js`,
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
                let fileLoading = new preFileLoading();
                fileLoading.setInit(options);
                fileLoading.run();
            });
        },
        genderParsing: function(gender, full = false) {
            if (gender !== null) {
                if (gender === 1 || gender === "1" || gender === "M") {
                    return full === false ? "M" : "Male";
                }
                else if (gender === 2 || gender === "2" || gender === "F") {
                    return full === false ? "F" : "Female"
                }
                else {
                    return "-"
                }
            }
            return "-";
        },
        dateParsingForFormat: function(dateString, format) {
            if(dateString != null || dateString != undefined ) {
                return new Date(dateString).toString(format);
            }
            // return null;
            return null;
        },
        getFunctionEnvironment: function() {
            let result = {
                MULTI_CHANNEL: false,
                CARDIAC_ARREST: false,
                EXCEL_DOWNLOAD_FOR_TREND: true,
                WARNING_MIN_MAX: {
                    TEMP: {
                        IS_USE: false
                    }
                },
                ST_SEGMENT: true,
                SPECIAL: {
                    ROW_DATA_FOR_TEMP: false,
                    CHECKING_DISCONNECT_FOR_TEMP: false,
                    UNIT_ECG_CAPTURE: false
                },
                BED_8_COUNT_USE: false,
                BED_16_COUNT_USE: true,
                MULTI_LANGUAGE: true,
                DEFAULT_LANGUAGE_KEY: `en-US`,
                KOREA_LANGUAGE_KEY: `ko-KR`,
                OUT_OF_RANGE: {
                    IS_CUSTOM: true,
                    COLOR: `var(--alarm-yellow)` // #d11, var(--danger), var(--primary-hover)
                },
                // BEEP_CHECK_ARRHYTHMIA: {
                //     IS_CUSTOM: false,
                //     VALUE: [`Afib`, `Asystole`, `Extreme Bradycardia`, `Missed Beat`, `Pause`, `SVT`, `Extreme Tachycardia`, `VTach`, `Vent Bigeminy`, `PVCs/min HIGH`, `Non-sustain VT`, `Pair PVCs`, `Vent Rhythm`, `Run PVCs High`, `Vent Trigeminy`]
                // },
                BEEP: {
                    IS_USE: {
                        RED: true,
                        YELLOW: false,
                        BLUE: false,
                        FALL_BED: true
                    },
                    CHECK_ARRHYTHMIA: {
                        IS_CUSTOM: false,
                        VALUE: [`Afib`, `Asystole`, `Extreme Bradycardia`, `Missed Beat`, `Pause`, `SVT`, `Extreme Tachycardia`, `VTach`, `Vent Bigeminy`, `PVCs/min HIGH`, `Non-sustain VT`, `Pair PVCs`, `Vent Rhythm`, `Run PVCs High`, `Vent Trigeminy`]
                    },
                },
                DASHBOARD_DYNAMIC: true,
                DASHBOARD: {
                    IS_DYNAMIC: true,
                    RELOAD: { // 대시보드 자동 새로고침 일단 보류
                        USE: false,
                        TIME: 1000 * 60 * 60 * 6
                    },
                    BIG_NAME: {
                        USE: false,
                    },
                    BIG_BED: {
                        USE: false,
                    },
                    INIT_SOUND_ON: false,
                    SEPARATE: {
                        USE: false,
                        RGB: {
                            LINE: `#ffffff`
                        }
                    },
                    VITAL_SIGNS_TEXT: {
                        WARNING_CHANGE: {
                            USE: false,
                            ALL: {
                                RGB: ``, // 현재 모두 동일한 색상으로 처리를 하는것으로 해서, 세부적으로 처리는 하지 말자.
                            },
                            HR: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            PVC: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            RESP: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            SPO2: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            TEMP: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            NBP: {
                                CLASS: ``,
                                RGB: ``,
                            },
                            EWS: {
                                CLASS: ``,
                                RGB: ``,
                            },
                        }
                    }
                },
                CHANGE_PATIENT_DURATION: {
                    IS_USE: false,
                    VALUE: 1 * 24 * 15
                },
                RTLS: {
                    IS_USE: false
                },
                FALL_BED: {
                    IS_USE: true,
                    TYPE: `SHORT`, // SHORT(아이콘만), LONG(좌측에 위치, 우측에 아이콘), LONG_DEFAULT(좌측에 상태, 우측에 아이콘)
                    MEASUREMENT_ADD: {
                        DEFAULT: 1 // 0 낙상 비사용, 1: 낙상 사용
                    }
                },
                EXPIRATION: {
                    IS_USE: false
                },
                NOTICE: {
                    IS_USE: false
                },
                ANONYMIZATION: {
                    IS_USE: true,
                    TYPE: 1, // 1(이름의 첫번째, 마지막 제외 모두 마스킹), 2(이름의 마지막만 마스킹)
                    MASKING: `*`
                },
                MEASUREMENT: {
                    PROCESS_SIMPLE: false,
                    HISTORY: {
                        TERM: {
                            VIEW: 30,
                            MONITORING: 30
                        }
                    },
                    ARRHYTHMIA: {
                        MAINTAIN: {
                            USE: false,
                            CHECK_TIME: 1000 * 10 // 기본 10초
                        }
                    },
                    BLOOD_PRESSURE: {
                        IS_USE: false
                    },
                    RING_BLOOD_PRESSURE: {
                        IS_USE: false
                    },
                    CHARM_BLOOD_PRESSURE: {
                        IS_USE: false
                    },
                    SHOW_LAST_VALUE: {
                        IS_USE: true
                    },
                    TREND: {
                        TYPE: `normal`,
                        TERM: `24`,
                        LEGEND_TERM: `6`,
                        START_TIME: `2025-07-17 00:00:00`
                    },
                    REAM_TIME_CHART_INFO: {
                        'DASHBOARD': {
                            'layout-2': {
                                'term': 4,  //가로 시간
                                'volt': 4   //세로 volt
                            },
                            'layout-4': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-6': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-8': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-12': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-16': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-18': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-20': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-24': {
                                'term': 4,
                                'volt': 4
                            },
                            'layout-30': {
                                'term': 4,
                                'volt': 4
                            },
                            'detail': {
                                'ecg': {
                                    'term': 10,
                                    'volt': 4
                                },
                                'spo2_ppg': {
                                    'term': 10,
                                    'volt': 4
                                },
                            }
                        },
                        'VITAL': {
                            'ecg': {
                                'term': 10,
                                'volt': 4
                            },
                            'spo2_ppg': {
                                'term': 10,
                                'volt': 0
                            },
                        },
                        'REVIEW': {
                            'real': {
                                'term': 10,
                                'volt': 4
                            },
                            '10': {
                                'term': 10,
                                'volt': 4
                            },
                            'middle': { // 현재 사용안함(하드코딩 사용)
                                'term': 10,
                                'volt': 0
                            },
                        },
                        'RECORDING': {
                            'term': 0,
                            'volt': 4
                        },
                        'REPORT': {
                            'term': 10,
                            'volt': 4
                        },
                        'STROKE_WIDTH': {
                            'real': {
                                'dashboard': {
                                    'list': 1.5,
                                    'detail': 2
                                },
                                'other': 2
                            }
                        },
                        'AUTO_SCALE': true,
                        'VIEW_BASELINE_TEXT': true,
                        'BASELINE_FIX': false
                    },
                    DEVICE_SHOW_USE: false,
                    EMR: {
                        HIS: {
                            SHOW_BED: false,
                            SHOW_SEND_INTERVAL: false,
                            SHOW_SEND_INTERVAL_DEFAULT: 1,
                            SHOW_SEND_INTERVAL_MENU: false,
                            PATIENT_INFO_READONLY: false
                        }
                    },
                    // 일단 생년월일 부분만 체크하게 처리
                    FIELD_RULES: {
                        REQUIRED: [`birthday`]
                    }
                },
                BATTERY_ALARM_FOR_SAVE: {
                    IS_USE: false
                },
                VERSION: {
                    IS_SHOW: true, // 로그인전에 보이는거라,, 이건 어쩔 수 없이 여기서 수정(기본값 true)
                },
                UDI: {
                    IS_SHOW: false,
                },
                // 개인정보 강화 > 삼성대응용
                PRIVACY_ENHANCEMENT: {
                    IS_USE: false
                },
                REMOTE_CONSULTATION: {
                    IS_USE: false,
                    LINK: {
                        TYPE: `POPUP`,
                        URL: `https://stg.moree-linker.com`
                    }
                },
                TREND: {
                    TYPE: `normal`
                }
            }
            if(location.hostname.indexOf('localhost') !== -1 || location.hostname.indexOf("127.0.0.1") !== -1) {
                result.MULTI_LANGUAGE = true;
            }
            if(GBL.ACCOUNT.INFO !== null) {
                // 개발 관련 옵션 변경
                ///////////////////////////////////////////////////////////////////////////////////////////////////////////
                // if (GBL.ACCOUNT.INFO.id === "zaid.yoon6" || GBL.ACCOUNT.INFO.id === "teo.kang") {
                //     result.MULTI_CHANNEL = true;
                // }
                if (GBL.ACCOUNT.INFO.id.indexOf(`cardiac.arrest`) !== -1) {
                    result.CARDIAC_ARREST = true;
                }
                if (GBL.ACCOUNT.INFO.organizationCode === `GH_CAUHS` || GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon7`) !== -1 || GBL.ACCOUNT.INFO.id.indexOf(`trend.excel`) !== -1 || GBL.ACCOUNT.INFO.id.indexOf(`teo`) !== -1 ) {
                    result.EXCEL_DOWNLOAD_FOR_TREND = true;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon7`) !== -1 || GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon.hwasun`) !== -1 || GBL.ACCOUNT.INFO.id.indexOf(`teo`) !== -1 ) {
                    result.SPECIAL.ROW_DATA_FOR_TEMP = true;
                    result.SPECIAL.CHECKING_DISCONNECT_FOR_TEMP = true;
                    result.WARNING_MIN_MAX.TEMP.IS_USE = true;
                }
                if (GBL.ACCOUNT.INFO.organizationCode === `YSSUN` || GBL.ACCOUNT.INFO.id.indexOf(`yssun`) !== -1) {
                    result.BED_8_COUNT_USE = true;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`language`) !== -1 || GBL.ACCOUNT.INFO.organizationCode === `SEERS` || GBL.ACCOUNT.INFO.organizationCode === 'THYNC') {
                    result.MULTI_LANGUAGE = true;
                    result.ANONYMIZATION.MASKING = `O`;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`albert.park`) !== -1 || GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon16`) !== -1) {
                    result.BED_16_COUNT_USE = true;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon.warning.change`) !== -1) {
                    result.OUT_OF_RANGE.IS_CUSTOM = true;
                    result.OUT_OF_RANGE.COLOR = `#0088FF`; // #0088FF , #9747FF , #8E025F
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon.arrhyth.change`) !== -1) {
                    result.BEEP.CHECK_ARRHYTHMIA.IS_CUSTOM = true;
                    result.BEEP.CHECK_ARRHYTHMIA.VALUE = [`Asystole`, `Extreme Bradycardia`, `Pause`, `Extreme Tachycardia`, `VTach`];
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`zaid.yoon.dash.dynamic`) !== -1) {
                    result.DASHBOARD_DYNAMIC = true;
                }
                if (GBL.ACCOUNT.INFO.organizationCode === `KBSMC`) {
                    result.CHANGE_PATIENT_DURATION.IS_USE = true;
                    result.CHANGE_PATIENT_DURATION.VALUE = 1 * 24 * 300;
                }
                if (GBL.ACCOUNT.INFO.organizationCode === `PHGIDOK`) {
                    result.MEASUREMENT.PROCESS_SIMPLE = false;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`developer`) !== -1) {
                    result.MEASUREMENT.PROCESS_SIMPLE = true;
                    result.RTLS.IS_USE = false;
                    result.FALL_BED.IS_USE = true;
                    result.NOTICE.IS_USE = true;
                    result.ANONYMIZATION.TYPE = 2;
                    result.MEASUREMENT.HISTORY.TERM.VIEW = 90;
                    result.MEASUREMENT.HISTORY.TERM.MONITORING = 30;
                    result.MEASUREMENT.PROCESS_SIMPLE = true;
                    result.BEEP.IS_USE.YELLOW = false;
                    result.BEEP.IS_USE.BLUE = false;
                    result.BEEP.IS_USE.RED = true;
                    result.BEEP.IS_USE.FALL_BED = true;
                    result.MEASUREMENT.ARRHYTHMIA = {
                        MAINTAIN: {
                            USE: true,
                            CHECK_TIME: 1000 * 2 // 기본 10초
                        }
                    }
                    result.BATTERY_ALARM_FOR_SAVE.IS_USE = true;
                    result.MEASUREMENT.BLOOD_PRESSURE.IS_USE = false;
                    result.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE = false;
                    result.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE = true;
                    result.MEASUREMENT.SHOW_LAST_VALUE.IS_USE = false;
                    result.MEASUREMENT.TREND.TERM = `8`;
                    result.MEASUREMENT.TREND.LEGEND_TERM = `2`;
                    // result.MEASUREMENT.DEVICE_SHOW_USE = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_BED = true;
                    result.REMOTE_CONSULTATION.IS_USE = true;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`develsky`) !== -1) {
                    result.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE = true;
                }
                // 2025.04.28 박형준 팀장님 요청(경희대학교병원(본원) 측정이력 기간 1년으로, 2025.07.24 김후현 팀장님 요청 서울대학교 재활, 2026.02.13 김후현 팀장님 요청 삼성서울병원)
                if (GBL.ACCOUNT.INFO.id.indexOf(`liz.kim`) !== -1 || GBL.ACCOUNT.INFO.organizationCode === `KHUH` || GBL.ACCOUNT.INFO.organizationCode === `SNUH_RM` || GBL.ACCOUNT.INFO.organizationCode === `SAMSUNGSEOUL`) {
                    result.MEASUREMENT.HISTORY.TERM.VIEW = 365;
                    result.MEASUREMENT.HISTORY.TERM.MONITORING = 365;
                }
                // 천안 리턴병원 요청
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`RETURN`) !== -1)))) {
                    result.MEASUREMENT.HISTORY.TERM.VIEW = 90;
                    result.MEASUREMENT.HISTORY.TERM.MONITORING = 90;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf(`nw_eulji`) !== -1) {
                    result.MEASUREMENT.PROCESS_SIMPLE = true;
                }
                // 아산데모시 범위 이탈 알람 사용
                if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
                    result.BEEP.IS_USE.YELLOW = true;
                    result.BEEP.CHECK_ARRHYTHMIA.IS_CUSTOM = true;
                    result.BEEP.CHECK_ARRHYTHMIA.VALUE = [`Afib`, `Asystole`, `Extreme Bradycardia`, `Missed Beat`, `Pause`, `SVT`, `Extreme Tachycardia`, `VTach`, `Vent Bigeminy`, `PVCs/min HIGH`, `Non-sustain VT`, `Pair PVCs`, `Vent Rhythm`, `Run PVCs High`, `Vent Trigeminy`, `High Heart Rate`];
                    result.MEASUREMENT.SHOW_LAST_VALUE.IS_USE = false;
                }
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP5`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BELIEVE`) !== -1))) || GBL.ACCOUNT.INFO.id === `zaid.BHSHOSP5` || GBL.ACCOUNT.INFO.id.indexOf(`dashboard`) !== -1) {
                    result.MEASUREMENT.REAM_TIME_CHART_INFO = {
                        'DASHBOARD': {
                            'layout-2': {
                                'term': 10,  //가로 시간
                                'volt': 3   //세로 volt
                            },
                            'layout-4': {
                                'term': 7,
                                'volt': 4
                            },
                            'layout-6': {
                                'term': 8,
                                'volt': 3
                            },
                            'layout-8': {
                                'term': 10,
                                'volt': 3
                            },
                            'layout-12': {
                                'term': 12,
                                'volt': 3
                            },
                            'layout-16': {
                                'term': 9,
                                'volt': 3
                            },
                            'layout-18': {
                                'term': 8,
                                'volt': 3
                            },
                            'layout-20': {
                                'term': 11,
                                'volt': 3
                            },
                            'layout-24': {
                                'term': 7,
                                'volt': 3
                            },
                            'layout-30': {
                                'term': 8,
                                'volt': 3
                            },
                            'detail': {
                                'ecg': {
                                    'term': 15,
                                    'volt': 3
                                },
                                'spo2_ppg': {
                                    'term': 15,
                                    'volt': 3
                                },
                            }
                        },
                        'VITAL': {
                            'ecg': {
                                'term': 17,
                                'volt': 4
                            },
                            'spo2_ppg': {
                                'term': 17,
                                'volt': 0
                            },
                        },
                        'REVIEW': {
                            'real': {
                                'term': 17,
                                'volt': 3
                            },
                            '10': {
                                'term': 10,
                                'volt': 4
                            },
                            'middle': {
                                'term': 17,
                                'volt': 0
                            },
                        },
                        'RECORDING': {
                            'term': 0,
                            'volt': 4
                        },
                        'REPORT': {
                            'term': 10,
                            'volt': 4
                        },
                        'STROKE_WIDTH': {
                            'real': {
                                'dashboard': {
                                    'list': 1.5,
                                    'detail': 2
                                },
                                'other': 2
                            }
                        },
                        'AUTO_SCALE': true,
                        'VIEW_BASELINE_TEXT': false,
                        'BASELINE_FIX': true
                    };
                }
                // 임시 협진 메뉴 특정 계정에 추가
                if (GBL.ACCOUNT.INFO.id.indexOf(`kei.kim`) !== -1) {
                    result.REMOTE_CONSULTATION.IS_USE = true;
                }
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`BELIEVE`) !== -1))) || GBL.ACCOUNT.INFO.id.indexOf(`dashboard`) !== -1) {
                    result.MEASUREMENT.TREND.TYPE = `candle`;
                    result.MEASUREMENT.TREND.START_TIME = `2125-08-05 14:00:00`;
                }
                // 생체 마지막 신호 유지 안하게 처리
                // 디비 조회 안함, 장비이상(off, lead-off, disconnect)시 표시안함
                // 인천검단탑병원, 부산본병원, 김해복음병원(11번-중환자실1,통합3,5A,5B,5C), 서울노보스병원(11번-5병동), 뿌리병원(11번-5병동), 분당재생(전서버반영, 11~14), 연세새로운(11), 서울대학교병원(임상시험센터)
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`TOPHOSP`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BSBON`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`GIMHAEBOKUM`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`bburihosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`jshosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`NOBOSS-1U`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`ysnewhosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`SNUHCTC`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`hhhosp`) !== -1))) || GBL.ACCOUNT.INFO.id === `zaid.TOPHOSP`) {
                    result.MEASUREMENT.SHOW_LAST_VALUE.IS_USE = false;
                }
                // 인천백병원 옵션 설정
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`IBSH`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`bkhosp`) !== -1))) || GBL.ACCOUNT.INFO.id === `zaid.yoon2`) {
                    result.MEASUREMENT.EMR.HIS.SHOW_BED = true;
                    result.MEASUREMENT.EMR.HIS.PATIENT_INFO_READONLY = true;
                }
                // 중대병원, 호석님 아이디만, 참케어 보이게
                if (((location.hostname.indexOf("192.168.200.2") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`THYNC`) !== -1))) || GBL.ACCOUNT.INFO.id.indexOf(`ayaan_device.devel`) !== -1) {
                    result.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE = true;
                }
                if (GBL.ACCOUNT.INFO.id === `zaid.yoon2`) {
                    result.UDI.IS_SHOW = false;
                    result.PRIVACY_ENHANCEMENT.IS_USE = true;
                }
                if (GBL.ACCOUNT.INFO.id.indexOf("ack") !== -1) {
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT = 60;
                }
                // emr 연동 주기(60) 병원 - 익산,메디인,제주한라,서울산보람,부산세웅,제주한국
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`ishosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`MEDIINHOSP`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HALLAHOSP01`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HALLAHOSP02`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HALLAHOSP03`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HALLAHOSP04`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HALLAHOSP05`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`ssboram`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`swhosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`jejuhankook`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`YSMJHOSP`) !== -1)))) {
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT = 60;
                }
                // emr 연동 주기(360) 병원 - 수성메트로
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP5`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP6`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP7`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP8`) !== -1)))) {
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT = 360;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_MENU = true;
                }
                // emr 연동 주기(360), emr 처리 메뉴 병원 - bhs한서
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`DGSS`) !== -1)))) {
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL = true;
                    result.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT = 360;
                }
                // 대시보드(layout4/6/8, 이름크게) - bhs한서(8병동/5병동),선린병원(12번-6병동),원주센텀
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP5`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`BHSHOSP8`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`SUNLIN`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`WJST`) !== -1)))) {
                    result.DASHBOARD.BIG_NAME.USE = true;
                }
                // 대시보드(layout4/6/8, 병상크게) - 원주센텀
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`WJST`) !== -1)))) {
                    result.DASHBOARD.BIG_BED.USE = true;
                }
                // 생년월일 필수 해제 > 서울대학교병원(임상시험센터)
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`SNUHCTC`) !== -1)))) {
                    result.MEASUREMENT.FIELD_RULES.REQUIRED = [];
                }
                // 청각 알람 추가 > 서울대학교병원(임상시험센터), 분당재
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`DGBONHOSP`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`SNUHCTC`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`jshosp`) !== -1)))) {
                    result.BEEP.IS_USE.YELLOW = true;
                }
                // 대시보드 측정 영역 구분 > 분당재생, 원주센텀, 윤호21
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`WJST`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`jshosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`YH21`) !== -1)))) {
                    result.DASHBOARD.SEPARATE.USE = true;
                    result.DASHBOARD.SEPARATE.RGB.LINE = `var(--white-100)`;
                }
                // 모니터링 > 검토, 이벤트 > 10초 ecg 캡쳐 - 부산세웅병원,신촌연세병원,대청병원,선린병원,한빛병원
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`swhosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`dchp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`SUNLIN`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`HBhosp`) !== -1)))) {
                    result.SPECIAL.UNIT_ECG_CAPTURE = true;
                }
                // 대시보드 범위이탈 글자색 변경 > 분당재생병원
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`jshosp`) !== -1)))) {
                    result.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.USE = true;
                    result.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB = `navy`;
                }
                // 대시보드 오픈시 스피커 on > 서울대학교병원(임상시험센터),분당재생,김포우리병원
                if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(`SNUHCTC`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`jshosp`) !== -1 || GBL.ACCOUNT.INFO.organizationCode.indexOf(`gwhospital`) !== -1)))) {
                    result.DASHBOARD.INIT_SOUND_ON = true;
                }
                ///////////////////////////////////////////////////////////////////////////////////////////////////////////
                // 실제 서비스에 반영 내용 적용
                result.MULTI_CHANNEL = true;
                result.MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX = true;
                result.MEASUREMENT.SHOW_LAST_VALUE.IS_USE = false;
                if (GBL.ACCOUNT.hasOwnProperty(`ORGANIZATION`) === true && GBL.ACCOUNT.ORGANIZATION !== null) {
                    result.CHANGE_PATIENT_DURATION.IS_USE = true;
                    result.CHANGE_PATIENT_DURATION.VALUE = 1 * 24 * GBL.ACCOUNT.ORGANIZATION.measurementDate;
                    result.ANONYMIZATION.IS_USE = true;
                    result.ANONYMIZATION.TYPE = GBL.ACCOUNT.ORGANIZATION.hideName;
                }
                // if (GBL.ON_PREMISE === true) {
                //     result.FALL_BED.IS_USE = false;
                //     result.FALL_BED.MEASUREMENT_ADD.DEFAULT = 0;
                // }
            }
            return result;
        },
        preEtcMove: async function(controller = null, showMessage = false, isAdmin = false) {
            // 페이지 이동전 전처리, 응답이 true면 실제 util.etc.move 처리, 응답이 false
            const {CONST: BASE_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/base.js${ver_string}${String.generateRandom(6)}`);
            const {UTIL: MENU_UTIL} = await import(`/js/custom/constant/data-init/menu.js${ver_string}${String.generateRandom(6)}`);
            const result = MENU_UTIL.IS_RESTRICT(controller);
            let message = BASE_LANGUAGE.MESSAGE.NOT_ALLOW_MENU;
            if (result === true) {
                if (showMessage === true) {
                    if (isAdmin === true) {
                        message = BASE_LANGUAGE.MESSAGE.ADMIN_ONLY;
                    }
                    custom.etc.customToastForColor(message, `bgRed`, `top-center`);
                }
            }
            return !result;
        },

        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        workerChart: {
            'callback': {},
            'afterProcess': {},
            run: function(worker, callback, data, type = null, etc = {useClose: false, functionCreate: null}) { // data, 소켓에서 받은 데이타를 보낸다, 그 이후에서 모든 처리를 하고, 챠트에 그릴 데이타/측정코드만 넘긴다.
                custom.etc.workerChart.afterProcess[type] = etc;
                if (type !== null) {
                    custom.etc.workerChart.callback[type] = callback;
                }
                worker.postMessage( data );    // 워커에 메시지를 보낸다.
                worker.onmessage = function( e ) {
                    // e.data
                    // console.log("callback:::::::::::", callback);
                    if (e.data.hasOwnProperty(`PROCESS_TYPE`) === true) {
                        custom.etc.workerChart.callback[e.data.PROCESS_TYPE](e.data);
                        if (custom.etc.workerChart.afterProcess[e.data.PROCESS_TYPE].useClose === true) {
                            worker.terminate();
                            GBL.CONSTANTS.del(custom.etc.workerChart.afterProcess[e.data.PROCESS_TYPE].workerKey);
                            if (custom.etc.workerChart.afterProcess[e.data.PROCESS_TYPE].functionCreate !== null) {
                                custom.etc.workerChart.afterProcess[e.data.PROCESS_TYPE][`functionCreate`]();
                            }
                        }
                    }
                    else {
                        callback(e.data);
                    }
                };
                return;
            }
        },
        runSubscribe: async function(measurementCode, mode, parentMeasurementCode = null) {
            const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
            const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
            const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
            const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
            const {SUBSCRIBE_FUNC: MEASUREMENT_BIO_SIGNAL_FUNC, UN_SUBSCRIBE_FUNC: MEASUREMENT_UN_SUBSCRIBE_FUNC} = await import(`/js/custom/constant/socket-subscribe/measurement-bio-signal.js${ver_string}`);
            if (parentMeasurementCode === null) {
                parentMeasurementCode = measurementCode;
            }

            setTimeout(function() {
                const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
                if(Object.keys(_s.streamServer).length > 0) {
                    if (_s.subScribeUrl.hasOwnProperty(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurementCode}`) === true) {
                        _s.runUnsubscribe(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurementCode}`, {measurementCode: parentMeasurementCode});
                    }
                    if (_s.subScribeUrl.hasOwnProperty(measurementCode) === false) {
                        if (mode === `simple`) {
                            _s.runSubScribe(SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.STREAM.MAIN, `${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurementCode}`, `${SOCKET_SUBSCRIBE_CONST.CONNECT.URL.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL.SIMPLE}${measurementCode}`, MEASUREMENT_BIO_SIGNAL_FUNC, MEASUREMENT_UN_SUBSCRIBE_FUNC);
                        }
                        else {
                            _s.runSubScribe(SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.STREAM.MAIN, `${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurementCode}`, `${SOCKET_SUBSCRIBE_CONST.CONNECT.URL.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL.DEFAULT}${measurementCode}`, MEASUREMENT_BIO_SIGNAL_FUNC, MEASUREMENT_UN_SUBSCRIBE_FUNC);
                        }
                        // 디바이스 연결 처리
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item) {
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr("data-use-device") !== null && $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr("data-use-device") !== undefined) {
                        //             SOCKET_MEASUREMENT_UTIL.DEVICE_CONNECT($(item), $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr("data-use-device"));
                        //         }
                        //     });
                        // }
                        // SOCKET_MEASUREMENT_UTIL.DEVICE_CONNECT($(`#div${measurementCode}`), $(`#div${measurementCode}`).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr("data-use-device"));
                        DEVICE_CONNECT_UTIL.RUN(measurementCode); // 디바이스 연결과 관련된 내용을 모두 처리한다.
                        GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
                    }
                }
                else {
                    setTimeout(function() {
                        custom.etc.runSubscribe(measurementCode, mode)
                    }, 100);
                }
            }, 100);
        },
        runUnsubscribe: async function() {
            // for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
            //     if(key !== "event" && key !== "consultEvent" && key.length < 30 && key !== "emergencyTransport") {
            //         SOCKET_D3.CHART.setDataUnsubscribeForUnit(key, key);
            //     }
            // }
            // 자동화 툴 접근시 소켓 연결 안함
            if (GBL.AUTOMATION === true) {
                return void 0;
            }
            const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
            _s.runAllUnsubscribe();
            GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
            return void 0;
        },
        maskingName: function(strName, maskingString) {
            const _e = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`);
            if (_e.ANONYMIZATION.IS_USE === true) {
                if (_e.ANONYMIZATION.TYPE !== 9) {
                    if (strName.length >= 3) {
                        let originName = strName.split('');
                        originName.forEach(function(name, i) {
                            if (_e.ANONYMIZATION.TYPE === 1) {
                                if (i === 0 || i === originName.length - 1) return;
                                originName[i] = maskingString;
                            }
                            else if (_e.ANONYMIZATION.TYPE === 2) {
                                if (i === 0 || i !== originName.length - 1) return;
                                originName[i] = maskingString;
                            }
                        });
                        let joinName = originName.join();
                        return joinName.replace(/,/g, '');
                    }
                    else if (strName.length === 2) {
                        return strName.charAt(0) + maskingString;
                    }
                    else if (strName.length === 1) {
                        return maskingString;
                    }
                    else {
                        let pattern = /.$/; // 정규식
                        return strName.replace(pattern, maskingString);
                    }
                }
            }
            return strName;
        },
        ageParsing: function(birthday, age) {
            if(birthday !== null && birthday !== "") {
                return Date.elapsedTime("year", birthday);
            }
            return age;
        },
        ageParsingForDashboard: function(birthday, age) {
            if (birthday !== null && birthday !== ``) {
                // 만나이로 계산 추가 edit Ella
                let now = new Date();
                birthday = new Date(birthday);
                let diffInMs = now - birthday;
                let ageInMs = new Date(diffInMs).getTime();
                age = Math.floor(ageInMs / 31557600000);
            }
            return age;
        },
        leadParsing: function(lead) {
            if (lead === 1) {
                return `I`;
            }
            if (lead === 3) {
                return `III`;
            }
            return `II`;
        },
        toLocaleStringParsing: function(value, locale = `ko-KR`) {
            return  value.toLocaleString('ko-KR');
        },
        selectorToDomParsing: function(value) {
            return value.substring(1);
        },
        isNurse: function(USER_CONST = null) {
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                if(GBL.ACCOUNT.INFO.hasOwnProperty("wardSimple") === true) {
                    if(GBL.ACCOUNT.INFO.wardSimple !== null && USER_CONST === null) {
                        return true;
                    }
                    else if(GBL.ACCOUNT.INFO.wardSimple !== null && USER_CONST !== null) {
                        if (GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.NURSE) {
                            return true;
                        }
                    }
                }
            }
            return false;
        },
        isNurseForReal: function() {
            const USER_CONST = GBL.CONSTANTS.get(`APP.USER_CONST`);
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                if (GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.NURSE) {
                    return true;
                }
            }
            return false;
        },
        /**
         * 컨트롤러/액션별로 필요한 스타일 파일 주소 반환
         * @description 컨트롤러/액션별로 필요한 스타일 파일 주소 반환 함수
         * @returns {string|null}
         */
        getStyle: function() {
            if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `patient`) {
                return [`/assets/css/theme/${GBL.DESIGN.THEME}/patient-management.css${ver_string}`];
            }
            else if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `monitoring`) {
                if (GBL.CONSTANTS.get(`NOW_ACTION`) === `index`) {
                    return [`/assets/css/theme/${GBL.DESIGN.THEME}/monitoring.css${ver_string}`];
                }
                else if (GBL.CONSTANTS.get(`NOW_ACTION`) === `vital` || GBL.CONSTANTS.get(`NOW_ACTION`) === `alarm-insert`) {
                    return [`/assets/css/theme/${GBL.DESIGN.THEME}/vital.css${ver_string}`];
                }
                else if (GBL.CONSTANTS.get(`NOW_ACTION`) === `review`) {
                    return [`/assets/css/theme/${GBL.DESIGN.THEME}/examine.css${ver_string}`];
                }
                else if (GBL.CONSTANTS.get(`NOW_ACTION`) === `recording` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording-detail` || GBL.CONSTANTS.get(`NOW_ACTION`) === `excel-download` || GBL.CONSTANTS.get(`NOW_ACTION`) === `temp-row-data`) {
                    return [`/assets/css/theme/${GBL.DESIGN.THEME}/recording.css${ver_string}`];
                }
                else if (GBL.CONSTANTS.get(`NOW_ACTION`).indexOf(`report`) !== -1) {
                    return [
                        `/assets/css/theme/${GBL.DESIGN.THEME}/report.css${ver_string}`,
                        `/js/util/download/jspdf.min.js`,
                        // `/js/util/download/jspdf-2.5.1.js`,
                        `/js/util/download/canvg.js`,
                        `/js/util/download/_html2canvas.js`,
                        `/js/util/download/html2canvas.1.4.1.js`
                    ];
                }
                else if (GBL.CONSTANTS.get(`NOW_ACTION`) === `alarm-setting`) {
                    return [`/assets/css/theme/${GBL.DESIGN.THEME}/alarm-setting.css${ver_string}`];
                }
            }
            else if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `full-monitoring`) {
                return [`/assets/css/theme/${GBL.DESIGN.THEME}/thync-dashboard.css${ver_string}`];
            }
            else if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `simple-monitoring`) {
                return [`/assets/css/theme/${GBL.DESIGN.THEME}/thync-simple-dashboard.css${ver_string}`];
            }
            return null;
        },
        setReady: function() {
            let passingParameter = {
                time: 3000,
                //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                text: `준비중입니다!`,
                loader: false,
                bg: "bgBlue",
                position: `top-center`
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        },
        decimalToHexadecimal : function(value, notation = 16) {
            let number = (`000${value.toString(notation)}`).slice(-5);
            return `${number.slice(0,1).toUpperCase()}:${number.slice(1,3).toUpperCase()}:${number.slice(-2).toUpperCase()}`;
        },
        getMacaddress: function(type = CUSTOM.DEVICE.TYPE.CODE.ECG, value) {
            if(type == CUSTOM.DEVICE.TYPE.CODE.ECG) {
                return `${CUSTOM.DEVICE.TYPE.PREFIX_ADDRESS.ECG}${custom.etc.decimalToHexadecimal(value)}`;
            }
            else if(type == CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
                return `${CUSTOM.DEVICE.TYPE.PREFIX_ADDRESS.TEMPERATURE}${custom.etc.decimalToHexadecimal(value)}`;
            }
            else if(type == CUSTOM.DEVICE.TYPE.CODE.TAG) {
                return `${CUSTOM.DEVICE.TYPE.PREFIX_ADDRESS.TAG}${custom.etc.decimalToHexadecimal(value)}`;
            }
            else if(type == CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                return `${CUSTOM.DEVICE.TYPE.PREFIX_ADDRESS.SPO2}${custom.etc.decimalToHexadecimal(value)}`;
            }
            else if(type == CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                return `${CUSTOM.DEVICE.TYPE.PREFIX_ADDRESS.BLOOD_PRESSURE}${custom.etc.decimalToHexadecimal(value)}`;
            }
        },
        initForMeasurementAndSocket: async function() {
            // 측정에서 사용하는 interval을 전역으로 저장하는 key 설정
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.INTERVAL`, [], true);

            // 병동/병실/병상 정보 로딩
            const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward2.js${ver_string}`);
            GBL.CONSTANTS.set(`GLOBAL.ALL_WARD_DATAS`, WARD_UTIL.SYNC_GET_LIST(`list`), true);

            const {UTIL: SICK_BED_UTIL} = await import(`/js/custom/constant/util/sick-bed.js${ver_string}`);
            GBL.CONSTANTS.set(`GLOBAL.ALL_BED_DATAS`, SICK_BED_UTIL.SYNC_GET_BED_LIST("ALL", "list"), true);

            // 측정정보 로딩
            const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
            const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
            const {CONST: NBP_CONST} = await import(`/js/custom/constant/monitoring/nbp.js${ver_string}`);
            if (GLOBAL_MESSAGE === null) {
                let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT("init");
                if (_r.result === true) {
                    // 기본 데이타 설정
                    if (_r.measurementInfoSimpleList !== null) {
                        for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
                            if (_r.measurementInfoSimpleList[j].lastBloodPressure !== null) {
                                _r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[_r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureType];
                            }
                            await SOCKET_MEASUREMENT_UTIL.SET_INIT_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j]);
                        }
                    }
                }
            }
            else {
                for (let key in GLOBAL_MESSAGE) {
                    GBL.CONSTANTS.set(key, GLOBAL_MESSAGE[key], true);
                }
            }
            // let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT("init");
            // if (_r.result === true) {
            //     // 기본 데이타 설정
            //     if (_r.measurementInfoSimpleList !== null) {
            //         for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
            //             if (_r.measurementInfoSimpleList[j].lastBloodPressure !== null) {
            //                 _r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[_r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureType];
            //             }
            //             await SOCKET_MEASUREMENT_UTIL.SET_INIT_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j]);
            //         }
            //     }
            // }
            // 자동화 툴 접근시 소켓 연결 안함
            if (GBL.AUTOMATION === true) {
                return;
            }

            // 소켓 연결을 한다.
            // 구독 후 응답은 stompOnMessageReceived 이 함수에서 모두 처리를 한다.
            // 큐에 담아둔 응답 처리 함수를 모두 실행하여, 특정 조건에 맞게 실행될 수 있게 함수를 잘 만들어 줘야 한다.
            const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
            const {SUBSCRIBE_FUNC: MAIN_EVENT_SUBSCRIBE_FUNC} = await import(`/js/custom/constant/socket-subscribe/main-event.js${ver_string}`);
            const {SUBSCRIBE_FUNC: MEASUREMENT_BIO_SIGNAL_FUNC, UN_SUBSCRIBE_FUNC: MEASUREMENT_UN_SUBSCRIBE_FUNC} = await import(`/js/custom/constant/socket-subscribe/measurement-bio-signal.js${ver_string}`);
            const _s = webSocket();
            if(Object.keys(_s.streamServer).length === 0) {
                _s.runStreamServer(SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.STREAM.MAIN, `${GBL.API.BASE_URL.replace('API', '')}ws?SX-API-Route=GWS-1&key=${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.STREAM.MAIN}`, {
                    'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                    'apiRoute': `GWS-1`,
                    // 'connType': SOCKET_SUBSCRIBE_CONST.CONNECT.TYPE.CODE.EVENT, // 필요 없어 보여서 주석처리
                    'deviceKind': custom.request.getDeviceKindCode(),
                    'requester': GBL.ACCOUNT.INFO.userCode
                });
                _s.runSubScribe(SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.STREAM.MAIN, SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_EVENT, `/topic/public/event`, MAIN_EVENT_SUBSCRIBE_FUNC);
                GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
            }
        },

        // 챠트 워커 로딩
        setWorkerChart: function() {
            if (GBL.CONSTANTS.has(`GLOBAL.WORKER.CHART`) === false) {
                GBL.CONSTANTS.set(`GLOBAL.WORKER.CHART`, new Worker( `/js/module/window-worker/worker-chart.js${ver_string}`), true);
                // GBL.CONSTANTS.set(`GLOBAL.WORKER.CHART0`, new Worker( `/js/module/window-worker/worker-chart.js${ver_string}`), true);
                // GBL.CONSTANTS.set(`GLOBAL.WORKER.CHART1`, new Worker( `/js/module/window-worker/worker-chart.js${ver_string}`), true);
            }
        },

        stringToBinary: function(str) {
            let binaryResult = '';
            for (let i = 0; i < str.length; i++) {
                const charCode = str.charCodeAt(i).toString(2);
                binaryResult += '0'.repeat(8 - charCode.length) + charCode + ' '; // 각 문자의 이진수를 8비트로 맞추고, 결과에 추가
            }
            return binaryResult.trim();
        },
        getWorkerChartName: function(measurementCode) {
            const remaind = custom.etc.stringToBinary(measurementCode.charAt(measurementCode.length - 1)) % 2;
            return `GLOBAL.WORKER.CHART${remaind}`;
        },

        _arrhythmiaCreate: async function(measurementCode, term = 1000, arrhythmia = {type: `Pause`, level: 1}) {
            if (GBL.ACCOUNT.INFO.isZaid === true || GBL.ACCOUNT.INFO.isTeo === true || GBL.ACCOUNT.INFO.isElla === true) {
                const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);
                setTimeout(function() {
                    EMERGENCY_EXAMPLE.RUN([measurementCode], `red`, arrhythmia);
                }, term);
            }
        },
        // 추가 인증 관련 처리
        checkPostAuth: async function(userLevel, error = {isUse: false, msg: null}) {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            const {CONST: USER_LEVEL_CONST} = await import(`/js/custom/constant/user-level.js${ver_string}`);
            let response = `OK`;
            if (userLevel > USER_LEVEL_CONST.LEVEL.CODE.ADMIN) {
                response = `AUTH_FAIL`;
                if (error.isUse === true) {
                    error.msg = error.msg === null ? USER_LEVEL_CONST.LIMIT_MESSAGE : error.msg;
                    custom.etc.customToastForColor(error.msg, `bgRed`, `top-center`);
                }
            }
            return response;
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        processMemberPassword: function(mode = 'get', pass = null) {
            if (mode === `set`) {
                localStorage.setItem("memberPass", pass);
                return null;
            }
            else {
                return localStorage.getItem("memberPass");
            }
            return null;
        },



        setWorkerIntervalForSeconds: {
            'init': function() {
                let _i = {
                    'OBJECT': new Worker( `/js/module/window-worker/worker-interval-for-seconds.js` ),
                    'FUNCTION': {},
                    'PARAMS': {},
                }
                etc.intervalUseWorker.start(_i.OBJECT, true, function(data) {
                    let _i = GBL.CONSTANTS.get(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`);
                    if (_i !== null) {
                        for (let key in _i.FUNCTION) {
                            _i.FUNCTION[key](data, ..._i.PARAMS[key]);
                        }
                    }
                }, 1000);
                GBL.CONSTANTS.set(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`, _i, true);
            },
            'add': function(key, func, params) {
                let _i = GBL.CONSTANTS.get(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`);
                _i.FUNCTION[key] = func;
                _i.PARAMS[key] = params;
                GBL.CONSTANTS.set(`GLOBAL.WORKER-INTERVAL.FOR-SECONDS`, _i, true);
            }
        },
        showNowTime: function(selector, styleForJsonString) {
            custom.etc.setWorkerIntervalForSeconds.add(`FULL-MONITORING-INTERVAL-FOR-SECONDS`, function(data, selector, styleForJsonString) {
                if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `full-monitoring`) {
                    $(selector).text(Date.getNowWithString({
                        'date': {year: 'numeric', month: 'long', day: 'numeric', weekday: "long"},
                        'time': {hour: 'numeric', minute: 'numeric', hour12: true}
                    })).css(JSON.parse(styleForJsonString));
                }
            }, [selector, styleForJsonString]);
        },
        preProcessDefaultUri: function() {
            const USER_CONST = GBL.CONSTANTS.get(`APP.USER_CONST`);
            let controller = GBL.DESIGN.DEFAULT_CONTROLLER;
            // 개인정보강화
            // 현재 삼성병원만 해당
            // 권한 1 로 접근시 기본 controller를 중앙모니터 설정으로 되게
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
                if (GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.PATIENT) {
                    controller = `dashboard-setting`;
                }
            }
            return controller;
        },

        isTrendCandle: function() {
            let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.TREND.TYPE === `candle` && new Date(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.TREND.START_TIME) <= new Date(_m.dateTime)) {
                return true;
            }
            else {
                return false;
            }
        },
























        // showGateway: function() {
        //     let gatewayShowId = ["zaid", "franklin"];
        //     let showGateway = function() {
        //         for(let i = 0; i < gatewayShowId.length; i++) {
        //             if(GBL.ACCOUNT.INFO.id.indexOf(gatewayShowId[i]) !== -1) {
        //                 return true;
        //             }
        //         }
        //         return false;
        //     }
        //     if(GBL.ACCOUNT.INFO.isZaid === true || (showGateway() && GBL.ACCOUNT.INFO.organizationCode === "SEERS")) {
        //         if(showGateway() && GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
        //             $('#contentsBySubMenuGateway').show();
        //             $('#btn_new_firmware').show();
        //         }
        //     }
        // },
        // setChangeEcgChartColor: function(measurement, color = "#FFFFFF") {
        //     if(typeof CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode] !== "undefined") {
        //         CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode].stroke_color = color;
        //         if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode] !== "undefined") {
        //             CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode].stroke_color = color;
        //         }
        //     }
        // },
        // getEmergency: function(measurement, type) {
        //     if(type === "red") {
        //         if(measurement.emergencyInfo.red === true) {
        //             // if(typeof CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode] !== "undefined") {
        //             //     CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode].stroke_color = "#ffffff";
        //             //     if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode] !== "undefined") {
        //             //         CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode].stroke_color = "#ffffff";
        //             //     }
        //             // }
        //             // custom.etc.setChangeEcgChartColor(measurement);
        //             return "active";
        //         }
        //     }
        //     else if(type === "yellow") {
        //         if(measurement.emergencyInfo.yellowEws === true || measurement.emergencyInfo.yellowHr === true || measurement.emergencyInfo.yellowResp === true || measurement.emergencyInfo.yellowSpo2 === true || measurement.emergencyInfo.yellowTemp === true) {
        //             return "yellow";
        //         }
        //     }
        //     else if(type === "blue") {
        //         if(measurement.emergencyInfo.blueEws === true || measurement.emergencyInfo.blueHr === true || measurement.emergencyInfo.blueResp === true || measurement.emergencyInfo.blueSpo2 === true || measurement.emergencyInfo.blueTemp === true) {
        //             return "blue";
        //         }
        //     }
        //     else {
        //         if(type.indexOf("yellow") !== -1 && measurement.emergencyInfo[type] !== undefined && measurement.emergencyInfo[type] === true) {
        //             return "sub_active";
        //         }
        //         if(type.indexOf("blue") !== -1 && measurement.emergencyInfo[type] !== undefined && measurement.emergencyInfo[type] === true) {
        //             return "sub_active_blue";
        //         }
        //     }
        // },
        // measurementResponse: function(keyValue) {
        //     if(CUSTOM.MEASUREMENT.RESPONSE.TITLE.hasOwnProperty(keyValue) === true) {
        //         return CUSTOM.MEASUREMENT.RESPONSE.TITLE[keyValue]
        //     }
        //     return "-";
        // },
        //
        //
        //
        // parsingForNbp: function(obj, val = "120/80") {
        //     let _t = val.split("/");
        //     // obj.css("margin-top", "-3px");
        //     // obj.css("font-size", "20px");
        //     obj.html(`<p style="margin-top: -3px; font-size: 20px;">${_t[0]}<p style="font-size: 20px; margin-top: -8px;">/${_t[1]}</p></p>`);
        // },
        //
        // getDashboardDesignTheme: function() {
        //     let params = String.getUrlParam(location.search);
        //     if(params !== null) {
        //         if(params.hasOwnProperty("theme") === true) {
        //             if(String.isNullOrWhitespace(params.theme) !== true) {
        //                 return params.theme;
        //             }
        //         }
        //     }
        //     if(GBL.ACCOUNT.INFO.organizationCode === "SEERS" && document.location.search.indexOf("wardCode") === -1) {
        //         // 로컬개발시에는 자유롭게 바꿔서 처리
        //         if(location.hostname.indexOf("127.0.0.1") !== -1 || location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1) {
        //             return GBL.DESIGN.THEME;
        //         }
        //         return "khospital";
        //     }
        //     return GBL.DESIGN.THEME;
        // }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        console :{
            /**
             * 설정 값에 따른 console.log 출력 custom 함수
             * @description 개발 중 작성한 console.log가 운영에서 출력되는 문제를 해결하고자 글로벌 변수 및 넘겨주는 logLevel 값에 따라 console 출력
             * @author  teo.kang
             * @return object , 실패시
             */
            log : function (logObject = null , logLevel = null) {
                if(!GBL.DEBUG.USE && logLevel === null){
                    return { result : false , msg : `GBL.DEBUG.USE is ${GBL.DEBUG.USE}`};
                }
                if(Array.isArray(logObject)){
                    switch (logObject.length) {
                        case 1 : console.log(logObject[0]); break;
                        case 2 : console.log(logObject[0] , logObject[1]); break;
                        case 3 : console.log(logObject[0],logObject[1],logObject[2]); break;
                    }
                }
                else{
                    console.log(logObject);
                }
            },
            info : function (logObject = null , logLevel = null) {
                if(!GBL.DEBUG.USE && logLevel === null){
                    return { result : false , msg : `GBL.DEBUG.USE is ${GBL.DEBUG.USE}`};
                }
                if(Array.isArray(logObject)){
                    switch (logObject.length) {
                        case 1 : console.info(logObject[0]); break;
                        case 2 : console.info(logObject[0] , logObject[1]); break;
                        case 3 : console.info(logObject[0],logObject[1],logObject[2]); break;
                    }
                }
                else{
                    console.info(logObject);
                }
            },
            debug : function (logObject = null , logLevel = null) {
                if(!GBL.DEBUG.USE && logLevel === null){
                    return { result : false , msg : `GBL.DEBUG.USE is ${GBL.DEBUG.USE}`};
                }
                if(Array.isArray(logObject)){
                    switch (logObject.length) {
                        case 1 : console.debug(logObject[0]); break;
                        case 2 : console.debug(logObject[0] , logObject[1]); break;
                        case 3 : console.debug(logObject[0],logObject[1],logObject[2]); break;
                    }
                }
                else{
                    console.debug(logObject);
                }
            },
            warn : function (logObject = null , logLevel = null)  {
                if(!GBL.DEBUG.USE && logLevel === null){
                    return { result : false , msg : `GBL.DEBUG.USE is ${GBL.DEBUG.USE}`};
                }
                if(Array.isArray(logObject)){
                    switch (logObject.length) {
                        case 1 : console.warn(logObject[0]); break;
                        case 2 : console.warn(logObject[0] , logObject[1]); break;
                        case 3 : console.warn(logObject[0],logObject[1],logObject[2]); break;
                    }
                }
                else{
                    console.warn(logObject);
                }
            },
            error : function (logObject = null , logLevel = null) {
                if(!GBL.DEBUG.USE && logLevel === null){
                    return { result : false , msg : `GBL.DEBUG.USE is ${GBL.DEBUG.USE}`};
                }
                if(Array.isArray(logObject)){
                    switch (logObject.length) {
                        case 1 : console.error(logObject[0]); break;
                        case 2 : console.error(logObject[0] , logObject[1]); break;
                        case 3 : console.error(logObject[0],logObject[1],logObject[2]); break;
                    }
                }
                else{
                    console.error(logObject);
                }
            },
        }
    },
    request: {
        httpStatusErrorFunction: {
            100: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            200: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            201: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            204: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            206: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            301: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            302: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            303: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            304: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            307: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            308: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            401: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            403: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            404: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            406: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            407: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            409: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            410: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            412: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            416: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            418: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            425: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            451: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            500: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            501: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            502: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            503: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            504: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                //////////////////////////////////////////////////////////////////////////////////
            },
            serverError: async function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                const {CONST: BASE_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/base.js${ver_string}${String.generateRandom(6)}`);
                const _language = {
                    BASE: BASE_LANGUAGE
                };
                let reStart = function() {
                    setTimeout(function() {
                        location.reload();
                    }, 5000);
                }
                let modalId = "customAlert";
                let msg = _language.BASE.MESSAGE.ERROR.UNKNOWN_ERROR_RESTART;
                if (data.message !== null) {
                    msg = `${msg}`;
                }
                let initParameter = {
                    // msg: `알 수 없는 오류가 발생하였습니다. 잠시후 재시작 됩니다.`,
                    msg: msg,
                    // msg: `알 수 없는 오류가 발생하였습니다. 잠시 후 다시 시도하세요.`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    modalEventCallback: [
                        {
                            name: reStart,
                            params: [null]
                        }
                    ],
                    // button: {
                    //     ok: {
                    //         isUse: true,
                    //         buttonObj: `<button type="button" class="custom-button custom-button-info customAlertButtonForOk" style="margin-left: 10px;">${_language.BASE.BUTTON.OK}</button>`,
                    //         callback: [
                    //             {
                    //                 name: modal.globalClose,
                    //                 params: [modalId]
                    //             }
                    //         ]
                    //     },
                    //     del: {
                    //         isUse: false
                    //     },
                    //     cancel: {
                    //         isUse: true,
                    //         buttonObj: `<button type="button" class="custom-button custom-button-info customAlertButtonForCancel" style="border: 1px solid #DD1111; color: #DD1111; background-color: #FFFFFF">홈으로 이동</button>`,
                    //         callback: [
                    //             {
                    //                 name: function() {
                    //                     etc.move(`/`);
                    //                 },
                    //                 params: []
                    //             }
                    //         ]
                    //     }
                    // }
                    button: {
                        ok: {
                            isUse: true,
                        },
                        del: {
                            isUse: false
                        },
                        cancel: {
                            isUse: false,
                        }
                    }
                }
                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                //////////////////////////////////////////////////////////////////////////////////
            }
        },
        api: function(url, parameter, onSuccessFunc = null, onSuccessParams = null, header = null, etcParams = {isFormData: false, httpStatusErrorFunction: null}) {
            let runHttpStatusErrorFunction = function(status, data) {
                if(custom.request.httpStatusErrorFunction.hasOwnProperty(status) === true) {
                    custom.request.httpStatusErrorFunction[status](data);
                    return false;
                }
                return true;
            }
            // fake 여부 확인해서 처리
            let fakeApi = false;
            if(typeof GBL.API.FAKE[url] !== "undefined") {
                fakeApi = GBL.API.FAKE[url];
            }
            if(fakeApi === true) {
                return custom.request.fake(url, parameter, onSuccessFunc, onSuccessParams);
            }
            else {
                if(etcParams.hasOwnProperty("httpStatusErrorFunction") === true) {
                    if(etcParams.httpStatusErrorFunction !== null) {
                        $.extend(true, custom.request.httpStatusErrorFunction, etcParams.httpStatusErrorFunction);
                    }
                }
                let errorFunction = function(data) {
                    console.log("data:::::::", data);
                    // ajax success 에서의 에러 처리
                    let error = String.isJson(data.responseText);
                    data.url = url;
                    data.parameter = parameter;
                    data.onSuccessFunc = onSuccessFunc;
                    data.onSuccessParams = onSuccessParams;
                    data.etcParams = etcParams;
                    data.apiInfo = {
                        url: url,
                        parameter: JSON.stringify(parameter),
                        onSuccessFunc: JSON.stringify(onSuccessFunc),
                        onSuccessParams: JSON.stringify(onSuccessParams),
                        etcParams: JSON.stringify(etcParams)
                    }
                    if(error === false) {
                        error = data.responseText;
                    }
                    if(data.hasOwnProperty("error") === true || data.hasOwnProperty("error") === 1) {
                        // 로그인 화면으로 이동..
                        if((data.error == GBL.API.RESPONSE.CODE.SESSION_CLOSED || data.error == GBL.API.RESPONSE.CODE.ACCOUNT_INFO_FAIL) && GBL.SITE_MENU.CHOICE_CONTROLLER !== `login`) {
                            Seers.Loader.goMove("seers", "login");
                            return;
                        }
                        if(data.hasOwnProperty("code") === true) {
                            try {
                                if(runHttpStatusErrorFunction(Number(data.code), data) === false) {
                                    return false;
                                }
                            }
                            catch(e) {
                                console.log("data.code::::::::::::", data.code);
                                custom.process.error(data);
                            }
                        }
                        if(data.url == `/Device/InsertDeviceRegister`) {
                            if(runHttpStatusErrorFunction(Number(data.error), data) === false) {
                                return false;
                            }
                        }
                        if(GBL.SITE_MENU.CHOICE_CONTROLLER !== `login`) {
                            sessionStorage.setItem("error", JSON.stringify(data));
                            custom.process.error(data);
                            // Seers.Loader.directControllerLoad("error", "viewForErrorPage");
                        }
                        else {
                            if (GBL.CONSTANTS.has(`LOGIN.FAIL.FUNCTION`) === true) {
                                GBL.CONSTANTS.get(`LOGIN.FAIL.FUNCTION`)(data);
                            }
                            else {
                                // let msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.GET_MESSAGE(data.message);
                                // Seers.Loader.moduleLoad("alert", "index", {msg: msg, id: "alert"});
                                let modalId = "customAlertForLogin";
                                let okCallback = [];
                                if(onSuccessParams !== null && onSuccessParams.hasOwnProperty("formId") === true) {
                                    okCallback.push({
                                        name: etc.isFormSubmit,
                                        params: [onSuccessParams.formId, "end"]
                                    })
                                }
                                okCallback.push({
                                    name: modal.globalClose,
                                    params: [modalId]
                                })
                                let initParameter = {
                                    // msg: GBL.ACCOUNT.CHECK.LOGIN_FAIL.GET_MESSAGE(data.message),
                                    msg: `로그인에 실패했습니다!`,
                                    id: modalId,
                                    isBackgroundClickForClose: false,
                                    button: {
                                        ok: {
                                            callback: okCallback
                                        },
                                        del: {isUse: false},
                                        cancel: {isUse: false}
                                    }
                                }
                                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                            }
                        }
                    }

                    // ajax error 에서의 에러 처리
                    else {
                        try {
                            if(runHttpStatusErrorFunction(error.status, data) === false) {
                                return false;
                            }
                        }
                        catch(e) {
                            console.log("data.code::::::::::::", data.code);
                            console.log("data.responseText::::::::::::::::", data.responseText);
                            sessionStorage.setItem("error", JSON.stringify(data.responseText));
                            custom.process.error(data);
                            // Seers.Loader.directControllerLoad("error", "viewForErrorPage");
                        }
                    }
                }
                let req = new requestAPI();
                let defaultParams = custom.request.getDefaultParam(true, parameter);
                let params = null;
                let isFormData = false;
                if(etcParams.hasOwnProperty("isFormData") === true) {
                    isFormData = etcParams.isFormData;
                }
                if(isFormData === true) {
                    params = new FormData();
                    params.append('requester', parameter.requester);
                    if(parameter.hasOwnProperty("organizationCode") === true) {
                        params.append('organizationCode', parameter.organizationCode);
                    }
                    for(let key in parameter) {
                        if(key !== "requester" && key !== "organizationCode") {
                            params.append(key, parameter[key]);
                        }
                    }
                    for (const [key, value] of Object.entries(defaultParams)) {
                        if(key !== "requester" && key !== "organizationCode") {
                            params.append(key, value);
                        }
                    }
                }
                else {
                    params = Object.assign(custom.request.getDefaultParam(true), parameter);
                }

                if(onSuccessFunc == null) {
                    req.setAsync(false);
                }
                if(onSuccessParams != null) {
                    req.setSuccessParameters(onSuccessParams);
                }
                req.setErrorFunction(errorFunction);

                if(header != null) {
                    req.setHeader(header);
                }
                else {
                    req.setHeader({
                        "Content-Type": "application/json;charset=UTF-8",
                        'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                        'SX-Client-IP': null
                    });
                }

                if(url.indexOf("http") == -1) {
                    req.setUrl(GBL.API.BASE_URL + url);
                }
                else {
                    req.setUrl(url);
                }
                req.setParameter(params);
                return req.API(onSuccessFunc, {isFormData: isFormData});
            }
        },
        fake: function(url, parameter, onSuccessFunc = null, onSuccessParams = null) {
            let getResponse = function() {
                if (parameter.hasOwnProperty(`checkKey`) === true) {
                    return FAKE_API_JSON[`${url}_${parameter.checkKey}`];
                }
                else {
                    return FAKE_API_JSON[url];
                }
            }
            let fakeAsyncFunction = async function() {
                onSuccessFunc(Object.assign({}, {result: true}, getResponse()), parameter, onSuccessParams);
                return true;
            }

            if(onSuccessFunc !== null) {
                fakeAsyncFunction();
            }
            else {
                return Object.assign({}, {result: true}, getResponse());
            }
            return true;
        },

        getDefaultParam: function(authNotInclude = false, parameter = {}) {
            let params = {};
            let date = new Date();

            if(GBL.ACCOUNT.INFO !== null) {
                if(parameter.hasOwnProperty("requester") === false) {
                    params.requester = GBL.ACCOUNT.INFO.userCode;
                }
                if(parameter.hasOwnProperty("organizationCode") === false) {
                    params.organizationCode = GBL.ACCOUNT.INFO.organizationCode;
                }
            }
            if(authNotInclude === false) {
                params.requester = null;
                params.organizationCode = null;
            }

            params.deviceKind = custom.request.getDeviceKindCode();
            params.timezone =  "Asia/Seoul";
            params.gmtCode = 'GMT' + date.getUTCOffset();
            params.requestDateTime = date.toString('yyyy-MM-dd HH:mm:ss');
            params.systemTime = date.getTime();
            params.countryCode = "Ko";
            params.countryName = "Korea";

            return params;
        },
        getDeviceKindCode: function() {
            return 3
        }
    },

    preprocess: {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        getUnReadCallCount: function() {
            let resultFunction = function(response, obj) {
                $('[data-content-name="unReadCallCount"]').hide();
                if(response.result === true) {
                    if(response.count > 0) {
                        $('[data-content-name="unReadCallCount"]').text(response.count);
                        $('[data-content-name="unReadCallCount"]').show();
                    }
                }
            }

            // 호출 데이타 조회
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode
            }
            custom.request.api(GBL.API.URL.CALL.SelectUnReadCount, passingParams, resultFunction);
        },
        parentClassChange: function(choiceClass = null) {
            $(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`).attr("class", choiceClass);
        },
        headerInfoChange: function(title = null, info = null) {
            $(`#headerTitle`).text(title);
            $(`#headerInfo`).text(info);
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },

    sessionRenew: function() {
        let successSessionRenew = function(response) {
            if(response.result === true) {
                CookieHelper.set('userAccount', CookieHelper.get('userAccount'), null);
                CookieHelper.set('userOrganization', CookieHelper.get('userOrganization'), null);
                CookieHelper.set('accessToken', response.accessToken, null);
                GBL.ACCOUNT.TOKEN = response.accessToken;
                GBL.SESSION_RENEW.INTERVAL.START = true;
                setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
            }
        }
        // 새창을 띄워서 리뉴를 하기 시작하면, 본창과 새창의 토큰값이 달라지게 된다.
        // 그래서 쿠키값을 다시 확인하여 세팅해준다.
        GBL.ACCOUNT.TOKEN = CookieHelper.get('accessToken');
        custom.request.api(GBL.SESSION_RENEW.API.URL, {}, successSessionRenew);

        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
}