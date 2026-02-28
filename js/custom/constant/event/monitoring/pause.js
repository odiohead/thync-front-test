"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */

const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
export const EVENT = {
    'PAUSE': async function() {
        CUSTOM.EVENT.HTML.push(`.thync-measurement-monitor-for-header .button-for-pause`);
        $(`.thync-measurement-monitor-for-header .button-for-pause`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) === false) {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_START)
            }
            else {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_END)
            }
        });

        // if (UTIL.PAUSE_STATUS_UPDATE(measurementCode) === true) {
        //
        // }
        // else {
        //     let msg = `일시정지가 실패했습니다. 잠시 후 다시 시도하세요!`
        //     let bg = `bgRed`;
        //     let passingParameter = {
        //         time: 3000,
        //         text: msg,
        //         loader: false,
        //         bg: bg,
        //         position: `top-center`
        //     }
        //     Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        // }
    }
}