`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author ella
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);

export const UTIL = {
    'GET_ALARM_PAUSE': function(measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ALARM_CLEAR_STATUS, passingParams);
    },
}