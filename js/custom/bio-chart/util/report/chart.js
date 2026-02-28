"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: BIO_CHART_10_CONST} = await import(`/js/custom/bio-chart/constant/chart-10.js${ver_string}`);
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
export const UTIL = {
    '_RUN': function(ecgDatas, divName, range, nowMv = null, nowTerm = null) {
        const chartObj = UTIL.__DRAW(ecgDatas, divName, range, nowMv, nowTerm);
        return chartObj;
    },
    '__DRAW': function(ecgDatas, divName, range, nowMv = null, nowTerm = null) {
        const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        let chartObj = null;
        let _op = null;
        let widthCount = 50;
        let originalMinMax = null;
        let margin = null;
        let size = null;
        let minMax = null;
        let baseLine = null;
        let minMaxValue = null;
        let term = null;
        let duration = null;
        let scale = null;
        let _o = null;
        let position = null;
        let text = null;
        let _count = {
            width: null,
            height: null
        };

        // 기본값
        minMax = range;

        _op = CHART_COMMON_UTIL.____GET_D3_CHART_OPTIONS(divName, {'datas': ecgDatas, 'minMax': minMax});
        chartObj = CHART_COMMON_UTIL._CHART_INIT(_op);
        originalMinMax = chartObj.d3.getMinMax();
        margin = chartObj.d3.getSvgMargin();
        size = chartObj.d3.getSvgSize();

        // 백그라운드 설정
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `background-line`);
        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `term_for_vital`);
        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `volt`);
        CHART_COMMON_UTIL._CREATE_BACKGROUND_LINE(chartObj, _o, _count.width, _count.height);

        // 유닛 라인
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-line`);
        CHART_COMMON_UTIL._CREATE_UNIT_LINE(chartObj, _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, nowMv, nowTerm);

        // 유닛 라인 하단의 유닛 정보
        // 유닛
        position = {
            x: margin.left + 5,
            y: size.height + margin.top - 5
        }
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-font`);
        text = `${BIO_CHART_10_CONST.INFO._S[10]} &nbsp;&nbsp;&nbsp; ${BIO_CHART_10_CONST.INFO._MV[10]}`;
        if (nowMv !== null && nowTerm !== null) {
            text = `${BIO_CHART_10_CONST.INFO._S[nowTerm]} &nbsp;&nbsp;&nbsp; ${BIO_CHART_10_CONST.INFO._MV[nowMv]}`;
        }
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-ecgChartUnitText`, text, position, _o);
        // 시간
        text = ` / ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[0])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[1])).toString("yyyy-MM-dd HH:mm:ss")}`;
        position.x = position.x + 110;
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-dateTimeTermText`, text, position, _o);
        // 베이스 라인
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.VIEW_BASELINE_TEXT === true) {
            text = ` / baseline: ${GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`)}`;
            position.x = position.x + 195;
            CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-baselineText`, text, position, _o);
        }
        // 챠트 라인
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, ecgDatas, _o);

        return chartObj;
    }
}