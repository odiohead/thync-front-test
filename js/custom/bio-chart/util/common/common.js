"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_OPTION_CONST} = await import(`/js/custom/bio-chart/constant/chart-option.js${ver_string}`);
const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: BIO_CHART_10_CONST} = await import(`/js/custom/bio-chart/constant/chart-10.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);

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
    '_CHART_INIT': function (d3Options, addAttr = null, callback = null) {
        /**
         * custom d3 생성
         */
        const chartObject = {
            d3: new customD3(d3Options),
            lineGenerator: null,
            path: null,
            stroke_color: null,
        };
        chartObject.d3.initChart();
        if (addAttr !== null) {
            for (let key in addAttr) {
                chartObject.d3.svgObj.org.attr(key, addAttr[key]);
            }
        }
        // svg에 생성할 도형 추가
        chartObject.path = null;
        // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
        chartObject.linearGenerator = d3.line();
        chartObject.linearGenerator.x(d => chartObject.d3.scale.x(d.hasOwnProperty(CHART_BASE_CONST.USE_COLUMN.SECONDS) === true ? d[CHART_BASE_CONST.USE_COLUMN.SECONDS] : d[`seconds`]));
        chartObject.linearGenerator.y(d => chartObject.d3.scale.y(d.hasOwnProperty(CHART_BASE_CONST.USE_COLUMN.VALUE) === true ? d[CHART_BASE_CONST.USE_COLUMN.VALUE] : d[`value`]));
        // null 데이타는 공백으로 처리하는 부분(모든값을 매번확인한다.)
        chartObject.linearGenerator.defined(function (d) {
                if (callback !== null) {
                    callback(d);
                }
                return (d.hasOwnProperty(CHART_BASE_CONST.USE_COLUMN.VALUE) === true ? d[CHART_BASE_CONST.USE_COLUMN.VALUE] : d[`value`]) !== null;
            }
        );
        return chartObject;
    },
    '_GET_CHART_CUSTOM_OPTION': function(selector = null, type = `chart`, forceTerm = null) {
        const _r = {
            'STROKE': null,
            'STROKE_WIDTH': null,
            'OPACITY': null,
            'FONT_SIZE': null,
            'FONT_WEIGHT': null,
            'FONT_FAMILY': null,
            'FONT_COLOR': null
        }
        if (type === `chart`) {

        }
        else if (type === `background-line`) {
            if ($(`${selector}`).length > 0) {
                _r.STROKE = $(`${selector}`).attr(`data-stroke-background-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE.BACKGROUND_LINE;
                _r.STROKE_WIDTH = $(`${selector}`).attr(`data-stroke-width-background-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE_WIDTH.BACKGROUND_LINE;
                _r.OPACITY = $(`${selector}`).attr(`data-opacity-background-line`) ?? CHART_OPTION_CONST.DEFAULT.OPACITY.BACKGROUND_LINE;
            }
            delete _r.FONT_SIZE; delete _r.FONT_WEIGHT; delete _r.FONT_FAMILY; delete _r.FONT_COLOR;
        }
        else if (type === `unit-line`) {
            if ($(`${selector}`).length > 0) {
                _r.STROKE = $(`${selector}`).attr(`data-stroke-unit-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE.UNIT_LINE;
                _r.STROKE_WIDTH = $(`${selector}`).attr(`data-stroke-width-unit-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE_WIDTH.UNIT_LINE;
                _r.OPACITY = $(`${selector}`).attr(`data-opacity-unit-line`) ?? CHART_OPTION_CONST.DEFAULT.OPACITY.UNIT_LINE;
            }
            delete _r.FONT_SIZE; delete _r.FONT_WEIGHT; delete _r.FONT_FAMILY; delete _r.FONT_COLOR;
        }
        else if (type === `normal`) {
            if ($(`${selector}`).length > 0) {
                _r.STROKE = $(`${selector}`).attr(`data-stroke`) ?? CHART_OPTION_CONST.DEFAULT.STROKE.UNIT_LINE;
                _r.STROKE_WIDTH = $(`${selector}`).attr(`data-stroke-width`) ?? CHART_OPTION_CONST.DEFAULT.STROKE_WIDTH.UNIT_LINE;
                _r.OPACITY = $(`${selector}`).attr(`data-opacity`) ?? CHART_OPTION_CONST.DEFAULT.OPACITY.UNIT_LINE;
            }
            delete _r.FONT_SIZE; delete _r.FONT_WEIGHT; delete _r.FONT_FAMILY; delete _r.FONT_COLOR;
        }
        else if (type === `unit-font`) {
            if ($(`${selector}`).length > 0) {
                _r.FONT_SIZE = $(`${selector}`).attr(`data-font-size`) ?? CHART_OPTION_CONST.DEFAULT.UNIT.FONT_SIZE;
                _r.FONT_WEIGHT = $(`${selector}`).attr(`data-font-weight`) ?? CHART_OPTION_CONST.DEFAULT.UNIT.FONT_WEIGHT;
                _r.FONT_FAMILY = $(`${selector}`).attr(`data-font-family`) ?? CHART_OPTION_CONST.DEFAULT.UNIT.FONT_FAMILY;
                _r.FONT_COLOR = $(`${selector}`).attr(`data-font-color`) ?? CHART_OPTION_CONST.DEFAULT.UNIT.FONT_COLOR;
            }
            delete _r.STROKE; delete _r.STROKE_WIDTH; delete _r.OPACITY;
        }
        else if (type === `pace-beat-line`) {
            if ($(`${selector}`).length > 0) {
                _r.STROKE = $(`${selector}`).attr(`data-stroke-pace-beat-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE.UNIT_LINE;
                _r.STROKE_WIDTH = $(`${selector}`).attr(`data-stroke-width-pace-beat-line`) ?? CHART_OPTION_CONST.DEFAULT.STROKE_WIDTH.UNIT_LINE;
                _r.OPACITY = $(`${selector}`).attr(`data-opacity-pace-beat-line`) ?? CHART_OPTION_CONST.DEFAULT.OPACITY.UNIT_LINE;
            }
            delete _r.FONT_SIZE; delete _r.FONT_WEIGHT; delete _r.FONT_FAMILY; delete _r.FONT_COLOR;
        }
        else if (type === `term_for_list`) {
            if ($(`${selector}`).length > 0) {
                const count = $(`${selector}`).attr(`data-time-seconds`) ?? CHART_OPTION_CONST.DEFAULT.TERM.LIST_SECONDS;
                return count * CHART_OPTION_CONST.DEFAULT.TERM.PER_BY_SECONDS_COUNT;
            }
            return 0;
        }
        else if (type === `term_for_vital`) {
            if ($(`${selector}`).length > 0) {
                const count = $(`${selector}`).attr(`data-time-seconds`) ?? CHART_OPTION_CONST.DEFAULT.TERM.DETAIL_SECONDS;
                return count * CHART_OPTION_CONST.DEFAULT.TERM.PER_BY_SECONDS_COUNT;
            }
            return 0;
        }
        else if (type === `term_for_middle`) {
            if ($(`${selector}`).length > 0) {
                const count = $(`${selector}`).attr(`data-time-seconds`) ?? (forceTerm ?? CHART_OPTION_CONST.DEFAULT.TERM.MIDDLE_SECONDS);
                return count * CHART_OPTION_CONST.DEFAULT.TERM.PER_BY_SECONDS_COUNT;
            }
            return 0;
        }
        else if (type === `volt`) {
            if ($(`${selector}`).length > 0) {
                const count = $(`${selector}`).attr(`data-volt`) ?? CHART_OPTION_CONST.DEFAULT.TERM.LIST_VOLT;
                return count * CHART_OPTION_CONST.DEFAULT.TERM.PER_BY_VOLT_COUNT;
            }
            return 0;
        }
        return _r;
    },
    '_GET_PARSING_UNIT_SIZE': function(mv, s) {
        const _r = {
            height: 2,
            width: 1
        }
        if (mv === 5) {
            _r.height = 1;
        }
        if (mv === 20) {
            _r.height = 4;
        }
        if (s === 40) {
            _r.width = 0.25;
        }
        if (s === 20) {
            _r.width = 0.5;
        }
        return _r;
    },
    '_CREATE_BACKGROUND_LINE': function (chartObj, options = null, widthCount = 50, heightCount = 8) {
        const useBackgroundImage = JSON.parse($(`#${chartObj.d3.getObjDivName().parent}`).attr(`data-background-image-use`));
        if (useBackgroundImage === true) {
            const backgroundImageSrc = $(`#${chartObj.d3.getObjDivName().parent}`).attr(`data-background-image-src`);
            const backgroundImageSize = $(`#${chartObj.d3.getObjDivName().parent}`).attr(`data-background-image-size`);
            chartObj.d3.svgObj.org.style('background-image', backgroundImageSrc);
            chartObj.d3.svgObj.org.style('background-size', backgroundImageSize);
        }
        else {
            const size = chartObj.d3.getSvgSize();
            const unit = {
                x: size.width / widthCount,
                y: size.height / heightCount
            }
            // console.log("unit::::", unit);
            unit.subX = unit.x / 5;
            unit.subY = unit.y / 5;
            const _ops = {
                d: null,
                fill: "none",
                stroke_width: Number(options.STROKE_WIDTH),
                stroke: options.STROKE,
                opacity: Number(options.OPACITY),
                class: null
            }
            for (let i = 1; i <= heightCount; i++) {
                let __o = Array.deepCopy(_ops);
                if (i < heightCount) {
                    __o.d = `M${0},${i * unit.y} L${size.width},${i * unit.y}`;
                    __o.class = BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.WIDTH.MAIN;
                    customD3.drawSimpleLine(chartObj.d3.svgObj.org, __o);
                }
                __o.opacity = __o.opacity / 2;
                if((MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && (GBL.CONSTANTS.get(`NOW_ACTION`) === `review` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording-detail` || GBL.CONSTANTS.get(`NOW_ACTION`) === `report`)) || (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && $(`#ecgStripChartFor100_chart`).length > 0)) {
                    for (let j = (i - 1) * 5 + 1; j < ((i - 1) * 5 + 1) + 4; j++) {
                        __o.d = `M${0},${j * unit.subY} L${size.width},${j * unit.subY}`;
                        __o.class = BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.WIDTH.SUB;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, __o);
                    }
                }
            }
            for (let i = 1; i <= widthCount; i++) {
                let __o = Array.deepCopy(_ops);
                if (i < widthCount) {
                    __o.d = `M${i * unit.x},${0} L${i * unit.x},${size.height}`;
                    __o.class = BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.HEIGHT.MAIN;
                    customD3.drawSimpleLine(chartObj.d3.svgObj.org, __o);
                }
                __o.opacity = __o.opacity / 2;
                if((MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && (GBL.CONSTANTS.get(`NOW_ACTION`) === `review` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording-detail` || GBL.CONSTANTS.get(`NOW_ACTION`) === `report`)) || (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && $(`#ecgStripChartFor100_chart`).length > 0)) {
                    for (let j = (i - 1) * 5 + 1; j < ((i - 1) * 5 + 1) + 4; j++) {
                        __o.d = `M${j * unit.subX},${0} L${j * unit.subX},${size.height}`;
                        __o.class = BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.HEIGHT.SUB;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, __o);
                    }
                }
            }
        }
    },
    '_CREATE_UNIT_LINE': function (chartObj, options, count = {marginLeft: 2, marginBottom: 1, chartWidth: 50, chartHeight: 8}, mv = 10, s = 10, cHeight = null, startPt = null) { // startPt = {x: 15, y: -5}, 단위의 명시적인 위치 지정
        const size = chartObj.d3.getSvgSize();
        let {height, width} = UTIL._GET_PARSING_UNIT_SIZE(mv, s);
        if (cHeight !== null) {
            height = cHeight;
        }
        const _d = {
            x: size.width / count.chartWidth,
            y: size.height / count.chartHeight
        }
        const _u = {
            x: _d.x * width,
            y: _d.y * height
        }
        const _p = {
            x: _d.x * count.marginLeft,
            // x: 15,
            y: size.height - (_d.y * count.marginBottom)
            // y: size.height - 5
        }
        if (startPt !== null) {
            _p.x = startPt.x;
            _p.y = size.height + startPt.y;
        }
        if ($(`#${chartObj.d3.svgObj.org.attr("id")}_ecgChartUnitLine`).length > 0) {
            d3.select(`#${chartObj.d3.svgObj.org.attr("id")}_ecgChartUnitLine`)
                .attr(`d`, function () {
                    return `M${_p.x},${_p.y} L${_p.x},${_p.y - _u.y} L${_p.x + _u.x},${_p.y - _u.y} L${_p.x + _u.x},${_p.y}`;
                });
        }
        else {
            let _op = {
                d: `M${_p.x},${_p.y} L${_p.x},${_p.y - _u.y} L${_p.x + _u.x},${_p.y - _u.y} L${_p.x + _u.x},${_p.y}`,
                fill: `none`,
                stroke_width: options.STROKE_WIDTH,
                stroke: options.STROKE,
                opacity: options.OPACITY,
                id: `${chartObj.d3.svgObj.org.attr("id")}_ecgChartUnitLine`
            }
            customD3.drawSimpleLine(chartObj.d3.svgObj.org, _op);
        }
    },
    '_CREATE_UNIT_TEXT': function (chartObj, selectorId, text, position, options) {
        if($(`#${selectorId}`).length >= 1) {
            $(`#${selectorId}`).html(text);
        }
        else {
            const _op = {
                font_family: options.FONT_FAMILY,
                font_size: options.FONT_SIZE,
                font_weight: options.FONT_WEIGHT,
                fill: options.FONT_COLOR,
                x: position.x,
                y: position.y,
                id: `${selectorId}`
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, text, _op);
        }
    },
    '_CREATE_CHART_LINE': function (chartObj, datas, chartOption) {
        if(chartObj.path === null) {
            chartObj.path = chartObj.d3.svgObj.org.append("path");
        }
        chartObj.path.data(datas);
        chartObj.path.attr("d", chartObj.linearGenerator(datas));
        chartObj.path.attr("fill", `none`);
        chartObj.path.attr("stroke-width", chartOption.STROKE_WIDTH);
        chartObj.path.attr("stroke", chartOption.STROKE);
    },
    '_IS_LEAD_OFF': function(measurementCode = null) {
        const obj = $(`#div${measurementCode}`).find(`#chart-ecg`);
        if (obj.hasClass("leadOff") === true) {
            return true;
        }
        return false;
    },
    // recording/report 에서 사용하는 y축 재설정 공통함수
    // 데이타의 min/max 길이가 < 4mv 면 남은 값을 / 2의 값을 각각 min/max에 더해준다.
    // 데이타의 min/max 길이가 > 4mv 면 median 값을 구해 해당값이 평균의 아래/위를 판단하여, 4mv/24의 값을 더해주고 그 기준점으로 4mv 를 +- 해준다.
    '___GET_MIN_MAX_Y': function (checkEcgDatas, divName) {
        let minMax = null;
        const minMaxValue = customD3.getDataMinMax(checkEcgDatas, CHART_BASE_CONST.USE_COLUMN.VALUE, false, [29.999, -100]);
        const median = customD3.getMedian(checkEcgDatas, CHART_BASE_CONST.USE_COLUMN.VALUE, [29.999, -100]);
        const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 1000) / 1000;
        const _volt = Math.floor(Number(UTIL._GET_CHART_CUSTOM_OPTION(`#${divName.chartId}`, `volt`)) / 2 * 1000) / 1000;
        const _checkVolt = Math.floor(_volt / 2 * 1000) / 1000; // 4인데, _volt는 칸수로 하다보니 8이여서 2로 한번 더 나눔
        const _checkVolt2 = Math.floor((_volt - (minMaxValue[1] - minMaxValue[0])) / 2 * 1000) / 1000;
        if (_checkRange > _checkVolt) {
            const _cv = Math.floor(_volt / 24 * 100) / 100; // 미세한 여백을 주기 위해서 처리
            if (median <= _checkRange) {
                minMax = [minMaxValue[0] - _cv, minMaxValue[0] - _cv + CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT];
            }
            else {
                minMax = [minMaxValue[1] + _cv - CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT, minMaxValue[1] + _cv];
            }
        }
        else {
            minMax = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
        }


        return minMax;
    },
    '____CREATE_ARRHYTHMIA_RECT': function (chartObj, info, className = `arrhythmia`) {
        const arrhy = chartObj.d3.svgObj.org.append("g");
        arrhy.style("opacity", 1);
        // 배경
        let rect = arrhy.append("rect");
        rect.attr("x", info.x)
        rect.attr("y", info.y)
        rect.attr("width", info.width)
        rect.attr("height", info.height)
        rect.attr("fill", info.color)
        rect.attr("opacity", 0.2);
        // 테두리
        rect = arrhy.append("rect");
        rect.attr("x", info.x);
        rect.attr("y", info.y);
        rect.attr("width", info.width);
        rect.attr("height", info.height);
        rect.attr("stroke", info.color);
        rect.attr("fill", `transparent`);
        rect.attr("opacity", 1);
        if (info.showName === true) {
            const size = chartObj.d3.getSvgSize();
            const options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                x: info.x < 0 ? 0 : info.x,
                y: info.y + Math.round(info.height / 2),
                fill: info.color,
                text_anchor: `start`
            }
            customD3.drawSimpleText(arrhy, info.name, options);
            options.x = info.width + info.x > size.width ? size.width : info.width + info.x;
            options.text_anchor = `end`;
            customD3.drawSimpleText(arrhy, info.name, options);
            arrhy.attr(`class`, className);
            arrhy.attr(`data-unique-code`, info.code);
            arrhy.attr(`data-unique-id`, info.id);
            arrhy.attr(`data-start-seconds`, info.startSeconds);
            arrhy.attr(`data-end-seconds`, info.endSeconds);
            arrhy.attr(`data-type-code`, info.typeCode);
            arrhy.style(`cursor`, `pointer`);
            if (info.hasOwnProperty(`etc`) === true) {
                for (let key in info.etc) {
                    arrhy.attr(key, info.etc[key]);
                }
            }
        }
        else {
            arrhy.attr(`class`, className);
            arrhy.attr(`data-unique-id`, info.id);
        }
        return arrhy;
    },
    '____GET_D3_CHART_OPTIONS': function (divInfo, dataInfo, durationInfo = null, size = null) {
        const result = {
            type: "line",
            divName: {
                parent: divInfo.chartId,
                chart: divInfo.childId
            },
            size: {
                width: $(`#${divInfo.chartId}`).innerWidth(),
                height: $(`#${divInfo.chartId}`).innerHeight()
            },
            data: {
                datas: null,
                info: {
                    x: CHART_BASE_CONST.USE_COLUMN.SECONDS,
                    y: CHART_BASE_CONST.USE_COLUMN.VALUE
                },
                minMax: dataInfo.minMax
            }
        };
        if (dataInfo.hasOwnProperty(`datas`) === true) {
            result.data.datas = dataInfo.datas;
        }
        if (divInfo.hasOwnProperty(`scrollParentId`) === true) {
            result.divName.scrollParentId = divInfo.scrollParentId;
        }
        if (size !== null && size.hasOwnProperty(`scrollHeight`) === true) {
            result.size.scrollHeight = size.scrollHeight;
        }
        if (durationInfo !== null) {
            result.time = durationInfo;
        }
        return result;
    },
}