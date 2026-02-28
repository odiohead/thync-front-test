"use strict";

/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {UTIL: BIO_CHART_10_UTIL} = await import(`/js/custom/bio-chart/util/10/chart.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);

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
    'RUN': function(divName, clickSeconds) {
        GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.for10`, clickSeconds, true);
        const term = {
            startSeconds: GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`) - (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2),
            endSeconds: GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`) + (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2)
        };
        const ecgDatas = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS(term);
        if (ecgDatas !== null) {
            GBL.CONSTANTS.set(`STRIP_INFO.echJsonFor10`, ecgDatas, true);

            // 10초 스트립 그리기
            BIO_CHART_10_UTIL._RUN(divName, term);
        }
    },
    'RUN_CHANGE_UNIT_TEXT': function(divName) {
        // 10초 스트립 그리기
        BIO_CHART_10_UTIL._RUN_CHANGE_UNIT_TEXT(divName);
    }
}