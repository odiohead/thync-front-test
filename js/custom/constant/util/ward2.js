`use strict`;
/**
 * @file 병동 정보 조회 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 기관별 병동 조회 처리 파일
 * @author teo
 */
const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
const {API: WARD_API} = await import(`/js/custom/constant/data-init/api/ward.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} WARD 각 메뉴의 기관별 병동 조회 관련 처리 정의
 * @description 각 메뉴의 화면에서 사용되는 기관별 병동 조회 유틸 함수 정의
 */
export const UTIL = {
    /**
     *
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    SYNC_GET_LIST: function(returnType = "parsing") {      //list(자체), parsing(code/value 의 밸류)
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
        }
        let response = custom.request.api(WARD_API.SELECT, passingParams);
        if(response.result === true) {
            const tempResponse = {
                wardList: []
            };
            let _t = Array.deepCopy(response);
            for (let key in _t.wardList) {
                //if (_t.wardList[key].wardTotalSickBed > 0) {
                    if (GBL.ACCOUNT.INFO.hasOwnProperty("wardSimple") === true && GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.NURSE) {
                        if (_t.wardList[key].wardCode === GBL.ACCOUNT.INFO.wardSimple.wardCode) {
                            tempResponse.wardList.push(_t.wardList[key]);
                            break;
                        }
                    }
                    else {
                        tempResponse.wardList.push(_t.wardList[key]);
                    }
                //}
            }
            if(tempResponse.wardList.length > 0) {
                response.wardList = tempResponse.wardList;
            }
            if(response.wardList !== null) {
                if(returnType === "list") {
                    return response.wardList;
                }
                if(response.wardList.length > 0) {
                    let result = {};
                    for(let i = 0; i < response.wardList.length; i++) {
                        let choice = response.wardList[i];
                        result[choice.wardCode] = choice.ward;
                    }
                    return result;
                }
            }
        }
        return null;
    }
}