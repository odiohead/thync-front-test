"use strict";

const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: FALL_BED_CONST} = await import(`/js/module/fall-bed/constant.js${ver_string}`);
const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
export const UTIL = {
    _ACTIVATE: async function(measurementCode) {
        const {EVENT: MONITORING_EMERGENCY_EVENT} = await import(`/js/custom/constant/event/monitoring/emergency.js${ver_string}`);
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        // 해제 버튼 노출
        // 모니터링 상세
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            $(`#div${measurementCode} .vital-toolBar .time-status .button-alarm-check`).hide();
            $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status-div`).show();
            $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status`).text(_m.fallBedInfo.happenedDatetime);
            $(`#div${measurementCode} .vital-toolBar .time-status`).show();
            MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF();
        }

        // 대시보드 > 목록
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            $(`#div${measurementCode}`).addClass(`alarm-on`);
            $(`#div${measurementCode} .thync-measurement-info`).addClass(`alarm`);
            if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                $(`#div${measurementCode} .contents-by-alarm`).css(`display`, `flex`);
                $(`#div${measurementCode} .contents-by-pause`).hide();
                $(`#div${measurementCode} .patient-detail-monitoring .alarm-title .img`).hide();
            }
            $(`#div${measurementCode} .patient-detail-monitoring .button-emergency`).css(`display`, `flex`);
            MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF(`#div${measurementCode} .patient-detail-monitoring .button-emergency`);

            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).length > 0) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-alarm`).css(`display`, `flex`);

                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-alarm .arrhythmia-time-status`).text(_m.fallBedInfo.happenedDatetime);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).hide();
                }
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).addClass(`alarm-on`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).addClass(`alarm`);


                MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .button-emergency`, measurementCode);
            }
        }
    },

    PARAM_ACTIVATE: async function(measurementCode) {
        UTIL._ACTIVATE(measurementCode);
    },
    
    // 경보 발생 처리
    WARNING_RUN: function(measurementCode = null) {
        let _m = null;

        // 모니터링 목록
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {

        }
        // 모니터링 상세
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            // 현재 낙상이 발생했는지 확인
            _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
            if (_m.fallBedInfo.happened === true) {
                // 낙상 모듈 호출
                Seers.Loader.moduleLoad("fall-bed", "index", {
                    type: `change-class`,
                    selector: `.thync-measurement-monitor`,
                    measurementCode: measurementCode,
                    fallBed: {
                        className: FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING
                    },
                    // callback: UTIL._ACTIVATE
                });
            }
        }
        // 대시보드 > 목록 > 상세
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                // 현재 낙상이 발생했는지 확인
                _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
                if (_m.fallBedInfo.happened === true) {
                    // 낙상 모듈 호출
                    Seers.Loader.moduleLoad("fall-bed", "index", {
                        type: `change-class`,
                        selector: `.thync-measurement-monitor-for-focus`,
                        measurementCode: measurementCode,
                        fallBed: {
                            className: FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING
                        },
                        // callback: UTIL._ACTIVATE
                    });
                }
            }
        }
    },

    // . 경보해제 버튼 보이게 하고, event 추가 하고,
    WARNING_PROCESS: function() {

    },


    // 낙상 아이콘 보이게 하고..


    // 경보 해제 처리
    DEACTIVATE_RUN: async function(measurementCode = null) {
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.fallBedInfo.happened = false;
        _m.fallBedInfo.happenedDatetime = null;

        if (_m.fallBedInfo.happened === false) {

            // 낙상 모듈 호출
            Seers.Loader.moduleLoad("fall-bed", "index", {
                type: `change-class`,
                selector: `.thync-measurement-monitor`,
                measurementCode: measurementCode,
                fallBed: {
                    className: FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.NORMAL
                }
            });
            // await UTIL.HIDE_FOR_NONE(measurementCode);

            // BEEP_MULTI_UTIL.STOP_FALL_BED(); // beep-multi 에서 play 시 대시보드 화면에 관련 경보가 있는지 찾은 후 실행하게 해서, 명시적으로 종료를 따로 만들지 않아도 된다.
            EVENT.CLEAR_DEACTIVATE(measurementCode);

            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        }
    },
    HIDE_FOR_NONE: async function(measurementCode) {
        // 모니터링 목록
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {

        }


        // 모니터링 상세
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            // 경보 해제 관련 정보 숨김
            $(`#div${measurementCode} .vital-toolBar .time-status .button-alarm-check`).hide();
            $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status-div`).hide();
            $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status`).text(`-`);
            $(`#div${measurementCode} .vital-toolBar .time-status`).hide();
        }

        // 대시보드 > 목록
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            const {CONST: DASHBOARD_CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
            const _d = await DASHBOARD_CONST.UTIL.SYNC_GET_DISPLAY_INFO(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`));

            // 현재 낙상이 발생했는지 확인
            $(`#div${measurementCode}`).addClass(`alarm-on`);
            if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                $(`#div${measurementCode} .contents-by-alarm`).hide();
                $(`#div${measurementCode} .contents-by-pause`).css(`display`, `flex`);
                $(`#div${measurementCode} .patient-detail-monitoring .alarm-title .img`).show();
            }
            $(`#div${measurementCode} .patient-detail-monitoring .button-emergency`).hide();

            // layout-30, layout-24 에서는 작은 목록에서 monitoring 영역이 안보이게
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                if (_d.displayInfo.monitorLayout.monitorLayoutName === DASHBOARD_CONST.LAYOUT.CODE.LAYOUT_30 || _d.displayInfo.monitorLayout.monitorLayoutName === DASHBOARD_CONST.LAYOUT.CODE.LAYOUT_24) {
                    if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                        $(`#div${measurementCode} .contents-by-pause`).hide();
                    }
                }
            }
        }
    }
}


