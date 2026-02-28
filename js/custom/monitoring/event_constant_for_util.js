let mouseMove = null;
let chartIdForPrefix = null;
let arrayChartIdForPrefix = {
    forStrip: null,
    for10: null
};
let info = null;
let ecgFor10Edit = {
    mode: null,
    action: null,
    caliper: {
        start: -1,
        end: -1
    },
    addRhythm: {
        start: -1,
        end: -1
    },
    endCallback: null
}
let ecgFor10FindDataTerm = 10; // seconds
let nowMv = 10;
let mouseLineMargin = - 5;
let stripIndex = 0;
let depth = 1;
const mouseActionInfo =  {
    move: {
        center: {
            class: "mouse-move-center-dot-line",
            dasharray: "3 3"
        },
        line: {
            class: {
                top: "mouse-move-top-line",
                right: "mouse-move-right-line",
                bottom: "mouse-move-bottom-line",
                left: "mouse-move-left-line",
            }
        },
        style: {
            color: "#f102e5",
            width: "3px",
            opacity: 0
        }
    },
    click: {
        center: {
            class: "mouse-click-center-dot-line",
            dasharray: "3 3"
        },
        line: {
            class: {
                top: "mouse-click-top-line",
                right: "mouse-click-right-line",
                bottom: "mouse-click-bottom-line",
                left: "mouse-click-left-line",
            }
        },
        style: {
            color: "#bd03b4",
            width: "3px",
            opacity: 0
        }
    }
}
export const EVENT_STRIP_UTIL = {
    _setEcgFor10EditMode: function(mode, action, endCallback = null) {
        ecgFor10Edit.mode = mode;
        ecgFor10Edit.action = action;
        if(endCallback !== null) {
            ecgFor10Edit.endCallback = endCallback;
        }
        return void(0);
    },
    _setEcgFor10FindDataTerm: function(value) {
        ecgFor10FindDataTerm = value;
        return void(0);
    },
    _setNowMv: function(value) {
        nowMv = value;
        return void(0);
    },
    _setStripIndex: function(value) {
        stripIndex = value;
        return void(0);
    },
    _getEcgFor10FindDataTerm: function() {
        return ecgFor10FindDataTerm;
    },
    _getNowMv: function() {
        return nowMv;
    },
    _getStripIndex: function() {
        return stripIndex;
    },
    _getAddRhythmSeconds: function() {
        return ecgFor10Edit.addRhythm;
    },
    _canNext: function() {
        let nowStripIndex = EVENT_STRIP_UTIL._getStripIndex();
        if(nowStripIndex + depth >= info.response.forStrip.lastIndex) {
            return false;
        }
        return true;
    },
    _canPrev: function() {
        let nowStripIndex = EVENT_STRIP_UTIL._getStripIndex();
        if(nowStripIndex - depth <= 1) {
            return false;
        }
        return true;
    },
    _nowDateTimeChecked: function(choiceSeconds = null) {
        // 선택된 시간이 어디에 속해있는지 확인한다.
        let choiceChartObj = null;
        let choiceChartPt = 0;
        let choiceEcgDatas = null;
        let originalMinMax = null;
        for(let m = 0; m < 12; m++) {
            choiceChartObj = info.chartObj.forStrip[m];
            originalMinMax = choiceChartObj.d3.getMinMax();
            // console.log("Math.floor(originalMinMax.x[0]) < choiceSeconds + (ecgFor10FindDataTerm / 2) && choiceSeconds - (ecgFor10FindDataTerm / 2) < Math.floor(originalMinMax.x[1])::::::::::", `${Math.floor(originalMinMax.x[0])} < ${choiceSeconds + (ecgFor10FindDataTerm / 2)} && ${choiceSeconds - (ecgFor10FindDataTerm / 2)} < ${Math.floor(originalMinMax.x[1])}`)
            if(Math.floor(originalMinMax.x[0]) < choiceSeconds && choiceSeconds < Math.floor(originalMinMax.x[1])) {
                choiceChartPt = m;
                choiceEcgDatas = choiceChartObj.d3.getSvgDatas();
                break;
            }
        }
        EVENT_STRIP_UTIL._mouseAction.lineForShowForChoiceSecond(choiceSeconds, choiceChartPt, "click", choiceChartObj, choiceEcgDatas);
    },
    _changeStripFor10: function() {
        EVENT_STRIP_UTIL._ecgInitFor10();
        info.response.for10 = custom.request.api(GBL.API.URL.ECG.GET_ECG, EVENT_STRIP_UTIL._getEcgFor10Params(), null, null, info.param.header);
        if(info.response.for10.result === true) {
            let originalMinMax = info.chartObj.for10.d3.getMinMax();
            let minMax = {
                x: [info.stripChoiceSeconds.for10 - (ecgFor10FindDataTerm / 2), info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2)],
                y: [originalMinMax.y[0], originalMinMax.y[1]]
            };
            info.echJsonFor10 = info.response.for10.ecgRawDataSimpleList;
            info.chartObj.for10.d3.reSetMinMax(minMax, ["x", "y"]);
            EVENT_STRIP_UTIL._runEcgGraphForDrawLine(info.chartObj.for10, info.echJsonFor10, info);
            EVENT_STRIP_UTIL._changeStripFor10DateTimeTermText();
            EVENT_STRIP_UTIL._changeStripFor10BaselineText();
        }
        if($(`#dateMove`).length > 0) {
            $(`#dateMove`).val(Date.addSeconds(info.measurement.startDateTime, info.stripChoiceSeconds.for10).toString("yyyy-MM-dd HH:mm:ss"));
        }
    },
    _changeStripFor10DateTimeTermText: function(isSet = true) {
        let originalMinMax = info.chartObj.for10.d3.getMinMax();
        let contentsByText = ` / ${Date.addSeconds(info.measurement.startDateTime, Math.floor(originalMinMax.x[0])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(info.measurement.startDateTime, Math.floor(originalMinMax.x[1])).toString("yyyy-MM-dd HH:mm:ss")}`;
        if(isSet === true) {
            $(`#${info.chartObj.for10.d3.svgObj.org.attr("id")}_dateTimeTerm`).html(contentsByText);
        }
        else {
            return contentsByText;
        }
    },
    _changeStripFor10BaselineText: function() {
        let contentsByText = ` / baseline: ${info.ecgBaseline}`;
        $(`#${info.chartObj.for10.d3.svgObj.org.attr("id")}_baseline`).html(contentsByText);
    },
    _changeStripFor10UnitParams: function(chartObj, mV) {
        let unitInfo = {
            speed: "25.0",
            sizeForWidth: 52,
            xAddMargin: 2.1
        }
        // if(ecgFor10FindDataTerm === 2.5) {
        //     unitInfo.speed = 6.25;
        //     unitInfo.sizeForWidth = 12.9;
        //     unitInfo.xAddMargin = 0.530;
        // }
        // else if(ecgFor10FindDataTerm === 5) {
        //     unitInfo.speed = 12.5;
        //     unitInfo.sizeForWidth = 25.9;
        //     unitInfo.xAddMargin = 1.05;
        // }
        // else if(ecgFor10FindDataTerm === 20) {
        //     unitInfo.speed = 50.0;
        //     unitInfo.sizeForWidth = 104;
        //     unitInfo.xAddMargin = 4.1;
        // }

        if(ecgFor10FindDataTerm === 40) {
            unitInfo.speed = "6.25";
            unitInfo.sizeForWidth = 209;
            unitInfo.xAddMargin = 8.530;
        }
        else if(ecgFor10FindDataTerm === 5) {
            unitInfo.speed = "50.0";
            unitInfo.sizeForWidth = 25.9;
            unitInfo.xAddMargin = 1.05;
        }
        else if(ecgFor10FindDataTerm === 20) {
            unitInfo.speed = "12.5";
            unitInfo.sizeForWidth = 104;
            unitInfo.xAddMargin = 4.1;
        }

        let size = chartObj.d3.getSvgSize();
        let unitSize = {
            line: {
                x: size.width / unitInfo.sizeForWidth,
                y: size.height / 8
            }
        }
        // let xAddMargin = 1;
        let text = `${unitInfo.speed} mm/s &nbsp;&nbsp;&nbsp; ${mV} mm/mV`;
        let calUnit = 2;
        if (mV == 20) {
            calUnit = 4;
            // text = `${unitInfo.speed} mm/s &nbsp;&nbsp;&nbsp; 20 mm/mV`;
        }
        else if (mV == 5) {
            calUnit = 1;
            // text = `${unitInfo.speed} mm/s &nbsp;&nbsp;&nbsp; 5 mm/mV`;
        }
        return [unitInfo.xAddMargin, text, calUnit, unitSize];
    },
    _changeStripFor10UnitParamPosition: function(chartObj) {
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let chart_desc_txt_x = margin.left + 5;
        let chart_desc_txt_y = size.height + margin.top - 5;
        return {
            text: {
                x: chart_desc_txt_x,
                y: chart_desc_txt_y
            },
            line: {
                x: eval(size.width / 52 + margin.left) + 1,
                y: eval(size.height + margin.top - size.height / 8)
            }
        }
    },
    _changeStripFor10UnitText: function(svg, text, type = "create", position = null) {
        if(type === "change") {
            $(`#${svg.attr("id")}_ecgChartUnit`).html(text);
        }
        else {
            let options = {
                font_family: "sans-serif",
                font_size: 9,
                font_weight: 500,
                x: position.text.x,
                y: position.text.y,
                id: `${svg.attr("id")}_ecgChartUnit`
            }
            if(info.hasOwnProperty("chartOption") === true) {
                options.fill = info.chartOption.color.unitText;
            }
            customD3.drawSimpleText(svg, text, options);
        }
    },
    _changeStripFor10UnitLine: function(svg, xAddMargin, size, calUnit, position, type = "create") {
        // if(ecgFor10FindDataTerm === 2.5) {
        //     xAddMargin = 0;
        // }
        // else if(ecgFor10FindDataTerm === 5) {
        //     xAddMargin = 0;
        // }
        // else if(ecgFor10FindDataTerm === 20) {
        //     xAddMargin = 0;
        // }
        let x = position.line.x + (xAddMargin * size.line.x);
        let y = position.line.y;
        if(type === "change") {
            d3.select(`#${svg.attr("id")}_ecgChartUnitLine`)
                .attr("d", function () {
                    return `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`;
                });
        }
        else {
            let color = "#000000";
            if(info.hasOwnProperty("chartOption") === true) {
                color = info.chartOption.color.unitLine;
            }
            let options = {
                d: `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`,
                fill: "none",
                stroke_width: 2,
                stroke: color,
                opacity: 1,
                id: `${svg.attr("id")}_ecgChartUnitLine`
            }
            customD3.drawSimpleLine(svg, options);
        }
    },
    _changeStrip: function(eventValue, paramsEventValue, changeFor10 = true) {
        info.response.forStrip = custom.request.api(GBL.API.URL.ECG.GET_ECG_FOR_STRIP, EVENT_STRIP_UTIL._getEcgForStripParams(eventValue, info), null, null, info.param.header);
        if(info.response.forStrip.result === true) {
            info.ecgJson = info.response.forStrip.ecgRawDataSimpleList;
            // // 새로 baseline 구하기
            // info.ecgBaseline = parseFloat(SOCKET_D3.CHART.getBaseline(info.ecgJson).toFixed(4));
            for(let i = 0; i < info.chartObj.forStrip.length; i++) {
                let chartObj = info.chartObj.forStrip[i];
                let [parsingEcgDatas, firstSeconds, lastSeconds] = EVENT_STRIP_UTIL._getEcgDataForPt(info.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS], i, info.ecgJson, "strip");
                $(`#contentsByStripDate${i}`).text(Date.addSeconds(info.measurement.startDateTime, Math.floor(parsingEcgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("MM/dd"));
                $(`#contentsByStripTime${i}`).text(Date.addSeconds(info.measurement.startDateTime, Math.floor(parsingEcgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("HH:mm:ss"));
                let originalMinMax = chartObj.d3.getMinMax();
                let minMax = {
                    x: [originalMinMax.x[0], originalMinMax.x[1]],
                    // y: [info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.min, info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.max]
                    y: [originalMinMax.y[0], originalMinMax.y[1]]
                };
                if(eventValue !== null) {
                    minMax['x'][0] = minMax['x'][0] + paramsEventValue;
                    minMax['x'][1] = minMax['x'][1] + paramsEventValue;
                }
                else {
                    minMax['x'][0] = firstSeconds;
                    minMax['x'][1] = lastSeconds;
                }
                chartObj.d3.reSetMinMax(minMax, ["x", "y"]);
                chartObj.d3.reSetDatasForOnly(parsingEcgDatas);
                EVENT_STRIP_UTIL._runEcgGraphForDrawLine(chartObj, parsingEcgDatas, info);
            }
            for(let m = 0; m < 12; m++) {
                EVENT_STRIP_UTIL._mouseAction.lineForHide(m, "click");
            }
            EVENT_STRIP_UTIL._nowDateTimeChecked(info.stripChoiceSeconds.forStrip);

            // 10초 변경
            if(changeFor10 === true) {
                info.stripChoiceSeconds.for10 = info.stripChoiceSeconds.forStrip;
                EVENT_STRIP_UTIL._changeStripFor10();
            }
        }
    },
    _mouseAction: {
        lineForCreateRun: function(obj, className, styleInfo, dasharray = null) {
            let path = obj.append("path")
                .attr("class", className)
                .style("stroke", styleInfo.color)
                .style("stroke-width", styleInfo.width)
                .style("opacity", styleInfo.opacity);
            if(dasharray !== null) {
                path.style("stroke-dasharray", dasharray);
            }
        },
        lineForCreate: function(pt, type = "move") {
            if(type === "move") {
                mouseMove = info.chartObj.forStrip[pt].d3.svgObj.org.append("g").attr("class", "mouse-move-effects");
            }
            EVENT_STRIP_UTIL._mouseAction.lineForCreateRun(mouseMove, mouseActionInfo[type].center.class, mouseActionInfo[type].style, mouseActionInfo[type].center.dasharray);
            EVENT_STRIP_UTIL._mouseAction.lineForCreateRun(mouseMove, mouseActionInfo[type].line.class.top, mouseActionInfo[type].style);
            EVENT_STRIP_UTIL._mouseAction.lineForCreateRun(mouseMove, mouseActionInfo[type].line.class.right, mouseActionInfo[type].style);
            EVENT_STRIP_UTIL._mouseAction.lineForCreateRun(mouseMove, mouseActionInfo[type].line.class.bottom, mouseActionInfo[type].style);
            EVENT_STRIP_UTIL._mouseAction.lineForCreateRun(mouseMove, mouseActionInfo[type].line.class.left, mouseActionInfo[type].style);
        },
        lineForHide: function(pt, type = "move") {
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].center.class}`).style("opacity", "0");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.top}`).style("opacity", "0");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.right}`).style("opacity", "0");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.bottom}`).style("opacity", "0");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.left}`).style("opacity", "0");
        },
        lineForShow: function(pt, centerShow = true, type = "move") {
            if(centerShow === true) {
                d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].center.class}`).style("opacity", "1");
            }
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.top}`).style("opacity", "1");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.right}`).style("opacity", "1");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.bottom}`).style("opacity", "1");
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[type].line.class.left}`).style("opacity", "1");
        },
        lineForShowForChoiceSecond: function(choiceSecond, pt, actionType = "move", chartObj, ecgDatas) {
            for(let m = 0; m < 12; m++) {
                EVENT_STRIP_UTIL._mouseAction.lineForHide(m, actionType);
            }
            EVENT_STRIP_UTIL._mouseAction.lineForShow(pt, true, actionType);
            let margin = chartObj.d3.getSvgMargin();
            let size = chartObj.d3.getSvgSize();
            let minmax = chartObj.d3.getMinMax();

            let centerPt = chartObj.d3.scale.x(choiceSecond)
            let selected_v = chartObj.d3.scale.x.invert(centerPt); // 마우스 위치의 x 값이 구해진다.
            let left = chartObj.d3.scale.x(selected_v - (ecgFor10FindDataTerm / 2));
            let right = chartObj.d3.scale.x(selected_v + (ecgFor10FindDataTerm / 2));
            // 가운데 선
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[actionType].center.class}`)
                .attr("d", function () {
                    return `M${centerPt},${eval(size.height - margin.bottom)} ${centerPt},${margin.top}`;
                });

            // 영역(좌/우로 5초씩 그리기)
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[actionType].line.class.top}`)
                .attr("d", function () {
                    return `M${left},0 ${right},0`;
                });
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[actionType].line.class.right}`)
                .attr("d", function () {
                    return `M${right},0 ${right},${eval(size.height - margin.bottom)}`;
                });
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[actionType].line.class.bottom}`)
                .attr("d", function () {
                    return `M${left},${eval(size.height - margin.bottom)} ${right},${eval(size.height - margin.bottom)}`;
                });
            d3.select(`#${arrayChartIdForPrefix.forStrip}${pt}_chart .${mouseActionInfo[actionType].line.class.left}`)
                .attr("d", function () {
                    return `M${left},0 ${left},${eval(size.height - margin.bottom)}`;
                });


            // left 가 0보다 작으면 위쪽그래프 우측에 또 그린다.
            if(left < 0 && pt > 0) {
                // let size = chartObj.d3.getSvgSize();
                let backPt = pt - 1;
                let backChartObj = info.chartObj.forStrip[backPt];
                let backLeftSeconds = selected_v - (ecgFor10FindDataTerm / 2);
                let backLeft = backChartObj.d3.scale.x(backLeftSeconds);
                let backRight = backChartObj.d3.scale.x(backLeftSeconds + (ecgFor10FindDataTerm / 2)); // 넘치는 부분은 안보인다.
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.top}`)
                    .attr("d", function () {
                        return `M${backLeft},0 ${backRight},0`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.right}`)
                    .attr("d", function () {
                        return `M${backRight},0 ${backRight},${eval(size.height - margin.bottom)}`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.bottom}`)
                    .attr("d", function () {
                        return `M${backLeft},${eval(size.height - margin.bottom)} ${backRight},${eval(size.height - margin.bottom)}`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.left}`)
                    .attr("d", function () {
                        return `M${backLeft},0 ${backLeft},${eval(size.height - margin.bottom)}`;
                    });

                if(pt > 0) {
                    EVENT_STRIP_UTIL._mouseAction.lineForShow(pt - 1, false, actionType);
                }
            }
            // right 가 마지막 값보다 크면 아래쪽그래프 좌측에 또 그린다.
            if(selected_v + (ecgFor10FindDataTerm / 2) > Math.floor(minmax.x[1]) && pt < 11) {
                let backPt = pt + 1;
                let backChartObj = info.chartObj.forStrip[backPt];
                let backRightSeconds = selected_v + (ecgFor10FindDataTerm / 2);
                let backLeft = backChartObj.d3.scale.x(backRightSeconds - ecgFor10FindDataTerm); // 넘치는 부분은 안보인다.
                let backRight = backChartObj.d3.scale.x(backRightSeconds);
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.top}`)
                    .attr("d", function () {
                        return `M${backLeft},0 ${backRight},0`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.right}`)
                    .attr("d", function () {
                        return `M${backRight},0 ${backRight},${eval(size.height - margin.bottom)}`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.bottom}`)
                    .attr("d", function () {
                        return `M${backLeft},${eval(size.height - margin.bottom)} ${backRight},${eval(size.height - margin.bottom)}`;
                    });
                d3.select(`#${arrayChartIdForPrefix.forStrip}${backPt}_chart .${mouseActionInfo[actionType].line.class.left}`)
                    .attr("d", function () {
                        return `M${backLeft},0 ${backLeft},${eval(size.height - margin.bottom)}`;
                    });
                if(pt < 11) {
                    EVENT_STRIP_UTIL._mouseAction.lineForShow(pt + 1, false, actionType);
                }
            }
        }
    },
    _getD3ChartOptions: function(allDatas, pt, datas, chartIdForPrefix, type) {
        let chartId = `${chartIdForPrefix}${pt}`;
        let childId = `${chartIdForPrefix}${pt}_chart`;
        // let baseline = parseFloat(SOCKET_D3.CHART.getBaseline(datas).toFixed(4));
        let checkTerm = 60;
        if(type === "for10") {
            checkTerm = ecgFor10FindDataTerm;
        }
        let startSeconds = allDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm);
        let minMax = {
            // x: [datas[0].seconds, datas[0].seconds + checkTerm],
            x: [startSeconds, startSeconds + checkTerm],
            y: [info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.min, info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.max]
        };
        if(EVENT_STRIP_UTIL._getNowMv() !== 10) {
            if(EVENT_STRIP_UTIL._getNowMv() === 5) {
                minMax.y = [info.ecgBaseline - 2, info.ecgBaseline + 6];
            }
            else if(EVENT_STRIP_UTIL._getNowMv() === 20) {
                minMax.y = [info.ecgBaseline - 0.5, info.ecgBaseline + 1.5];
            }
        }
        let d3Options = {
            type: "line",
            divName: {
                parent: chartId,
                chart: childId
            },
            size: {
                width: $(`#${chartId}`).innerWidth(),
                height: $(`#${chartId}`).innerHeight()
            },
            data: {
                datas: datas,
                info: {
                    x: CUSTOM.CHART.CHART_USE_COLUMN.SECONDS,
                    y: CUSTOM.CHART.CHART_USE_COLUMN.VALUE
                },
                minMax: minMax
            }
        };
        return d3Options;
    },
    _ecgDrawUnitOn10Strip: function(chartObj, mV, position, type = "create") {
        // 운영 서버에서도 표시되게, 인증시 필요
        let xAddMargin = 1;
        let text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 10 mm/mV`;
        let calUnit = 2;
        let unitSize = null;
        // if (mV == 20) {
        //     calUnit = 4;
        //     text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 20 mm/mV`;
        // }
        //
        // else if (mV == 5) {
        //     calUnit = 1;
        //     text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 5 mm/mV`;
        // }

        [xAddMargin, text, calUnit, unitSize] = EVENT_STRIP_UTIL._changeStripFor10UnitParams(chartObj, mV);
        EVENT_STRIP_UTIL._changeStripFor10UnitText(chartObj.d3.svgObj.org, text, type, position);

        EVENT_STRIP_UTIL._changeStripFor10UnitLine(chartObj.d3.svgObj.org, xAddMargin, unitSize, calUnit, position, type)
        // let x = position.line.x + (xAddMargin * size.line.x);
        // let y = position.line.y;
        // customD3.drawSimpleLine(svg, {
        //     d: `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`,
        //     fill: "none",
        //     stroke_width: 2,
        //     stroke: "#000000",
        //     opacity: 1,
        //     id: `${svg.attr("id")}_ecgChartUnitLine`
        // });
    },


    _ecgDrawMouseLineOn10Strip: function(svg, color = "#f30622", type = "create") {
        if($(`#${svg.attr("id")} .mouse-line-move`).length <= 0 && type === "create") {
            svg.append("path") // this is the black vertical line to follow mouse
                .attr("class", "mouse-line-move")
                .style("stroke", color)
                .style("stroke-width", "1px")
                .style("opacity", "0");
        }
        else if($(`#${svg.attr("id")} .mouse-line-move`).length > 0 && type === "delete") {
            $(`#${svg.attr("id")} .mouse-line-move`).remove();
        }
        return void(0);
    },
    _ecgDrawRangeOn10Strip: function(svg, type = "create") {
        if($(`#${svg.attr("id")} .range`).length <= 0 && type === "create") {
            svg.append("rect")
                .attr("class", "range")
                .style("fill", "transparent")
                .style("stroke", "grey")
                .style("opacity", "0");
        }
        else if($(`#${svg.attr("id")} .range`).length > 0 && type === "delete") {
            $(`#${svg.attr("id")} .range`).remove();
        }
        else if($(`#${svg.attr("id")} .range`).length > 0 && type === "hide") {
            $(`#${svg.attr("id")} .range`).css("opacity", "0");
        }
        return void(0);
    },
    _getMoveLinePosition(mouse, chartObj, size, position) {
        let height = size.height - 8;
        let width = size.width - 8;
        let startX = 4;
        let startY = 4;

        if (ecgFor10Edit.action == "horizontal") {
            let x1 = chartObj.d3.scale.x(position.start);
            let x2 = mouse[0] + mouseLineMargin;
            startX = x1;
            width = x2 - x1;
            if(x1 > x2) {
                startX = x2;
                width = x1 - x2;
            }
        }
        else if (ecgFor10Edit.action === "vertical") {
            let y1 = chartObj.d3.scale.y(position.start);
            let y2 = mouse[1];

            startY = y1;
            height = y2 - y1;
            if(y1 > y2) {
                startY = y2;
                height = y1 - y2;
            }
        }
        return {width: width, height: height, startX: startX, startY: startY};
    },


    _ecgDrawCaliperMouseLineOn10Strip: function(svg, type = "create") {
        if($(`#${svg.attr("id")} .caliper-mouse-line-move`).length <= 0 && type === "create") {
            svg.append("path") // this is the black vertical line to follow mouse
                .attr("class", "caliper-mouse-line-move")
                .style("stroke", "#f30622")
                .style("stroke-width", "1px")
                .style("opacity", "0");
        }
        else if($(`#${svg.attr("id")} .caliper-mouse-line-move`).length > 0 && type === "delete") {
            $(`#${svg.attr("id")} .caliper-mouse-line-move`).remove();
        }
        return void(0);
    },
    _ecgDrawCaliperTooltipOn10Strip: function(svg, type = "create") {
        if($(`#${svg.attr("id")} .caliper-tooltip`).length <= 0 && type === "create") {
            let tooltip = svg.append("g")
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
        else if($(`#${svg.attr("id")} .caliper-tooltip`).length > 0 && type === "delete") {
            $(`#${svg.attr("id")} .caliper-tooltip`).remove();
        }
        return void(0);
    },
    _ecgDrawCaliperRangeOn10Strip: function(svg, type = "create") {
        if($(`#${svg.attr("id")} .caliper-range`).length <= 0 && type === "create") {
            svg.append("rect")
                .attr("class", "caliper-range")
                .style("fill", "transparent")
                .style("stroke", "grey")
                .style("opacity", "0");
        }
        else if($(`#${svg.attr("id")} .caliper-range`).length > 0 && type === "delete") {
            $(`#${svg.attr("id")} .caliper-range`).remove();
        }
        return void(0);
    },
    _ecgInitFor10: function(ignore = null) {
        if(ignore === null) {
            ecgFor10Edit.mode = null;
            ecgFor10Edit.action = null;
        }
        ecgFor10Edit.caliper.start = -1;
        ecgFor10Edit.caliper.end = -1;
        if(ignore !== "addRhythm") {
            ecgFor10Edit.addRhythm.start = -1;
            ecgFor10Edit.addRhythm.end = -1;
            EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(info.chartObj.for10.d3.svgObj.org, "delete");
        }
        else {
            EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(info.chartObj.for10.d3.svgObj.org, "hide");
        }
        ecgFor10Edit.endCallback = null;
        EVENT_STRIP_UTIL._ecgDrawMouseLineOn10Strip(info.chartObj.for10.d3.svgObj.org, null, "delete");
        EVENT_STRIP_UTIL._ecgDrawCaliperTooltipOn10Strip(info.chartObj.for10.d3.svgObj.org, "delete");

    },
    _ecgCaliperInit: function(chartObj) {
        ecgFor10Edit = {
            mode: null,
            action: null,
            caliper: {
                start: -1,
                end: -1
            },
            addRhythm: {
                start: -1,
                end: -1
            },
            endCallback: null
        }
        EVENT_STRIP_UTIL._ecgDrawCaliperMouseLineOn10Strip(chartObj.d3.svgObj.org, "delete");
        EVENT_STRIP_UTIL._ecgDrawCaliperTooltipOn10Strip(chartObj.d3.svgObj.org, "delete");
        EVENT_STRIP_UTIL._ecgDrawCaliperRangeOn10Strip(chartObj.d3.svgObj.org, "delete");
    },
    _getCaliperPosition(mouse, chartObj, size) {
        let height = size.height - 8;
        let width = size.width - 8;
        let startX = 4;
        let startY = 4;

        if (ecgFor10Edit.action == "horizontal") {
            let x1 = chartObj.d3.scale.x(ecgFor10Edit.caliper.start);
            let x2 = mouse[0];
            startX = x1;
            width = x2 - x1;
            if(x1 > x2) {
                startX = x2;
                width = x1 - x2;
            }
        }
        else if (ecgFor10Edit.action === "vertical") {
            let y1 = chartObj.d3.scale.y(ecgFor10Edit.caliper.start);
            let y2 = mouse[1];

            startY = y1;
            height = y2 - y1;
            if(y1 > y2) {
                startY = y2;
                height = y1 - y2;
            }
        }
        return {width: width, height: height, startX: startX, startY: startY};
    },
    _runCaliperDrag(mouse, chartObj, size, caliperSize = null) {
        let d3Drag = d3.drag();
        let dragStartPt = 0;
        let correctPt = 0;
        d3Drag.on("start", function(d) {
            d3.select(this).raise().classed("active", true);
            if(ecgFor10Edit.action == "horizontal") {
                dragStartPt = d3.event.x;
                correctPt = dragStartPt - d3.select(this).attr("x");
            }
            if(ecgFor10Edit.action === "vertical") {
                dragStartPt = d3.event.y;
                correctPt = dragStartPt - d3.select(this).attr("y");
            }
        });
        if(ecgFor10Edit.action == "horizontal") {
            d3Drag.on("drag", function(d) {
                let x = d3.event.x - correctPt;
                if(x < 4) {
                    x = 4;
                }
                else if(x + caliperSize.width + 4 > size.width) {
                    x = size.width - caliperSize.width - 3;
                }
                d3.select(this).attr("x", x);
                EVENT_STRIP_UTIL._runCaliperTooltip({calc: false, ret: "normal"}, {0: x, 1: d3.event.y}, chartObj, size, caliperSize);
            })
        }
        if(ecgFor10Edit.action === "vertical") {
            d3Drag.on("drag", function(d) {
                let y = d3.event.y - correctPt;
                if(y < 4) {
                    y = 4;
                }
                else if(y + caliperSize.height + 4 > size.height) {
                    y = size.height - caliperSize.height - 2 - 2;
                }
                d3.select(this).attr("y", y);
                EVENT_STRIP_UTIL._runCaliperTooltip({calc: false, ret: "normal"}, {0: d3.event.x, 1: y}, chartObj, size, caliperSize);
            })
        }
        d3Drag.on("end",  function(d) {d3.select(this).classed("active", false);});
        return d3Drag;
    },
    _runCaliperTooltip(mode = {calc: true, ret: "normal"}, mouse, chartObj, size, caliperSize = null) {
        let caliper_tooltip = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`);
        let caliper_end = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
        let caliper_calc = null;
        if(ecgFor10Edit.action === "vertical") {
            caliper_end = chartObj.d3.scale.y.invert(mouse[1]);
        }

        // 가로 끝값이 시작값보다 크다로 기본 설정
        let transformX = chartObj.d3.scale.x(ecgFor10Edit.caliper.start) + 5;
        let transformY = mouse[1] - 60;
        if(mode.calc === true) {
            caliper_calc = caliper_end - ecgFor10Edit.caliper.start;
            if(caliper_end < ecgFor10Edit.caliper.start) {
                transformX = mouse[0] + 5;
                transformY = mouse[1] - 60;
                caliper_calc = ecgFor10Edit.caliper.start - caliper_end;
            }
            if(ecgFor10Edit.action === "vertical") {
                transformX = mouse[0] - 120
                transformY = mouse[1] + 2;
                if(caliper_end < ecgFor10Edit.caliper.start) {
                    transformX = mouse[0] - 120
                    // transformY = mouse[1] - 24;
                    transformY = chartObj.d3.scale.y(ecgFor10Edit.caliper.start) + 2;
                }
            }
        }
        else {
            transformX = mouse[0] + 5;
            transformY = mouse[1] - 60;
            if(ecgFor10Edit.action === "vertical") {
                transformX = mouse[0] - 120
                transformY = mouse[1] + 2;
            }
        }

        if(ecgFor10Edit.action == "horizontal") {
            transformY = 30;
            if(transformX <= 9) {
                transformX = 9;
            }
            else if(transformX + caliperSize.width - 2 > size.width) {
                transformX = size.width - caliperSize.width - 2 + 4;
            }
        }
        else if(ecgFor10Edit.action === "vertical") {
            transformX = 120;
            if(transformY <= 4) {
                transformY = 6;
            }
            else if(transformY + caliperSize.height + 2 > size.height) {
                transformY = size.height - caliperSize.height - 2;
            }
        }
        caliper_tooltip.attr("transform", `translate(${transformX}, ${transformY})`);

        if(mode.calc === true) {
            let calObj = `${Number.comma(Math.round(caliper_calc * 100) / 100)} s`;
            if(ecgFor10Edit.action === "vertical") {
                calObj = `${Number.comma(Math.round(caliper_calc * 100) / 100)} mV`;
            }
            d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).style("opacity", "1");
            d3.selectAll(`#${chartObj.d3.svgObj.org.attr("id")} .caliper_tooltip_text`).html(`
            <tspan style="background-color: #fff;font-size: 12pt;font-family: Arial, Helvetica, sans-serif;color: #c0c0c0;">
                ${calObj}
            </tspan>
        `);

            d3.selectAll(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`)
                .style("opacity", "1");
        }
    },

    _runEcgGraphForDrawLine: function(chartObj, ecgDatas) {
        let lineColor = `#505050`;
        if(info.hasOwnProperty("chartOption") === true) {
            lineColor = info.chartOption.color.line;
        }
        if(chartObj.path === null) {
            chartObj.path = chartObj.d3.svgObj.org.append("path");
        }
        chartObj.path.data(ecgDatas);
        chartObj.path.attr("d", chartObj.linearGenerator(ecgDatas));
        chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[info.type].chartOption.fill);
        chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[info.type].chartOption.stroke_width);
        chartObj.path.attr("stroke", lineColor);
    },
    _runEcgGraphForDraw: function(allEcgDatas, pt, ecgDatas, chartIdForPrefix, type) {
        let chartObj = null;
        let caliperRect = null;
        if(type === "for10") {
            info.chartObj.for10 = chartObj = {
                d3: new customD3(EVENT_STRIP_UTIL._getD3ChartOptions(allEcgDatas, pt, ecgDatas, chartIdForPrefix, type, info)),
                lineGenerator: null,
                path: null
            };
        }
        else {
            info.chartObj.forStrip[pt] = chartObj = {
                d3: new customD3(EVENT_STRIP_UTIL._getD3ChartOptions(allEcgDatas, pt, ecgDatas, chartIdForPrefix, type, info)),
                lineGenerator: null,
                path: null
            };
        }
        // console.log("EVENT_STRIP_UTIL._getD3ChartOptions(pt, ecgDatas, chartIdForPrefix, type, info):::::::::", EVENT_STRIP_UTIL._getD3ChartOptions(pt, ecgDatas, chartIdForPrefix, type, info));
        // chartObj = {
        //     d3: new customD3(EVENT_STRIP_UTIL._getD3ChartOptions(pt, ecgDatas, chartIdForPrefix, type, info)),
        //     lineGenerator: null,
        //     path: null
        // };
        chartObj.d3.initChart();
        chartObj.d3.svgObj.org.attr("data-pt", pt);

        // svg에 생성할 도형 추가
        // chartObj.path = chartObj.d3.svgObj.org.append("path");
        chartObj.path = null;

        // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
        chartObj.linearGenerator = d3.line();
        chartObj.linearGenerator.x(d => chartObj.d3.scale.x(d[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]));
        chartObj.linearGenerator.y(d => chartObj.d3.scale.y(d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE]));
        // null 데이타는 공백으로 처리하는 부분
        chartObj.linearGenerator.defined(function (d) { return d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] !== null; });

        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        // let bisectA = d3.bisector(function (item) {
        //     return item[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS];
        // }).left;

        if(type === "for10") {
            let useBackgroundImage = true;
            if(info.hasOwnProperty("chartOption") === true) {
                useBackgroundImage = info.chartOption.background.useImage;
            }
            if(useBackgroundImage === true) {
                chartObj.d3.svgObj.org.style('background-image', `url(/assets/images/theme/console/h_10strip_cell_25.png)`)
                chartObj.d3.svgObj.org.style('background-size', `25px 25px`);
            }
            else {
                const xAxisGrid = d3.axisBottom(chartObj.d3.scale.x).tickSize(-size.height).ticks(51);
                const yAxisGrid = d3.axisLeft(chartObj.d3.scale.y).tickSize(-size.width).ticks(9);
                // console.log("size.height - margin.bottom:::::::::", size.height - margin.bottom);
                // console.log("margin.left:::::::::", margin.left);
                // console.log("size.height:::::::::", size.height);
                // console.log("size.width:::::::::", size.width);
                // console.log("chartObj.d3.scale.y:::::::::", chartObj.d3.scale.y);
                // chartObj.d3.svgObj.org.append('g')
                //     .attr('class', 'x ECG-axis-grid')
                //     .attr("transform", "translate(0," + eval(size.height - margin.bottom) + ")")
                //     .call(xAxisGrid);
                //
                // chartObj.d3.svgObj.org.append('g')
                //     .attr('class', 'y ECG-axis-grid')
                //     .attr("transform", "translate(" + eval(margin.left) + ",0)")
                //     .call(yAxisGrid);
                // 테두리는 스타일로 처리하기 위해, 생성된 객체를 삭제한다.(x쪽 첫번째, y쪽 마지막번째도 포함)
                $(`.ECG-axis-grid > .domain`).remove();
                $(`.x.ECG-axis-grid`).find(`.tick:first-child`).remove();
                $(`.y.ECG-axis-grid`).find(`.tick:last-child`).remove();

                // size.width / 50,
                //     y: size.height / 8
                let unit = {
                    x: size.width / 50,
                    y: size.height / 8
                }
                unit.subX = unit.x / 5;
                unit.subY = unit.y / 5;
                let options = {
                    d: null,
                    fill: "none",
                    stroke_width: 1,
                    stroke: "#CCCCCC",
                    opacity: 1,
                    class: null
                }
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") === -1) {
                    options.opacity = 0.5;
                }
                for(let i = 1; i <= 8; i++) {
                    if(i < 8) {
                        options.d = `M${0},${i * unit.y} L${size.width},${i * unit.y}`;
                        options.class = `xGridLine`;
                        options.opacity = 0.5;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, options);
                    }
                    for(let j = (i - 1) * 5 + 1; j < ((i - 1) * 5 + 1) + 4; j++) {
                        options.d = `M${0},${j * unit.subY} L${size.width},${j * unit.subY}`;
                        options.class = `ySubGridLine`;
                        options.opacity = 0.2;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, options);
                    }
                }
                for(let i = 1; i <= 50; i++) {
                    if(i < 50) {
                        options.d = `M${i * unit.x},${0} L${i * unit.x},${size.height}`;
                        options.class = `yGridLine`;
                        options.opacity = 0.5;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, options);
                    }
                    for(let j = (i - 1) * 5 + 1; j < ((i - 1) * 5 + 1) + 4; j++) {
                        options.d = `M${j * unit.subX},${0} L${j * unit.subX},${size.height}`;
                        options.class = `ySubGridLine`;
                        options.opacity = 0.2;
                        customD3.drawSimpleLine(chartObj.d3.svgObj.org, options);
                    }
                }
            }
            let position = EVENT_STRIP_UTIL._changeStripFor10UnitParamPosition(chartObj);
            EVENT_STRIP_UTIL._ecgDrawUnitOn10Strip(chartObj, EVENT_STRIP_UTIL._getNowMv(), position);

            // let contentsByText = ` / ${Date.addSeconds(info.measurement.startDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(info.measurement.startDateTime, Math.floor(ecgDatas[ecgDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("yyyy-MM-dd HH:mm:ss")}`;
            let contentsByText = EVENT_STRIP_UTIL._changeStripFor10DateTimeTermText(false);
            let addMarginTextTime = 110;

            let options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                // x: chart_desc_txt_x + addMarginTextTime,
                // y: chart_desc_txt_y,
                x: position.text.x + addMarginTextTime,
                y: position.text.y,
                id: `${chartObj.d3.svgObj.org.attr("id")}_dateTimeTerm`
            }
            if(info.hasOwnProperty("chartOption") === true) {
                options.fill = info.chartOption.color.unitText;
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, contentsByText, options);

            contentsByText = ` / baseline: ${info.ecgBaseline}`;
            addMarginTextTime = 340;
            options.x = position.text.x + addMarginTextTime;
            customD3.drawSimpleText(chartObj.d3.svgObj.org, contentsByText, options);

            mouseMove = chartObj.d3.svgObj.org.append("g").attr("class", "mouse-move-effects");
            // 아무스 관련 액션 정의
            mouseMove.append('svg:rect') // append a rect to catch mouse movements on canvas
                .attr('x', 0) // can't catch mouse events on a g element
                .attr('y', 0) // can't catch mouse events on a g element
                .attr('width', size.width) // can't catch mouse events on a g element
                .attr('height', size.height)
                .attr('fill', 'none')
                .attr('pointer-events', 'all')
                // .on('mouseout', function () { // on mouse out hide line, circles and text
                //     // 앞,현재,뒤를 모두 활성화 처리한다.
                //     for(let m = 0; m < 12; m++) {
                //         EVENT_STRIP_UTIL._mouseAction.lineForHide(m);
                //     }
                // })
                // .on('mouseover', function () { // on mouse in show line, circles and text
                //     // 앞,현재,뒤를 모두 활성화 처리한다.
                //     // EVENT_STRIP_UTIL._mouseAction.lineForShow(pt);
                // })
                // .on('click', function () {
                //     for(let m = 0; m < 12; m++) {
                //         EVENT_STRIP_UTIL._mouseAction.lineForHide(m, "click");
                //     }
                //     // EVENT_STRIP_UTIL._mouseAction.lineForShow(pt, true, "click");
                //     let mouse = d3.mouse(this);
                //     let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                //     EVENT_STRIP_UTIL._mouseAction.lineForShowForChoiceSecond(selectedForSeconds, pt, "click", chartObj, ecgDatas);
                //
                //     info.stripChoiceSeconds.for10 = selectedForSeconds;
                //
                //     // let originalMinMax = info.chartObj.for10.d3.getMinMax();
                //     // let minMax = {
                //     //     x: [selectedForSeconds - 5, selectedForSeconds + 5],
                //     //     y: [originalMinMax.y[0], originalMinMax.y[1]]
                //     // };
                //     console.log("selectedForSeconds::::::::::::", selectedForSeconds);
                //     EVENT_STRIP_UTIL._changeStripFor10();
                //
                //
                // })
                .on('mousemove', function () { // mouse moving move canvas
                    let mouse = d3.mouse(this);
                    let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                    let theObj = mouse[0] + mouseLineMargin;
                    if(ecgFor10Edit.mode === "caliper") {
                        if (ecgFor10Edit.caliper.start === -1) {
                            EVENT_STRIP_UTIL._ecgDrawMouseLineOn10Strip(chartObj.d3.svgObj.org);
                            d3.select(".mouse-line-move")
                                .attr("d", function () {
                                    if(ecgFor10Edit.action == "horizontal") {
                                        // return `M${mouse[0] + mouseLineMargin},${size.height - margin.bottom} ${mouse[0] + mouseLineMargin},${margin.top}`;
                                        return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                                    }
                                    else if(ecgFor10Edit.action === "vertical") {
                                        theObj = mouse[1] + mouseLineMargin;
                                        // return `M${margin.left},${mouse[1] + mouseLineMargin} ${size.width - margin.right},${mouse[1] + mouseLineMargin}`;
                                        return `M${margin.left},${theObj} ${size.width - margin.right},${theObj}`;
                                    }
                                }).style("opacity", "1");
                        }
                        else if(ecgFor10Edit.caliper.start !== -1 && ecgFor10Edit.caliper.end === -1) {
                            $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                            EVENT_STRIP_UTIL._ecgDrawCaliperTooltipOn10Strip(chartObj.d3.svgObj.org);
                            // let caliperEtc = EVENT_STRIP_UTIL._getCaliperPosition(mouse, chartObj, size);
                            let caliperEtc = EVENT_STRIP_UTIL._getMoveLinePosition(mouse, chartObj, size, ecgFor10Edit.caliper);

                            caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")}  .range`);
                            if(ecgFor10Edit.action == "horizontal") {
                                caliperRect.attr("width", caliperEtc.width - 1)
                                caliperRect.attr("height", caliperEtc.height)
                                caliperRect.attr("x", caliperEtc.startX)
                                caliperRect.attr("y", caliperEtc.startY)
                            }
                            else if(ecgFor10Edit.action === "vertical") {
                                caliperRect.attr("width", caliperEtc.width)
                                caliperRect.attr("height", caliperEtc.height)
                                caliperRect.attr("x", caliperEtc.startX)
                                caliperRect.attr("y", caliperEtc.startY + 1)
                            }

                            caliperRect.style("stroke-width", 1)
                            caliperRect.style("stroke", "red")
                            caliperRect.style("opacity", "1")
                            caliperRect.style("fill", "none");
                            EVENT_STRIP_UTIL._runCaliperTooltip({calc: true, ret: "normal"}, mouse, chartObj, size, caliperEtc);
                        }
                    }
                    else if(ecgFor10Edit.mode === "addRhythm") {
                        if (ecgFor10Edit.addRhythm.start === -1) {
                            EVENT_STRIP_UTIL._ecgDrawMouseLineOn10Strip(chartObj.d3.svgObj.org, "#0649f3");

                            d3.select(".mouse-line-move")
                                .attr("d", function () {
                                    return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                                }).style("opacity", "1");
                        }
                        else if(ecgFor10Edit.addRhythm.start !== -1 && ecgFor10Edit.addRhythm.end === -1) {
                            $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                            let caliperEtc = EVENT_STRIP_UTIL._getMoveLinePosition(mouse, chartObj, size, ecgFor10Edit.addRhythm);

                            caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .range`);
                            caliperRect.attr("width", caliperEtc.width)
                            caliperRect.attr("height", caliperEtc.height)
                            caliperRect.attr("x", caliperEtc.startX)
                            caliperRect.attr("y", caliperEtc.startY)

                            caliperRect.style("stroke-width", 1)
                            caliperRect.style("stroke", "#0649f3")
                            caliperRect.style("opacity", "1")
                            caliperRect.style("fill", "none");
                        }
                    }

                })
                .on('click', function () {
                    let mouse = d3.mouse(this);
                    let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin); // 마우스 위치의 x 값이 구해진다.
                    if(ecgFor10Edit.mode === "caliper") {
                        if (ecgFor10Edit.caliper.start === -1) {
                            if(ecgFor10Edit.action === "vertical") {
                                theObj = chartObj.d3.scale.y.invert(mouse[1] + mouseLineMargin);
                            }
                            if (ecgFor10Edit.caliper.start === -1) {
                                ecgFor10Edit.caliper.start = theObj;
                            }
                            EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(chartObj.d3.svgObj.org);
                        }
                        else if (ecgFor10Edit.caliper.start !== -1) {
                            if(ecgFor10Edit.action === "vertical") {
                                theObj = chartObj.d3.scale.y.invert(mouse[1] + mouseLineMargin);
                            }

                            if (ecgFor10Edit.caliper.end === -1) {
                                ecgFor10Edit.caliper.end = theObj;

                                // let caliperEtc = EVENT_STRIP_UTIL._getCaliperPosition(mouse, chartObj, size);
                                let caliperEtc = EVENT_STRIP_UTIL._getMoveLinePosition(mouse, chartObj, size, ecgFor10Edit.caliper);
                                // $(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-range`).remove();
                                EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(chartObj.d3.svgObj.org);

                                // let rect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-range`);
                                // if(ecgFor10Edit.action == "horizontal") {
                                //     rect.attr("width", caliperEtc.width - 1)
                                //     rect.attr("height", caliperEtc.height)
                                //     rect.attr("x", caliperEtc.startX)
                                //     rect.attr("y", caliperEtc.startY)
                                // }
                                // else if(ecgFor10Edit.action === "vertical") {
                                //     rect.attr("width", caliperEtc.width)
                                //     rect.attr("height", caliperEtc.height)
                                //     rect.attr("x", caliperEtc.startX)
                                //     rect.attr("y", caliperEtc.startY + 1)
                                // }
                                // rect.style("stroke-width", 1);
                                // rect.style("stroke", "red");
                                // rect.style("opacity", "1");
                                // rect.style("fill", "transparent");
                                caliperRect.style("fill", "transparent");
                                caliperRect.call(EVENT_STRIP_UTIL._runCaliperDrag(mouse, chartObj, size, caliperEtc));
                                // EVENT_STRIP_UTIL._runCaliperTooltip({calc: true, ret: "normal"}, mouse, chartObj, size, caliperEtc);
                            }
                        }
                    }
                    else if(ecgFor10Edit.mode === "addRhythm") {
                        if (ecgFor10Edit.addRhythm.start === -1) {
                            if (ecgFor10Edit.addRhythm.start === -1) {
                                // ecgFor10Edit.addRhythm.start = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
                                ecgFor10Edit.addRhythm.start = theObj;
                            }
                            EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(chartObj.d3.svgObj.org);
                        }
                        else if (ecgFor10Edit.addRhythm.start !== -1) {
                            // let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
                            if (ecgFor10Edit.addRhythm.end === -1) {
                                ecgFor10Edit.addRhythm.end = theObj;
                                // let caliperEtc = EVENT_STRIP_UTIL._getMoveLinePosition(mouse, chartObj, size, ecgFor10Edit.addRhythm);
                                EVENT_STRIP_UTIL._ecgDrawRangeOn10Strip(chartObj.d3.svgObj.org);
                                ecgFor10Edit.endCallback();
                            }
                        }


                    }
                })
        }
        else {

            mouseMove = null;
            EVENT_STRIP_UTIL._mouseAction.lineForCreate(pt, "move", info);
            EVENT_STRIP_UTIL._mouseAction.lineForCreate(pt, "click", info);

            // 아무스 관련 액션 정의
            mouseMove.append('svg:rect') // append a rect to catch mouse movements on canvas
                .attr('x', 0) // can't catch mouse events on a g element
                .attr('y', 0) // can't catch mouse events on a g element
                .attr('width', size.width) // can't catch mouse events on a g element
                .attr('height', size.height)
                .attr('fill', 'none')
                .attr('pointer-events', 'all')
                .on('mouseout', function () { // on mouse out hide line, circles and text
                    // 앞,현재,뒤를 모두 활성화 처리한다.
                    for(let m = 0; m < 12; m++) {
                        EVENT_STRIP_UTIL._mouseAction.lineForHide(m);
                    }
                })
                .on('mouseover', function () { // on mouse in show line, circles and text
                    // 앞,현재,뒤를 모두 활성화 처리한다.
                    // EVENT_STRIP_UTIL._mouseAction.lineForShow(pt);
                })
                .on('click', function () {
                    for(let m = 0; m < 12; m++) {
                        EVENT_STRIP_UTIL._mouseAction.lineForHide(m, "click");
                    }
                    // EVENT_STRIP_UTIL._mouseAction.lineForShow(pt, true, "click");
                    let mouse = d3.mouse(this);
                    let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                    EVENT_STRIP_UTIL._mouseAction.lineForShowForChoiceSecond(selectedForSeconds, pt, "click", chartObj, ecgDatas);

                    info.stripChoiceSeconds.for10 = selectedForSeconds;

                    // let originalMinMax = info.chartObj.for10.d3.getMinMax();
                    // let minMax = {
                    //     x: [selectedForSeconds - 5, selectedForSeconds + 5],
                    //     y: [originalMinMax.y[0], originalMinMax.y[1]]
                    // };
                    EVENT_STRIP_UTIL._changeStripFor10();


                })
                .on('mousemove', function () { // mouse moving move canvas
                    let mouse = d3.mouse(this);
                    let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                    EVENT_STRIP_UTIL._mouseAction.lineForShowForChoiceSecond(selectedForSeconds, pt, "move", chartObj, ecgDatas);
                });
        }



        // 챠트 그리기
        // chartObj.path.data(CONST.UTIL.GET_ECG_DATA(eventDetail[bioSignalEventId].ecgJson));
        EVENT_STRIP_UTIL._runEcgGraphForDrawLine(chartObj, ecgDatas, info);
        // setTimeout(function() {
        //
        //
        //     d3.selectAll("#ecgStripChartFor100_chart *").sort(function(a,b) {
        //         console.log("a.nodeName::::::::::", a);
        //         if(a.nodeName == "path") { return -1; }
        //         else if(b.nodeName == "path") { return 1; }
        //         return 0;
        //     }).order();
        // }, 2000)

        // chartObj.path.data(ecgDatas);
        // chartObj.path.attr("d", chartObj.linearGenerator(ecgDatas));
        // chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[info.type].chartOption.fill);
        // chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[info.type].chartOption.stroke_width);
        // chartObj.path.attr("stroke", `#505050`);
    },
    _getEcgDataForPt: function(firstSeconds, pt, ecgDatas, type) {
        let resultEcgDatas = [];
        // let checkFirstSeconds = ecgDatas[0].seconds;
        let checkTerm = 60;
        if(type === "for10") {
            checkTerm = ecgFor10FindDataTerm;
        }
        let checkFirstSeconds = firstSeconds + (pt * checkTerm);
        for(let i = 0; i < ecgDatas.length; i++) {
            // if((checkFirstSeconds + (pt * checkTerm)) < ecgDatas[i].seconds && (checkFirstSeconds + ((pt + 1) * checkTerm)) >= ecgDatas[i].seconds) {
            //     resultEcgDatas.push(ecgDatas[i]);
            // }
            if((checkFirstSeconds) < ecgDatas[i][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] && (checkFirstSeconds + checkTerm) >= ecgDatas[i][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) {
                resultEcgDatas.push(ecgDatas[i]);
            }
        }
        if(resultEcgDatas.length === 0) {
            let _t = {};
            _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = checkFirstSeconds;
            _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
            resultEcgDatas.push(_t);
            _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = checkFirstSeconds + checkTerm;
            resultEcgDatas.push(_t)
            // resultEcgDatas.push({seconds: checkFirstSeconds, value: -100});
            // resultEcgDatas.push({seconds: checkFirstSeconds + checkTerm, value: -100});
        }
        return [resultEcgDatas, checkFirstSeconds, (checkFirstSeconds + checkTerm)];
    },
    _runEcgGraph: function(ecgDatas, parentId, paramChartIdForPrefix, type = "forStrip", baselineReset = false) {
        chartIdForPrefix = paramChartIdForPrefix;
        if(type === "forStrip" || info.ecgBaseline === 0 || baselineReset === true) {
            info.ecgBaseline = parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4));
        }
        // else if(info.ecgBaseline === 0) {
        //     info.ecgBaseline = parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4));
        // }
        let checkSeconds = 0;
        let pt = 0;
        let checkTotalSeconds = 720;
        let checkTerm = 60;
        let htmlObj = info.html.forStrip;
        if(type === "for10") {
            checkTotalSeconds = ecgFor10FindDataTerm;
            checkTerm = ecgFor10FindDataTerm;
            htmlObj = info.html.for10;
            arrayChartIdForPrefix.for10 = paramChartIdForPrefix;
        }
        else {
            arrayChartIdForPrefix.forStrip = paramChartIdForPrefix;
        }
        while(checkSeconds < checkTotalSeconds) {

            let [parsingEcgDatas] = EVENT_STRIP_UTIL._getEcgDataForPt(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS], pt, ecgDatas, type);
            let endSeconds = checkSeconds + checkTerm;
            let parsingValue = {
                pt: pt,
                graphId: `${chartIdForPrefix}${pt}`,
                // parsingForDate: Date.addSeconds(info.measurement.startDateTime, Math.floor(parsingEcgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("MM/dd"),
                // parsingForTime: Date.addSeconds(info.measurement.startDateTime, Math.floor(parsingEcgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("HH:mm:ss"),
                parsingForDate: Date.addSeconds(info.measurement.startDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm))).toString("MM/dd"),
                parsingForTime: Date.addSeconds(info.measurement.startDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm))).toString("HH:mm:ss"),
            }
            if(type === "for10") {
                $(`#${parentId}`).html(``);
            }
            etc.setHtmlParsing($(`#${parentId}`), htmlObj, parsingValue);
            EVENT_STRIP_UTIL._runEcgGraphForDraw(ecgDatas, pt, parsingEcgDatas, chartIdForPrefix, type, info);
            checkSeconds = checkSeconds + checkTerm;
            pt = pt + 1;
        }
    },
    _changeRange: function(chartObj, minMax) {
        // let originalMinMax = chartObj.d3.getMinMax();
        // let minMax = {
        //     x: [originalMinMax.x[0], originalMinMax.x[1]],
        //     y: [originalMinMax.y[0], originalMinMax.y[1]]
        // };
        // minMax[changeType][0] = minMax[changeType][0] + eventValue;
        // minMax[changeType][1] = minMax[changeType][1] + eventValue;
        chartObj.d3.reSetMinMax(minMax, ["x", "y"]);
    },
    _getEcgForStripParams: function(type = "now", paramsinfo = null) { // type: now/ next/ back
        info = paramsinfo;
        let result = {
            // requestUserCode: "SEERS_zaid",
            measurementCode: info.measurement.measurementCode,
            // indexSeconds: 720,
            // organizationCode: "SEERS",
            // includeRrHbClass: false,
        }
        if(info.response.forStrip !== null) {
            result['index'] = EVENT_STRIP_UTIL._getStripIndex();
            result['index'] = result['index'] === 0 ? info.response.forStrip.index : result['index'];

            // 서버 설정 확인
            let defaultRangeSeconds = 720; // 12분
            if(info.response.forStrip.hasOwnProperty("indexSettingSeconds") === true) {
                depth = defaultRangeSeconds / info.response.forStrip.indexSettingSeconds;
            }
            if(type === "prev") {
                if(result['index'] > 1) {
                    result['index'] = result['index'] - depth;
                    result['endIndex'] = result['index'] + (depth - 1);
                    EVENT_STRIP_UTIL._setStripIndex(result['index']);
                    // info.response.forStrip.index = result['index'];
                }
            }
            else if(type === "next") {
                if(result['index'] < info.response.forStrip.lastIndex) {
                    result['index'] = result['index'] + depth;
                    result['endIndex'] = result['index'] + (depth - 1);
                    EVENT_STRIP_UTIL._setStripIndex(result['index']);
                    // info.response.forStrip.index = result['endIndex'];
                }
            }
            else if(type === "now") {
                result['index'] = result['index'];
                result['endIndex'] = result['index'] + (depth - 1);
                EVENT_STRIP_UTIL._setStripIndex(result['index']);
                // info.response.forStrip.index = result['endIndex'];
            }
        }
        else {
            result['startSeconds'] = info.stripChoiceSeconds.forStrip;
            if(type === "now") {
                result['includeEcgJson'] = false;
            }
        }
        return result;
    },
    _getEcgFor10Params: function(paramsinfo = null) {
        if(paramsinfo !== null) {
            info = paramsinfo;
        }
        let result = {
            // requestUserCode: "SEERS_zaid",
            measurementCode: info.measurement.measurementCode,
            // organizationCode: "SEERS",
            // includeRrHbClass: false,
            startSeconds: info.stripChoiceSeconds.for10 - (ecgFor10FindDataTerm / 2),
            endSeconds: info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2)
        }
        return result;
    }
}