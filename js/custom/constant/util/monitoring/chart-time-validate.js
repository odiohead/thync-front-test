`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */


const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'IS_LESS_FIRST': function(choiceDateObj, ecgForFindDataTerm) {
        let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        if((choiceDateObj.getTime() - (ecgForFindDataTerm / 2) * 1000) <= startDateObj.getTime()) {
            return true;
        }
        return false;
    },
    'IS_FIRST': function(choiceDateObj, ecgForFindDataTerm) {
        let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        if((choiceDateObj.getTime() - (ecgForFindDataTerm / 2) * 1000) === startDateObj.getTime()) {
            return true;
        }
        return false;
    },
    'IS_MORE_LAST': function(choiceDateObj, ecgForFindDataTerm) {
        let endDateObj = GBL.CONSTANTS.get(`MONITORING.REVIEW.END_DATE_OBJECT`);
        // if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END) {
        //     endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
        // }
        if((choiceDateObj.getTime() + (ecgForFindDataTerm / 2) * 1000) >= endDateObj.getTime()) {
            return true;
        }
        return false;
    },
    'IS_LAST': function(choiceDateObj, ecgForFindDataTerm) {
        let endDateObj = GBL.CONSTANTS.get(`MONITORING.REVIEW.END_DATE_OBJECT`);
        // if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END) {
        //     endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
        // }
        if((choiceDateObj.getTime() + (ecgForFindDataTerm / 2) * 1000) === endDateObj.getTime()) {
            return true;
        }
        return false;
    },
    'GET_FIRST_SECONDS': function(ecgForFindDataTerm, type = `center`) { // center, real
        if (type === `center`) {
            return ecgForFindDataTerm / 2;
        }
        else {
            return 0;
        }
    },
    'GET_LAST_SECONDS': function(ecgForFindDataTerm, type = `center`) {
        let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        let endDateObj = GBL.CONSTANTS.get(`MONITORING.REVIEW.END_DATE_OBJECT`);
        // if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END) {
        //     endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
        // }
        if (type === `center`) {
            return Date.elapsedSeconds(startDateObj, endDateObj) - (ecgForFindDataTerm / 2);
        }
        else {
            return Date.elapsedSeconds(startDateObj, endDateObj);
        }
    },
    'IS_VALID_DATETIME': function(choiceDatetime, triggerCallback = null) {
        // let endDateObj = new Date();
        let endDateObj = GBL.CONSTANTS.get(`MONITORING.REVIEW.END_DATE_OBJECT`);
        let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        let choiceDateObj = new Date(choiceDatetime);
        if(choiceDateObj > endDateObj) {
            if (triggerCallback !== null) {
                triggerCallback(`trend`, Date.elapsedSeconds(startDateObj, endDateObj));
            }
            custom.etc.customAlertForError(`선택 시간은 ${endDateObj.toString("yyyy-MM-dd HH:mm:ss")} 이전으로 하세요.`);
            return false;
        }
        if(choiceDateObj < startDateObj) {
            if (triggerCallback !== null) {
                triggerCallback(`trend`, 0);
            }
            custom.etc.customAlertForError(`선택 시간은 ${startDateObj.toString("yyyy-MM-dd HH:mm:ss")} 이후로 하세요.`);
            return false;
        }

        return true;
    },
}