`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: ARTERIOTONY_API} = await import(`/js/custom/constant/data-init/api/arteriotony.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SYNC_LATEST_ARTERIOTONY: function (measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : measurementCode,
            pageNumber : "1",
            count : "1",
            order : "DESC"
        }
        let result = {
            diastolic: `-`,
            systolic: `-`,
            pulse: `-`,
            recordDateTime: null
        }
        let response = custom.request.api(ARTERIOTONY_API.SELECT_PAGE, passingParams);
        if(response.result === true) {
            if(response.bloodPressureList !== null) {
                if(response.bloodPressureList.length > 0) {
                    return response.bloodPressureList[0];
                }
            }
            return result;
        }
        return result;
    }
}