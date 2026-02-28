"use strict";

const promise = async() => {

    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);
    const {EVENT: DASHBOARD_EVENT} = await import(`/js/custom/constant/event/dashboard.js${ver_string}`);
    const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
    const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);
    const {EXAMPLE: FALL_BED_ACTION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-action.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const ignoreAuthAction = [];
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/full-monitoring.js${ver_string}${String.generateRandom(6)}`);
    const {CONST: MONITORING_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/review.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_REVIEW': MONITORING_LANGUAGE}, true);
    GBL.CONSTANTS.set(`LANGUAGE`, {'FULL_MONITORING': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const pre = async function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = async function() {
                // if(typeof CUSTOM.MODULE['socket'] === "undefined" || CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                //     GBL.MODULE.IS_LOADING['socket'] = Seers.Loader.moduleLoad("socket", "index");
                //     // 소켓 연결을 최종적으로 연결됐는지 확인(async/await로 파악 불가, 라이브러리 마지막에서 callback 함수로 처리를 했음)
                //     const socketConnectedCheck = function() {
                //         if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null || (CUSTOM.MODULE['socket'].STOMP.CLIENT !== null && CUSTOM.MODULE['socket'].STOMP.CLIENT['DATA_01'].isConnected === false)) {
                //             setTimeout(function() {
                //                 socketConnectedCheck();
                //             }, 100);
                //         }
                //         else {
                //             resolve(true);
                //         }
                //     }
                //     socketConnectedCheck();
                // }
                // else {
                //     resolve(true);
                // }
                resolve(true);
            }
            let options = {
                files: [
                    `/js/util/d3/library/d3-5.1.16.js`,
                    `/js/util/d3/library/d3.selection-1.0.0.js`,
                    `/js/util/d3/custom/d3.js${ver_string}`,
                    `/js/util/socketD3/socketD3.js${ver_string}`,
                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                    ...custom.etc.getStyle()
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const preAction = async function() {
        return new Promise(function(resolve, reject) {
            $(`${GBL.DESIGN.MAIN_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.layout, {SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST, loading: htmlForUnit.loading});
            resolve(true);
        });
    }
    /**
     * 해당 메뉴에서 사용되는 전역변수 설정 함수
     * @description 해당 메뉴에서 사용되는 전역변수 설정 함수를 설정한다.
     *              설정된 변수는 메뉴의 이동시에 모두 초기화 된다.
     * @returns {void}
     */
    const _dataInit = async function(params, force = false) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        // 새로고침 하지 않는 이상 데이타는 변하지 않는다고 가정한다.
        // let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT();
        // if (_r.result === true) {
        //     // 기본 데이타 설정
        //     if (_r.measurementInfoSimpleList !== null) {
        //         for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
        //             SOCKET_MEASUREMENT_UTIL.GET_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j], DEVICE_CONST);
        //         }
        //     }
        // }
        // if(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD_DYNAMIC === true) {
        let _r = null;
        if (GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`) === null || force === true) {
            _r = DASHBOARD_UTIL.SYNC_GET_DISPLAY_LIST(true, params.wardCode); // 임시로 자동형 타입 추가
            if (_r === null) {
                // 등록된 대시보드가 없을 경우 창을 닫는다.
                custom.etc.customAlertForError(`${LANGUAGE.MESSAGE.NOT_SETTED}`, [
                    {
                        name: etc.windowClose,
                        params: [null]
                    }
                ]);
            }
            for (let j = 0; j < _r.length; j++) {
                let _m = _r[j].sickBedDatas;
                _r[j].monitoringMeasurements = 0;
                if (_m !== null) {
                    for (let i = 0; i < _m.length; i++) {
                        _m[i].measurement = null;
                        if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                            _r[j].monitoringMeasurements++;
                            _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                        }
                    }
                }
            }
            GBL.CONSTANTS.set(`FULL-MONITORING.all-dashboard-datas`, _r, true);
        }
        // 최초 중앙모니터 목록 표시
        $(`.header-dashboard-detail .numbering-list`).html(``);
        etc.setHtmlParsing($(`.header-dashboard-detail .numbering-list`), html.dataTableForDashboard, {datas: _r, choiceDashboard: GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`)});
        _setAddEvent();
        _runDataRendering();
    }
    const _setAddEvent = async function(contentName = null) {
        if(contentName === null) {
            CUSTOM.EVENT.HTML.push(`.logo`);
            $(`.logo`).off(`click`).click(function(e) {
                etc.stopBubbling(e);
                etc.windowFullScreen(`#app`);
            });

            CUSTOM.EVENT.HTML.push(`.header-dashboard-detail .numbering-list .dashboard-item`);
            $(`.header-dashboard-detail .numbering-list .dashboard-item`).css(`cursor`, `pointer`);
            $(`.header-dashboard-detail .numbering-list .dashboard-item`).off(`click`).click(function(e) {
                const _t = String.getUrlParam(location.search);
                const wardCode = _t.hasOwnProperty(`wardCode`) === true ? _t.wardCode : null;
                etc.stopBubbling(e);
                $(this).siblings().removeClass(`selected`);
                $(this).addClass(`selected`);
                history.pushState({}, `seers`, `${GBL.MANAGER_PREFIX}/full-monitoring/select?displayCode=${$(this).attr(`data-display-code`)}&wardCode=${wardCode}`);
                $("#monitoringListView").html(htmlForUnit.loading);
                // custom.etc.runUnsubscribe();
                // 리드 선택이 있어서, 리드 등록이 있는 측정은 그냥 모두 끊는다.
                // worker-chart에서 parementMeasurementCode로 데이타 처리를 하는데, runUnsubscribe 이 일괄 함수에서는
                // 부모 코드를 찾기 어려워, 현재 표시되고 있는 모니터에 등록된 모든 측정을 임의로 다 끊는다.
                const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
                const _r = GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`);
                for (let j = 0; j < _r.length; j++) {
                    if (_r[j].displayCode === GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`)) {
                        let _m = _r[j].sickBedDatas;
                        if (_m !== null) {
                            for (let i = 0; i < _m.length; i++) {
                                if (_m[i].measurement !== null) {
                                    _s.runUnsubscribe(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${_m[i].measurement.measurementCode}`, {measurementCode: _m[i].measurement.measurementCode});
                                    // SOCKET_D3.CHART.setDataUnsubscribeForUnit(_m[i].measurement.measurementCode, _m[i].measurement.measurementCode);
                                    if (_m[i].measurement.measurementInfoLeadSimpleList !== null) {
                                        for (let k = 0; k < _m[i].measurement.measurementInfoLeadSimpleList.length; k++) {
                                            // SOCKET_D3.CHART.setDataUnsubscribeForUnit(_m[i].measurement.measurementInfoLeadSimpleList[k].measurementCode, _m[i].measurement.measurementCode);
                                            _s.runUnsubscribe(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${_m[i].measurement.measurementInfoLeadSimpleList[k].measurementCode}`, {measurementCode: _m[i].measurement.measurementCode});
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
                GBL.CONSTANTS.set(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`, $(this).attr(`data-display-code`), true);
                _runDataRendering();
            });


            // CUSTOM.EVENT.HTML.push(`.music-go`);
            // $(`.music-go`).off(`click`).click(function (e) {
            //     etc.stopBubbling(e);
            //
            //     // let testAlert = function() {
            //     //     alert("sound on");
            //     // }
            //     // let testAlert2 = function() {
            //     //
            //     // }
            //     // etc.soundBeep4(3, 4, testAlert);
            //     // setTimeout(function() {
            //     //     etc.soundBeep4(3, 4, testAlert2);
            //     // }, 5000)
            //     // alert("1111");
            //
            //     // etc.soundBeepUrlSet();
            // });

            // CUSTOM.EVENT.HTML.push(`.music-go-trigger`);
            // $(`.music-go-trigger`).off(`click`).click(function (e) {
            //     etc.stopBubbling(e);
            //
            //     // let testAlert = function() {
            //     //     alert("sound on");
            //     // }
            //     // let testAlert2 = function() {
            //     //
            //     // }
            //     // etc.soundBeep4(3, 4, testAlert);
            //     // setTimeout(function() {
            //     //     etc.soundBeep4(3, 4, testAlert2);
            //     // }, 5000)
            //     // alert("1111");
            //     etc.soundBeep5();
            // });


            // setInterval(function() {
            //     etc.soundBeepPlay();
            // }, 3000);

            BEEP_MULTI_UTIL.INIT_ICON();
            BEEP_MULTI_UTIL.INIT_VOLUME_BAR();
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.CHECK_ARRHYTHMIA.IS_CUSTOM === true) {
                BEEP_MULTI_UTIL.INIT(null, 3 * 1000, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.CHECK_ARRHYTHMIA.VALUE);
            }
            else {
                BEEP_MULTI_UTIL.INIT();
            }
            BEEP_MULTI_EVENT.INIT();
            // BEEP_UTIL.PLAY();

            $(window).resize( function() {
                setTimeout(function() {
                    DASHBOARD_UTIL.ECG_CHART_SIZE_CHANGE_NEW();
                }, 100);
            });
        }
    };

    const select = function(params = null, force = false) {
        // 모든 구독 제거
        custom.etc.runUnsubscribe();
        if (params === null || params.hasOwnProperty(`displayCode`) === false) {
            params = params === null ? {} : params;
            const _r = DASHBOARD_UTIL.SYNC_GET_DISPLAY_LIST(false);
            if (_r.length <= 0) {
                custom.etc.customAlertForError(_language.FULL_MONITORING.MESSAGE.NOT_SETTED, [
                    {
                        name: etc.windowClose,
                        params: [null]
                    }
                ]);
            }
            params.displayCode = _r[0].displayCode;
        }
        // 소켓 연결 확인후 처리 시작
        // 소켓인 init 에서 연결하는것으로 처리
        // SOCKET_MEASUREMENT_UTIL.RUN_CONNECT_STREAM(_dataInit, [params]);
        setTimeout(function() {
            _dataInit(params, force);
            GBL.CONSTANTS.set(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`, params.displayCode, true);
        }, 100);

        // 데이타 조회 순서
        // 모든 대시보드 조회, 무조건 측정중인 모든 데이타 조회
    }
    const reloadForSetTimeoutSelect = function() {
        select(String.getUrlParam(location.search), true);
        setTimeout(function() {
            reloadForSetTimeoutSelect();
        }, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD.RELOAD.TIME);
    }
    const reloadForSelect = function() {
        _toastForReload();
        setTimeout(function() {
            select(String.getUrlParam(location.search), true);
        }, 2000);
    }
    const reloadForSelectOnCheck = async function(streamMessage = null) {
        const {CONST: BASE_DASHBOARD_CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
        let _i = null;
        const _t = String.getUrlParam(location.search);
        const wardCode = _t.hasOwnProperty(`wardCode`) === true ? _t.wardCode : null;
        if (streamMessage !== null) {
            _i = await BASE_DASHBOARD_CONST.UTIL.SYNC_GET_DISPLAY_INFO(streamMessage.sickBedDisplayCodeList[0].displayCode);
            if (_i !== null && _i.displayInfo.organizationCode === GBL.ACCOUNT.INFO.organizationCode && _i.displayInfo.wardCode === wardCode) {
                _toastForReload();
                setTimeout(function() {
                    select(_t, true);
                }, 2500);
            }
        }
    }
    const _runDataRendering = function() {
        DASHBOARD_UTIL.FOCUS_CLOSE();
        DASHBOARD_UTIL.MONITORING_RENDERING(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`), html.dataTable);
        // custom.etc._arrhythmiaCreate(`THYNC_2502100921_1638`, 2000, {type: `Pause`, level: 1});
        // setTimeout(function() {
        //     EMERGENCY_EXAMPLE.RUN([`THYNC_2512101458_176I`], `yellow`); // , THYNC_2410171406_9873
        //     // custom.etc._arrhythmiaCreate(`SEERS_2411220853_75UA`, 2000, {type: `Afib`, level: 3});
        //     // setTimeout(function() {
        //     //     FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2410171406_9873`, `warning`); // , THYNC_2410171406_9873
        //     // }, 7000);
        //     // setTimeout(function() {
        //     //     EMERGENCY_EXAMPLE.RUN([`THYNC_2502100921_1638`], `yellow`); // , THYNC_2410171406_9873
        //     //     setTimeout(function() {
        //     //         EMERGENCY_EXAMPLE.RUN([`THYNC_2502100921_1638`], `yellow-off`); // , THYNC_2410171406_9873
        //     //     }, 15000);
        //     // }, 2000);
        // }, 2000);
        // custom.etc._arrhythmiaCreate(`THYNC_2410171406_9873`, 2000, {type: `Pause`, level: 1});
        // _setAddEvent(`datas`);
        // 테스트 코드s
        // custom.etc._arrhythmiaCreate(`THYNC_2506041645_9335`, 2000, {type: `Pause`, level: 1});

        // 부정맥 > 낙상 > 수치이탈
        // setTimeout(function() {
        //     EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `red`, {type: `Pause`, level: 1}); //SEERS_2305031019_922P, SEERS_2305031019_724Q
        //     setTimeout(function() {
        //         FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2506041645_9335`, `dangerous`); // , THYNC_2410171406_9873
        //         setTimeout(function() {
        //             EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `yellow`);
        //             setTimeout(function() {
        //                 EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `yellow-off`)
        //                 setTimeout(function() {
        //                     FALL_BED_ACTION_EXAMPLE.DEACTIVATE_RUN(`THYNC_2506041645_9335`);
        //                 }, 6000);
        //             }, 6000);
        //         }, 6000);
        //     }, 6000);
        // }, 3000);

        // 낙상 > 수치이탈 > 부정맥
        // setTimeout(function() {
        //     FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2506041645_9335`, `dangerous`);
        //     setTimeout(function() {
        //         EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `yellow`);
        //         EMERGENCY_EXAMPLE.RUN([`THYNC_2506041646_2525`], `yellow`);
        //         setTimeout(function() {
        //             EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `red`, {type: `Pause`, level: 1});
        //             setTimeout(function() {
        //                 EMERGENCY_EXAMPLE.RUN([`THYNC_2506041645_9335`], `yellow-off`)
        //                 setTimeout(function() {
        //                     FALL_BED_ACTION_EXAMPLE.DEACTIVATE_RUN(`THYNC_2506041645_9335`);
        //
        //                 }, 6000);
        //             }, 6000);
        //         }, 6000);
        //     }, 6000);
        // }, 3000);

        // 낙상 > 수치이탈 2개 > 부정맥
        // setTimeout(function() {
        //     FALL_BED_ACTION_EXAMPLE.RUN(`cnuh_pi_2506200835_78YU`, `dangerous`);
        //     setTimeout(function() {
        //         EMERGENCY_EXAMPLE.RUN([`cnuh_pi_2506200835_78YU`], `yellow`);
        //         setTimeout(function() {
        //             EMERGENCY_EXAMPLE.RUN([`cnuh_pi_2506200835_78YU`], `red`, {type: `Pause`, level: 1});
        //             setTimeout(function() {
        //                 EMERGENCY_EXAMPLE.RUN([`cnuh_pi_2506200835_78YU`], `yellow-off`)
        //                 setTimeout(function() {
        //                     FALL_BED_ACTION_EXAMPLE.DEACTIVATE_RUN(`cnuh_pi_2506200835_78YU`);
        //
        //                 }, 6000);
        //             }, 6000);
        //         }, 6000);
        //     }, 6000);
        // }, 3000);

        // setTimeout(function() {
        //     EMERGENCY_EXAMPLE.RUN([`THYNC_2410171406_9873`], `lead-off`);
        // }, 30000);

        // Array.prototype.random = function() {
        //     return this[Math.floor(Math.random() * this.length)];
        // };
        // setInterval(function() {
        //     // Seers.Loader.moduleLoad("socket-for-blood-pressure", "index", {
        //     //     measurementCode: `charmcare_2511102231_BLUP`,
        //     //     bioSignalData: {
        //     //         bloodPressureSimple: {
        //     //             dateTime: new Date().toString('yyyy.MM.dd HH:mm:ss'),
        //     //             bloodPressureType: 1,
        //     //             pulse: [130, 80, 150, 90].random(),
        //     //             systolic: [180, 81, 170, 91].random(),
        //     //             diastolic: [110, 61, 120, 81].random(),
        //     //         }
        //     //     },
        //     // });
        //     EMERGENCY_EXAMPLE.RUN([`SEERS_2601141150_VI52`], `yellow`);
        // }, 3000);

        // 대시보드 최초 on 처리
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD.INIT_SOUND_ON === true) {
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
    }
    const _toastForReload = function() {
        custom.etc.customToastForColor(_language.FULL_MONITORING.MESSAGE.CHANGE_REFRESH, `bgBlue`);
    }

    // 대시보드 일정시간마다 새로고침 처리
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD.RELOAD.USE === true) {
        setTimeout(function() {
            reloadForSetTimeoutSelect();
        }, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD.RELOAD.TIME);
    }

    return {
        ignoreAuthAction: ignoreAuthAction,
        pre: pre,
        preAction: preAction,
        select: select,
        reloadForSelect: reloadForSelect,
        reloadForSelectOnCheck: reloadForSelectOnCheck
    };
};

export { promise }