export const EVENT = {
    CREATE_DEACTIVATE: async function(measurementCode) {
        const measurementInfo = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);

        const _run = function() {
            const header = {
                "Content-Type": "application/json;charset=UTF-8",
                'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                'SX-Client-IP': null,
                'SX-API-ROUTE': measurementInfo.apiRoute,
            }
            const passingParams = {
                measurementCode: measurementInfo.measurementCode,
                respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING, // api 문서에 1로 줌. 1이 해제며 대웅중이다.
            }
            // 실행만 하며, 구독의 메세지로 받아서 처리한다.
            const _r = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_FALL_RESPONSE_STATUS, passingParams, null, null, header);
        }

        $(`#div${measurementCode} .fall-bed-for-monitoring-card`).css({'cursor': `pointer`});
        $(`#div${measurementCode} .fall-bed-for-monitoring-card`).off("click").on("click", function(e){
            etc.stopBubbling(e);
            if ($(this).hasClass(FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING) === true) {
                // let header = {
                //     "Content-Type": "application/json;charset=UTF-8",
                //     'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                //     'SX-Client-IP': null,
                //     'SX-API-ROUTE': measurementInfo.apiRoute,
                // }
                // let passingParams = {
                //     measurementCode: measurementInfo.measurementCode,
                //     respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING, // api 문서에 1로 줌. 1이 해제며 대웅중이다.
                // }
                // // 실행만 하며, 구독의 메세지로 받아서 처리한다.
                // const _r = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_FALL_RESPONSE_STATUS, passingParams, null, null, header);
                _run(measurementInfo);
            }
        });

        // 상세보기가 활성화 됐으면 처리해주기
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`.thync-measurement-monitor-for-focus ${FALL_BED_CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.FOCUS} .fall-bed-for-monitoring-card`).css({'cursor': `pointer`});
            $(`.thync-measurement-monitor-for-focus ${FALL_BED_CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.FOCUS} .fall-bed-for-monitoring-card`).off("click").on("click", function(e){
                etc.stopBubbling(e);
                if ($(this).hasClass(FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING) === true) {
                    _run(measurementInfo);
                }
            });
        }
    },
    CLEAR_DEACTIVATE: async function(measurementCode) {
        $(`#div${measurementCode} .fall-bed-for-monitoring-card`).css({'cursor': `default`});
        $(`#div${measurementCode} .fall-bed-for-monitoring-card`).off("click");
    }
};