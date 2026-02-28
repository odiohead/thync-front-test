"use strict";

/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {UTIL: BIO_CHART_MIDDLE_UTIL} = await import(`/js/custom/bio-chart/util/middle/chart.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const {EVENT: MOUSE_MIDDLE_10_EVENT} = await import(`/js/custom/bio-chart/event/mouse/middle_10.js${ver_string}`);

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
    'RUN': function(divName, clickSeconds, term = null) {
        GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, clickSeconds, true);
        if (term === null) {
            term = {
                startSeconds: GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`) - (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2),
                endSeconds: GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`) + (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2)
            }
        }
        const ecgDatas = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS(term);
        if (ecgDatas !== null) {
            GBL.CONSTANTS.set(`STRIP_INFO.echJsonForMiddle`, ecgDatas, true);

            // 3분의 baseline 구하기
            // 데이타가 없을 경우 2개로 -100을 넣어준다. 이럴때는 0으로 강제 맞춘다.
            // 베이스라인을 고정시(review/recording_detail)
            if ((ecgDatas.length === 2 && parseFloat(UTIL.GET_BASE_LINE(GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`)).toFixed(4)) === -100) || GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX === true) {
                GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, CHART_BASE_CONST.BASELINE_ZERO, true);
            }
            else {
                GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, parseFloat(UTIL.GET_BASE_LINE(GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`)).toFixed(4)), true);
            }

            // 미들스트립 그리기
            BIO_CHART_MIDDLE_UTIL._RUN(divName, term.startSeconds);

            // 미들스트립 현재 표시
            MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_CLICK_TRIGGER(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`));
        }
    },
    'GET_BASE_LINE': function(datas) {
        let tempValueArray = [];
        let dataLength = datas.length;
        for (let j = 0; j < dataLength; j++) {
            if(datas[j].hasOwnProperty("dataValue") === true) {
                tempValueArray.push(datas[j].dataValue);
            }
            else {
                tempValueArray.push(datas[j][CUSTOM.CHART.CHART_USE_COLUMN.VALUE]);
            }
        }
        return Array.average(tempValueArray);
    }
}