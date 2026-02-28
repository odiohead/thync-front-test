"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: BIO_CHART_10_CONST} = await import(`/js/custom/bio-chart/constant/chart-10.js${ver_string}`);
const {CONST: CHART_OPTION_CONST} = await import(`/js/custom/bio-chart/constant/chart-option.js${ver_string}`);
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
    // 파형의 데이타로만 y축을 구하기 위해 originEcgDatas 파람 추가.
    '_RUN': function(ecgDatas, divName, term = null, originEcgDatas = null) {
        const baseLine = parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4));
        GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, baseLine, true);
        const chartObj = UTIL.__DRAW(ecgDatas, divName, term, originEcgDatas);
        return chartObj;
    },
    '__DRAW': function(ecgDatas, divName, checkTerm = null, originEcgDatas = null) {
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
        baseLine = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`);
        minMax = {
            x: [ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS], ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]],
            y: null
        };
        // 가운데 설정
        let checkEcgDatas = ecgDatas;
        if (originEcgDatas !== null) {
            checkEcgDatas = originEcgDatas;
        }
        // y축을 정하는 부분을 공통으로 뺌(recording/report), 필요없는 부분 주석 처리
        // CHART_COMMON_UTIL.___GET_MIN_MAX_Y
        // const _volt = Math.floor(Number(CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `volt`))  / 2 * 10) / 10;
        // const _checkVolt = Math.floor((_volt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
        // // term = parseFloat((Math.round((minMaxValue[1] - minMaxValue[0]) * 10000) / 10000).toFixed(2)); // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
        // // scale = parseFloat((Math.round((term / 5) * 10000) / 10000).toFixed(2));
        // minMax = {
        //     x: [ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS], ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]],
        //     y: [minMaxValue[0] - _checkVolt, minMaxValue[1] + _checkVolt]
        // }
        if (checkTerm !== null) {
            minMax.x = [checkTerm.startSeconds, checkTerm.endSeconds];
        }

        // 아래 함수로 정리..
        // minMaxValue = customD3.getDataMinMax(checkEcgDatas, CHART_BASE_CONST.USE_COLUMN.VALUE, false, [29.999, -100]);
        // const median = customD3.getMedian(checkEcgDatas, CHART_BASE_CONST.USE_COLUMN.VALUE, [29.999, -100]);
        // const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 1000) / 1000;
        // const _volt = Math.floor(Number(CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `volt`)) / 2 * 1000) / 1000;
        // const _checkVolt = Math.floor(_volt / 2 * 1000) / 1000; // 4인데, _volt는 칸수로 하다보니 8이여서 2로 한번 더 나눔
        // const _checkVolt2 = Math.floor((_volt - (minMaxValue[1] - minMaxValue[0])) / 2 * 1000) / 1000;
        // if (_checkRange > _checkVolt) {
        //     const _cv = Math.floor(_volt / 24 * 100) / 100; // 미세한 여백을 주기 위해서 처리
        //     if (median <= _checkRange) {
        //         minMax.y = [minMaxValue[0] - _cv, minMaxValue[0] - _cv + CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT];
        //     }
        //     else {
        //         minMax.y = [minMaxValue[1] + _cv - CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT, minMaxValue[1] + _cv];
        //     }
        // }
        // else {
        //     minMax.y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
        // }
        minMax.y = CHART_COMMON_UTIL.___GET_MIN_MAX_Y(checkEcgDatas, divName);

        duration = ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] - ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] < 10 ? 10 : ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] - ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS];
        widthCount = duration * 5;

        _op = CHART_COMMON_UTIL.____GET_D3_CHART_OPTIONS(divName, {'datas': ecgDatas, 'minMax': minMax}, {'duration': duration, 'checkDuration': 10}, {'scrollHeight': 8});
        chartObj = CHART_COMMON_UTIL._CHART_INIT(_op);
        originalMinMax = chartObj.d3.getMinMax();
        margin = chartObj.d3.getSvgMargin();
        size = chartObj.d3.getSvgSize();

        // 백그라운드 설정
        // chartObj.d3.getObjDivName().parent === divName.chartId
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `background-line`);
        _count.width = widthCount;
        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `volt`);
        CHART_COMMON_UTIL._CREATE_BACKGROUND_LINE(chartObj, _o, _count.width, _count.height);

        // 유닛 라인
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `unit-line`);
        CHART_COMMON_UTIL._CREATE_UNIT_LINE(chartObj, _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height});


        // 유닛 라인 하단의 유닛 정보
        // 유닛
        position = {
            x: margin.left + 5,
            y: size.height + margin.top - 5
        }
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `unit-font`);
        text = `${BIO_CHART_10_CONST.INFO._S[10]} &nbsp;&nbsp;&nbsp; ${BIO_CHART_10_CONST.INFO._MV[10]}`;
        // text = `${BIO_CHART_10_CONST.INFO._S[10]} &nbsp;&nbsp;&nbsp; ${scale * 2 * 10} mm/mv`;
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-ecgChartUnitText`, text, position, _o);
        // 시간
        text = ` / ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[0])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[1])).toString("yyyy-MM-dd HH:mm:ss")}`;
        position.x = position.x + 110;
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-dateTimeTermText`, text, position, _o);
        // 베이스 라인
        // 일단 빌리브세웅부터 검토 메뉴에서는 baseline = 0 으로 고정)
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.VIEW_BASELINE_TEXT === true) {
            text = ` / baseline: ${GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`)}`;
            position.x = position.x + 195;
            CHART_COMMON_UTIL._CREATE_UNIT_TEXT(chartObj, `${chartObj.d3.svgObj.org.attr("id")}-baselineText`, text, position, _o);
        }
        // 챠트 라인
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, ecgDatas, _o);

        return chartObj;
    }
}