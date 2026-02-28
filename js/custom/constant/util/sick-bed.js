`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: SICK_BED_API} = await import(`/js/custom/constant/data-init/api/sick-bed.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SYNC_GET_BED_LIST: function(choiceValue = null, returnType = "parsing", allInclude = false, column = "sickRoomCode", orderType = 0) { //list(자체), parsing(code/value 의 밸류), orderType: 0(기본값-OrderNumer ASC, sickbed ASC), 1(디스플레이 정렬-displayOrderNumber ASC, sickbed ASC)
        if(choiceValue === null) {
            return null;
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            sickBedOrderType: orderType
        }
        passingParams[column] = choiceValue !== "ALL" ? choiceValue : null;
        let response = custom.request.api(SICK_BED_API.SELECT, passingParams);

        if(response.result === true) {
            if(response.sickBedList !== null) {
                if(returnType === "list") {
                    return response.sickBedList;
                }
                if(response.sickBedList.length > 0) {
                    let result = {};
                    if(allInclude !== false) {
                        result[""] = allInclude;
                    }
                    for(let i = 0; i < response.sickBedList.length; i++) {
                        let choice = response.sickBedList[i];
                        result[choice.sickBedCode] = choice.sickBed;
                    }
                    return result;
                }
            }
        }
        return null;
    }
}