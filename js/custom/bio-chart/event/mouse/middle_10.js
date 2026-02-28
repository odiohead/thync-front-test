"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {UTIL: CHART_TIME_VALIDATE_UTIL} = await import(`/js/custom/constant/util/monitoring/chart-time-validate.js${ver_string}`);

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
    'ACTION': {
        'FOR_10': {
            __CALIPERT_RECT: null,
            __MOUSE_LINE_MARGIN: -5,
            __MOUSE_ACTION_FOR_RUN: function (chartObj, mouse, mode = `move`, callback = null) {
                let margin = chartObj.d3.getSvgMargin();
                let size = chartObj.d3.getSvgSize();
                let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                let theObj = mouse[0] + EVENT.ACTION.FOR_10.__MOUSE_LINE_MARGIN;
                let caliperRect = null;
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) === "caliper") {
                    if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) === -1) {
                        EVENT.DRAW.__ECG_DRAW_MOUSE_LINE_ON_10_STRIP(chartObj);
                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) == "horizontal") {
                                    return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                                }
                                else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                                    theObj = mouse[1] + EVENT.ACTION.FOR_10.__MOUSE_LINE_MARGIN;
                                    return `M${margin.left},${theObj} ${size.width - margin.right},${theObj}`;
                                }
                            }).style("opacity", "1");
                    }
                    else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) !== -1 && GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        EVENT.DRAW.__ECG_DRAW_CALIPER_TOOL_TIP_ON_10_STRIP(chartObj);
                        let caliperEtc = EVENT.DRAW.__GET_MOVE_LINE_POSITION(mouse, chartObj, size, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`));
                        EVENT.ACTION.FOR_10.__CALIPERT_RECT = d3.select(`#${chartObj.d3.svgObj.org.attr("id")}  .range`);
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) == "horizontal") {
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("width", caliperEtc.width - 1)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("height", caliperEtc.height)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("x", caliperEtc.startX)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("y", caliperEtc.startY)
                        }
                        else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("width", caliperEtc.width)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("height", caliperEtc.height)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("x", caliperEtc.startX)
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.attr("y", caliperEtc.startY + 1)
                        }

                        EVENT.ACTION.FOR_10.__CALIPERT_RECT.style("stroke-width", 1)
                        EVENT.ACTION.FOR_10.__CALIPERT_RECT.style("stroke", "red")
                        EVENT.ACTION.FOR_10.__CALIPERT_RECT.style("opacity", "1")
                        EVENT.ACTION.FOR_10.__CALIPERT_RECT.style("fill", "none");
                        EVENT.DRAW.__RUN_CALIPER_TOOL_TIP({
                            calc: true,
                            ret: "normal"
                        }, mouse, chartObj, size, caliperEtc);
                    }
                }
                else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) === "addRhythm") {
                    if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`) === -1) {
                        EVENT.DRAW.__ECG_DRAW_MOUSE_LINE_ON_10_STRIP(chartObj, "#0649f3");

                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                            }).style("opacity", "1");
                    }
                    else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`) !== -1 && GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        let caliperEtc = EVENT.DRAW.__GET_MOVE_LINE_POSITION(mouse, chartObj, size, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`));

                        // 미들스트립 선택으로 삭제됐을 경우
                        if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length <= 0) {
                            EVENT.DRAW.__ECG_GRAW_RANGE_ON_10_STRIP(chartObj);
                        }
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
            },
            __MOUSE_ACTION_FOR_MOVE: function () {
                let mouse = d3.mouse(this);
                EVENT.ACTION.FOR_10.__MOUSE_ACTION_FOR_RUN(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), mouse, `move`);
            },
            __MOUSE_ACTION_FOR_CLICK: function () {
                let mouse = d3.mouse(this);
                let chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`);
                let margin = chartObj.d3.getSvgMargin();
                let size = chartObj.d3.getSvgSize();
                let theObj = chartObj.d3.scale.x.invert(mouse[0] + EVENT.ACTION.FOR_10.__MOUSE_LINE_MARGIN); // 마우스 위치의 x 값이 구해진다.
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) === "caliper") {
                    if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) === -1) {
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                            theObj = chartObj.d3.scale.y.invert(mouse[1] + EVENT.ACTION.FOR_10.__MOUSE_LINE_MARGIN);
                        }
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) === -1) {
                            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.caliper.start`, theObj, true);
                        }
                        EVENT.DRAW.__ECG_GRAW_RANGE_ON_10_STRIP(chartObj);
                    }
                    else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) !== -1) {
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                            theObj = chartObj.d3.scale.y.invert(mouse[1] + EVENT.ACTION.FOR_10.__MOUSE_LINE_MARGIN);
                        }
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.end`) === -1) {
                            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.caliper.end`, theObj, true);
                            let caliperEtc = EVENT.DRAW.__GET_MOVE_LINE_POSITION(mouse, chartObj, size, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`));
                            EVENT.DRAW.__ECG_GRAW_RANGE_ON_10_STRIP(chartObj);
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.style("fill", "transparent");
                            EVENT.ACTION.FOR_10.__CALIPERT_RECT.call(EVENT.DRAG.___RUN_CALIPER(mouse, chartObj, size, caliperEtc));
                        }
                    }
                }
                else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) === "addRhythm") {
                    if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`) === -1) {
                        GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.start`, theObj, true);
                        EVENT.DRAW.__ECG_GRAW_RANGE_ON_10_STRIP(chartObj);
                    }
                    else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`) !== -1) {
                        // let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
                        if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.end`) === -1) {
                            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.end`, theObj, true);
                            EVENT.DRAW.__ECG_GRAW_RANGE_ON_10_STRIP(chartObj);
                            GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.endCallback`)();
                        }
                    }
                }
            },
        },
        'FOR_MIDDLE': {
            __MOUSE_ACTION_FOR_RUN: function (pt, mouse, mode = `move`) {
                const choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt}`);
                const margin = choiceChartObj.d3.getSvgMargin();
                const size = choiceChartObj.d3.getSvgSize();
                const minMax = choiceChartObj.d3.getMinMax();
                const selectedSeconds = choiceChartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                const startSeconds = selectedSeconds - GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2;
                const endSeconds = selectedSeconds + GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2;
                const startX = choiceChartObj.d3.scale.x(startSeconds);
                const endX = choiceChartObj.d3.scale.x(endSeconds);

                // 해당 스트립에 포함되는 경우
                EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(choiceChartObj, {className: `mouse-${mode}-rect`}, `show`);
                const rectInner = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-inner`);
                const rectBorder = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-border`);
                const rectCenter = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-center`);
                rectInner.attr("width", endX - startX)
                rectInner.attr("height", size.height)
                rectInner.attr("x", startX)
                rectInner.attr("y", 0)
                rectBorder.attr("width", endX - startX)
                rectBorder.attr("height", size.height)
                rectBorder.attr("x", startX)
                rectBorder.attr("y", 0)
                rectCenter.attr("d", `M${mouse[0]},${size.height - margin.bottom} ${mouse[0]},${margin.top}`);

                // 앞쪽에 표시되는 경우
                if (startX < 0 && pt > 0) {
                    let backChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt - 1}`);
                    EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(backChartObj, {className: `mouse-${mode}-rect`}, `show`);
                    let rectInner = d3.select(`#${backChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-inner`);
                    let rectBorder = d3.select(`#${backChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-border`);
                    let backStartX = backChartObj.d3.scale.x(startSeconds);
                    let backEndX = backChartObj.d3.scale.x(endSeconds);
                    rectInner.attr("width", backEndX - backStartX)
                    rectInner.attr("height", size.height)
                    rectInner.attr("x", backStartX)
                    rectInner.attr("y", 0)
                    rectBorder.attr("width", backEndX - backStartX)
                    rectBorder.attr("height", size.height)
                    rectBorder.attr("x", backStartX)
                    rectBorder.attr("y", 0)
                    $(`#${backChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-center`).attr(`x`, -100).hide();
                }

                // 뒤쪽에 표시되는 경우
                if (endSeconds > minMax.x[1] && pt < 2) {
                    let nextChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt + 1}`);
                    EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(nextChartObj, {className: `mouse-${mode}-rect`}, `show`);
                    let rectInner = d3.select(`#${nextChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-inner`);
                    let rectBorder = d3.select(`#${nextChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-border`);
                    let nextStartX = nextChartObj.d3.scale.x(startSeconds);
                    let nextEndX = nextChartObj.d3.scale.x(endSeconds);
                    rectInner.attr("width", nextEndX - nextStartX)
                    rectInner.attr("height", size.height)
                    rectInner.attr("x", nextStartX)
                    rectInner.attr("y", 0)
                    rectBorder.attr("width", nextEndX - nextStartX)
                    rectBorder.attr("height", size.height)
                    rectBorder.attr("x", nextStartX)
                    rectBorder.attr("y", 0)
                    $(`#${nextChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-center`).attr(`x`, -100).hide();
                }
            },
            __MOUSE_ACTION_FOR_MOVE: function () {
                let mouse = d3.mouse(this);
                EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_RUN(Number($(this).attr('data-pt')), mouse, `move`);
            },
            __MOUSE_ACTION_FOR_CLICK: function () {
                let choiceChartDataPt = $(this).attr('data-pt');
                let choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${choiceChartDataPt}`);
                let mouse = d3.mouse(this);
                let clickSeconds = choiceChartObj.d3.scale.x.invert(mouse[0]);
                let choiceDateObj = Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds);
                // 처음 마지막 여부 확인
                //             startSeconds: choiceSeconds - (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2),
                //                 endSeconds: choiceSeconds + (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2)
                //         }
                //         if (mode === `forMiddle`) {
                // result.startSeconds = choiceSeconds - (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2);
                // result.endSeconds = choiceSeconds + (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2);
                // 미들 스트립에서 클릭을 하는건, 10초 영역이 이동하는거라서 10초 term 을 사용한다.
                if (CHART_TIME_VALIDATE_UTIL.IS_LESS_FIRST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)) === true) {
                    custom.etc.customToastForError(`처음입니다.`);
                    if (CHART_TIME_VALIDATE_UTIL.IS_FIRST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)) === false) {
                        clickSeconds = CHART_TIME_VALIDATE_UTIL.GET_FIRST_SECONDS(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                        GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, clickSeconds, true);
                    } else {
                        return false;
                    }
                }
                if (CHART_TIME_VALIDATE_UTIL.IS_MORE_LAST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)) === true) {
                    custom.etc.customToastForError(`마지막입니다.`);
                    if (CHART_TIME_VALIDATE_UTIL.IS_LAST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`)) === false) {
                        clickSeconds = CHART_TIME_VALIDATE_UTIL.GET_LAST_SECONDS(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                        GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, clickSeconds, true);
                    } else {
                        return false;
                    }
                }

                GBL.CONSTANTS.set(`STRIP_INFO._clickSeconds`, clickSeconds, true);
                mouse = [];
                let length = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`);
                    let minMax = choiceChartObj.d3.getMinMax();
                    EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(choiceChartObj, {className: `mouse-click-rect`}, `hide`);
                    if (minMax.x[0] <= clickSeconds && clickSeconds <= minMax.x[1]) {
                        choiceChartDataPt = m;
                        mouse.push(choiceChartObj.d3.scale.x(clickSeconds));
                    }
                }
                EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_RUN(choiceChartDataPt, mouse, `click`);
                GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, clickSeconds, true);

                EVENT.CALL_BACK.DRAW.FOR_10({
                    parentId: `stripFor10`,
                    paramChartIdForPrefix: `ecgStripChartFor10`
                }, clickSeconds);

                GBL.CONSTANTS.get(`STRIP_INFO.trend.util.selectedLine`)(`trend`, `click`, {seconds: clickSeconds}, true, true);
                GBL.CONSTANTS.get(`STRIP_INFO.trend.util.selectedLine`)(`arrhythmia`, `click`, {seconds: clickSeconds}, true, true);
            },
            __MOUSE_ACTION_FOR_OUT: function () {
                let length = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`);
                    EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(choiceChartObj, {className: `mouse-move-rect`}, `hide`);
                }
            },
            __MOUSE_ACTION_FOR_CLICK_TRIGGER: function (clickSeconds) {
                let mouse = [];
                let length = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`);
                    EVENT.DRAW.__ECG_DRAW_RECT_FOR_STRIP(choiceChartObj, {className: `mouse-click-rect`}, `hide`);
                }
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`);
                    let minMax = choiceChartObj.d3.getMinMax();
                    if (minMax.x[0] <= clickSeconds && clickSeconds <= minMax.x[1]) {
                        mouse.push(choiceChartObj.d3.scale.x(clickSeconds));
                        EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_RUN(m, mouse, `click`);
                    }
                }
            }
        }
    },
    'DRAW': {
        '__ECG_GRAW_RANGE_ON_10_STRIP': function(chartObj, type = `create`) {
            if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length <= 0 && type === `create`) {
                chartObj.d3.svgObj.org.append("rect")
                    .attr("class", "range")
                    .style("fill", "transparent")
                    .style("stroke", "grey")
                    .style("opacity", 0);
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length > 0 && type === `delete`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .range`).remove();
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length > 0 && type === `hide`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .range`).css("opacity", 0);
            }
            return void (0);
        },
        '__ECG_DRAW_RECT_FOR_STRIP': function(chartObj, info, type = `create`) {
            if ($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length <= 0 && type === `create`) {
                const rectInner = chartObj.d3.svgObj.org.append("rect");
                const rectBorder = chartObj.d3.svgObj.org.append("rect");
                rectInner.attr("class", `${info.className}-inner`);
                rectInner.attr("fill", info.color);
                rectInner.attr("opacity", 0.3);
                if (info.hasOwnProperty(`size`) === true) {
                    rectBorder.attr('width', info.size.width)
                    rectBorder.attr('height', info.size.height)
                }
                rectBorder.attr("class", `${info.className}-border`)
                rectBorder.attr("stroke", info.color);
                rectBorder.attr("fill", `transparent`);
                rectBorder.attr("opacity", 1);
                if (info.hasOwnProperty(`mousemove`) === true) {
                    rectBorder.on('mousemove', info.mousemove);
                }
                if (info.hasOwnProperty(`click`) === true) {
                    rectBorder.on('click', info.click);
                }
                if (info.hasOwnProperty(`mouseout`) === true) {
                    rectBorder.on('mouseout', info.mouseout);
                }
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).hide();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).hide();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).hide();
                if (info.hasOwnProperty(`center`) === true) {
                    let rectCenter = chartObj.d3.svgObj.org.append("path");
                    rectCenter.attr("class", `${info.className}-center`);
                    rectCenter.attr("stroke", info.color);
                    rectCenter.attr("stroke-width", info.width);
                    rectCenter.attr("opacity", 1);
                    if (info.hasOwnProperty(`dasharray`) === true) {
                        rectCenter.attr("stroke-dasharray", info.dasharray);
                    }
                }
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `delete`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).remove();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).remove();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).remove();
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `hide`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).attr(`x`, -100).hide();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).attr(`x`, -100).hide();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).attr(`x`, -100).hide();
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `show`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).show();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).show();
                $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).show();
            }
            return void (0);
        },
        '__ECG_DRAW_MOUSE_LINE_ON_10_STRIP': function(chartObj, color = "#f30622", type = `create`) {
            if ($(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).length <= 0 && type === `create`) {
                chartObj.d3.svgObj.org.append("path")
                    .attr("class", "mouse-line-move")
                    .style("stroke", color)
                    .style("stroke-width", "1px")
                    .style("opacity", 0);
            }
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).length > 0 && type === `delete`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
            }
            return void (0);
        },
        '__GET_MOVE_LINE_POSITION': function(mouse, chartObj, size, positionStart) {
            let mouseLineMargin = -5
            let height = size.height - 8;
            let width = size.width - 8;
            let startX = 4;
            let startY = 4;

            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `horizontal`) {
                let x1 = chartObj.d3.scale.x(positionStart);
                let x2 = mouse[0] + mouseLineMargin;
                startX = x1;
                width = x2 - x1;
                if (x1 > x2) {
                    startX = x2;
                    width = x1 - x2;
                }
            }
            else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                let y1 = chartObj.d3.scale.y(positionStart);
                let y2 = mouse[1];

                startY = y1;
                height = y2 - y1;
                if (y1 > y2) {
                    startY = y2;
                    height = y1 - y2;
                }
            }
            return {width: width, height: height, startX: startX, startY: startY};
        },
        '__ECG_DRAW_CALIPER_TOOL_TIP_ON_10_STRIP': function(chartObj, type = `create`) {
            if ($(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).length <= 0 && type === `create`) {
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
            else if ($(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).length > 0 && type === `delete`) {
                $(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`).remove();
            }
            return void (0);
        },
        '__RUN_CALIPER_TOOL_TIP': function (mode = {calc: true, ret: "normal"}, mouse, chartObj, size, caliperSize = null) {
            let mouseLineMargin = -5;
            let caliper_tooltip = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`);
            let caliper_end = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
            let caliper_calc = null;
            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                caliper_end = chartObj.d3.scale.y.invert(mouse[1]);
            }

            // 가로 끝값이 시작값보다 크다로 기본 설정
            let transformX = chartObj.d3.scale.x(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`)) + 5;
            let transformY = mouse[1] - 60;
            if (mode.calc === true) {
                caliper_calc = caliper_end - GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`);
                if (caliper_end < GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`)) {
                    transformX = mouse[0] + 5;
                    transformY = mouse[1] - 60;
                    caliper_calc = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`) - caliper_end;
                }
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                    transformX = mouse[0] - 120
                    transformY = mouse[1] + 2;
                    if (caliper_end < GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`)) {
                        transformX = mouse[0] - 120
                        // transformY = mouse[1] - 24;
                        transformY = chartObj.d3.scale.y(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.caliper.start`)) + 2;
                    }
                }
            }
            else {
                transformX = mouse[0] + 5;
                transformY = mouse[1] - 60;
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                    transformX = mouse[0] - 120
                    transformY = mouse[1] + 2;
                }
            }

            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) == "horizontal") {
                transformY = 30;
                if (transformX <= 9) {
                    transformX = 9;
                }
                else if (transformX + caliperSize.width - 2 > size.width) {
                    transformX = size.width - caliperSize.width - 2 + 4;
                }
            }
            else if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                transformX = 120;
                if (transformY <= 4) {
                    transformY = 6;
                }
                else if (transformY + caliperSize.height + 2 > size.height) {
                    transformY = size.height - caliperSize.height - 2;
                }
            }
            caliper_tooltip.attr("transform", `translate(${transformX}, ${transformY})`);

            if (mode.calc === true) {
                let calObj = `${Number.comma(Math.round(caliper_calc * 100) / 100)} s`;
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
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
    },
    'DRAG': {
        '___RUN_CALIPER': function (mouse, chartObj, size, caliperSize = null) {
            let d3Drag = d3.drag();
            let dragStartPt = 0;
            let correctPt = 0;
            d3Drag.on("start", function (d) {
                d3.select(this).raise().classed("active", true);
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `horizontal`) {
                    dragStartPt = d3.event.x;
                    correctPt = dragStartPt - d3.select(this).attr("x");
                }
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                    dragStartPt = d3.event.y;
                    correctPt = dragStartPt - d3.select(this).attr("y");
                }
            });
            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) == "horizontal") {
                d3Drag.on("drag", function (d) {
                    let x = d3.event.x - correctPt;
                    if (x < 4) {
                        x = 4;
                    } else if (x + caliperSize.width + 4 > size.width) {
                        x = size.width - caliperSize.width - 3;
                    }
                    d3.select(this).attr("x", x);
                    EVENT.DRAW.__RUN_CALIPER_TOOL_TIP({calc: false, ret: "normal"}, {
                        0: x,
                        1: d3.event.y
                    }, chartObj, size, caliperSize);
                })
            }
            if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.action`) === `vertical`) {
                d3Drag.on("drag", function (d) {
                    let y = d3.event.y - correctPt;
                    if (y < 4) {
                        y = 4;
                    } else if (y + caliperSize.height + 4 > size.height) {
                        y = size.height - caliperSize.height - 2 - 2;
                    }
                    d3.select(this).attr("y", y);
                    EVENT.DRAW.__RUN_CALIPER_TOOL_TIP({calc: false, ret: "normal"}, {
                        0: d3.event.x,
                        1: y
                    }, chartObj, size, caliperSize);
                })
            }
            d3Drag.on("end", function (d) {
                d3.select(this).classed("active", false);
            });
            return d3Drag;
        }
    },
    'CALL_BACK': {
        'DRAW': {
            'FOR_10': null,
            'FOR_MIDDLE': null
        }
    }
}