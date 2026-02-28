"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);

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
export const EVENT = {
    '_DRAW_FOR_CHANGE_RANGE_Y': function(eventValue = 0, rangeY = null) {
        if(eventValue !== 0) {
            GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, parseFloat((GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + eventValue).toFixed(4)), true);
        }
        let chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`);
        let originalMinMax = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`).d3.getMinMax();
        // 베이스라인 이동시 베이스라인의 위치 값을 전달하지 않아 에러 발생
        let objectMargin = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`).d3.getSvgMargin();
        let objectSize = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`).d3.getSvgSize();
        let objectPosition = {
            x: objectMargin.left + 5,
            y: objectSize.height + objectMargin.top - 5
        };
        let minMax = {
            x: [originalMinMax.x[0], originalMinMax.x[1]],
            y: [originalMinMax.y[0] + eventValue, originalMinMax.y[1] + eventValue]
        };
        if (rangeY !== null) {
            minMax.y = rangeY;
        }
        chartObj.d3.reSetMinMax(minMax, ["x", "y"]);

        // 10초 스트립 그리기
        // const _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `normal`);
        let _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-font`);
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.VIEW_BASELINE_TEXT === true) {
            objectPosition.x = objectPosition.x + 110;
            objectPosition.x = objectPosition.x + 195;
            CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-baselineText`,  ` / baseline: ${GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`)}`, objectPosition, _o);
        }
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, GBL.CONSTANTS.get(`STRIP_INFO.echJsonFor10`), _o);

        // 미들 스트립 그리기
        for (let pt = 0; pt < 3; pt++) {
            chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt}`);
            originalMinMax = chartObj.d3.getMinMax();
            minMax = {
                x: [originalMinMax.x[0], originalMinMax.x[1]],
                y: [originalMinMax.y[0] + eventValue, originalMinMax.y[1] + eventValue]
            };
            if(rangeY !== null) {
                minMax.y = rangeY;
            }
            chartObj.d3.reSetMinMax(minMax, ["x", "y"]);

            _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `normal`);
            CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`), _o);
        }
    }
}