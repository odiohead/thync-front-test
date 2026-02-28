`use strict`;
/**
 * @file DATE 함수 공통 처리 파일
 * @version 0.0.1
 * @description 각 메뉴에 사용하는 날짜 관련 기능 공통 처리 파일
 * @author teo
 */

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} DATE 각 메뉴의 날짜 공통 처리 정의
 * @description 각 메뉴의 화면에서 날짜 관련 공통 처리 함수 정의
 */
export const UTIL = {
    /**
     *
     * @param {returnType} String
     * @returns {object}
     */
    TO_YEAR: function () {
        let date = new Date();
        return date.getFullYear().toString();
    },
    TO_MONTH: function () {
        let date = new Date();
        return (date.getMonth()+1).toString();
    },
    TO_DAY: function (format = "kr") {
        let date = new Date();
        let dayText ="";
        if(format === "en"){
            dayText = ["SU","MO","TU","WE","TH","FR","SA"];
        }else{
            dayText = ["일","월","화","수","목","금","토"];
        }
        return dayText[date.getDay()];
    },
    TO_DATE: function (format ="yyyy.MM.dd") {
        let date = new Date();
        return date.toString(format);
    },
    MONTH_LAST_DATE: function (year = null,month = null) {
        if(month === null || year === null){
            return true;
        }
        let last = new Date(year, (month), 0);
        return last.getDate().toString();
    },
    DIFF_DATE: function (startDate = null,endDate = null,format = "date") {
        if(startDate === null || endDate === null){
            return true;
        }
        startDate = new Date(startDate);
        endDate = new Date(endDate);
        let btMs ="";
        if(startDate > endDate){
             btMs = startDate.getTime() - endDate.getTime() ;
        }else{
            btMs = endDate.getTime() - startDate.getTime() ;
        }
        if(format === "HOUR"){
            return btMs / (1000*60*60);
        }else if(format === "MINUTE"){
            return btMs / (1000*60);
        }
        else{
            return btMs / (1000*60*60*24);
        }

    },

}