"use strict";

/****************** 사이트별로 변경이 필요한 부분은 수정해서 사용. ***************************************/
let custom = {
    preFileLoading: async function() {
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
                        ` /assets/font/google_font_noto.css${ver_string}`,
                        ` /assets/font/google_font_bebas.css${ver_string}`,
                        `/assets/css/common/font-awesome/css/font-awesome-4.7.0.min.css${ver_string}`,
                        `/assets/css/theme/${GBL.DESIGN.THEME}/custom.css${ver_string}`

                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
            }
            else if (GBL.DESIGN.THEME === "thync-new") {
                options = {
                    files: [
                        ` /assets/font/google_font_noto.css${ver_string}`,
                        ` /assets/font/google_font_bebas.css${ver_string}`,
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
        getGlobal: async function() {
            // 사이트별 필요한 슈저 전역변수 설정(이전 controller와 같은 경우는 초기화 하지 않는다.
            if (GBL.WINDOW_HISTORY_STATE.URL.length === 0 || GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true) {
                // 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
                ///////////////////////////////////////////////////////////////////////////////////////////////////
                // 목록은 개별적으로 "MEASUREMENT.LIST.XXX" 설정한다.
                const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
                const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
                const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
                SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
                let initInfo = {
                    'SOCKET_CONST': SOCKET_CONST,
                    'APP.NAME': 'seers',
                };
                GBL.CONSTANTS = GBL.GET_CONSTANTS(initInfo);
                GBL.CONSTANTS.set(`NOW_ACTION`, GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true), true);
            }
            else if (GBL.CONSTANTS !== null) {
                GBL.CONSTANTS.set(`NOW_ACTION`, GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true), true);
            }
        },
        init: function() {
            console.log("custom process - init");
            GBL.DESIGN.SET_SITE_NAME();
            GBL.DESIGN.SET_SITE_META_ALL();

            // 세션 리뉴 처리
            if(GBL.SESSION_RENEW.IS_USE === true) {
                if(GBL.ACCOUNT.IS_AUTH() === true) {
                    if(GBL.SESSION_RENEW.INTERVAL.START === false && GBL.SESSION_RENEW.OBJ === null) {
                        GBL.SESSION_RENEW.OBJ = setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
                    }
                }
            }

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 자동 로그인 확인.
            // if(GBL.ACCOUNT.IS_AUTH() === false) {
            //     GBL.ACCOUNT.CHECK.AUTO_LOGIN();
            // }
            // 대시보드의 이름 한자 거너뛰어서 O 표시 처리
            Handlebars.registerHelper('maskingName', function(strName, maskingString) {
                let _en = custom.etc.getFunctionEnvironment();
                if(_en.useNameMasking === true) {
                    if (strName.length > 2) {
                        let originName = strName.split('');
                        originName.forEach(function(name, i) {
                            if (i === 0 || i === originName.length - 1) return;
                            originName[i] = maskingString;
                        });
                        let joinName = originName.join();
                        return joinName.replace(/,/g, '');
                    } else {
                        let pattern = /.$/; // 정규식
                        return strName.replace(pattern, maskingString);
                    }
                }
                return strName;
            })
            Handlebars.registerHelper('measurementRespondingStatusParsing', function(RESPONSE_TITLE, responseCode) {
                if(RESPONSE_TITLE.hasOwnProperty(responseCode) === true) {
                    return RESPONSE_TITLE[responseCode];
                }
                return "-";
            })
            Handlebars.registerHelper('runSubscribe', async function(measurementCode) {
                custom.etc.runSubscribe(measurementCode);
            })










            Handlebars.registerHelper('getLogo', function() {
                if(GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC") {
                    return `<img src="/assets/images/logo/KR_HUMC/logo_dashboard.png" alt="로고">`;
                }
                else if(GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
                    return `<img src="/assets/images/logo/SEERS/logo_dashboard.png" alt="하얀색 로고" style="width: 72px; height: 18px;">`;
                }
                return `<img src="/assets/images/logo/SEERS/logo_dashboard.png" alt="하얀색 로고" style="width: 72px; height: 18px;">`;
            })
            Handlebars.registerHelper('choiceDisplay', function(parsingDisplayDatas, displayCode) {
                if(parsingDisplayDatas !== null && displayCode !== null) {
                    if(parsingDisplayDatas.hasOwnProperty(displayCode) === true) {
                        return ` <small>(${parsingDisplayDatas[displayCode].displayNumber}번 화면)</small>`;
                    }
                }
                return null;
            })
            Handlebars.registerHelper('dateParsingForUnit', function(dateString, changeUnit) {
                if(dateString !== null) {
                    let timeDate = dateString.split(" ");
                    return `${timeDate[0].replaceAll("-", changeUnit).substring(2, 10)} ${timeDate[1]}`
                }
                return null;
            })
            Handlebars.registerHelper('dateParsingForFormat', function(dateString, format) {
                if(dateString !== null) {
                    return new Date(dateString).toString(format);
                }
                return null;
            })
            Handlebars.registerHelper('genderParsing', function(gender) {
                return custom.etc.genderParsing(gender);
            })
            Handlebars.registerHelper('ageParsing', function(birthday, age) {
                if(birthday !== null && birthday !== "") {
                    return Date.elapsedTime("year", birthday);
                }
                return age;
            })
            Handlebars.registerHelper('randomInt', function(max, min) {
                return Number.getRandomInt(max, min);
            })
            Handlebars.registerHelper('measurementResponse', function(keyValue) {
                return custom.etc.measurementResponse(keyValue);
            })

            // 측정의 빨강, 노랑, 파랑 경고 처리
            Handlebars.registerHelper('setEmergency', function(measurement, type) {
                return custom.etc.getEmergency(measurement, type);
            })

            // 부정맥 이름
            Handlebars.registerHelper('getArrhythmiaName', function(names, code) {
                return names[code];
            })

            // 장치 목록 분을 d/h/m으로 표시
            Handlebars.registerHelper('parsingForTotalUseTime', function(useTime) {
                if(useTime === 0) {
                    return "-";
                }
                return Date.elapsedTimeForDurationSeconds("d_h_m", useTime * 60);
            })

            // 로고이미지
            Handlebars.registerHelper('getLogoSrc', function(type, paramDirectory) {
                // directory값이 있을 경우 기관 코드 명이 아닌, 파라미터 값으로 처리한다.
                let directory = null;
                if(GBL.ACCOUNT.INFO !== null) {
                    directory = GBL.ACCOUNT.INFO.organizationCode
                }
                if(paramDirectory !== null) {
                    directory = paramDirectory;
                }
                if(directory === null) {
                    return "";
                }
                return `/assets/images/logo/${directory}/logo_${type}.png`;
            })

            /* 시간 날짜 변환 */
            Handlebars.registerHelper('changeTime', function(time, type) {
                if(type == "DAY"){
                    return new Date(time).toLocaleDateString("euc-KR");
                }
                else{
                    return new Date(time).toLocaleTimeString("euc-KR");
                }
            })

            // 대시보드의 pvc 표시
            Handlebars.registerHelper('showDisplayPvc', function() {
                let _en = custom.etc.getFunctionEnvironment();
                if(_en.usePvc === true) {
                    return "_block";
                }
                return "none";
            })

            // 복잡한 계산인 챠트 데이타 처리는 worker에서 처리되게 수정, 그러기 위해서 chartWorker를 부른다.
            if(CUSTOM.CHART.IS_USE === true) {
                CUSTOM.CHART.WORKER = new Worker( `/js/module/window-worker/worker-chart.js${ver_string}` );
            }

            if(GBL.SESSION_FIRST_CHECK === false) {
                if(GBL.ACCOUNT.IS_AUTH() === true) {
                    if(GBL.ACCOUNT.INFO === null) {
                        etc.move("/logout");
                        return false;
                    }
                    else if(GBL.ACCOUNT.INFO.hasOwnProperty("name") === false || GBL.ACCOUNT.INFO.hasOwnProperty("id") === false || GBL.ACCOUNT.INFO.hasOwnProperty("userCode") === false) {
                        etc.move("/logout");
                        return false;
                    }
                    else if(String.isNullOrWhitespace(GBL.ACCOUNT.INFO.name) === true || String.isNullOrWhitespace(GBL.ACCOUNT.INFO.id) === true || String.isNullOrWhitespace(GBL.ACCOUNT.INFO.userCode) === true) {
                        etc.move("/logout");
                        return false;
                    }
                    else {
                        console.log("custom.etc.authCheck():::::::", custom.etc.authCheck());
                        custom.etc.authCheck();
                    }

                    // 최초 확인시 측정시 각 장치별 색상을 다시 설정한다.
                    // 한림 성심병원일 경우에만 다시 설정한다.
                    if(GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC" || GBL.ACCOUNT.INFO.id === "zaid.yoon6") {
                        CUSTOM.DEVICE.MONITORING_COLOR.ECG.RESP = "#AD0116";
                        CUSTOM.DEVICE.MONITORING_COLOR.ECG.RESP_FILTER = "invert(85%) sepia(277%) saturate(2960%) hue-rotate(2deg) brightness(105%) contrast(108%)";
                        CUSTOM.DEVICE.MONITORING_COLOR.TEMP.TEMP = "#00FFFF";
                        CUSTOM.DEVICE.MONITORING_COLOR.TEMP.TEMP_FILTER = "invert(70%) sepia(74%) saturate(950%) hue-rotate(101deg) brightness(138%) contrast(214%)";
                        CUSTOM.DEVICE.MONITORING_COLOR.NBP.NBP = "#EEFF00";
                        CUSTOM.DEVICE.MONITORING_COLOR.NBP.NBP_FILTER = "brightness(0)  invert(85%) sepia(81%) saturate(7444%) hue-rotate(349deg) brightness(89%) contrast(102%)";
                    }
                    CUSTOM.CHART.CONFIG[`SPO2`].chartOption.stroke_color = CUSTOM.DEVICE.MONITORING_COLOR.TEMP.TEMP;
                    CUSTOM.CHART.CONFIG[`TEMP`].chartOption.stroke_color = CUSTOM.DEVICE.MONITORING_COLOR.TEMP.TEMP;
                    CUSTOM.CHART.CONFIG[`RESP`].chartOption.stroke_color = CUSTOM.DEVICE.MONITORING_COLOR.ECG.RESP;
                }
                else {
                    etc.move("/logout");
                    return false;
                }
                GBL.SESSION_FIRST_CHECK = true;
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            return true;
        },
        preForOutOfControllerScope: async function(domId = null) {
            console.log("custom process - preForOutOfControllerScope");

            // 슈퍼전역변수 설정, 해당 액션명 설정 처리 후에 다음이 실행되게 처리한다.
            custom.process.getGlobal().then(
                // 아래 영역에 코드 작성(공통부분)
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                function() {
                    // 로딩 이미지 레이어 추가
                    // 이렇게 처리한 이유가 잘 생각 나지 않지만, 유지를 한다.
                    let checkDomId = GBL.DESIGN.PAGE_DIV_NAME;
                    if(domId !== null) {
                        checkDomId = domId;
                    }
                    if($(`${domId}`).length > 0) {
                        let loadingHtml = `
                            <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                                    <img src="/assets/images/theme/default/loading.gif" alt="">    
                                </div>                
                            </div>
                        `;
                        etc.setHtmlParsing($(`${checkDomId}`), loadingHtml, {});
                    }

                    // 디자인에서 직접 선언을 하지 않고, 다른 controller, model, module에서 선언한 이벤트 제거
                    for (let i = 0; i < CUSTOM.EVENT.HTML.length; i++) {
                        $(`${CUSTOM.EVENT.HTML[i]}`).unbind();
                    }

                    // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("monitoring") === -1) {
                    //     CUSTOM.MEASUREMENT_INFO = {
                    //         list: {},
                    //         selected: null
                    //     };
                    //
                    //     if(typeof SOCKET_D3 !== "undefined") {
                    //         SOCKET_D3.CHART.setAllDataInit("subscribe");
                    //     }
                    // }

                    // 소켓 끊기(예외 부분만 설정하고 나머지는 모두 구독 해제)
                    // 연결된 구독 해제
                    // if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("monitoring") !== -1 || GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("login") !== -1 || GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("logout") !== -1) === false) {
                    // 모니터링 부분만 제외하고 모두 구독을 해제 시킨다.
                    if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("monitoring") === -1) {
                        for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
                            if(key.toLowerCase() !== "event" && key.length < 30) {
                                SOCKET_D3.CHART.setDataUnsubscribeForUnit(key);
                            }
                        }
                    }

                    // 로그인일 경우 구독을 끊는다.(어떤 이유인지 모르겠지만, 로그인 페이지로 이동하여 구독이 남는경우가 있다.)
                    else if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("login") !== -1) {
                        SOCKET_D3.CHART.setAllDataInit("all");
                    }




                    // let checkUrl = document.location.origin;
                    // checkUrl = "ward.mobicareconsole.com";
                    // if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1) {
                    //     if(custom.etc.isNurse() === true) {
                    //         if(GBL.ACCOUNT.INFO.wardSimple !== null) {
                    //             if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("fullMonitoring") === -1) {
                    //                 etc.move(`/full-monitoring/select?wardCode=${GBL.ACCOUNT.INFO.wardSimple.wardCode}`);
                    //             }
                    //         }
                    //     }
                    // }
                }
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            );
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        postForOutOfControllerScope: function() {
            console.log("custom process - postForOutOfControllerScope");
            GBL.MODULE.IS_LOADING['popup'] = Seers.Loader.moduleLoad("popup", "index");
        },
        pre: function() {
            console.log("custom process - pre");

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
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }
        },
        post: function() {
            console.log("custom process - post");

            // 아래 영역에 코드 작성(공통부분)
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            //메뉴 변경 시 액션 처리 후 처리되어야 할 것들..
            if(GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true && GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER() == "patient") {
                // 아래 영역에 코드 작성
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
                // 무조건 세션 리프레시는 초기화
                GBL.SESSION_RENEW.INTERVAL.START = false;
                ///////////////////////////////////////////////////////////////////////////////////////////////////////
            }
        },
        reset: function() {
            console.log("custom process - reset");

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            localStorage.clear();
            sessionStorage.clear();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        afterLogin: function(parameters = null) {
            console.log("custom process - afterLogin");

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 반드시 custom/constant.js에 아래 전역변수를 선언해야한다.
            if(parameters !== null) {
                if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                    let socketModuleParameter = null;
                    if(parameters.hasOwnProperty("loginResponse") === true) {
                        if(parameters.loginResponse.hasOwnProperty("apiServerInfoList") === true) {
                            socketModuleParameter = {
                                objList: parameters.loginResponse.apiServerInfoList
                            }
                        }
                    }
                    GBL.MODULE.IS_LOADING['socket'] = Seers.Loader.moduleLoad("socket", "index", socketModuleParameter);
                }
            }

            if(GBL.SESSION_RENEW.IS_USE === true) {
                GBL.SESSION_RENEW.OBJ = setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        afterLogout: function() {
            console.log("custom process - post");

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            if(typeof SOCKET_D3 !== "undefined") {
                SOCKET_D3.CHART.setAllDataInit("all");
            }

            // if(CUSTOM.GATEWAY_REFRESH.IS_USE === true) {
            //     if(CUSTOM.GATEWAY_REFRESH.OBJ !== null) {
            //         etc.intervalUseWorker.end(CUSTOM.GATEWAY_REFRESH.OBJ);
            //     }
            // }

            if(GBL.SESSION_RENEW.IS_USE === true) {
                if(GBL.SESSION_RENEW.INTERVAL.START === true && GBL.SESSION_RENEW.OBJ !== null) {
                    clearTimeout(GBL.SESSION_RENEW.OBJ);
                    GBL.SESSION_RENEW.OBJ = null;
                    GBL.SESSION_RENEW.INTERVAL.START = false;
                }
            }

            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        error: function(data = null) {
            console.log("custom process - post");

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 다르게 처리를 원할 경우 아래 내용을 주석처리 후 추가
            if(GBL.DEBUG.USE === true) {
                // 서버 재시작이라고 간주함(이럴때만 이렇게 표시되는것으로 판단됨)
                console.log("data::::::::::::", data);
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
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        },
        sessionStorageInit: function() {
            console.log("custom process - sessionStorageInit");

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 새로고침을 하면 기존 session 스토리지 값을 모두 초기화한다.
            // 특정 항목을 남기려면, 아래 내용을 주석 처리하고, 새 코드를 작성한다.
            sessionStorage.clear();
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        }
    },
    etc: {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        workerChart: {
            run: function(worker, callback, data) { // data, 소켓에서 받은 데이타를 보낸다, 그 이후에서 모든 처리를 하고, 챠트에 그릴 데이타/측정코드만 넘긴다.

                worker.postMessage( data );    // 워커에 메시지를 보낸다.
                worker.onmessage = function( e ) {
                    // e.data
                    // console.log("e.data::::::::::::", e.data);
                    // console.log("callback:::::::::::", callback);
                    callback(e.data);
                };
                return;

            }
        },
        runSubscribe: function(measurementCode) {
            setTimeout(function() {
                if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
                    if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
                        SOCKET_D3.CHART.setDataInit(measurementCode);
                        if(url.getNowAction() == "select") {
                            GBL.CONSTANTS.get(`SOCKET_CONST`).FUNCTION.CALLBACK.stompForSubscribe(GBL.CONSTANTS.get(`SOCKET_CONST`).STOMP.DATA_TYPE.NORMAL, measurementCode);
                        }
                        else {
                            GBL.CONSTANTS.get(`SOCKET_CONST`).FUNCTION.CALLBACK.stompForSubscribe(GBL.CONSTANTS.get(`SOCKET_CONST`).STOMP.DATA_TYPE.SIMPLE, measurementCode);
                        }
                        // 디바이스 연결 처리
                        $(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).each(function(index, item){
                            if($(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== null && $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== undefined) {
                                SOCKET_D3.DEVICE.deviceConnect($(item), $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device"));
                            }
                        });
                    }
                    else {
                        setTimeout(function() {
                            custom.etc.runSubscribe(measurementCode)
                        }, 100);
                    }
                }
                else {
                    setTimeout(function() {
                        custom.etc.runSubscribe(measurementCode)
                    }, 100);
                }
            }, 100);
        },
        runUnsubscribe: function() {
            for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
                if(key !== "event" && key !== "consultEvent" && key.length < 30 && key !== "emergencyTransport") {
                    SOCKET_D3.CHART.setDataUnsubscribeForUnit(key);
                }
            }
            return null;
        },
        genderParsing: function(gender) {
            if (gender !== null) {
                if (gender === 1 || gender === "1" || gender === "M") {
                    if (GBL.ACCOUNT.INFO.organizationCode =="SEERS"){
                        return "M"
                    }
                    else {
                        return "남자"
                    }
                }
                else if (gender === 2 || gender === "2" || gender === "F") {
                    if (GBL.ACCOUNT.INFO.organizationCode =="SEERS"){
                        return "F"
                    }
                    else {
                        return "여자"
                    }
                }
                else {
                    return "-"
                }
            }
            return "-";
        },
        isNurse: function() {
            if(GBL.ACCOUNT.IS_AUTH() === true) {
                if(GBL.ACCOUNT.INFO.hasOwnProperty("wardSimple") === true) {
                    if(GBL.ACCOUNT.INFO.wardSimple !== null) {
                        return true;
                    }
                }
            }
            return false;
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
        authCheck: function() {
            let passingParams = {
                pageNumber: 1,
                count: 5
            }
            let response = custom.request.api("/Manager/SelectGatewayInfoPage", passingParams);
            return response;
        },
        customAlertForError: function(msg, okCallback = null) {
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
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        },





        getFunctionEnvironment: function() {
            let result = {
                useMessage: true,
                useHis: true,
                useSpo2Graph: true,
                useAutoLogin: false,
                useAdminWard: false,
                useReport: true,
                usePvc: true
            }
            if(location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1) {
                result.useMessage = false;
                result.useHis = false;
                result.useSpo2Graph = false;
            }
            if(GBL.ACCOUNT.INFO !== null) {
                if(GBL.ACCOUNT.INFO.organizationCode === "GH_CAUHS") {
                    result.useMessage = false;
                    result.useHis = false;
                    result.useSpo2Graph = false;
                    result.useAdminWard = true;
                }
                // if(GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
                //     result.useReport = true;
                // }
                if([`SEOUL_SCHM`, `CHEONAN_SCHM`].indexOf(GBL.ACCOUNT.INFO.organizationCode) !== -1 || GBL.ACCOUNT.INFO.id === "zaid.yoon6") {
                    result.usePvc = false;
                }
            }
            return result;
        },
        decimalToHexadecimal : function(value, notation = 16) {
            let number = (`000${value.toString(notation)}`).slice(-5);
            return `${number.slice(0,1).toUpperCase()}:${number.slice(1,3).toUpperCase()}:${number.slice(-2).toUpperCase()}`;
        },
        getMacaddress : function(type = CUSTOM.DEVICE.TYPE.CODE.ECG, value) {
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
        },
        showGateway: function() {
            let gatewayShowId = ["zaid", "franklin"];
            let showGateway = function() {
                for(let i = 0; i < gatewayShowId.length; i++) {
                    if(GBL.ACCOUNT.INFO.id.indexOf(gatewayShowId[i]) !== -1) {
                        return true;
                    }
                }
                return false;
            }
            if(GBL.ACCOUNT.INFO.isZaid === true || (showGateway() && GBL.ACCOUNT.INFO.organizationCode === "SEERS")) {
                if(showGateway() && GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
                    $('#contentsBySubMenuGateway').show();
                    $('#btn_new_firmware').show();
                }
            }
        },
        setChangeEcgChartColor: function(measurement, color = "#FFFFFF") {
            if(typeof CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode] !== "undefined") {
                CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode].stroke_color = color;
                if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode] !== "undefined") {
                    CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode].stroke_color = color;
                }
            }
        },
        getEmergency: function(measurement, type) {
            if(type === "red") {
                if(measurement.emergencyInfo.red === true) {
                    // if(typeof CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode] !== "undefined") {
                    //     CUSTOM.CHART.CONFIG['ECG'].chartObject[measurement.measurementCode].stroke_color = "#ffffff";
                    //     if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode] !== "undefined") {
                    //         CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurement.measurementCode].stroke_color = "#ffffff";
                    //     }
                    // }
                    // custom.etc.setChangeEcgChartColor(measurement);
                    return "active";
                }
            }
            else if(type === "yellow") {
                if(measurement.emergencyInfo.yellowEws === true || measurement.emergencyInfo.yellowHr === true || measurement.emergencyInfo.yellowResp === true || measurement.emergencyInfo.yellowSpo2 === true || measurement.emergencyInfo.yellowTemp === true) {
                    return "yellow";
                }
            }
            else if(type === "blue") {
                if(measurement.emergencyInfo.blueEws === true || measurement.emergencyInfo.blueHr === true || measurement.emergencyInfo.blueResp === true || measurement.emergencyInfo.blueSpo2 === true || measurement.emergencyInfo.blueTemp === true) {
                    return "blue";
                }
            }
            else {
                if(type.indexOf("yellow") !== -1 && measurement.emergencyInfo[type] !== undefined && measurement.emergencyInfo[type] === true) {
                    return "sub_active";
                }
                if(type.indexOf("blue") !== -1 && measurement.emergencyInfo[type] !== undefined && measurement.emergencyInfo[type] === true) {
                    return "sub_active_blue";
                }
            }
        },
        measurementResponse: function(keyValue) {
            if(CUSTOM.MEASUREMENT.RESPONSE.TITLE.hasOwnProperty(keyValue) === true) {
                return CUSTOM.MEASUREMENT.RESPONSE.TITLE[keyValue]
            }
            return "-";
        },



        parsingForNbp: function(obj, val = "120/80") {
            let _t = val.split("/");
            // obj.css("margin-top", "-3px");
            // obj.css("font-size", "20px");
            obj.html(`<p style="margin-top: -3px; font-size: 20px;">${_t[0]}<p style="font-size: 20px; margin-top: -8px;">/${_t[1]}</p></p>`);
        },

        getDashboardDesignTheme: function() {
            let params = String.getUrlParam(location.search);
            if(params !== null) {
                if(params.hasOwnProperty("theme") === true) {
                    if(String.isNullOrWhitespace(params.theme) !== true) {
                        return params.theme;
                    }
                }
            }
            if(GBL.ACCOUNT.INFO.organizationCode === "SEERS" && document.location.search.indexOf("wardCode") === -1) {
                // 로컬개발시에는 자유롭게 바꿔서 처리
                if(location.hostname.indexOf("127.0.0.1") !== -1 || location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1) {
                    return GBL.DESIGN.THEME;
                }
                return "khospital";
            }
            return GBL.DESIGN.THEME;
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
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
                console.log(aaaaaa);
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
            serverError: function(data) {
                console.log("data::::::::", data);
                // 전역으로 사용하기 위해서는 아래 내용을 추가하여 사용한다.
                //////////////////////////////////////////////////////////////////////////////////
                let reStart = function() {
                    setTimeout(function() {
                        // location.reload();
                    }, 5000);
                }
                let modalId = "customAlert"
                let initParameter = {
                    msg: `알수 없는 오류가 발생하였습니다. 잠시후 재시작 됩니다.`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    modalEventCallback: [
                        {
                            name: reStart,
                            params: [null]
                        }
                    ],
                    button: {
                        ok: {
                            isUse: true,
                        },
                        del: {
                            isUse: false
                        },
                        cancel: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                //////////////////////////////////////////////////////////////////////////////////
            }
        },

        // etcParams = {isFormData: false} // 계속 추가됨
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
                    // ajax success 에서의 에러 처리
                    console.log("=============errorFunction============");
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
                    if(data.hasOwnProperty("error") === true) {
                        // 로그인 화면으로 이동..
                        if(data.error == GBL.API.RESPONSE.CODE.SESSION_CLOSED) {
                            // alert(log);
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
                                console.log("error1::::::::::::::::");
                                custom.process.error(data);
                            }
                        }
                        if(GBL.SITE_MENU.CHOICE_CONTROLLER != "login") {
                            sessionStorage.setItem("error", JSON.stringify(data));
                            console.log("error2::::::::::::::::");
                            custom.process.error(data);
                            // Seers.Loader.directControllerLoad("error", "viewForErrorPage");
                        }
                        else {
                            // let msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.GET_MESSAGE(data.message);
                            // Seers.Loader.moduleLoad("alert", "index", {msg: msg, id: "alert"});
                            let modalId = "customAlertForLogin";
                            let okCallback = [];
                            if(onSuccessParams.hasOwnProperty("formId") === true) {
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
                                msg: GBL.ACCOUNT.CHECK.LOGIN_FAIL.GET_MESSAGE(data.message),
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

                    // ajax error 에서의 에러 처리
                    else {
                        try {
                            if(runHttpStatusErrorFunction(error.status, data) === false) {
                                return false;
                            }
                        }
                        catch(e) {
                            console.log("data.code::::::::::::", data.code);
                            console.log("error3::::::::::::::::");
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
                    params.append('requestUserCode', parameter.requestUserCode);
                    if(parameter.hasOwnProperty("organizationCode") === true) {
                        params.append('organizationCode', parameter.organizationCode);
                    }
                    /*params.append('fwVersion', parameter.fwVersion);
                    params.append('checkSum', parameter.checkSum);
                    params.append('level', parameter.level);
                    params.append('etc', parameter.etc);
                    params.append('file', parameter.file);
                    params.append('fileName', parameter.fileName);*/
                    // for (const [key, value] of parameter.entries()) {
                    //     params.append(key, value);
                    // }
                    for(let key in parameter) {
                        if(key !== "requestUserCode" && key !== "organizationCode") {
                            params.append(key, parameter[key]);
                        }
                    }
                    for (const [key, value] of Object.entries(defaultParams)) {
                        if(key !== "requestUserCode" && key !== "organizationCode") {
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
            let fakeAsyncFunction = async function() {
                onSuccessFunc(Object.assign({}, {result: true}, FAKE_API_JSON[url]), parameter, onSuccessParams);
                return true;
            }

            if(onSuccessFunc !== null) {
                fakeAsyncFunction();
            }
            else {
                return Object.assign({}, {result: true}, FAKE_API_JSON[url]);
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
        // 아래 영역에 코드 작성(수정이 필요할 경우 수정하여 처리)
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        let successSessionRenew = function(response) {
            if(response.result === true) {
                CookieHelper.set('userAccount', CookieHelper.get('userAccount'), null);
                // console.log("set token0:::::::::::::::", response.accessToken);
                CookieHelper.set('accessToken', response.accessToken, null);
                // console.log("set token1:::::::::::::::", CookieHelper.get('accessToken'));
                GBL.ACCOUNT.TOKEN = response.accessToken;
                GBL.SESSION_RENEW.INTERVAL.START = true;
                setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
            }
        }
        // 새창을 띄워서 리뉴를 하기 시작하면, 본창과 새창의 토큰값이 달라지게 된다.
        // 그래서 쿠키값을 다시 확인하여 세팅해준다.
        GBL.ACCOUNT.TOKEN = CookieHelper.get('accessToken');
        // console.log("now - ", Date.getNow());
        // console.log("set token2:::::::::::::::", CookieHelper.get('accessToken'));
        custom.request.api(GBL.API.URL.ACCOUNT.UTIL.SESSION_RENEW, {}, successSessionRenew);
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
}