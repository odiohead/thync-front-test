"use strict";

/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {UTIL: BIO_CHART_10_EDIT_UTIL} = await import(`/js/custom/bio-chart/util/10/edit.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} MEASUREMENT 현재 선택된 측정 정보(챠트 내에서 사용을 위해)
 * @property {object} UTIL 트렌드 챠트에서 사용되는 함수
 * @property {object} MOUSE 트렌드 챠트내에서의 사용되는 마우스 액션 관련 정의
 * @property {object} COMMON 트렌드 챠트 생성에 필요한 공통 정보 정의
 * @property {object} TREND 트렌드 챠트에서 사용되는 챠트별 정보 정의
 * @property {object} ARRHYTHMIA 부정맥 챠트에서 사용되는 챠트별 정보 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const UTIL = {
    '_SET_ECG_FOR_10_INIT': function(ignore = null) {
        if(ignore === null) {
            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.mode`, null, true);
            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.action`, null, true);
        }
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.caliper.start`, -1, true);
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.caliper.end`, -1, true);
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.start`, -1, true);
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.end`, -1, true);
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.endCallback`, null, true);
        BIO_CHART_10_EDIT_UTIL.__ECG_DRAW_RANGE_ON_10_STRIP(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), `delete`);
        BIO_CHART_10_EDIT_UTIL.__ECG_DRAW_MOUSE_LINE_ON_10_STRIP(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), null, `delete`);
        BIO_CHART_10_EDIT_UTIL.__ECG_DRAW_CALIPER_TOOL_TIP_ON_10_STRIP(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), `delete`);
        if(GBL.CONSTANTS.get(`STRIP_INFO._clickArrhythmiaEditOn10`) === null){
            return undefined
        }
        else{
            GBL.CONSTANTS.get(`STRIP_INFO._clickArrhythmiaEditOn10`)();
        }
        $(`.control-cont .btn-caliper`).removeClass(`selected`);
        $(`.btn-rhythm.btn-add-rhythm`).removeClass(`selected`);
    },
    '_SET_ECG_FOR_10_EDIT_MODE': function(mode, action, endCallback = null) {
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.mode`, mode, true);
        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.action`, action, true);
        if(endCallback !== null) {
            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.endCallback`, endCallback, true);
        }
        return void (0);
    },
}