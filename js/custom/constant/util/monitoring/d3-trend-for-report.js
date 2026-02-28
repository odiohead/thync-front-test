`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

export const CONST = {
    'MARGIN': {
        'HR': {
            left: 0,
            right: 0,
            top: 16,
            bottom: 15
        },
        'RESP': {
            left: 0,
            right: 0,
            top: 16,
            bottom: 15
        },
        'SPO2': {
            left: 0,
            right: 0,
            top: 16,
            bottom: 15
        },
        'TEMP': {
            left: 0,
            right: 0,
            top: 16,
            bottom: 15
        },
        'NBP': {
            left: 0,
            right: 0,
            top: 16,
            bottom: 15
        }
    },
    'COLUMN': {
        x: `seconds`,
        y: `value`
    },
    'ETC': {
        BUBBLE: {
            IS_USE: true,
            SIZE: 0.5
        }
    },
    'MIN_MAX': {
        'HR': {
            'y': [0, 220]
        },
        'RESP': {
            'y': [0, 60]
        },
        'SPO2': {
            'y': [50, 100]
        },
        'TEMP': {
            'y': [33.5, 39.5]
        },
        'NBP': {
            'y': [0, 200]
        }
    }
}
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    GET_TREND_TIME: function() {
        return {
            duration: GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas.duration,
            checkDuration: GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas.duration + 1,
        }
    },
    GET_TREND_INIT: function(div, type) {
        let time = UTIL.GET_TREND_TIME();
        let minMax = {
            x: [GBL.CONSTANTS.get(`REPORT.TREND_DATA`).start.elapsedSeconds, GBL.CONSTANTS.get(`REPORT.TREND_DATA`).end.elapsedSeconds],
            y: CONST.MIN_MAX[type].y
        };
        let d3Options = {
            type: "line",
            divName: div,
            size: {
                width: $(`#${div.parent}`).innerWidth(),
                height: $(`#${div.parent}`).innerHeight()
            },
            margin: CONST.MARGIN[type],
            data: {
                datas: null,
                info: CONST.COLUMN,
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
    CREATE_TREND_INFO: function(chartObj, etc) {
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let minMax = chartObj.d3.getMinMax();
        // 구분선
        for (let i = 1; i < 8; i++) {
            customD3.drawSimpleLine(chartObj.d3.svgObj.org, {
                d: `M${chartObj.d3.scale.x(minMax.x[0] + (86400 * i))},0 L${chartObj.d3.scale.x(minMax.x[0] + (86400 * i))},${size.height}`,
                fill: "none",
                stroke_width: 1,
                stroke: etc.dividingColor,
                opacity: 1
            });
        }
        // 범위
        customD3.drawNormalShape(chartObj.d3.svgObj.org, `rect`,{
            x: 0,
            y: chartObj.d3.scale.y(etc.max),
            width: size.width,
            height: chartObj.d3.scale.y(etc.min) - chartObj.d3.scale.y(etc.max),
            fill: etc.rangeColor,
            opacity: 0.5,
            stroke: `none`,
            stroke_width: 0,
            class: null
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, `Limit High: ${etc.max}`, {
            font_family: "sans-serif",
            font_size: 9,
            font_weight: 400,
            fill: etc.rangeTextColor,
            x: 10,
            y: chartObj.d3.scale.y(etc.max) - 6,
            text_anchor: `start`
        });
        customD3.drawSimpleText(chartObj.d3.svgObj.org, `Limit Low: ${etc.min}`, {
            font_family: "sans-serif",
            font_size: 9,
            font_weight: 400,
            fill: etc.rangeTextColor,
            x: 10,
            y: chartObj.d3.scale.y(etc.min) + 12,
            text_anchor: `start`
        });
    },
    CREATE_TREND_LINE: function(chartObj, datas, etc) {
        // 해당 종류 그래프
        chartObj.path = chartObj.d3.svgObj.org.append("path");
        chartObj.linearGenerator = d3.line();
        chartObj.linearGenerator.x(d => chartObj.d3.scale.x(d[CONST.COLUMN.x]));
        chartObj.linearGenerator.y(d => chartObj.d3.scale.y(d[CONST.COLUMN.y]));
        // null 데이타는 공백으로 처리하는 부분
        chartObj.linearGenerator.defined(function (d) {
                return d[CONST.COLUMN.y] !== null && d[CONST.COLUMN.y] > 0;
            }
        );
        chartObj.path.data(datas);
        chartObj.path.attr("d", chartObj.linearGenerator(datas));
        chartObj.path.attr(`fill`, "none");
        chartObj.path.attr("stroke-width", 1);
        chartObj.path.attr(`stroke`, etc.lineColor);

        // 데이타에 bubble 표시
        if (CONST.ETC.BUBBLE.IS_USE === true) {
            const bubble = chartObj.d3.svgObj.org.append("g")
            bubble.selectAll('circle')
                .data(datas.filter(function(d){
                    return d[CONST.COLUMN.y] > 0;
                }))
                .enter()
                .append('circle')
                .attr('class', 'bubble')
                .attr('cx', (d) => {
                    return chartObj.d3.scale.x(d[CONST.COLUMN.x])
                })
                .attr('cy', (d) => {
                    return chartObj.d3.scale.y(d[CONST.COLUMN.y])
                })
                .attr("fill", (d) => {
                    if (etc.max < d[CONST.COLUMN.y] || etc.min > d[CONST.COLUMN.y]) {
                        return `red`;
                    }
                    else {
                        return etc.lineColor
                    }
                })
                .attr("opacity", (d) => {
                    if (d[CONST.COLUMN.y] > 0) {
                        return 1;
                    }
                    else {
                        return 0
                    }
                })
                .attr('r', CONST.ETC.BUBBLE.SIZE);
        }
    },

    RUN_TREND: function(selectorName, type = `HR`, etc = {'min': 0, 'max': 100}) {
        let trend = UTIL.GET_TREND_INIT(selectorName, type);
        trend.chartObj.d3.initChart();

        // 날짜 구분선, min/max 범위
        etc.dividingColor = `#e8e8e8`;
        etc.rangeColor = `#456daf`;
        etc.rangeTextColor = `#abc`;
        etc.lineColor = `#052b45`;
        UTIL.CREATE_TREND_INFO(trend.chartObj, etc);

        if (type !== `NBP`) {
            UTIL.CREATE_TREND_LINE(trend.chartObj, GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas[type.toLowerCase()], etc);
        }
        else {
            console.log("GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas[type.toLowerCase()].systolic:::::", GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas[type.toLowerCase()].systolic);
            UTIL.CREATE_TREND_LINE(trend.chartObj, GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas[type.toLowerCase()].systolic, etc);
            UTIL.CREATE_TREND_LINE(trend.chartObj, GBL.CONSTANTS.get(`REPORT.TREND_DATA`).data.parsingDatas[type.toLowerCase()].diastolic, etc);
        }
    }
}