"use strict";


const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);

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
    VIEW_TYPE: function(renderingCallback) {
        CUSTOM.EVENT.HTML.push(".view-type-button .img-btn");
        $(".view-type-button .img-btn").off("click").click(function (e) {
            etc.stopBubbling(e);
            let monitoringInfo = GBL.CONSTANTS.get(`MONITORING.monitoringInfo`);
            $(this).siblings().removeClass(`selected`);
            if ($(this).hasClass(`card-view-btn`) === true) {
                monitoringInfo.mode = `card`;
                $(this).addClass(`selected`);
            }
            else if ($(this).hasClass(`list-view-btn`) === true) {
                monitoringInfo.mode = `list`;
                $(this).addClass(`selected`);
            }
            GBL.CONSTANTS.set(`MONITORING.monitoringInfo`, monitoringInfo, true);
            renderingCallback();
        });
    },
    DELETE_EVENT: function() {
        $(".measurementNoData").unbind(`click`);
        $(".measurementIng").unbind(`click`);
    },
    PATIENT_ADD: function() {
        CUSTOM.EVENT.HTML.push(".measurementNoData");
        $(".measurementNoData").off("click").click(function (e) {
            etc.stopBubbling(e);
            etc.move(`/patient/register?wardCode=${$(this).attr(`data-ward-code`)}&sickRoomCode=${$(this).attr(`data-sick-room-code`)}&sickBedCode=${$(this).attr(`data-sick-bed-code`)}`);
        });
    },
    MOVE_VITAL: function() {
        CUSTOM.EVENT.HTML.push(".measurementIng");
        $('.measurementIng').off("click").on('click', function(e){
            etc.stopBubbling(e);
            etc.move(`/monitoring/vital?measurementCode=${$(this).find(`.thync-measurement-info`).attr(`data-unique-id`)}`);
        });
    },
    PAUSE: function() {
        CUSTOM.EVENT.HTML.push(".contents-by-pause");
        $('.contents-by-pause').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let measurementCode = $(this).closest(`.thync-measurement-monitor`).find(`.thync-measurement-info`).attr(`data-unique-id`);
            if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE(measurementCode) === false) {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(measurementCode, MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_START)
            }
            else {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(measurementCode, MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_END)
            }
        });
    },
    PAUSE_CHECK: async function() {
        $(`.thync-measurement-info`).each(function(index, item) {
            if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE($(item).attr(`data-unique-id`)) === true) {
                SOCKET_MEASUREMENT_UTIL.PAUSE_START($(item).attr(`data-unique-id`));
            }
        });
    },
}