"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */


const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
const {EVENT: MONITORING_LEAD_EVENT} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
const {UTIL: SEGMENT_UTIL} = await import (`/js/custom/constant/util/monitoring/segment.js${ver_string}`)

export const EVENT = {
    'INIT': async function(choiceDashboardData = null) {
        // 스탠바이/ 모니터링 상태 변경
        CUSTOM.EVENT.HTML.push(`.button-responding-status`);
        $(`.button-responding-status`).off(`click`).click(function (e) {
            etc.stopBubbling(e);
            let measurementCode = $(this).closest(`.btn-standby-cont`).siblings(`.thync-measurement-info`).attr(`data-unique-id`);
            // 집중보기에서 클릭시
            if (measurementCode === undefined) {
                measurementCode = $(this).closest(`.btn-standby-cont`).closest(`.thync-measurement-info`).attr(`data-unique-id`);
            }
            let changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY;
            if (Number($(this).attr(`data-responding-status`)) === SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY) {
                changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END;
            }
            SOCKET_MEASUREMENT_UTIL.RUN_UPDATE_RESPONSE(changeRespondingStatus, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`));
        });

        // 집중 보기 클릭
        CUSTOM.EVENT.HTML.push(".measurementIng");
        $('.measurementIng').off("click").on('click', function(e){
            etc.stopBubbling(e);
            // GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE`, $(this).find(`.thync-measurement-info`).attr("data-unique-id"), true);
            EVENT.CALL_BACK.UTIL.DASHBOARD.CHANGE_CHOICE_DETAIL($(this).find(`.thync-measurement-info`).attr(`data-unique-id`));
        });

        // ST segment 팝업
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).ST_SEGMENT === true) {
            if($(`#chart-ecg`)){
                SEGMENT_UTIL.ON_CLICK(`.focus-div #chart-ecg`, `.alarm-tit`);
            }
        }
        if($(`.vital-value-cont .st-top-cont`)){
            MONITORING_MEASUREMENT_UTIL.SET_ALARM($(`.vital-value-cont .st-top-cont`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${$(`.thync-measurement-info`).attr(`data-unique-id`)}`).measurementAlarmSetting.stAlertAlarm);
        }

        // pause 클릭
        CUSTOM.EVENT.HTML.push(".contents-by-pause");
        $('.contents-by-pause').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let measurementCode = $(this).closest(`.thync-measurement-info`).attr(`data-unique-id`);
            if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE(measurementCode) === false) {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(measurementCode, MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_START)
            }
            else {
                SOCKET_MEASUREMENT_UTIL.PAUSE_STATUS_UPDATE(measurementCode, MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_END)
            }
        });

        // 경보, pause 가 있는지 확인한다.
        $(`.thync-measurement-info`).each(function(index, item) {
            if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE($(item).attr(`data-unique-id`)) === true) {
                SOCKET_MEASUREMENT_UTIL.PAUSE_START($(item).attr(`data-unique-id`));
            }
        });
        if (choiceDashboardData !== null) {
            let _t = Array.deepCopy(choiceDashboardData);
            _t.sickBedList = _t.sickBedDatas;
            MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY(_t);
        }
        MONITORING_LEAD_EVENT.INIT(`.thync-measurement-monitor`, `.contents-choice-lead`, `radio-box-lead`);

    },
    // 향후에 모니터링 이벤트를 세분화할때, 포커스 되는 상세보기의 이벤트 내용 부분(2024.09.23, 함수만 생성)
    'INIT_FOR_FOCUS': async function() {},
    'CALL_BACK': {
        'UTIL': {
            'DASHBOARD': {
                'CHANGE_CHOICE_DETAIL': null
            }
        }
    }
}