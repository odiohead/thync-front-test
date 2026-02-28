"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);

export const EVENT = {
    'DEVICE_MUTE': async function() {
        CUSTOM.EVENT.HTML.push(".vital-detail .btn-alarm");
        $(`.vital-detail .btn-alarm`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            let column = $(this).attr(`data-column`);
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.ALARM.${column}.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) === null || GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.ALARM.${column}.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) === false) {
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTALARM.${column}.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`, true, true);
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)
                }
                passingParams[`${column}AlertAlarm`] = $(this).hasClass('off') === true ? 1 : 0;
                custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_ALARM, passingParams);
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTALARM.${column}.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`, false, true);
            }
            else {
                custom.etc.customAlertForError(`처리중입니다. 잠시만 기다리세요.`);
                return false;
            }
        });
    },
    'SCALE_AUTO': async function() {
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        CUSTOM.EVENT.HTML.push(".vital-toolBar .scale-button");
        $(`.vital-toolBar .scale-button`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SCALE_AUTO.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) === null || GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SCALE_AUTO.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) === false) {
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTSCALE_AUTO.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`, true, true);
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                    scale: $(this).hasClass('off') === true ? SOCKET_MEASUREMENT_CONST.ECG.CHART.SCALE.AUTO : SOCKET_MEASUREMENT_CONST.ECG.CHART.SCALE.NORMAL
                }
                custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_ALARM, passingParams);
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENTSCALE_AUTO.UPDATE.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`, false, true);
            }
            else {
                custom.etc.customAlertForError(`처리중입니다. 잠시만 기다리세요.`);
                return false;
            }
        });
    }
}