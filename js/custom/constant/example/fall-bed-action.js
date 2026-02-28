"use strict";
/**
 * @file 모니터링에서 사용될 테스트 경보 발생 정의
 * @version 0.0.1
 * @description 모니터링에서 사용될 테스트 경보 발생 정의 하는 파일
 * @author zaid
 */


const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const EXAMPLE = {
    'RUN': function(measurementCode, className = null) {
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                const params = {
                    type: `change-class`,
                    measurementCode: measurementCode,
                    fallBed: {
                        className: `none`
                    }
                };
                if (className !== null) {
                    params.fallBed.className = className;
                }
                if (FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING === className) {
                    // params.callback = FALL_BED_UTIL.PARAM_ACTIVATE;
                    params.createTime = new Date().toString('yyyy-MM-dd HH:mm:ss');
                }
                Seers.Loader.moduleLoad(`fall-bed`, `index`, params);
            }
        }
    },
    'DEACTIVATE_RUN': function(measurementCode) {
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                FALL_BED_UTIL.DEACTIVATE_RUN(measurementCode);
            }
        }
    }
}