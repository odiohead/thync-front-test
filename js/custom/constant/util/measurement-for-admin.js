`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement-for-admin.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    GET_MEASUREMENT_LIST: function(params = {}) {
        console.log("==========GET_MEASUREMENT_LIST=========");
        if(params === null){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        if(!params.hasOwnProperty("measurementType")){
            return {result : false};
        }
        passingParams.measurementType = params.measurementType;
        $.each(params , function (id , value) {
            if(value != null && value != undefined && value != ""){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_LIST, passingParams);
        return response;
    }
}