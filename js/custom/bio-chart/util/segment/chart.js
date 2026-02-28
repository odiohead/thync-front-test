"use strict";
/**
 * @file ST Segment 차트를 정의 하는 파일
 * @version 0.0.1
 * @description ST Segment 차트를 그기위해 정의하는 파일
 * @author ella
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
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
    '_RUN': function(ecgDatas, divName, value) {
        const baseLine = parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4));
        GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, baseLine, true);
        const chartObj = UTIL.__DRAW(ecgDatas, divName, value);
        return chartObj;
    },
    '__DRAW': function(ecgDatas, divName, value) {
        let chartObj = null;
        let _op = null
        let size = null;
        let minMax = null;
        let minMaxValue = null;
        let term = null;
        let duration = null;
        let scale = null;
        let _o = null;
        let stValue = null;
        let _heartRate = null;
        let space = 6;

        // 가운데 설정
        minMaxValue = customD3.getDataMinMax(ecgDatas, CHART_BASE_CONST.USE_COLUMN.VALUE, false, [29.999, -100]);
        term = Math.round((minMaxValue[1] - minMaxValue[0]) * 10000) / 10000; // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
        scale = Math.round((term / 5) * 10000) / 10000;
        minMax = {
            x: [ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS], ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]],
            y: [minMaxValue[0] - scale, minMaxValue[1] + scale]
        }

        duration = Math.round(ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] - ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] * 10) / 10;

        _op = CHART_COMMON_UTIL.____GET_D3_CHART_OPTIONS(divName, {'datas': ecgDatas, 'minMax': minMax}, {'duration': duration, 'checkDuration': 10}, {'scrollHeight': 8});
        chartObj = CHART_COMMON_UTIL._CHART_INIT(_op);
        size = chartObj.d3.getSvgSize();
        // 챠트 라인
        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, ecgDatas, _o);

        // st value
        stValue = $(`#${chartObj.d3.getObjDivName().parent}`).siblings(".value-cont").find(".st-value");
        $(stValue).text(Math.floor(value.stValue * 1000) / 1000);

        // hr value
        _heartRate = $(`#${chartObj.d3.getObjDivName().parent}`).siblings(".value-cont").find(".hr-value");
        $(_heartRate).text(value.heartRate);

        // ISO 라인
        if(value.iso !== 0) {
            let params = {
                "text": "ISO",
                "value": value.iso
            }
            UTIL.___DRAW_ST_SEGMENT_LINE(chartObj, params, size, space);
        }

        // jPoint 라인
        if(value.jPoint !== 0){
            let params = {
                "text": "Jpoint",
                "value": value.jPoint
            }
            UTIL.___DRAW_ST_SEGMENT_LINE(chartObj, params, size, space);
        }

        return chartObj;
    },
    '___DRAW_ST_SEGMENT_LINE': function(chartObj, params, size, space){
        let line = chartObj.d3.svgObj.org.append("g")
            .attr("class", "st-segment-line");
        line.append("path")
            .attr("stroke","#fff")
            .attr("stroke-width","1px")
            .attr("opacity",1)
            .attr(`d`,`M${chartObj.d3.scale.x(params.value)},${(size.height-space)} ${chartObj.d3.scale.x(params.value)},${space}`);
        line.append("text")
            .text(params.text)
            .attr(`dx`, `${chartObj.d3.scale.x(params.value) + space}`)
            .attr(`dy`, 14)
            .attr("fill","#fff")
            .style("font","700 10px Noto Sans KR");
    },
}