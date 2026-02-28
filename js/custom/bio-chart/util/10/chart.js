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
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const {UTIL: ARRHYTHMIA_MIDDLE_10_UTIL} = await import(`/js/custom/bio-chart/util/arrhythmia/middle_10.js${ver_string}`);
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
    '_RUN': function(divName, term = null) {
        let arrayOnObjectOriginEcgDatas = GBL.CONSTANTS.get(`STRIP_INFO.echJsonFor10`);
        let stringType = `for10`;
        let numberCheckSeconds = 0;
        let numberPt = 0;
        let numberCheckTotalSeconds = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
        let numberCheckTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
        let handlebarsTemplate = BIO_CHART_10_CONST.DESIGN;
        let arrayOnObjectChoiceEcgDatas = null;
        let numberStart = null;
        let numberEnd = null;
        let objectChart = null;
        let objectMouseMoveRect = null;
        let objectSize = null;

        // if(GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) === 0 || baselineReset === true) {
        //     GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, parseFloat(SOCKET_D3.CHART.getBaseline(arrayOnObjectOriginEcgDatas).toFixed(4)), true);
        // }
        while (numberCheckSeconds < numberCheckTotalSeconds) {
            // 누락된 값이 있을수 있기에 계산된(조회된 ecg data) 값으로 사용하지 않는다.(start, end)
            [arrayOnObjectChoiceEcgDatas, numberStart, numberEnd] = CHART_MIDDLE_10_COMMON_UTIL.__GET_ECG_DATA_FOR_PT(arrayOnObjectOriginEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS], numberPt, arrayOnObjectOriginEcgDatas, stringType);
            if (term !== null) {
                [arrayOnObjectChoiceEcgDatas, numberStart, numberEnd] = CHART_MIDDLE_10_COMMON_UTIL.__GET_ECG_DATA_FOR_PT(term.startSeconds, numberPt, arrayOnObjectOriginEcgDatas, stringType);
            }

            $(`#${divName.parentId}${numberPt}`).html(``);
            etc.setHtmlParsing($(`#${divName.parentId}${numberPt}`), handlebarsTemplate, {graphId: `${divName.paramChartIdForPrefix}${numberPt}`});
            objectChart = UTIL.__DRAW(arrayOnObjectOriginEcgDatas, numberPt, arrayOnObjectChoiceEcgDatas, divName.paramChartIdForPrefix, {start: term.startSeconds, end: term.endSeconds});
            GBL.CONSTANTS.set(`STRIP_INFO.chartObj.for10`, objectChart, true);

            // 부정맥 표시
            ARRHYTHMIA_MIDDLE_10_UTIL.__RUN(objectChart, stringType, {startSeconds: Math.floor(numberStart), endSeconds: Math.floor(numberEnd)});
            numberCheckSeconds = numberCheckSeconds + numberCheckTerm;
            numberPt = numberPt + 1;

            // 아무스 관련 액션 정의(가장 마지막에 그려서 챠트 영역의 맨 위로 올라가게 하기 위해)
            objectSize = objectChart.d3.getSvgSize();
            objectMouseMoveRect = objectChart.d3.svgObj.org.append("g").append('rect');
            objectMouseMoveRect.attr('x', 0);
            objectMouseMoveRect.attr('y', 0);
            objectMouseMoveRect.attr('width', objectSize.width)
            objectMouseMoveRect.attr('height', objectSize.height);
            objectMouseMoveRect.attr("fill", `transparent`);
            objectMouseMoveRect.attr("id", `mouse-event-for-10`);
            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) !== `addRhythm`) {
                objectMouseMoveRect.style("display", `none`);
            }
            objectMouseMoveRect.on('mousemove', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_10.__MOUSE_ACTION_FOR_MOVE);
            objectMouseMoveRect.on('click', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_10.__MOUSE_ACTION_FOR_CLICK);

            // 리뷰 > 10초 스트립 기본 설정 그리기 완료 표시
            $(`#${divName.parentId}${numberPt - 1}`).addClass(`loading-done`);
        }
    },
    '__DRAW': function(allEcgDatas, paramNumberPt, ecgDatas, chartIdForPrefix, term = null) {
        const objectMeasurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        let stringType = `for10`;
        let objectChart = null;
        let objectChartPath = null;
        let objectOp = null;
        let numberWidthCount = 50;
        let objectOriginalMinMax = null;
        let objectMargin = null;
        let objectSize = null;
        let objectPosition = null;
        let objectCenter = {
            'x1': null,
            'x2': null,
            'x3': null,
            'y1': null,
            'y2': null,
            'y3': null
        }
        let stringText = null;
        let _count = {
            width: null,
            height: null
        };

        objectOp = CHART_MIDDLE_10_COMMON_UTIL.___GET_D3_CHART_OPTIONS(allEcgDatas, paramNumberPt, ecgDatas, chartIdForPrefix, stringType, term);
        if (GBL.CONSTANTS.has(`STRIP_INFO.run.moveForBaseLine`) === true) {
            if (GBL.CONSTANTS.has(`STRIP_INFO.chartObj.forStrip.${paramNumberPt}`) === true) {
                objectOp.data.minMax.y = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10.${paramNumberPt}`).d3.getMinMax().y;
            }
        }
        objectChart = CHART_COMMON_UTIL._CHART_INIT(objectOp, {'data-pt': paramNumberPt});
        objectOriginalMinMax = objectChart.d3.getMinMax();
        objectMargin = objectChart.d3.getSvgMargin();
        objectSize = objectChart.d3.getSvgSize();
        GBL.CONSTANTS.set(`STRIP_INFO.chartObj.for10.${paramNumberPt}`, objectChart, true);

        // 백그라운드 설정
        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `background-line`);
        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `term_for_vital`);
        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `volt`);
        CHART_COMMON_UTIL._CREATE_BACKGROUND_LINE(objectChart, objectOp, _count.width, _count.height);

        // 유닛 라인
        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `unit-line`);
        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `term_for_vital`);
        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `volt`);
        CHART_COMMON_UTIL._CREATE_UNIT_LINE(objectChart, objectOp, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));

        // 유닛 라인 하단의 유닛 정보
        // 유닛
        objectPosition = {
            x: objectMargin.left + 5,
            y: objectSize.height + objectMargin.top - 5
        }
        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `unit-font`);
        stringText = `${BIO_CHART_10_CONST.INFO._S[GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)]} &nbsp;&nbsp;&nbsp; ${BIO_CHART_10_CONST.INFO._MV[GBL.CONSTANTS.get(`STRIP_INFO.nowMv`)]}`;
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(objectChart, `${objectChart.d3.svgObj.org.attr("id")}-ecgChartUnitText`, stringText, objectPosition, objectOp);
        // 시간
        stringText = ` / ${Date.addSeconds(objectMeasurement.startDateTime, Math.floor(objectOriginalMinMax.x[0])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(objectMeasurement.startDateTime, Math.floor(objectOriginalMinMax.x[1])).toString("yyyy-MM-dd HH:mm:ss")}`;
        objectPosition.x = objectPosition.x + 110;
        CHART_COMMON_UTIL._CREATE_UNIT_TEXT(objectChart, `${objectChart.d3.svgObj.org.attr("id")}-dateTimeTermText`, stringText, objectPosition, objectOp);
        // 베이스 라인
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.VIEW_BASELINE_TEXT === true) {
            stringText = ` / baseline: ${GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`)}`;
            objectPosition.x = objectPosition.x + 195;
            CHART_COMMON_UTIL._CREATE_UNIT_TEXT(objectChart, `${objectChart.d3.svgObj.org.attr("id")}-baselineText`, stringText, objectPosition, objectOp);
        }

        // 중심 표시
        objectCenter.x1 = objectChart.d3.scale.x(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`)) - 5;
        objectCenter.y1 = objectSize.height + objectMargin.top;
        objectCenter.x2 = objectChart.d3.scale.x(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`)) + 5;
        objectCenter.y2 = objectSize.height + objectMargin.top;
        objectCenter.x3 = objectChart.d3.scale.x(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`));
        objectCenter.y3 = objectSize.height + objectMargin.top - (2 * 5);
        objectChartPath = objectChart.d3.svgObj.org.append("path");
        objectChartPath.attr(`stroke`, `red`)
        objectChartPath.attr(`opacity`, 1)
        objectChartPath.attr(`fill`, `red`)
        objectChartPath.attr(`d`, `M${objectCenter.x1},${objectCenter.y1} L${objectCenter.x2},${objectCenter.y2} L${objectCenter.x3},${objectCenter.y3} Z`);

        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(objectChart, ecgDatas, objectOp);

        return objectChart;
    },
    '_RUN_CHANGE_UNIT_TEXT': function(divName) {
        // 단위 텍스트는 10초 스트립에서만 쓰니깐. 강제로 0으로 고정
        const paramNumberPt = 0;
        const objectChart = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10.${paramNumberPt}`);
        const objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `unit-font`);
        const stringText = `${BIO_CHART_10_CONST.INFO._S[GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)]} &nbsp;&nbsp;&nbsp; ${BIO_CHART_10_CONST.INFO._MV[GBL.CONSTANTS.get(`STRIP_INFO.nowMv`)]}`;
        $(`#${objectChart.d3.svgObj.org.attr("id")}-ecgChartUnitText`).html(stringText);
    },

    '__ECG_DRAW_RANGE_ON_10_STRIP': function(chartObj, type = `create`) {
        if($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length <= 0 && type === `create`) {
            chartObj.d3.svgObj.org.append("rect")
                .attr("class", "range")
                .style("fill", "transparent")
                .style("stroke", "grey")
                .style("opacity", 0);
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length > 0 && type === `delete`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .range`).remove();
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length > 0 && type === `hide`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .range`).css("opacity", 0);
        }
        return void(0);
    },
    '__ECG_DRAW_MOUSE_LINE_ON_10_STRIP': function(chartObj, color = "#f30622", type = `create`) {
        if($(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).length <= 0 && type === `create`) {
            chartObj.d3.svgObj.org.append("path")
                .attr("class", "mouse-line-move")
                .style("stroke", color)
                .style("stroke-width", "1px")
                .style("opacity", 0);
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).length > 0 && type === `delete`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
        }
        return void(0);
    },
    '__ECG_DRAW_CALIPER_TOOL_TIP_ON_10_STRIP': function(chartObj, type = `create`) {
        if($(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).length <= 0 && type === `create`) {
            let tooltip = chartObj.d3.svgObj.org.append("g")
                .attr("class", "caliper-tooltip")
                .style("opacity", 0);
            tooltip.append("rect")
                .attr("width", 90)
                .attr("height", 22)
                .attr("fill", "white");
            tooltip.append("text")
                .attr("class", "caliper_tooltip_text")
                .attr("dx", 45)
                .attr("dy", 15)
                .style("text-anchor", "middle");
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).length > 0 && type === `delete`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).remove();
        }
        return void(0);
    },
}