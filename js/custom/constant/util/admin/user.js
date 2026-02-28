`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author ella
 */

const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);

export const UTIL = {
    checkMyLimitedLevel : function() {
        let myLimited = [];
        for (let key in USER_CONST.LEVEL.CODE) {
            if(USER_CONST.LEVEL.CODE[key] <=  GBL.ACCOUNT.INFO.level){
                myLimited.push(USER_CONST.LEVEL.CODE[key]);
            }
        }
        return myLimited;
    }
}