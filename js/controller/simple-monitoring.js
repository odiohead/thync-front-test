"use strict";

const promise = async() => {

    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);
    const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/simple-monitoring.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const ignoreAuthAction = [];
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/full-monitoring.js${ver_string}${String.generateRandom(6)}`);
    const {CONST: MONITORING_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/review.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_REVIEW': MONITORING_LANGUAGE}, true);
    GBL.CONSTANTS.set(`LANGUAGE`, {'FULL_MONITORING': LANGUAGE}, true);

    const SELECT = {
        WARD_CODE: null,
        MEASUREMENTS: [],
        BED_FALL_UI_INFO: {
            width: {
                name: 86,
                ews: 74
            },
            title: {
                ews: ``
            }
        }
    }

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
                    `/js/util/socketD3/socketD3.js${ver_string}`,
                    `/js/util/jquery/jquery-ui.css${ver_string}`,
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
            _setAddEvent();
            resolve(true);
        });
    }
    const _setMeasurementPerWard = function(wardCode) {
        let _b = null;
        let _m = null;
        for (let i = 0; i < GBL.CONSTANTS.get(`GLOBAL.ALL_BED_DATAS`).length; i++) {
            _b = GBL.CONSTANTS.get(`GLOBAL.ALL_BED_DATAS`)[i];
            if (wardCode === _b.wardCode) {
                _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_b.sickBedCode}`)}`);
                if (_m === null) {
                    _m = {
                        measurementCode: null,
                        parentMeasurementCode: null,
                        sickRoom: _b.sickRoom,
                        sickBed: _b.sickBed
                    }
                }
                SELECT.MEASUREMENTS.push(_m);
            }
        }
    }
    /**
     * 해당 메뉴에서 사용되는 전역변수 설정 함수
     * @description 해당 메뉴에서 사용되는 전역변수 설정 함수를 설정한다.
     *              설정된 변수는 메뉴의 이동시에 모두 초기화 된다.
     * @returns {void}
     */
    const _dataInit = async function() {
        _setMeasurementPerWard(SELECT.WARD_CODE);
        _runDataRendering();
    }
    const _setAddEvent = async function(contentName = null) {
        if(contentName === null) {
            CUSTOM.EVENT.HTML.push(`.logo`);
            $(`.logo`).off(`click`).click(function(e) {
                etc.stopBubbling(e);
                etc.windowFullScreen(`#app`);
            });

            CUSTOM.EVENT.HTML.push(`.check-search-type`);
            $(`.check-search-type`).off(`click`).click(function(e) {
                if ($(this).val() === `all`) {
                    $(`.measurementIng`).show();
                    $(`.measurementNoData`).show();
                    // $(`.header-dashboard-detail .right .sub-right`).show();
                }
                else {
                    $(`.measurementIng`).hide();
                    $(`.measurementNoData`).hide();
                    // $(`.header-dashboard-detail .right .sub-right`).hide();
                    if ($(this).val() === `ing`) {
                        $(`.measurementIng`).show();
                    }
                    if ($(this).val() === `empty`) {
                        $(`.measurementNoData`).show();
                    }
                }
            });

            $(window).resize( function() {
                setTimeout(function() {
                    DASHBOARD_UTIL.ECG_CHART_SIZE_CHANGE_NEW();
                }, 100);
            });
        }
        else if (contentName === `datas`) {
            $(`#spare-bed`).text($(`.measurementNoData`).length);
            $(`#monitoring-bed`).text($(`.measurementIng`).length);

            MONITORING_INDEX_EVENT.PAUSE();
            MONITORING_INDEX_EVENT.PAUSE_CHECK();
        }
    };

    const select = function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true) {
            SELECT.WARD_CODE = params.wardCode;
        }
        else {
            SELECT.WARD_CODE = GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`)[0].wardCode;
        }

        // 모든 구독 제거
        custom.etc.runUnsubscribe();
        // 소켓 연결 확인후 처리 시작
        // 소켓인 init 에서 연결하는것으로 처리
        // SOCKET_MEASUREMENT_UTIL.RUN_CONNECT_STREAM(_dataInit, [params]);
        setTimeout(function() {
            _dataInit();
        }, 100);

        // 데이타 조회 순서
        // 모든 대시보드 조회, 무조건 측정중인 모든 데이타 조회
    }
    const _runDataRendering = function() {
        // 낙상 사용에 따른 이름/ews 영역 길이 부분 변경
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.TYPE === `SHORT`) {
                SELECT.BED_FALL_UI_INFO = {
                    width: {
                        name: 128,
                        ews: 32
                    },
                    title: {
                        ews: ` style="display: none"`
                    }
                }

            }
            else {
                SELECT.BED_FALL_UI_INFO = {
                    width: {
                        name: 60,
                        ews: 100
                    },
                    title: {
                        ews: ``
                    }
                }
            }
        }


        $("#monitoringListView .patient-card-list").html("");
        etc.setHtmlParsing($("#monitoringListView .patient-card-list"), html.dataTableForCard, {
            datas: SELECT.MEASUREMENTS,
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
            dataInfo: SELECT.BED_FALL_UI_INFO
        });

        _setAddEvent(`datas`);
    }

    return {
        ignoreAuthAction: ignoreAuthAction,
        pre: pre,
        preAction: preAction,
        select: select
    };
};

export { promise }