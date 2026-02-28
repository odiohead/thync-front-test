"use strict";

const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);

/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */
export const EVENT = {
    /**
     * 모니터링 > index 헤더의 view mode 이벤트 처리 함수
     * @description 모니터링 > index 헤더의 view mode 이벤트 처리 함수
     * @returns {void}
     */
    'BUTTON_FOR_EMERGENCY_OFF': function(selector = `.vital-toolBar .time-status .emergency-button`, choiceMeasurementCode = null) {
        CUSTOM.EVENT.HTML.push(selector);
        $(selector).off("click").click(function (e) {
            etc.stopBubbling(e);
            // let _c = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`);
            let _c = null;
            if ($(this).closest(`.thync-measurement-info`).length > 0) {
                _c = $(this).closest(`.thync-measurement-info`).attr(`data-unique-id`);
            }
            if ($(this).closest(`.thync-measurement-monitor`).find(`.thync-measurement-info`).length > 0) {
                _c = $(this).closest(`.thync-measurement-monitor`).find(`.thync-measurement-info`).attr(`data-unique-id`);
            }
            // if (choiceMeasurementCode !== null) {
            //     _c = choiceMeasurementCode;
            // }
            UTIL.RUN_EMERGENCY_OFF(selector, _c);
            // if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.EMERGENCY.UPDATE.${_c}`) === null || GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.EMERGENCY.UPDATE.${_c}`) === false) {
            //     const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_c}`);
            //     if (measurement.emergencyInfo.arrhythmiaStatus !== SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END) {
            //         GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTEMERGENCY.UPDATE.${_c}`, true, true);
            //         let header = {
            //             "Content-Type": "application/json;charset=UTF-8",
            //             'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            //             'SX-Client-IP': null,
            //             'SX-API-ROUTE': measurement.apiRoute,
            //         }
            //         let passingParams = {
            //             measurementCode: measurement.measurementCode,
            //             respondingStatus: SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END,
            //             dateTime: Date.getNow()
            //         }
            //         // 처리하고 변경은 소켓으로 받은 정보를 가지고 처리한다.
            //         custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
            //         GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTEMERGENCY.UPDATE.${_c}`, false, true);
            //     }
            // }
            // else {
            //     custom.etc.customAlertForError(`처리중입니다. 잠시만 기다리세요.`);
            //     return false;
            // }
        });
    },
    'BUTTON_FOR_ALARM_CHECK': function(selector = `.vital-toolBar .time-status .button-alarm-check`, choiceMeasurementCode = null) {
        CUSTOM.EVENT.HTML.push(selector);
        $(selector).off("click").click(function (e) {
            etc.stopBubbling(e);
            let _c = null;
            if ($(this).closest(`.thync-measurement-info`).length > 0) {
                _c = $(this).closest(`.thync-measurement-info`).attr(`data-unique-id`);
            }
            if ($(this).closest(`.thync-measurement-monitor`).find(`.thync-measurement-info`).length > 0) {
                _c = $(this).closest(`.thync-measurement-monitor`).find(`.thync-measurement-info`).attr(`data-unique-id`);
            }
            const result = UTIL.RUN_EMERGENCY_OFF(selector, _c);
            if (result === true) {
                GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE`, new Date($(this).attr(`data-arrhythmia-time`)), true);
                etc.move(`/monitoring/review?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            }
            else {
                custom.etc.customToastForError(`경보해제에 실패했습니다. 잠시 후 다시 시도하세요`);
                return false;
            }
        });
    }
}

export const UTIL = {
    'RUN_EMERGENCY_OFF': function(selector, _c) {
        if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.EMERGENCY.UPDATE.${_c}`) === null || GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.EMERGENCY.UPDATE.${_c}`) === false) {
            const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_c}`);
            // 낙상시 사용할때도 있기에, 낙상 사용시에는 조건없이 실행되게 한다.
            if (measurement.emergencyInfo.red.arrhythmiaStatus !== SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END || (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true)) {
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTEMERGENCY.UPDATE.${_c}`, true, true);
                let header = {
                    "Content-Type": "application/json;charset=UTF-8",
                    'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                    'SX-Client-IP': null,
                    'SX-API-ROUTE': measurement.apiRoute,
                }
                let passingParams = {
                    measurementCode: measurement.measurementCode,
                    respondingStatus: SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END,
                    dateTime: Date.getNow()
                }
                // 처리하고 변경은 소켓으로 받은 정보를 가지고 처리한다.
                const response = custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
                if (response.result === true) {
                    measurement.emergencyInfo.red.arrhythmiaStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END;
                    GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTEMERGENCY.UPDATE.${_c}`, false, true);
                    return true;
                }
                return false;
            }
        }
        else {
            custom.etc.customAlertForError(`처리중입니다. 잠시만 기다리세요.`);
            return false;
        }
    }
}