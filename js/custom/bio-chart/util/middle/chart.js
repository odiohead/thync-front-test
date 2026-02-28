"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: BIO_CHART_MIDDLE_CONST} = await import(`/js/custom/bio-chart/constant/chart-middle.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const {UTIL: ARRHYTHMIA_MIDDLE_10_UTIL} = await import(`/js/custom/bio-chart/util/arrhythmia/middle_10.js${ver_string}`);
const {UTIL: BIO_CHART_10_BASE_UTIL} = await import(`/js/custom/bio-chart/10.js${ver_string}`);
const {EVENT: MOUSE_MIDDLE_10_EVENT} = await import(`/js/custom/bio-chart/event/mouse/middle_10.js${ver_string}`);
// 미들스트립에서 특정 영역을 클릭하면, 10초 스트립을 다시 그려야 하는데, 10초 스트립을 다시 그리기 위해 라이브러리를 import 하면, 서로 로딩을 계속하는 문제 발생
// 해결책으로 event callback을 심어 처리
MOUSE_MIDDLE_10_EVENT.CALL_BACK.DRAW.FOR_10 = BIO_CHART_10_BASE_UTIL.RUN;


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
    '_RUN': function(paramObjectDivName, startSeconds = null) {
        let arrayOnObjectOriginEcgDatas = GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`);
        let stringType = `forMiddle`;
        let numberCheckSeconds = 0;
        let numberPt = 0;
        let numberCheckTotalSeconds = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`);
        let numberCheckTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
        let handlebarsTemplate = BIO_CHART_MIDDLE_CONST.DESIGN;
        let arrayOnObjectChoiceEcgDatas = null;
        let numberStart = null;
        let numberEnd = null;
        let objectParsingValue = null;
        let objectChart = null;
        let objectMouseMoveRect = null;
        let objectSize = null;


        // if(GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) === 0 || paramBooleanBaselineReset === true) {
        //     GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, parseFloat(SOCKET_D3.CHART.getBaseline(arrayOnObjectOriginEcgDatas).toFixed(4)), true);
        // }
        while (numberCheckSeconds < numberCheckTotalSeconds) {
            // 데이타가 누락될 수 있어, 범위의 첫번째로 받은 파라미터 초를 사용한다.(사용하는 부분을 다 찾을 수 없어 예외 처리 한다.)
            if (startSeconds === null) {
                [arrayOnObjectChoiceEcgDatas, numberStart, numberEnd] = CHART_MIDDLE_10_COMMON_UTIL.__GET_ECG_DATA_FOR_PT(arrayOnObjectOriginEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS], numberPt, arrayOnObjectOriginEcgDatas, stringType);
            }
            else {
                [arrayOnObjectChoiceEcgDatas, numberStart, numberEnd] = CHART_MIDDLE_10_COMMON_UTIL.__GET_ECG_DATA_FOR_PT(startSeconds, numberPt, arrayOnObjectOriginEcgDatas, stringType);
            }
            if (GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`) !== null && GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`).length > 0) {
                GBL.CONSTANTS.set(`STRIP_INFO.echJsonForArrhythmia`, GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`).filter(ARRHYTHMIA_MIDDLE_10_UTIL.__IS_ARRHYTHMIA.bind(this, {startSeconds: Math.floor(numberStart), endSeconds: Math.floor(numberEnd)})), true);
            }
            objectParsingValue = {
                pt: numberPt,
                graphId: `${paramObjectDivName.paramChartIdForPrefix}${numberPt}`,
                // 데이타가 누락될 수 있어, 계산된 첫번째 데이타로 한다.
                // parsingForDate: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, Math.floor(arrayOnObjectOriginEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] + (numberPt * numberCheckTerm))).toString("MM/dd"),
                // parsingForTime: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, Math.floor(arrayOnObjectOriginEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] + (numberPt * numberCheckTerm))).toString("HH:mm:ss"),
                parsingForDate: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, numberStart).toString("MM/dd"),
                parsingForTime: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, numberStart).toString("HH:mm:ss"),
            }
            $(`#${paramObjectDivName.parentId}${numberPt}`).html(``);
            etc.setHtmlParsing($(`#${paramObjectDivName.parentId}${numberPt}`), handlebarsTemplate, objectParsingValue);
            objectChart = UTIL.__DRAW(numberPt, arrayOnObjectChoiceEcgDatas, paramObjectDivName.paramChartIdForPrefix, {start: numberStart, end: numberEnd});

            // 부정맥 표시
            ARRHYTHMIA_MIDDLE_10_UTIL.__RUN(objectChart, stringType, {startSeconds: Math.floor(numberStart), endSeconds: Math.floor(numberEnd)});
            numberCheckSeconds = numberCheckSeconds + numberCheckTerm;

            // 마무스 관련 액션 정의(가장 마지막에 그려서 챠트 영역의 맨 위로 올라가게 하기 위해)
            objectSize = objectChart.d3.getSvgSize();
            objectMouseMoveRect = objectChart.d3.svgObj.org.append("g").attr("class", "mouse-move-effects").append('rect');
            objectMouseMoveRect.attr('x', 0);
            objectMouseMoveRect.attr('y', 0);
            objectMouseMoveRect.attr('width', objectSize.width);
            objectMouseMoveRect.attr('height', objectSize.height);
            objectMouseMoveRect.attr("fill", `transparent`);
            objectMouseMoveRect.attr("data-pt", numberPt);
            objectMouseMoveRect.on('mouseout', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_OUT);
            objectMouseMoveRect.on('mouseover', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_MOVE);
            objectMouseMoveRect.on('click', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_CLICK);
            objectMouseMoveRect.on('mousemove', MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_MOVE);

            numberPt = numberPt + 1;
        }
    },
    '__DRAW': function(paramNumberPt, arrayOnObjectChoiceEcgDatas, paramStringChartIdForPrefix, term = null) {
        let arrayOnObjectOriginEcgDatas = GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`);
        let stringType = `forMiddle`;
        let objectChart = null;
        let objectOp = null;
        let objectSize = null;
        let numberWidthCount = 300;
        let _count = {
            width: null,
            height: null
        };

        objectOp = CHART_MIDDLE_10_COMMON_UTIL.___GET_D3_CHART_OPTIONS(arrayOnObjectOriginEcgDatas, paramNumberPt, arrayOnObjectOriginEcgDatas, paramStringChartIdForPrefix, stringType, term);
        if (GBL.CONSTANTS.has(`STRIP_INFO.run.moveForBaseLine`) === true) {
            if (GBL.CONSTANTS.has(`STRIP_INFO.chartObj.forStrip.${paramNumberPt}`) === true) {
                objectOp.data.minMax.y = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${paramNumberPt}`).d3.getMinMax().y;
            }
        }
        objectChart = CHART_COMMON_UTIL._CHART_INIT(objectOp, {'data-pt': paramNumberPt});
        objectSize = objectChart.d3.getSvgSize();
        GBL.CONSTANTS.set(`STRIP_INFO.chartObj.forStrip.${paramNumberPt}`, objectChart, true);

        // 유닛 라인
        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `unit-line`);
        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `term_for_middle`, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 3);
        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `volt`);
        CHART_COMMON_UTIL._CREATE_UNIT_LINE(objectChart, objectOp, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));

        objectOp = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${objectChart.d3.getObjDivName().parent}`, `normal`);
        CHART_COMMON_UTIL._CREATE_CHART_LINE(objectChart, arrayOnObjectOriginEcgDatas, objectOp);

        // 마우스 액션용 박스를 미리 그려둠
        MOUSE_MIDDLE_10_EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(objectChart, {size: objectSize, color: `#0b27aa`, className: `mouse-move-rect`});
        MOUSE_MIDDLE_10_EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(objectChart, {size: objectSize, center: true, dasharray: `3 3`, color: `#071c7b`, width: 2, className: `mouse-click-rect`});
        $(`#${objectChart.d3.svgObj.org.attr("id")} .mouse-move-rect-border`).attr(`data-pt`, paramNumberPt);
        $(`#${objectChart.d3.svgObj.org.attr("id")} .mouse-click-rect-border`).attr(`data-pt`, paramNumberPt);

        return objectChart;
    },
}