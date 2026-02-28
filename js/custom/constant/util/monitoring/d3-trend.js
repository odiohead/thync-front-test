`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {CONST: D3_TREND_CONST} = await import(`/js/custom/constant/monitoring/d3-trend.js${ver_string}`);
const {EVENT: MONITORING_TREND_INIT_EVENT, DATA: MONITORING_TREND_INIT_DATA} = await import(`/js/custom/constant/event/monitoring/trend-init.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    GET_TREND_TIME: function(choiceManagement) {
        // let checkStart = new Date(choiceManagement.startDateTime);
        // let checkEnd = new Date(choiceManagement.endDateTime);
        // let calcStartDate = new Date(checkStart.toString(`yyyy-MM-dd 12:00:00`));
        // if (checkStart < calcStartDate) {
        //     calcStartDate = new Date(checkStart.toString(`yyyy-MM-dd 00:00:00`));
        // }
        // let calcEndDate = new Date(new Date().toString(`yyyy-MM-dd 11:59:59`));
        // if (checkEnd > calcEndDate) {
        //     calcEndDate = new Date(new Date().toString(`yyyy-MM-dd 23:59:59`));
        // }
        // else {
        //     calcEndDate = new Date(checkEnd.toString(`yyyy-MM-dd 11:59:59`));
        //     if (checkEnd > calcEndDate) {
        //         calcEndDate = new Date(checkEnd.toString(`yyyy-MM-dd 23:59:59`));
        //     }
        // }
        // let calcStart = (checkStart - calcStartDate) / 1000;
        // let calcDuration = (calcEndDate - calcStartDate) / 1000;
        // let unitHourForSecond = D3_TREND_CONST.UNIT.HOUR_FOR_SECOND;
        // let durationHour = D3_TREND_CONST.UNIT.DURATION_HOUR.MONITORING.VITAL;
        // let duration = calcDuration < unitHourForSecond * durationHour ? unitHourForSecond * durationHour : calcDuration;
        // if (duration === unitHourForSecond * durationHour) {
        //     duration = duration - 1;
        // }
        let calcStartDate = new Date(MONITORING_TREND_INIT_DATA._SEARCH.START.toString(`yyyy-MM-dd HH:mm:ss`));
        let calcEndDate = new Date(MONITORING_TREND_INIT_DATA._SEARCH.END.toString(`yyyy-MM-dd HH:mm:ss`));
        // if (MONITORING_TREND_INIT_DATA._VIEW_MODE === `24`) {
        //     calcStartDate = new Date(MONITORING_TREND_INIT_DATA._PT.END.toString(`yyyy-MM-dd 00:00:00`));
        //     calcEndDate = new Date(MONITORING_TREND_INIT_DATA._PT.END.toString(`yyyy-MM-dd 23:59:59`));
        // }
        let checkStartElapsed = Date.elapsedSeconds(new Date(choiceManagement.startDateTime), calcStartDate);
        let checkEndElapsed = Date.elapsedSeconds(new Date(choiceManagement.startDateTime), calcEndDate);
        let calcStart = 0;
        let calcDuration = (calcEndDate - calcStartDate) / 1000;
        let unitHourForSecond = D3_TREND_CONST.UNIT.HOUR_FOR_SECOND;
        let durationHour = D3_TREND_CONST.UNIT.DURATION_HOUR.MONITORING.VITAL;
        let duration = calcDuration + 1;
        // if (MONITORING_TREND_INIT_DATA._VIEW_MODE === `24`) {
        //     duration = unitHourForSecond * durationHour;
        // }
        return {
            calcStartDate: calcStartDate,
            calcEndDate: calcEndDate,
            calcStart: calcStart,
            duration: duration,
            checkDuration: unitHourForSecond * durationHour,
            checkStartElapsed: checkStartElapsed,
            checkEndElapsed: checkEndElapsed,
        }
    },
    GET_TREND_INIT: function(div, choiceManagement, time, scrollHeight = 8) {
        let minMax = {
            // x: [time.duration - time.calcStart, 0 - time.calcStart], // 역방향
            // x: [0 - time.calcStart, time.duration - time.calcStart], // 정방향
            // x: [time.checkEndElapsed, time.checkStartElapsed], // 역방향
            x: [time.checkStartElapsed, time.checkEndElapsed], // 정방향
            y: [0, 100]
        };
        let d3Options = {
            type: "line",
            divName: div,
            size: {
                width: $(`#${div.parent}`).innerWidth(),
                height: $(`#${div.parent}`).innerHeight(),
                scrollHeight: scrollHeight
            },
            margin: D3_TREND_CONST.CHART_COMMON.MARGIN,
            data: {
                datas: null,
                info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                minMax: minMax
            },
            time: {
                duration: time.duration,
                checkDuration: time.checkDuration
            }
        };
        return {
            chartObj: {
                d3: new customD3(d3Options),
                lineGenerator: null,
                path: null
            },
            minMax: minMax
        };
    },
    CREATE_DIVIDING_LINE: function(chartObj, top = 0, realWidth, color = `white`) {
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
            d: `M0,${margin.top + (top)} L${realWidth - margin.right},${margin.top + (top)}`,
            fill: "none",
            stroke_width: 1,
            stroke: color,
            opacity: 1
        });
    },
    CREATE_LEGEND: async function(chartObj, time, top = 0, legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND, color = D3_TREND_CONST.CHART_COMMON.COLOR.LEGEND.MONITORING) {
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        // 화면에 표시가 가능한 개수를 파악
        let pt = 0;
        for (let i = time.calcStart * -1; i <= time.duration; i = i + D3_TREND_CONST.UNIT.HOUR_FOR_SECOND) {
            customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
                // x: chartObj.d3.scale.x(i),
                x: chartObj.d3.scale.x(i + time.checkStartElapsed),
                y: top,
                // width: chartObj.d3.scale.x(0) - chartObj.d3.scale.x(D3_TREND_CONST.UNIT.HOUR_FOR_SECOND), // 역방향(현재)
                width: chartObj.d3.scale.x(time.checkStartElapsed + D3_TREND_CONST.UNIT.HOUR_FOR_SECOND), // 역방향(현재)
                // width: chartObj.d3.scale.x(D3_TREND_CONST.UNIT.HOUR_FOR_SECOND) - chartObj.d3.scale.x(0), // 정방향
                height: legendHeight,
                fill: color[pt],
                opacity: 1,
                stroke: `none`,
                stroke_width: 0,
                class: null
            });
            pt = pt === 0 ? 1 : 0;
            // 모니터링에서만 날씨 구분선을 출력한다.
            if(MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
                    // d: `M${chartObj.d3.scale.x(i)},${margin.top} L${chartObj.d3.scale.x(i)},${margin.top + size.height}`,
                    d: `M${chartObj.d3.scale.x(i + time.checkStartElapsed)},${margin.top} L${chartObj.d3.scale.x(i + time.checkStartElapsed)},${margin.top + size.height}`,
                    fill: "none",
                    stroke_width: 1,
                    stroke: color[3],
                    opacity: 1
                });
            }
        }
        let textAnchor = "start";
        let dateString = null;
        let checkDay = 0;
        let _t = new Date(time.calcStartDate);
        pt = 0;
        // 처음과 날짜가 바뀔때에만 날짜를 표시, 이외에는 시간을 표시
        // for (let i = time.calcStart * -1; i < time.duration; i = i + D3_TREND_CONST.UNIT.HOUR_FOR_SECOND) {
        for (let i = time.calcStart * -1; i <= time.duration; i = i + D3_TREND_CONST.UNIT.HOUR_FOR_SECOND) {
            if (pt <= 0) {
                dateString = _t.toString(`yy.MM.dd HH:mm`)
            }
            else {
                dateString = _t.add(D3_TREND_CONST.UNIT.HOUR_FOR_SECOND).second().toString(`yy.MM.dd HH:mm`)
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, dateString, {
                font_family: "sans-serif",
                font_size: 11,
                font_weight: 400,
                fill: color[2],
                x: chartObj.d3.scale.x(i + time.checkStartElapsed) + 5,
                //y: top + (Math.round((top / 5) * 100) / 100),
                y: top + (Math.round((legendHeight / (legendHeight > 40 ? 1.8 : 1.5)) * 100) / 100),
                text_anchor: textAnchor
            });
            pt++;
        }
    },
    CREATE_TREND: function(chartObj, datas, column, color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`}, minMax) {
        const size = chartObj.d3.getSvgSize();
        // min/max 범위 표시
        customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
            x: 0,
            y: chartObj.d3.scale.y(minMax.max),
            width: size.width,
            height: chartObj.d3.scale.y(minMax.min) - chartObj.d3.scale.y(minMax.max),
            fill: color.line,
            opacity: 0.2,
            stroke: `none`,
            stroke_width: 0,
            class: null
        });
        let textAnchor = "start";
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 14,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: 20,
        //     y: chartObj.d3.scale.y(minMax.max) - 5,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 14,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: 20,
        //     y: chartObj.d3.scale.y(minMax.min) + 13,
        //     text_anchor: textAnchor
        // });
        //
        //
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: 10,
            y: chartObj.d3.scale.y(minMax.max) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: 10,
            y: chartObj.d3.scale.y(minMax.min) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: size.width - 30,
            y: chartObj.d3.scale.y(minMax.max) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: size.width - 30,
            y: chartObj.d3.scale.y(minMax.min) + 4,
            text_anchor: textAnchor
        });




        // 해당 종류 그래프
        chartObj.path = chartObj.d3.svgObj.org.append("path");
        chartObj.linearGenerator = d3.line();
        chartObj.linearGenerator.x(d => chartObj.d3.scale.x(d[column.x]));
        chartObj.linearGenerator.y(d => chartObj.d3.scale.y(d[column.y]));
        // null 데이타는 공백으로 처리하는 부분
        chartObj.linearGenerator.defined(function (d) {
                return d[column.y] !== null && d[column.y] > 0;
            }
        );
        chartObj.path.data(datas);
        chartObj.path.attr("d", chartObj.linearGenerator(datas));
        chartObj.path.attr(`fill`, "none");
        chartObj.path.attr("stroke-width", D3_TREND_CONST.CHART_COMMON.LINE[`stroke-width`]);
        chartObj.path.attr(`stroke`, color.line);

        // 데이타에 bubble 표시
        if (D3_TREND_CONST.CHART_COMMON.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas)
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[column.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[column.y])
                })
                .attr("fill", (d) => {
                    if (minMax.max < d[column.y] || minMax.min > d[column.y]) {
                        return `red`;
                    }
                    else {
                        return color.legend
                    }
                })
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', D3_TREND_CONST.CHART_COMMON.BUBBLE.SIZE);
        }
    },
    RUN_TREND: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}) {
        const _setLegend = function() {
            // 편법 처리, 산소포화도 같이 min 보다 값이 한참 낮으면, svg 영역에 표시가 된다.
            // 시간 표시 영역에도 표시가 되어 이상하게 보여, 없애기 위해 네모칸을 덮어 버린다.
            if (etc.viewLegend === true) {
                customD3.drawNormalShape(trend.chartObj.d3.svgObj.org, `rect`,{
                    x: 0,
                    y: svgSize.height - bottom,
                    width: svgSize.width,
                    height: bottom,
                    fill: `#012`,
                    opacity: 1,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }

            // 구분선 그리기
            if (etc.dividingLine === true) {
                UTIL.CREATE_DIVIDING_LINE(trend.chartObj, dividingTop, realWidth, `#08f`);
            }

            // x축 시간 표시
            let legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND;
            if (etc.hasOwnProperty(`legendHeight`) === true) {
                legendHeight = etc.legendHeight;
            }
            UTIL.CREATE_LEGEND(trend.chartObj, time, dividingTop + 1, legendHeight);
        }
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let trend = UTIL.GET_TREND_INIT(selectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        trend.chartObj.d3.initChart();
        let svgSize = trend.chartObj.d3.getSvgSize();
        let realWidth = svgSize.width < $(`#${selectorName.parent}`).innerWidth() ? $(`#${selectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;

        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [0, 200];
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                // _minMax.y = [-10, 50];
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                // _minMax.y = [90, 105];
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                // _minMax.y = [30, 43];
            }
            unit = Math.round((max - min) / 1.3 * 100) / 100;
            _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 0, right: 0, top: 0, bottom: bottom}});
                if (type !== `NBP`) {
                    UTIL.CREATE_TREND(trend.chartObj, datas, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
                else {
                    console.log("datas:::", datas);
                    UTIL.CREATE_TREND(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                    UTIL.CREATE_TREND(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
            }
        }

        if (etc.viewLegend === true) {
            _setLegend();
        }
    },

    CREATE_TREND_FOR_CANDLE: function(chartObj, datas, column, color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`}, minMax, etc = {range: [0, 200], step: 40, type: `HR`}) {
        const margin = chartObj.d3.getSvgMargin();
        const size = chartObj.d3.getSvgSize();
        // min/max 범위 표시
        customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
            x: 0,
            y: chartObj.d3.scale.y(minMax.max),
            width: size.width,
            height: chartObj.d3.scale.y(minMax.min) - chartObj.d3.scale.y(minMax.max),
            fill: color.line,
            opacity: 0.2,
            stroke: `none`,
            stroke_width: 0,
            class: null
        });

        // let textAnchor = "start";
        // for (let i = etc.range[0]; i < etc.range[1]; i = i + etc.step) {
        //     if (i > etc.range[0]) {
        //         customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
        //             d: `M0,${chartObj.d3.scale.y(i)} L${size.width - margin.right},${chartObj.d3.scale.y(i)}`,
        //             fill: `none`,
        //             stroke_width: 1,
        //             stroke: `grey`,
        //             opacity: 0.5
        //         });
        //     }
        // }
        // for (let i = etc.range[0]; i < etc.range[1]; i = i + etc.step) {
        //     if (i > etc.range[0]) {
        //         customD3.drawSimpleText(chartObj.d3.svgObj.org, i, {
        //             font_family: "sans-serif",
        //             font_size: 8,
        //             font_weight: 900,
        //             fill: color.legend,
        //             x: 2,
        //             y: chartObj.d3.scale.y(i) + 3,
        //             text_anchor: textAnchor,
        //             opacity: 0.7
        //         });
        //     }
        // }



        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });

        const lines = chartObj.d3.svgObj.org.append("g");

        if (etc.type !== `NBP`) {
            lines.selectAll('line')
                .data(datas)
                .enter()
                .append('line')
                .attr('class', 'min-max-line')
                .attr('x1', (d) => chartObj.d3.scale.x(d[column.x]))
                .attr('x2', (d) => chartObj.d3.scale.x(d[column.x]))
                .attr('y1', (d) => chartObj.d3.scale.y(d.max))
                .attr('y2', (d) => chartObj.d3.scale.y(d.min))
                .attr('stroke', 'gray')
                .attr('stroke-width', 1)
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    } else {
                        return 0;
                    }
                });
        }
        else {
            // 해당 종류 그래프
            chartObj.path = chartObj.d3.svgObj.org.append("path");
            chartObj.linearGenerator = d3.line();
            chartObj.linearGenerator.x(d => chartObj.d3.scale.x(d[column.x]));
            chartObj.linearGenerator.y(d => chartObj.d3.scale.y(d[column.y]));
            // null 데이타는 공백으로 처리하는 부분
            chartObj.linearGenerator.defined(function (d) {
                    return d[column.y] !== null && d[column.y] > 0;
                }
            );
            chartObj.path.data(datas);
            chartObj.path.attr("d", chartObj.linearGenerator(datas));
            chartObj.path.attr(`fill`, "none");
            chartObj.path.attr("stroke-width", D3_TREND_CONST.CHART_COMMON.LINE[`stroke-width`]);
            chartObj.path.attr(`stroke`, color.line);
        }

        // 데이타에 bubble 표시
        if (D3_TREND_CONST.CHART_COMMON.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas)
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[column.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[column.y])
                })
                .attr("fill", (d) => {
                    if (minMax.max < d[column.y] || minMax.min > d[column.y]) {
                        return `red`;
                    }
                    else {
                        return color.legend
                    }
                })
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', D3_TREND_CONST.CHART_COMMON.BUBBLE.SIZE);
        }
    },
    CREATE_TREND_FOR_CANDLE_BACKGROUND: function(selectorName, data, etc) {
        let newSelectorName = Array.deepCopy(selectorName);
        newSelectorName.chart = `${newSelectorName.chart}_back`;
        let trend = UTIL.GET_TREND_INIT(newSelectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), etc.time);

        $(`#${newSelectorName.parent}`).css(`position`, `relative`);
        trend.chartObj.d3._createChartSvg2 = function() {
            $(`#${this.divName.parent}`).append(`<svg id="${this.divName.chart}" style="width:${this.size.width}px; height:${this.size.height}px; z-index: 2; position: absolute; top: 0; left: 0;"></svg>`);
            this.svgObj.org = d3.select(`#${this.divName.chart}`);
            this.svgObj.forScroll = this.svgObj.org;

            if(this.data.minMax != null) {
                this._setChartScale("x", this.data.minMax != null ? this.data.minMax['x'] : null);
                this._setChartScale("y", this.data.minMax != null ? this.data.minMax['y'] : null);
            }
        };
        trend.chartObj.d3._createChartSvg2();
        $(`#${newSelectorName.chart}`).css(`opacity`, `0.5`);
        const margin = trend.chartObj.d3.getSvgMargin();
        const size = trend.chartObj.d3.getSvgSize();

        let bottom = 0;
        // 챠트 배경 그리기
        trend.chartObj.d3.reSetNewChartInfo({data: data, margin: {left: 0, right: 0, top: 0, bottom: etc.bottom}});

        let textAnchor = "start";
        for (let i = etc.range[0]; i < etc.range[1]; i = i + etc.step) {
            if (i > etc.range[0]) {
                customD3.drawSimpleLine(trend.chartObj.d3.svgObj.org, {
                    d: `M0,${trend.chartObj.d3.scale.y(i)} L${size.width - margin.right},${trend.chartObj.d3.scale.y(i)}`,
                    fill: `none`,
                    stroke_width: 1,
                    stroke: `grey`,
                    opacity: 0.5
                });
            }
        }
        for (let i = etc.range[0]; i < etc.range[1]; i = i + etc.step) {
            if (i > etc.range[0]) {
                customD3.drawSimpleText(trend.chartObj.d3.svgObj.org, Math.floor(i * 10) / 10, {
                    font_family: "sans-serif",
                    font_size: 8,
                    font_weight: 900,
                    fill: etc.color.legend,
                    x: 2,
                    y: trend.chartObj.d3.scale.y(i) + 3,
                    text_anchor: textAnchor,
                    opacity: 0.7
                });
            }
        }

    },
    RUN_TREND_FOR_CANDLE: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}) {
        const _setLegend = function() {
            // 편법 처리, 산소포화도 같이 min 보다 값이 한참 낮으면, svg 영역에 표시가 된다.
            // 시간 표시 영역에도 표시가 되어 이상하게 보여, 없애기 위해 네모칸을 덮어 버린다.
            if (etc.viewLegend === true) {
                customD3.drawNormalShape(trend.chartObj.d3.svgObj.org, `rect`,{
                    x: 0,
                    y: svgSize.height - bottom,
                    width: svgSize.width,
                    height: bottom,
                    fill: `#012`,
                    opacity: 1,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }

            // 구분선 그리기
            if (etc.dividingLine === true) {
                UTIL.CREATE_DIVIDING_LINE(trend.chartObj, dividingTop, realWidth, `#08f`);
            }

            // x축 시간 표시
            let legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND;
            if (etc.hasOwnProperty(`legendHeight`) === true) {
                legendHeight = etc.legendHeight;
            }
            UTIL.CREATE_LEGEND(trend.chartObj, time, dividingTop + 1, legendHeight);
        }
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let trend = UTIL.GET_TREND_INIT(selectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        trend.chartObj.d3.initChart();
        let svgSize = trend.chartObj.d3.getSvgSize();
        let svgMargin = trend.chartObj.d3.getSvgMargin();

        let realWidth = svgSize.width < $(`#${selectorName.parent}`).innerWidth() ? $(`#${selectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;

        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            let start = min - 50 < 0 ? 0 : min - 50;
            let end = max + 50;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [start, end];
            _minMax.y = [0, 200];
            let _e = {
                range: [0, 200],
                step: 40,
                type: type
            };
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                _minMax.y = [0, 40];
                _e = {
                    range: [0, 40],
                    step: 8
                }
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                _minMax.y = [80, 100];
                _e = {
                    range: [80, 100],
                    step: 4
                }
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                _minMax.y = [33, 41];
                _e = {
                    range: [33, 41],
                    step: 1.6
                }
            }
            // unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 0, right: 0, top: 0, bottom: bottom}});
                const _etc = Array.deepCopy(_e);
                _etc.bottom = bottom;
                _etc.time = {
                    duration: time.duration,
                    checkDuration: time.checkDuration
                };
                _etc.color = D3_TREND_CONST.CHART_COMMON.COLOR[type];
                UTIL.CREATE_TREND_FOR_CANDLE_BACKGROUND(selectorName, _data, _etc);
                if (type !== `NBP`) {
                    UTIL.CREATE_TREND_FOR_CANDLE(trend.chartObj, datas, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min}, _e);
                }
                else {
                    UTIL.CREATE_TREND_FOR_CANDLE(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min}, _e);
                    UTIL.CREATE_TREND_FOR_CANDLE(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min}, _e);
                }
            }
        }

        if (etc.viewLegend === true) {
            _setLegend();
        }
    },


    CREATE_TREND_FOR_CANDLE2: function(chartObj, datas, column, color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`}, minMax) {
        const margin = chartObj.d3.getSvgMargin();
        const size = chartObj.d3.getSvgSize();

        // min/max 범위 표시
        customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
            x: 0,
            y: chartObj.d3.scale.y(minMax.max),
            width: size.width,
            height: chartObj.d3.scale.y(minMax.min) - chartObj.d3.scale.y(minMax.max),
            fill: color.line,
            opacity: 0.2,
            stroke: `none`,
            stroke_width: 0,
            class: null
        });




        let textAnchor = "start";
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: 10,
            y: chartObj.d3.scale.y(minMax.max) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: 10,
            y: chartObj.d3.scale.y(minMax.min) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: size.width - 30,
            y: chartObj.d3.scale.y(minMax.max) + 4,
            text_anchor: textAnchor
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 700,
            fill: color.legend,
            x: size.width - 30,
            y: chartObj.d3.scale.y(minMax.min) + 4,
            text_anchor: textAnchor
        });

        const lines = chartObj.d3.svgObj.org.append("g");

        lines.selectAll('line')
            .data(datas)
            .enter()
            .append('line')
            .attr('class', 'min-max-line')
            .attr('x1', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('x2', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('y1', (d) => chartObj.d3.scale.y(d.max))
            .attr('y2', (d) => chartObj.d3.scale.y(d.min))
            .attr('stroke', 'gray')
            .attr('stroke-width', 1)
            .attr("opacity", (d) => {
                if (d[column.y] > 0) {
                    return 1;
                } else {
                    return 0;
                }
            });

        // 데이타에 bubble 표시
        if (D3_TREND_CONST.CHART_COMMON.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas)
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[column.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[column.y])
                })
                .attr("fill", (d) => {
                    if (minMax.max < d[column.y] || minMax.min > d[column.y]) {
                        return `red`;
                    }
                    else {
                        return color.legend
                    }
                })
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', D3_TREND_CONST.CHART_COMMON.BUBBLE.SIZE);
        }
    },
    RUN_TREND_FOR_CANDLE2: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}) {
        const _setLegend = function() {
            // 편법 처리, 산소포화도 같이 min 보다 값이 한참 낮으면, svg 영역에 표시가 된다.
            // 시간 표시 영역에도 표시가 되어 이상하게 보여, 없애기 위해 네모칸을 덮어 버린다.
            if (etc.viewLegend === true) {
                customD3.drawNormalShape(trend.chartObj.d3.svgObj.org, `rect`,{
                    x: 0,
                    y: svgSize.height - bottom,
                    width: svgSize.width,
                    height: bottom,
                    fill: `#012`,
                    opacity: 1,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }

            // 구분선 그리기
            if (etc.dividingLine === true) {
                UTIL.CREATE_DIVIDING_LINE(trend.chartObj, dividingTop, realWidth, `#08f`);
            }

            // x축 시간 표시
            let legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND;
            if (etc.hasOwnProperty(`legendHeight`) === true) {
                legendHeight = etc.legendHeight;
            }
            UTIL.CREATE_LEGEND(trend.chartObj, time, dividingTop + 1, legendHeight);
        }
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let trend = UTIL.GET_TREND_INIT(selectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        trend.chartObj.d3.initChart();
        let svgSize = trend.chartObj.d3.getSvgSize();
        let realWidth = svgSize.width < $(`#${selectorName.parent}`).innerWidth() ? $(`#${selectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;

        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            // let start = min - 50 < 0 ? 0 : min - 50;
            // let end = max + 50;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [start, end];
            _minMax.y = [0, 200];
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                // _minMax.y = [-10, 50];
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                // _minMax.y = [90, 105];
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                // _minMax.y = [30, 43];
            }
            unit = Math.round((max - min) / 1.3 * 100) / 100;
            _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 0, right: 0, top: 0, bottom: bottom}});
                if (type !== `NBP`) {
                    UTIL.CREATE_TREND_FOR_CANDLE2(trend.chartObj, datas, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
                else {
                    UTIL.CREATE_TREND(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                    UTIL.CREATE_TREND(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
            }
        }

        if (etc.viewLegend === true) {
            _setLegend();
        }
    },


    CREATE_TREND_FOR_CANDLE3: function(chartObj, datas, column, color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`}, minMax) {
        const margin = chartObj.d3.getSvgMargin();
        const size = chartObj.d3.getSvgSize();

        // min/max 범위 표시
        customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
            x: margin.left,
            y: chartObj.d3.scale.y(minMax.max),
            width: size.width,
            height: chartObj.d3.scale.y(minMax.min) - chartObj.d3.scale.y(minMax.max),
            fill: color.line,
            opacity: 0.2,
            stroke: `none`,
            stroke_width: 0,
            class: null
        });

        // 가이드 40마다
        let textAnchor = "start";
        for(let i = 40; i <= 200; i = i + 40) {
            customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
                d: `M${margin.left},${chartObj.d3.scale.y(i)} L${size.width - margin.right},${chartObj.d3.scale.y(i)}`,
                fill: `none`,
                stroke_width: 1,
                stroke: `grey`,
                opacity: 0.5
            });
        }
        for(let i = 40; i < 200; i = i + 40) {
            customD3.drawSimpleText(chartObj.d3.svgObj.org, i, {
                font_family: "sans-serif",
                font_size: 8,
                font_weight: 900,
                fill: `grey`,
                x: 2,
                y: chartObj.d3.scale.y(i) + 3,
                text_anchor: textAnchor,
                opacity: 0.7
            });
        }



        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });

        const lines = chartObj.d3.svgObj.org.append("g");

        lines.selectAll('line')
            .data(datas)
            .enter()
            .append('line')
            .attr('class', 'min-max-line')
            .attr('x1', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('x2', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('y1', (d) => chartObj.d3.scale.y(d.max))
            .attr('y2', (d) => chartObj.d3.scale.y(d.min))
            .attr('stroke', 'gray')
            .attr('stroke-width', 1)
            .attr("opacity", (d) => {
                if (d[column.y] > 0) {
                    return 1;
                } else {
                    return 0;
                }
            });

        // 데이타에 bubble 표시
        if (D3_TREND_CONST.CHART_COMMON.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas)
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[column.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[column.y])
                })
                .attr("fill", (d) => {
                    if (minMax.max < d[column.y] || minMax.min > d[column.y]) {
                        return `red`;
                    }
                    else {
                        return color.legend
                    }
                })
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', D3_TREND_CONST.CHART_COMMON.BUBBLE.SIZE);
        }
    },
    RUN_TREND_FOR_CANDLE3: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}) {
        const _setLegend = function() {
            // 편법 처리, 산소포화도 같이 min 보다 값이 한참 낮으면, svg 영역에 표시가 된다.
            // 시간 표시 영역에도 표시가 되어 이상하게 보여, 없애기 위해 네모칸을 덮어 버린다.
            if (etc.viewLegend === true) {
                customD3.drawNormalShape(trend.chartObj.d3.svgObj.org, `rect`,{
                    x: 0,
                    y: svgSize.height - bottom,
                    width: svgSize.width,
                    height: bottom,
                    fill: `#012`,
                    opacity: 1,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }

            // 구분선 그리기
            if (etc.dividingLine === true) {
                UTIL.CREATE_DIVIDING_LINE(trend.chartObj, dividingTop, realWidth, `#08f`);
            }

            // x축 시간 표시
            let legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND;
            if (etc.hasOwnProperty(`legendHeight`) === true) {
                legendHeight = etc.legendHeight;
            }
            UTIL.CREATE_LEGEND(trend.chartObj, time, dividingTop + 1, legendHeight);
        }
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let trend = UTIL.GET_TREND_INIT(selectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        trend.chartObj.d3.initChart();
        let svgSize = trend.chartObj.d3.getSvgSize();
        let realWidth = svgSize.width < $(`#${selectorName.parent}`).innerWidth() ? $(`#${selectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;

        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            let start = min - 50 < 0 ? 0 : min - 50;
            let end = max + 50;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [start, end];
            _minMax.y = [0, 200];
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                // _minMax.y = [-10, 50];
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                // _minMax.y = [90, 105];
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                // _minMax.y = [30, 43];
            }
            // unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 20, right: 0, top: 0, bottom: bottom}});
                if (type !== `NBP`) {
                    UTIL.CREATE_TREND_FOR_CANDLE3(trend.chartObj, datas, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
                else {
                    UTIL.CREATE_TREND(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                    UTIL.CREATE_TREND(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
            }
        }

        if (etc.viewLegend === true) {
            _setLegend();
        }
    },

    CREATE_TREND_FOR_CANDLE4: function(chartObj, datas, column, color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`}, minMax) {
        // const margin = chartObj.d3.getSvgMargin();
        // const size = chartObj.d3.getSvgSize();
        //
        // // 가이드 20마다
        // let textAnchor = "start";
        // for(let i = 20; i <= 250; i = i + 20) {
        //     customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
        //         d: `M0,${chartObj.d3.scale.y(i)} L${size.width - margin.right},${chartObj.d3.scale.y(i)}`,
        //         fill: `none`,
        //         stroke_width: 1,
        //         stroke: `grey`,
        //         opacity: 0.5
        //     });
        // }
        // for(let i = 20; i <= 250; i = i + 40) {
        //     customD3.drawSimpleText(chartObj.d3.svgObj.org, i, {
        //         font_family: "sans-serif",
        //         font_size: 8,
        //         font_weight: 900,
        //         fill: color.legend,
        //         x: 2,
        //         y: chartObj.d3.scale.y(i) + 3,
        //         text_anchor: textAnchor,
        //         opacity: 0.7
        //     });
        // }



        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.max, {
        //     font_family: "sans-serif",
        //     font_size: 8,
        //     font_weight: 500,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.max) + 4,
        //     text_anchor: textAnchor
        // });
        // customD3.drawSimpleText(chartObj.d3.svgObj.org, minMax.min, {
        //     font_family: "sans-serif",
        //     font_size: 10,
        //     font_weight: 700,
        //     fill: color.legend,
        //     x: size.width - 30,
        //     y: chartObj.d3.scale.y(minMax.min) + 4,
        //     text_anchor: textAnchor
        // });

        const lines = chartObj.d3.svgObj.org.append("g");

        lines.selectAll('line')
            .data(datas)
            .enter()
            .append('line')
            .attr('class', 'min-max-line')
            .attr('x1', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('x2', (d) => chartObj.d3.scale.x(d[column.x]))
            .attr('y1', (d) => chartObj.d3.scale.y(d.max))
            .attr('y2', (d) => chartObj.d3.scale.y(d.min))
            .attr('stroke', 'gray')
            .attr('stroke-width', 1)
            .attr("opacity", (d) => {
                if (d[column.y] > 0) {
                    return 1;
                } else {
                    return 0;
                }
            });

        // 데이타에 bubble 표시
        if (D3_TREND_CONST.CHART_COMMON.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas)
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[column.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[column.y])
                })
                .attr("fill", (d) => {
                    if (minMax.max < d[column.y] || minMax.min > d[column.y]) {
                        return `red`;
                    }
                    else {
                        return color.legend
                    }
                })
                .attr("opacity", (d) => {
                    if (d[column.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', D3_TREND_CONST.CHART_COMMON.BUBBLE.SIZE);
        }
    },
    CREATE_TREND_FOR_CANDLE4_BACKGROUND: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}, _e) {
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let newSelectorName = Array.deepCopy(selectorName);
        newSelectorName.chart = `${newSelectorName.chart}_back`;
        let trend = UTIL.GET_TREND_INIT(newSelectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        // trend.chartObj.d3.initChart();

        $(`#${newSelectorName.parent}`).css(`position`, `relative`);
        trend.chartObj.d3._createChartSvg2 = function() {
            $(`#${this.divName.parent}`).append(`<svg id="${this.divName.chart}" style="width:${this.size.width}px; height:${this.size.height}px; z-index: 2; position: absolute; top: 0; left: 0;"></svg>`);
            this.svgObj.org = d3.select(`#${this.divName.chart}`);
            this.svgObj.forScroll = this.svgObj.org;

            if(this.data.minMax != null) {
                this._setChartScale("x", this.data.minMax != null ? this.data.minMax['x'] : null);
                this._setChartScale("y", this.data.minMax != null ? this.data.minMax['y'] : null);
            }
        };
        trend.chartObj.d3._createChartSvg2();



        $(`#${newSelectorName.chart}`).css(`opacity`, `0.5`);
        let svgSize = trend.chartObj.d3.getSvgSize();
        let svgMargin = trend.chartObj.d3.getSvgMargin();
        let realWidth = svgSize.width < $(`#${newSelectorName.parent}`).innerWidth() ? $(`#${newSelectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;
        let color = {range: `#5aaa01`, legend: `74DF00`, line: `74DF00`};
        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            let start = min - 50 < 0 ? 0 : min - 50;
            let end = max + 50;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [start, end];
            _minMax.y = [0, 250];
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                // _minMax.y = [-10, 50];
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                // _minMax.y = [90, 105];
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                // _minMax.y = [30, 43];
            }
            // unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 0, right: 0, top: 0, bottom: bottom}});
                if (type !== `NBP`) {
                    const margin = trend.chartObj.d3.getSvgMargin();
                    const size = trend.chartObj.d3.getSvgSize();

                    // 가이드 20마다
                    let textAnchor = "start";
                    for(let i = 20; i <= 250; i = i + 20) {
                        customD3.drawSimpleLine(trend.chartObj.d3.svgObj.org, {
                            d: `M0,${trend.chartObj.d3.scale.y(i)} L${size.width - margin.right},${trend.chartObj.d3.scale.y(i)}`,
                            fill: `none`,
                            stroke_width: 1,
                            stroke: `grey`,
                            opacity: 0.5
                        });
                    }
                    for(let i = 20; i <= 250; i = i + 40) {
                        customD3.drawSimpleText(trend.chartObj.d3.svgObj.org, i, {
                            font_family: "sans-serif",
                            font_size: 8,
                            font_weight: 900,
                            fill: `grey`,
                            x: 2,
                            y: trend.chartObj.d3.scale.y(i) + 3,
                            text_anchor: textAnchor,
                            opacity: 0.7
                        });
                    }
                }
                else {
                    UTIL.CREATE_TREND(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                    UTIL.CREATE_TREND(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
            }
        }

    },
    RUN_TREND_FOR_CANDLE4: function(selectorName, type = `HR`, datas, etc = {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 88, scrollHeight: 8}) {
        const _setLegend = function() {
            // 편법 처리, 산소포화도 같이 min 보다 값이 한참 낮으면, svg 영역에 표시가 된다.
            // 시간 표시 영역에도 표시가 되어 이상하게 보여, 없애기 위해 네모칸을 덮어 버린다.
            if (etc.viewLegend === true) {
                customD3.drawNormalShape(trend.chartObj.d3.svgObj.org, `rect`,{
                    x: 0,
                    y: svgSize.height - bottom,
                    width: svgSize.width,
                    height: bottom,
                    fill: `#012`,
                    opacity: 1,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }

            // 구분선 그리기
            if (etc.dividingLine === true) {
                UTIL.CREATE_DIVIDING_LINE(trend.chartObj, dividingTop, realWidth, `#08f`);
            }

            // x축 시간 표시
            let legendHeight = D3_TREND_CONST.CHART_COMMON.HEIGHT.LEGEND;
            if (etc.hasOwnProperty(`legendHeight`) === true) {
                legendHeight = etc.legendHeight;
            }
            UTIL.CREATE_LEGEND(trend.chartObj, time, dividingTop + 1, legendHeight);
        }
        let time = UTIL.GET_TREND_TIME(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
        let trend = UTIL.GET_TREND_INIT(selectorName, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), time);
        GBL.CONSTANTS.set(`MONITORING.VITAL.CHECK.TREND.OBJ`, trend, true);
        trend.chartObj.d3.initChart();
        let svgSize = trend.chartObj.d3.getSvgSize();
        let svgMargin = trend.chartObj.d3.getSvgMargin();
        let realWidth = svgSize.width < $(`#${selectorName.parent}`).innerWidth() ? $(`#${selectorName.parent}`).innerWidth() : svgSize.width;
        let realHeight = svgSize.height;
        let dividingTop = etc.dividingTop;
        if ($(`#trend-ecg`).innerWidth() < realWidth) {
            dividingTop = dividingTop - etc.scrollHeight;
            realHeight = realHeight - 23;
        }
        let bottom = 0;

        // 챠트 그리기
        if (etc.viewChart === true) {
            if (etc.viewLegend === true) {
                bottom = 23;
            }
            let _minMax = Array.deepCopy(trend.minMax);
            let max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMax;
            let min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.heartRateMin;
            let start = min - 50 < 0 ? 0 : min - 50;
            let end = max + 50;
            let unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [start, end];
            _minMax.y = [0, 250];
            if (type === `RESP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.respMin;
                // _minMax.y = [-10, 50];
            }
            else if (type === `SPO2`) {
                max = 100;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.spo2Min;
                // _minMax.y = [90, 105];
            }
            else if (type === `NBP`) {
                max = 140;
                min = 50;
                // _minMax.y = [0, 200];
            }
            else if (type === `TEMP`) {
                max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMax;
                min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementAlarmSetting.tempMin;
                // _minMax.y = [30, 43];
            }
            // unit = Math.round((max - min) / 1.3 * 100) / 100;
            // _minMax.y = [min - unit, max + unit];
            if (String.isNullOrWhitespace(datas) === false) {
                let _data = {
                    datas: datas,
                    info: D3_TREND_CONST.CHART_COMMON.COLUMN,
                    minMax: _minMax,
                    time: null
                }
                trend.chartObj.d3.reSetNewChartInfo({data: _data, margin: {left: 0, right: 0, top: 0, bottom: bottom}});
                if (type !== `NBP`) {
                    UTIL.CREATE_TREND_FOR_CANDLE4_BACKGROUND(selectorName, type, datas, etc);
                    UTIL.CREATE_TREND_FOR_CANDLE4(trend.chartObj, datas, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
                else {
                    UTIL.CREATE_TREND(trend.chartObj, datas.systolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                    UTIL.CREATE_TREND(trend.chartObj, datas.diastolic, D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                }
            }
        }

        if (etc.viewLegend === true) {
            _setLegend();
        }
    },
}