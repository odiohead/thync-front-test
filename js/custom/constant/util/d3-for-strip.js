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
export const UTIL = {
    DESIGN: {
        for10: `
            <div style="text-align: left; height:100%; width: 100%;" id="{{graphId}}"></div>        
        `,
        forMiddle: `
            <div style="width: 7%; color: var(--selected); display: flex; justify-content: center; align-items: center; background-color: #e0dede; height: 100%; border-right: 1px solid #abc; border-top-left-radius: 4px; border-bottom-left-radius: 4px;">
                <div style="height: 100%; display: flex; flex-direction: column; justify-content: center;">
                    <p id="contentsByStripDate{{pt}}" style="width: 100%; font-size: 11px;">{{parsingForDate}}</p>
                    <p id="contentsByStripDate{{pt}}" style="font-size: 13px;">{{parsingForTime}}</p>
                </div>
            </div>
            <div id="{{graphId}}" style="width: 93%; height: 100%; border: 1px solid white; color: white; border-top-right-radius: 4px; border-bottom-right-radius: 4px;"></div>
        `
    },
    STRIP_INFO: null,
    MOUSE: {
        'for10': {
            _caliperRect: null,
            _mouseLineMargin: -5,
            __mouseActionForRun: function(chartObj, mouse, mode = `move`) {
                let margin = chartObj.d3.getSvgMargin();
                let size = chartObj.d3.getSvgSize();
                let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                let theObj = mouse[0] + UTIL.MOUSE.for10._mouseLineMargin;
                let caliperRect = null;
                if(UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "caliper") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                        UTIL._ecgDrawMouseLineOn10Strip(chartObj);
                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                                    return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                                }
                                else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                                    theObj = mouse[1] + UTIL.MOUSE.for10._mouseLineMargin;
                                    return `M${margin.left},${theObj} ${size.width - margin.right},${theObj}`;
                                }
                            }).style("opacity", "1");
                    }
                    else if(UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        UTIL._ecgDrawCaliperTooltipOn10Strip(chartObj);
                        let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`));

                        UTIL.MOUSE.for10._caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")}  .range`);
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                            UTIL.MOUSE.for10._caliperRect.attr("width", caliperEtc.width - 1)
                            UTIL.MOUSE.for10._caliperRect.attr("height", caliperEtc.height)
                            UTIL.MOUSE.for10._caliperRect.attr("x", caliperEtc.startX)
                            UTIL.MOUSE.for10._caliperRect.attr("y", caliperEtc.startY)
                        }
                        else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                            UTIL.MOUSE.for10._caliperRect.attr("width", caliperEtc.width)
                            UTIL.MOUSE.for10._caliperRect.attr("height", caliperEtc.height)
                            UTIL.MOUSE.for10._caliperRect.attr("x", caliperEtc.startX)
                            UTIL.MOUSE.for10._caliperRect.attr("y", caliperEtc.startY + 1)
                        }

                        UTIL.MOUSE.for10._caliperRect.style("stroke-width", 1)
                        UTIL.MOUSE.for10._caliperRect.style("stroke", "red")
                        UTIL.MOUSE.for10._caliperRect.style("opacity", "1")
                        UTIL.MOUSE.for10._caliperRect.style("fill", "none");
                        UTIL._runCaliperTooltip({calc: true, ret: "normal"}, mouse, chartObj, size, caliperEtc);
                    }
                }
                else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "addRhythm") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) === -1) {
                        UTIL._ecgDrawMouseLineOn10Strip(chartObj, "#0649f3");

                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                            }).style("opacity", "1");
                    }
                    else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`));

                        // 미들스트립 선택으로 삭제됐을 경우
                        if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length <= 0) {
                            UTIL._ecgDrawRangeOn10Strip(chartObj);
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
            _mouseActionForMove: function() {
                let mouse = d3.mouse(this);
                UTIL.MOUSE.for10.__mouseActionForRun(UTIL.STRIP_INFO.get(`chartObj.for10`), mouse, `move`);
            },
            _mouseActionForClick: function() {
                let mouse = d3.mouse(this);
                let chartObj = UTIL.STRIP_INFO.get(`chartObj.for10`);
                let margin = chartObj.d3.getSvgMargin();
                let size = chartObj.d3.getSvgSize();
                let theObj = chartObj.d3.scale.x.invert(mouse[0] + UTIL.MOUSE.for10._mouseLineMargin); // 마우스 위치의 x 값이 구해진다.
                if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "caliper") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                            theObj = chartObj.d3.scale.y.invert(mouse[1] + UTIL.MOUSE.for10._mouseLineMargin);
                        }
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                            UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.start`, theObj, true);
                        }
                        UTIL._ecgDrawRangeOn10Strip(chartObj);
                    }
                    else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) !== -1) {
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                            theObj = chartObj.d3.scale.y.invert(mouse[1] + UTIL.MOUSE.for10._mouseLineMargin);
                        }

                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.end`) === -1) {
                            UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.end`, theObj, true);
                            let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`));
                            UTIL._ecgDrawRangeOn10Strip(chartObj);
                            UTIL.MOUSE.for10._caliperRect.style("fill", "transparent");
                            UTIL.MOUSE.for10._caliperRect.call(UTIL._runCaliperDrag(mouse, chartObj, size, caliperEtc));
                        }
                    }
                }
                else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "addRhythm") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) === -1) {
                        UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.start`, theObj, true);
                        UTIL._ecgDrawRangeOn10Strip(chartObj);
                    }
                    else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) !== -1) {
                        // let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.end`) === -1) {
                            UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.end`, theObj, true);
                            UTIL._ecgDrawRangeOn10Strip(chartObj);
                            UTIL.STRIP_INFO.get(`ecgFor10Edit.endCallback`)();
                        }
                    }
                }
            },
        },
        'forMiddle': {
            __mouseActionForRun: function(pt, mouse, mode = `move`) {
                let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${pt}`);
                let margin = choiceChartObj.d3.getSvgMargin();
                let size = choiceChartObj.d3.getSvgSize();
                let minMax = choiceChartObj.d3.getMinMax();
                let selectedSeconds = choiceChartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                let startSeconds = selectedSeconds - UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2;
                let endSeconds = selectedSeconds + UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2;
                let startX = choiceChartObj.d3.scale.x(startSeconds);
                let endX = choiceChartObj.d3.scale.x(endSeconds);

                // 해당 스트립에 포함되는 경우
                UTIL._ecgDrawRectForStrip(choiceChartObj, {className: `mouse-${mode}-rect`}, `show`);
                let rectInner = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-inner`);
                let rectBorder = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-border`);
                let rectCenter = d3.select(`#${choiceChartObj.d3.svgObj.org.attr("id")} .mouse-${mode}-rect-center`);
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
                    let backChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${pt - 1}`);
                    UTIL._ecgDrawRectForStrip(backChartObj, {className: `mouse-${mode}-rect`}, `show`);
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
                }

                // 뒤쪽에 표시되는 경우
                if (endSeconds > minMax.x[1] && pt < 2) {
                    let nextChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${pt + 1}`);
                    UTIL._ecgDrawRectForStrip(nextChartObj, {className: `mouse-${mode}-rect`}, `show`);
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
                }
            },
            _mouseActionForMove: function() {
                let mouse = d3.mouse(this);
                UTIL.MOUSE.forMiddle.__mouseActionForRun(Number($(this).attr('data-pt')), mouse, `move`);
            },
            _mouseActionForClick: function() {
                let choiceChartDataPt = $(this).attr('data-pt');
                let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${choiceChartDataPt}`);
                let mouse = d3.mouse(this);
                let clickSeconds = choiceChartObj.d3.scale.x.invert(mouse[0]);
                let choiceDateObj = Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds);
                // 처음 마지막 여부 확인
    //             startSeconds: choiceSeconds - (UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2),
    //                 endSeconds: choiceSeconds + (UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2)
    //         }
    //         if (mode === `forMiddle`) {
    // result.startSeconds = choiceSeconds - (UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / 2);
    // result.endSeconds = choiceSeconds + (UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / 2);
                // 미들 스트립에서 클릭을 하는건, 10초 영역이 이동하는거라서 10초 term 을 사용한다.
                if (CHART_TIME_VALIDATE_UTIL.IS_LESS_FIRST(choiceDateObj, UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`)) === true) {
                    custom.etc.customToastForError(`처음입니다.`);
                    if (CHART_TIME_VALIDATE_UTIL.IS_FIRST(choiceDateObj, UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`)) === false) {
                        clickSeconds = CHART_TIME_VALIDATE_UTIL.GET_FIRST_SECONDS(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`));
                        UTIL.STRIP_INFO.set(`stripChoiceSeconds.forMiddle`, clickSeconds, true);
                    }
                    else {
                        return false;
                    }
                }
                if (CHART_TIME_VALIDATE_UTIL.IS_MORE_LAST(choiceDateObj, UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`)) === true) {
                    custom.etc.customToastForError(`마지막입니다.`);
                    if (CHART_TIME_VALIDATE_UTIL.IS_LAST(choiceDateObj, UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`)) === false) {
                        clickSeconds = CHART_TIME_VALIDATE_UTIL.GET_LAST_SECONDS(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`));
                        UTIL.STRIP_INFO.set(`stripChoiceSeconds.forMiddle`, clickSeconds, true);
                    }
                    else {
                        return false;
                    }
                }

                UTIL.STRIP_INFO.set(`_clickSeconds`, clickSeconds, true);
                mouse = [];
                let length = UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`);
                    let minMax = choiceChartObj.d3.getMinMax();
                    UTIL._ecgDrawRectForStrip(choiceChartObj, {className: `mouse-click-rect`}, `hide`);
                    if (minMax.x[0] <= clickSeconds && clickSeconds <= minMax.x[1]) {
                        choiceChartDataPt = m;
                        mouse.push(choiceChartObj.d3.scale.x(clickSeconds));
                    }
                }
                UTIL.MOUSE.forMiddle.__mouseActionForRun(choiceChartDataPt, mouse, `click`);
                UTIL.STRIP_INFO.set(`stripChoiceSeconds.forMiddle`, clickSeconds, true);
                UTIL.runEcgFor10Draw({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, clickSeconds);
                UTIL.STRIP_INFO.get(`trend.util.selectedLine`)(`trend`, `click`, {seconds: clickSeconds}, true, true);
                UTIL.STRIP_INFO.get(`trend.util.selectedLine`)(`arrhythmia`, `click`, {seconds: clickSeconds}, true, true);
            },
            _mouseActionForOut: function() {
                let length = UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`);
                    UTIL._ecgDrawRectForStrip(choiceChartObj, {className: `mouse-move-rect`}, `hide`);
                }
            },
            _mouseActionForClickTrigger: function(clickSeconds) {
                let mouse = [];
                let length = UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`);
                    UTIL._ecgDrawRectForStrip(choiceChartObj, {className: `mouse-click-rect`}, `hide`);
                }
                for (let m = 0; m < length; m++) {
                    let choiceChartObj = UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`);
                    let minMax = choiceChartObj.d3.getMinMax();
                    if (minMax.x[0] <= clickSeconds && clickSeconds <= minMax.x[1]) {
                        mouse.push(choiceChartObj.d3.scale.x(clickSeconds));
                        UTIL.MOUSE.forMiddle.__mouseActionForRun(m, mouse, `click`);
                    }
                }
            }
        }
    },
    _setEcgFor10EditMode: function(mode, action, endCallback = null) {
        UTIL.STRIP_INFO.set(`ecgFor10Edit.mode`, mode, true);
        UTIL.STRIP_INFO.set(`ecgFor10Edit.action`, action, true);
        if(endCallback !== null) {
            UTIL.STRIP_INFO.set(`ecgFor10Edit.endCallback`, endCallback, true);
        }
        return void(0);
    },
    _ecgInitFor10: function(ignore = null) {
        if(ignore === null) {
            UTIL.STRIP_INFO.set(`ecgFor10Edit.mode`, null, true);
            UTIL.STRIP_INFO.set(`ecgFor10Edit.action`, null, true);
        }
        UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.start`, -1, true);
        UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.end`, -1, true);
        UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.start`, -1, true);
        UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.end`, -1, true);
        UTIL._ecgDrawRangeOn10Strip(UTIL.STRIP_INFO.get(`chartObj.for10`), `delete`);
        // if(ignore !== "addRhythm") {
        //     UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.start`, -1, true);
        //     UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.end`, -1, true);
        //     UTIL._ecgDrawRangeOn10Strip(UTIL.STRIP_INFO.get(`chartObj.for10`), `delete`);
        // }
        // else {
        //     UTIL._ecgDrawRangeOn10Strip(UTIL.STRIP_INFO.get(`chartObj.for10`), `hide`);
        // }
        UTIL.STRIP_INFO.set(`ecgFor10Edit.endCallback`, null, true);
        UTIL._ecgDrawMouseLineOn10Strip(UTIL.STRIP_INFO.get(`chartObj.for10`), null, `delete`);
        UTIL._ecgDrawCaliperTooltipOn10Strip(UTIL.STRIP_INFO.get(`chartObj.for10`), `delete`);
        UTIL.STRIP_INFO.get(`_clickArrhythmiaEditOn10`)();
        $(`.control-cont .btn-caliper`).removeClass(`selected`);
        $(`.btn-rhythm.btn-add-rhythm`).removeClass(`selected`);
    },
    _getStripInfoClass: function(initInfo) {
        const stripInfo = (function(initInfo) {
            const _lzJpRDAubdgFmLLwxmhdzRjVesiRai = {};
            const has = function(name) {
                return _lzJpRDAubdgFmLLwxmhdzRjVesiRai.hasOwnProperty(name);
            };
            const get = function(name) {
                if(_lzJpRDAubdgFmLLwxmhdzRjVesiRai.hasOwnProperty(name) === true) {
                    return _lzJpRDAubdgFmLLwxmhdzRjVesiRai[name];
                }
                else {
                    return null;
                }
            };
            const set = function(name, value, force = false) {
                if(force === true) {
                    _lzJpRDAubdgFmLLwxmhdzRjVesiRai[name] = value;
                }
                else {
                    if(has(name) === false) {
                        _lzJpRDAubdgFmLLwxmhdzRjVesiRai[name] = value;
                    }
                }
            };
            if (initInfo !== null) {
                for (let key in initInfo) {
                    set(key, initInfo[key], true);
                }
            }
            const allData = function() {
                for (let key in _lzJpRDAubdgFmLLwxmhdzRjVesiRai) {
                    console.log("key, value:::::", key, _lzJpRDAubdgFmLLwxmhdzRjVesiRai[key]);
                }
            };
            return {
                get: get,
                set: set,
                has: has,
                allData: allData
            }
        }(initInfo));
        return stripInfo;
    },
    _getEcgForStripParams: function(choiceSeconds, mode = `for10`, term = null) {
       // const searchMeasurementCode =  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) === null ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
        // GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) 해당값 undefined 값 때문에 에러 발생하여 수정
        const searchMeasurementCode =  (!GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`)) ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
        let result = {
            // requestUserCode: "SEERS_zaid",
            measurementCode: searchMeasurementCode,
            // organizationCode: "SEERS",
            // includeRrHbClass: false,
            startSeconds: choiceSeconds - (UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2),
            endSeconds: choiceSeconds + (UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2)
        }
        if (mode === `forMiddle`) {
            result.startSeconds = choiceSeconds - (UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / 2);
            result.endSeconds = choiceSeconds + (UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / 2);
        }
        if (term !== null) {
            result.startSeconds = term.startSeconds;
            result.endSeconds = term.endSeconds;
        }
        return result;
    },
    _isArrhythmia: function(range, element) {
        if((element.startSeconds <= range.startSeconds && range.startSeconds <= element.endSeconds) || (element.startSeconds <= range.endSeconds && range.endSeconds <= element.endSeconds) || (range.startSeconds <= element.startSeconds && element.startSeconds <= range.endSeconds) || (range.startSeconds <= element.endSeconds && element.endSeconds <= range.endSeconds))  {
            return true;
        }
    },

    // 10초 그래프 데이타 조회
    runEcgForMiddleDraw: function(divName, clickSeconds, term = null) {
        UTIL.STRIP_INFO.set(`stripChoiceSeconds.forMiddle`, clickSeconds, true);
        let params = UTIL._getEcgForStripParams(UTIL.STRIP_INFO.get(`stripChoiceSeconds.forMiddle`), `forMiddle`, term);
        let response = custom.request.api(GBL.API.URL.ECG.GET_ECG, params, null, null);
        let _t = {};
        if (response.result === true) {
            // 데이타 없을때 안오비게 처리를 위해 가상의 데이타 넣기
            if (response.ecgRawDataSimpleList === null || response.ecgRawDataSimpleList.length === 0) {
                response.ecgRawDataSimpleList = new Array();
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.startSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                response.ecgRawDataSimpleList.push(_t);
                _t = {};
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.endSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                response.ecgRawDataSimpleList.push(_t);
            }
            else {
                if (response.ecgRawDataSimpleList[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] !== params.startSeconds) {
                    _t = {};
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.startSeconds;
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[0][CUSTOM.CHART.CHART_USE_COLUMN.VALUE];
                    response.ecgRawDataSimpleList.unshift(_t)
                }
                if (response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] !== params.endSeconds) {
                    _t = {};
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.endSeconds;
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.VALUE];
                    response.ecgRawDataSimpleList.push(_t)
                }
            }
            UTIL.STRIP_INFO.set(`echJsonForMiddle`, response.ecgRawDataSimpleList, true);
        }

        // 3분의 baseline 구하기
        UTIL.STRIP_INFO.set(`ecgBaseLine`, parseFloat(SOCKET_D3.CHART.getBaseline(UTIL.STRIP_INFO.get(`echJsonForMiddle`)).toFixed(4)), true);

        // 미들스트립 그리기
        UTIL._runEcgGraph(UTIL.STRIP_INFO.get(`echJsonForMiddle`), divName, "forMiddle", false);

        // 미들스트립 현재 표시
        UTIL.MOUSE.forMiddle._mouseActionForClickTrigger(clickSeconds);
        UTIL.runEcgFor10Draw({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, clickSeconds);
    },

    // 10초 그래프 데이타 조회
    runEcgFor10Draw: function(divName, clickSeconds) {
        UTIL.STRIP_INFO.set(`stripChoiceSeconds.for10`, clickSeconds, true);
        let _t = {};
        let params = UTIL._getEcgForStripParams(UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
        let response = custom.request.api(GBL.API.URL.ECG.GET_ECG, params, null, null);
        if (response.result === true) {
            // 데이타 없을때 안오비게 처리를 위해 가상의 데이타 넣기
            if (response.ecgRawDataSimpleList === null || response.ecgRawDataSimpleList.length === 0) {
                response.ecgRawDataSimpleList = new Array();
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.startSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                response.ecgRawDataSimpleList.push(_t);
                _t = {};
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.endSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                response.ecgRawDataSimpleList.push(_t);
            }

            else {
                if (response.ecgRawDataSimpleList[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] !== params.startSeconds) {
                    _t = {};
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.startSeconds;
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[0][CUSTOM.CHART.CHART_USE_COLUMN.VALUE];
                    response.ecgRawDataSimpleList.unshift(_t)
                }
                if (response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] !== params.endSeconds) {
                    _t = {};
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.endSeconds;
                    _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.VALUE];
                    response.ecgRawDataSimpleList.push(_t)
                }
            }
            // 시작, 끝 범위만 처리하게
            UTIL.STRIP_INFO.set(`echJsonFor10`, response.ecgRawDataSimpleList, true);
            UTIL._runEcgGraph(response.ecgRawDataSimpleList, divName, "for10");
        }
    },

    _getEcgDataForPt: function(firstSeconds, pt, ecgDatas, type) {
        let resultEcgDatas = [];
        let checkTerm = UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
        if(type === "for10") {
            checkTerm = UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
        }
        let checkFirstSeconds = firstSeconds + (pt * checkTerm);
        for (let i = 0; i < ecgDatas.length; i++) {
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
        }
        return [resultEcgDatas, checkFirstSeconds, (checkFirstSeconds + checkTerm)];
    },

    // 데이타의 스트립 그리기
    // parentId, paramChartIdForPrefix
    _runEcgGraph: function(ecgDatas, divName, type = "forStrip", baselineReset = false) {
        if(type === "forStrip" || UTIL.STRIP_INFO.get(`ecgBaseLine`) === 0 || baselineReset === true) {
            UTIL.STRIP_INFO.set(`ecgBaseLine`, parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4)), true);
        }
        let checkSeconds = 0;
        let pt = 0;
        let checkTotalSeconds = UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`);
        let checkTerm = UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
        let htmlObj = UTIL.DESIGN.forMiddle;
        if(type === "for10") {
            checkTotalSeconds = UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
            checkTerm = UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
            htmlObj = UTIL.DESIGN.for10;
        }
        while(checkSeconds < checkTotalSeconds) {

            let [parsingEcgDatas, start, end] = UTIL._getEcgDataForPt(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS], pt, ecgDatas, type);

            if (UTIL.STRIP_INFO.get(`arrhythmiaDatas`) !== null && UTIL.STRIP_INFO.get(`arrhythmiaDatas`).length > 0) {
                UTIL.STRIP_INFO.set(`echJsonForArrhythmia`, UTIL.STRIP_INFO.get(`arrhythmiaDatas`).filter(UTIL._isArrhythmia.bind(this, {startSeconds: Math.floor(start), endSeconds: Math.floor(end)})), true);
            }
            // console.log("start, end:::::2::::", start, end);

            let endSeconds = checkSeconds + checkTerm;
            let parsingValue = {
                pt: pt,
                graphId: `${divName.paramChartIdForPrefix}${pt}`,
                parsingForDate: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm))).toString("MM/dd"),
                parsingForTime: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm))).toString("HH:mm:ss"),
            }
            $(`#${divName.parentId}${pt}`).html(``);
            etc.setHtmlParsing($(`#${divName.parentId}${pt}`), htmlObj, parsingValue);
            UTIL._runEcgGraphForDraw(ecgDatas, pt, parsingEcgDatas, divName.paramChartIdForPrefix, type);
            checkSeconds = checkSeconds + checkTerm;
            pt = pt + 1;
        }
    },

    _getD3ChartOptions: function(allDatas, pt, datas, chartIdForPrefix, type) {
        let chartId = `${chartIdForPrefix}${pt}`;
        let childId = `${chartIdForPrefix}${pt}_chart`;
        let checkTerm = UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) / UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
        if(type === "for10") {
            checkTerm = UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
        }
        let startSeconds = allDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + (pt * checkTerm);
        let minMax = {
            x: [startSeconds, startSeconds + checkTerm],
            y: [UTIL.STRIP_INFO.get(`ecgBaseLine`) + CUSTOM.CHART.CONFIG[UTIL.STRIP_INFO.get(`type`)].chartOption.sensitivity.default.min, UTIL.STRIP_INFO.get(`ecgBaseLine`) + CUSTOM.CHART.CONFIG[UTIL.STRIP_INFO.get(`type`)].chartOption.sensitivity.default.max]
        };
        if(UTIL.STRIP_INFO.get(`nowMv`) !== 10) {
            if(UTIL.STRIP_INFO.get(`nowMv`) === 5) {
                minMax.y = [UTIL.STRIP_INFO.get(`ecgBaseLine`) - 2, UTIL.STRIP_INFO.get(`ecgBaseLine`) + 6];
            }
            else if(UTIL.STRIP_INFO.get(`nowMv`) === 20) {
                minMax.y = [UTIL.STRIP_INFO.get(`ecgBaseLine`) - 0.5, UTIL.STRIP_INFO.get(`ecgBaseLine`) + 1.5];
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

    _runEcg10StripBackgroundLineForDrawForNew: function(chartObj, term = 10) {
        let count = term * 5;
        let size = chartObj.d3.getSvgSize();
        let unit = {
            x: size.width / count,
            y: size.height / 8
        }
        unit.subX = unit.x / 5;
        unit.subY = unit.y / 5;
        let options = {
            d: null,
            fill: "none",
            stroke_width: 1,
             //stroke: "#CCCCCC",
            //stroke: "orange",
            stroke: "#DD1111",
            opacity: 0.25,
            class: null
        }
        // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") === -1) {
        //     options.opacity = 0.5;
        // }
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
        for(let i = 1; i <= count; i++) {
            if(i < count) {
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
    },
    _runEcg10StripBackgroundLineForDraw: function(chartObj) {
        let size = chartObj.d3.getSvgSize();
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
            // stroke: "#CCCCCC",
            //stroke: "orange",
            stroke: "#DD1111",
            opacity: 0.25,
            class: null
        }
        // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") === -1) {
        //     options.opacity = 0.5;
        // }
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
    },
    _changeStripFor10UnitParamPositionForNew: function(chartObj, term = 10) {
        let count = term * 5;
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let chart_desc_txt_x = margin.left + 5;
        let chart_desc_txt_y = size.height + margin.top - 5;
        let checkWidth = size.width;
        // if (size.hasOwnProperty(`defaultWidth`) === true) {
        //     checkWidth = size.defaultWidth;
        // }
        return {
            text: {
                x: chart_desc_txt_x,
                y: chart_desc_txt_y
            },
            line: {
                x: (checkWidth / count) + margin.left,
                y: (size.height + margin.top) - size.height / 8
            }
        }
    },
    _changeStripFor10UnitParamPosition: function(chartObj) {
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let chart_desc_txt_x = margin.left + 5;
        let chart_desc_txt_y = size.height + margin.top - 5;
        let checkWidth = size.width;
        if (size.hasOwnProperty(`defaultWidth`) === true) {
            checkWidth = size.defaultWidth;
        }
        return {
            text: {
                x: chart_desc_txt_x,
                y: chart_desc_txt_y
            },
            line: {
                x: eval(checkWidth / 52 + margin.left) + 1,
                y: eval(size.height + margin.top - size.height / 8)
            }
        }
    },
    _changeStripFor10UnitParamsForNew: function(chartObj, mV, term) {
        let unitInfo = {
            speed: "25.0",
            sizeForWidth: term * 5,
            xAddMargin: 0
        }
        if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 40) {
            unitInfo.speed = "6.25";
            unitInfo.sizeForWidth = 209;
            unitInfo.xAddMargin = 0;
        }
        else if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 5) {
            unitInfo.speed = "50.0";
            unitInfo.sizeForWidth = 25.9;
            unitInfo.xAddMargin = 0;
        }
        else if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 20) {
            unitInfo.speed = "12.5";
            unitInfo.sizeForWidth = 104;
            unitInfo.xAddMargin = 0;
        }
        let size = chartObj.d3.getSvgSize();
        let checkWidth = size.width;
        // if (size.hasOwnProperty(`defaultWidth`) === true) {
        //     checkWidth = size.defaultWidth;
        // }
        let unitSize = {
            line: {
                x: checkWidth / unitInfo.sizeForWidth,
                y: size.height / 8
            }
        }
        let text = `${unitInfo.speed} mm/s &nbsp;&nbsp;&nbsp; ${mV} mm/mV`;
        let calUnit = 2;
        if (mV == 20) {
            calUnit = 4;
        }
        else if (mV == 5) {
            calUnit = 1;
        }
        return [unitInfo.xAddMargin, text, calUnit, unitSize];
    },
    _changeStripFor10UnitParams: function(chartObj, mV) {
        let unitInfo = {
            speed: "25.0",
            sizeForWidth: 52,
            xAddMargin: 2.1
        }
        if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 40) {
            unitInfo.speed = "6.25";
            unitInfo.sizeForWidth = 209;
            unitInfo.xAddMargin = 8.530;
        }
        else if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 5) {
            unitInfo.speed = "50.0";
            unitInfo.sizeForWidth = 25.9;
            unitInfo.xAddMargin = 1.05;
        }
        else if(UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) === 20) {
            unitInfo.speed = "12.5";
            unitInfo.sizeForWidth = 104;
            unitInfo.xAddMargin = 4.1;
        }
        let size = chartObj.d3.getSvgSize();
        let checkWidth = size.width;
        if (size.hasOwnProperty(`defaultWidth`) === true) {
            checkWidth = size.defaultWidth;
        }
        let unitSize = {
            line: {
                x: checkWidth / unitInfo.sizeForWidth,
                y: size.height / 8
            }
        }
        let text = `${unitInfo.speed} mm/s &nbsp;&nbsp;&nbsp; ${mV} mm/mV`;
        let calUnit = 2;
        if (mV == 20) {
            calUnit = 4;
        }
        else if (mV == 5) {
            calUnit = 1;
        }
        return [unitInfo.xAddMargin, text, calUnit, unitSize];
    },
    _changeStripFor10UnitText: function(chartObj, text, type = `create`, position = null) {
        if(type === "change") {
            $(`#${chartObj.d3.svgObj.org.attr("id")}-ecgChartUnit`).html(text);
        }
        else {
            let options = {
                font_family: "sans-serif",
                font_size: 9,
                font_weight: 500,
                x: position.text.x,
                y: position.text.y,
                id: `${chartObj.d3.svgObj.org.attr("id")}-ecgChartUnit`
            }
            if(UTIL.STRIP_INFO.has(`chartOption.color.unitText`) === true) {
                options.fill = UTIL.STRIP_INFO.get(`chartOption.color.unitText`);
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, text, options);
        }
    },
    _changeStripFor10UnitLine: function(chartObj, xAddMargin, size, calUnit, position, type = `create`) {
        let x = position.line.x + (xAddMargin * size.line.x);
        let y = position.line.y;
        if(type === "change") {
            d3.select(`#${chartObj.d3.svgObj.org.attr("id")}_ecgChartUnitLine`)
                .attr("d", function () {
                    return `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`;
                });
        }
        else {
            let color = "#000000";
            if(UTIL.STRIP_INFO.has(`chartOption.color.unitText`) === true) {
                color = UTIL.STRIP_INFO.get(`chartOption.color.unitLine`);
            }
            let options = {
                d: `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`,
                fill: "none",
                stroke_width: 2,
                stroke: color,
                opacity: 1,
                id: `${chartObj.d3.svgObj.org.attr("id")}_ecgChartUnitLine`
            }
            customD3.drawSimpleLine(chartObj.d3.svgObj.org, options);
        }
    },
    _changeStripFor10DateTimeTermText: function(chartObj, measurement, mode = `create`, position = null) {
        let originalMinMax = chartObj.d3.getMinMax();
        let contentsByText = ` / ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[0])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(measurement.startDateTime, Math.floor(originalMinMax.x[1])).toString("yyyy-MM-dd HH:mm:ss")}`;
        if (mode === `create`) {
            let options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                x: position.text.x + 110,
                y: position.text.y,
                id: `${chartObj.d3.svgObj.org.attr("id")}-dateTimeTermText`
            }
            if(UTIL.STRIP_INFO.has(`chartOption.color.unitText`) === true) {
                options.fill = UTIL.STRIP_INFO.get(`chartOption.color.unitText`);
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, contentsByText, options);
        }
        else if(mode === `update`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")}-dateTimeTermText`).html(contentsByText);
        }
        else if (mode === `return`) {
            return contentsByText;
        }
    },
    _changeStripFor10BaselineText: function(chartObj, mode = `create`, position = null) {
        let contentsByText = ` / baseline: ${UTIL.STRIP_INFO.get(`ecgBaseLine`)}`;
        if (mode === `create`) {
            let options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                x: position.text.x + 340,
                y: position.text.y,
                id: `${chartObj.d3.svgObj.org.attr("id")}-baselineText`
            }
            if(UTIL.STRIP_INFO.has(`chartOption.color.unitText`) === true) {
                options.fill = UTIL.STRIP_INFO.get(`chartOption.color.unitText`);
            }
            customD3.drawSimpleText(chartObj.d3.svgObj.org, contentsByText, options);
        }
        else if(mode === `update`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")}-baselineText`).html(contentsByText);
        }
        else if (mode === `return`) {
            return contentsByText;
        }
    },
    _ecgDrawUnitOn10StripForNew: function(chartObj, mV, position, type = `create`, term = 10) {
        // 운영 서버에서도 표시되게, 인증시 필요
        let xAddMargin = 1;
        let text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 10 mm/mV`;
        let calUnit = 2;
        let unitSize = null;

        [xAddMargin, text, calUnit, unitSize] = UTIL._changeStripFor10UnitParamsForNew(chartObj, mV, term);
        UTIL._changeStripFor10UnitText(chartObj, text, type, position);

        UTIL._changeStripFor10UnitLine(chartObj, xAddMargin, unitSize, calUnit, position, type)
    },
    _ecgDrawUnitOn10Strip: function(chartObj, mV, position, type = `create`) {
        // 운영 서버에서도 표시되게, 인증시 필요
        let xAddMargin = 1;
        let text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 10 mm/mV`;
        let calUnit = 2;
        let unitSize = null;

        [xAddMargin, text, calUnit, unitSize] = UTIL._changeStripFor10UnitParams(chartObj, mV);
        UTIL._changeStripFor10UnitText(chartObj, text, type, position);

        UTIL._changeStripFor10UnitLine(chartObj, xAddMargin, unitSize, calUnit, position, type)
    },
    _ecgDrawForArrhythmiaParent: function(info) {
        const _getOptions = function(choiceChartObj, showName = false) {
            xStart = choiceChartObj.d3.scale.x(info.start);
            xEnd = choiceChartObj.d3.scale.x(info.end);
            margin = choiceChartObj.d3.getSvgMargin();
            size = choiceChartObj.d3.getSvgSize();
            return {
                y: margin.top,
                x: xStart,
                width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
                height: size.height,
                color: UTIL.STRIP_INFO.get(`arrhythmiaInfo`)[`COLOR`][info.typeCode],
                name: UTIL.STRIP_INFO.get(`arrhythmiaInfo`)[`STRING`][info.typeCode],
                code: info.code,
                typeCode: info.typeCode,
                id: info.id,
                showName: showName,
                startSeconds: info.start,
                endSeconds: info.end
            }
        }
        // 미들그리고, 10초 그리고
        let xStart = null;
        let xEnd = null;
        let margin = null;
        let size = null;
        let length = UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
        for (let m = 0; m < length; m++) {
            UTIL._ecgDrawForArrhythmia(UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`), _getOptions(UTIL.STRIP_INFO.get(`chartObj.forStrip.${m}`)));
        }
        UTIL._ecgDrawForArrhythmia(UTIL.STRIP_INFO.get(`chartObj.for10`), _getOptions(UTIL.STRIP_INFO.get(`chartObj.for10`), true));
    },
    _ecgDrawForArrhythmia: function(chartObj, info) {
        let arrhy = chartObj.d3.svgObj.org.append("g")
        arrhy.style("opacity", 1);
        let rect = arrhy.append("rect")
            .attr("x", info.x)
            .attr("y", info.y)
            .attr("width", info.width)
            .attr("height", info.height)
            .attr("fill", info.color)
            .attr("opacity", 0.2);
        rect = arrhy.append("rect");
        rect.attr("x", info.x);
        rect.attr("y", info.y);
        rect.attr("width", info.width);
        rect.attr("height", info.height);
        rect.attr("stroke", info.color);
        rect.attr("fill", `transparent`);
        rect.attr("opacity", 1);
        if (info.showName === true) {
            let options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                x: info.x,
                y: info.y + Math.round(info.height / 2),
                fill: info.color,
                text_anchor: `start`
            }
            customD3.drawSimpleText(arrhy, info.name, options);
            options.x = info.width + info.x;
            options.text_anchor = `end`;
            customD3.drawSimpleText(arrhy, info.name, options);
            arrhy.attr(`class`, `arrhythmiaFor10`);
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
            arrhy.on('mousemove', UTIL.MOUSE.for10._mouseActionForMove);
            arrhy.on('click', UTIL.MOUSE.for10._mouseActionForClick);
            UTIL.STRIP_INFO.get(`_clickArrhythmiaEditOn10`)();
        }
        else {
            arrhy.attr(`class`, `arrhythmiaForMiddle`);
            arrhy.attr(`data-unique-id`, info.id);
        }
    },

    _ecgDrawRangeOn10Strip: function(chartObj, type = `create`) {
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


    _ecgDrawRectForStrip: function(chartObj, info, type = `create`) {
        if($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}inner`).length <= 0 && type === `create`) {
            let rectInner = chartObj.d3.svgObj.org.append("rect");
            rectInner.attr("class", `${info.className}-inner`);
            rectInner.attr("fill", info.color);
            rectInner.attr("opacity", 0.3);
            let rectBorder = chartObj.d3.svgObj.org.append("rect")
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
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `delete`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).remove();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).remove();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).remove();
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `hide`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).attr(`x`, -100).hide();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).attr(`x`, -100).hide();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).attr(`x`, -100).hide();
        }
        else if($(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).length > 0 && type === `show`) {
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-inner`).show();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-border`).show();
            $(`#${chartObj.d3.svgObj.org.attr("id")} .${info.className}-center`).show();
        }
        return void(0);
    },





    _runEcgGraphForDrawLine: function(chartObj, ecgDatas) {
        let lineColor = `#0c0c0c`;
        if (UTIL.STRIP_INFO.has(`chartOption.color.line`) === true) {
            lineColor = UTIL.STRIP_INFO.get(`chartOption.color.line`);
        }
        if(chartObj.path === null) {
            chartObj.path = chartObj.d3.svgObj.org.append("path");
        }
        chartObj.path.data(ecgDatas);
        chartObj.path.attr("d", chartObj.linearGenerator(ecgDatas));
        chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[UTIL.STRIP_INFO.get(`type`)].chartOption.fill);
        chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[UTIL.STRIP_INFO.get(`type`)].chartOption.stroke_width);
        chartObj.path.attr("stroke", lineColor);
    },



    _ecgDrawMouseLineOn10Strip: function(chartObj, color = "#f30622", type = `create`) {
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
    _getMoveLinePosition(mouse, chartObj, size, positionStart) {
        let mouseLineMargin = -5
        let height = size.height - 8;
        let width = size.width - 8;
        let startX = 4;
        let startY = 4;

        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `horizontal`) {
            let x1 = chartObj.d3.scale.x(positionStart);
            let x2 = mouse[0] + mouseLineMargin;
            startX = x1;
            width = x2 - x1;
            if(x1 > x2) {
                startX = x2;
                width = x1 - x2;
            }
        }
        else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
            let y1 = chartObj.d3.scale.y(positionStart);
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
            if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `horizontal`) {
                dragStartPt = d3.event.x;
                correctPt = dragStartPt - d3.select(this).attr("x");
            }
            if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                dragStartPt = d3.event.y;
                correctPt = dragStartPt - d3.select(this).attr("y");
            }
        });
        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
            d3Drag.on("drag", function(d) {
                let x = d3.event.x - correctPt;
                if(x < 4) {
                    x = 4;
                }
                else if(x + caliperSize.width + 4 > size.width) {
                    x = size.width - caliperSize.width - 3;
                }
                d3.select(this).attr("x", x);
                UTIL._runCaliperTooltip({calc: false, ret: "normal"}, {0: x, 1: d3.event.y}, chartObj, size, caliperSize);
            })
        }
        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
            d3Drag.on("drag", function(d) {
                let y = d3.event.y - correctPt;
                if(y < 4) {
                    y = 4;
                }
                else if(y + caliperSize.height + 4 > size.height) {
                    y = size.height - caliperSize.height - 2 - 2;
                }
                d3.select(this).attr("y", y);
                UTIL._runCaliperTooltip({calc: false, ret: "normal"}, {0: d3.event.x, 1: y}, chartObj, size, caliperSize);
            })
        }
        d3Drag.on("end",  function(d) {d3.select(this).classed("active", false);});
        return d3Drag;
    },

    _ecgDrawCaliperTooltipOn10Strip: function(chartObj, type = `create`) {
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
    _runCaliperTooltip(mode = {calc: true, ret: "normal"}, mouse, chartObj, size, caliperSize = null) {
        let mouseLineMargin = -5;
        let caliper_tooltip = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .caliper-tooltip`);
        let caliper_end = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
        let caliper_calc = null;
        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
            caliper_end = chartObj.d3.scale.y.invert(mouse[1]);
        }

        // 가로 끝값이 시작값보다 크다로 기본 설정
        let transformX = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`)) + 5;
        let transformY = mouse[1] - 60;
        if(mode.calc === true) {
            caliper_calc = caliper_end - UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`);
            if(caliper_end < UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`)) {
                transformX = mouse[0] + 5;
                transformY = mouse[1] - 60;
                caliper_calc = UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) - caliper_end;
            }
            if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                transformX = mouse[0] - 120
                transformY = mouse[1] + 2;
                if(caliper_end < UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`)) {
                    transformX = mouse[0] - 120
                    // transformY = mouse[1] - 24;
                    transformY = chartObj.d3.scale.y(UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`)) + 2;
                }
            }
        }
        else {
            transformX = mouse[0] + 5;
            transformY = mouse[1] - 60;
            if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                transformX = mouse[0] - 120
                transformY = mouse[1] + 2;
            }
        }

        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
            transformY = 30;
            if(transformX <= 9) {
                transformX = 9;
            }
            else if(transformX + caliperSize.width - 2 > size.width) {
                transformX = size.width - caliperSize.width - 2 + 4;
            }
        }
        else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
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
            if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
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

    _runEcgGraphForDraw: async function(allEcgDatas, pt, ecgDatas, chartIdForPrefix, type) {
        let chartObj = null;
        let caliperRect = null;
        chartObj = {
            d3: new customD3(UTIL._getD3ChartOptions(allEcgDatas, pt, ecgDatas, chartIdForPrefix, type)),
            lineGenerator: null,
            path: null
        };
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
        if(type === "for10") {
            UTIL.STRIP_INFO.set(`chartObj.for10`, chartObj, true);
        }
        else {
            UTIL.STRIP_INFO.set(`chartObj.forStrip.${pt}`, chartObj, true);
        }
        UTIL._runEcgGraphForDrawLine(chartObj, ecgDatas);

        let mouseLineMargin = -5;
        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let minMax = chartObj.d3.getMinMax();

        if(type === "for10") {
            let useBackgroundImage = true;
            if (UTIL.STRIP_INFO.has(`chartOption.background.useImage`) === true) {
                useBackgroundImage = UTIL.STRIP_INFO.get(`chartOption.background.useImage`);
            }
            if (useBackgroundImage === true) {
                chartObj.d3.svgObj.org.style('background-image', `url(/assets/images/theme/console/h_10strip_cell_25.png)`)
                chartObj.d3.svgObj.org.style('background-size', `25px 25px`);
            }
            else {
                UTIL._runEcg10StripBackgroundLineForDraw(chartObj);
            }

            let position = UTIL._changeStripFor10UnitParamPosition(chartObj);
            UTIL._ecgDrawUnitOn10Strip(chartObj, UTIL.STRIP_INFO.get(`nowMv`), position);
            UTIL._changeStripFor10DateTimeTermText(chartObj, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), `create`, position);
            UTIL._changeStripFor10BaselineText(chartObj, `create`, position);

            let x1 = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`)) - 5;
            let y1 = size.height + margin.top;
            let x2 = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`)) + 5;
            let y2 = size.height + margin.top;
            let x3 = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
            let y3 = size.height + margin.top - (2 * 5);
            chartObj.d3.svgObj.org.append("path")
                .attr(`stroke`, `red`)
                .attr(`opacity`, 1)
                .attr(`fill`, `red`)
                .attr(`d`, `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`);

            // 아무스 관련 액션 정의(가장 마지막에 그려서 챠트 영역의 맨 위로 올라가게 하기 위해)
            let mouseMove = chartObj.d3.svgObj.org.append("g");
            mouseMove.append('rect') // append a rect to catch mouse movements on canvas
                .attr('x', 0) // can't catch mouse events on a g element
                .attr('y', 0) // can't catch mouse events on a g element
                .attr('width', size.width) // can't catch mouse events on a g element
                .attr('height', size.height)
                .attr("fill", `transparent`)
                .on('mousemove', UTIL.MOUSE.for10._mouseActionForMove)
                .on('click', UTIL.MOUSE.for10._mouseActionForClick)
                // .on('mousemove', function () { // mouse moving move canvas
                //     let mouse = d3.mouse(this);
                //     let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                //     let theObj = mouse[0] + mouseLineMargin;
                //     if(UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "caliper") {
                //         if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                //             UTIL._ecgDrawMouseLineOn10Strip(chartObj);
                //             d3.select(".mouse-line-move")
                //                 .attr("d", function () {
                //                     if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                //                         return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                //                     }
                //                     else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                //                         theObj = mouse[1] + mouseLineMargin;
                //                         return `M${margin.left},${theObj} ${size.width - margin.right},${theObj}`;
                //                     }
                //                 }).style("opacity", "1");
                //         }
                //         else if(UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.end`) === -1) {
                //             $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                //             UTIL._ecgDrawCaliperTooltipOn10Strip(chartObj);
                //             let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`));
                //
                //             caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")}  .range`);
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                //                 caliperRect.attr("width", caliperEtc.width - 1)
                //                 caliperRect.attr("height", caliperEtc.height)
                //                 caliperRect.attr("x", caliperEtc.startX)
                //                 caliperRect.attr("y", caliperEtc.startY)
                //             }
                //             else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                //                 caliperRect.attr("width", caliperEtc.width)
                //                 caliperRect.attr("height", caliperEtc.height)
                //                 caliperRect.attr("x", caliperEtc.startX)
                //                 caliperRect.attr("y", caliperEtc.startY + 1)
                //             }
                //
                //             caliperRect.style("stroke-width", 1)
                //             caliperRect.style("stroke", "red")
                //             caliperRect.style("opacity", "1")
                //             caliperRect.style("fill", "none");
                //             UTIL._runCaliperTooltip({calc: true, ret: "normal"}, mouse, chartObj, size, caliperEtc);
                //         }
                //     }
                //     else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "addRhythm") {
                //         if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) === -1) {
                //             UTIL._ecgDrawMouseLineOn10Strip(chartObj, "#0649f3");
                //
                //             d3.select(".mouse-line-move")
                //                 .attr("d", function () {
                //                     return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                //                 }).style("opacity", "1");
                //         }
                //         else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.end`) === -1) {
                //             $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                //             let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`));
                //
                //             // 미들스트립 선택으로 삭제됐을 경우
                //             if ($(`#${chartObj.d3.svgObj.org.attr("id")} .range`).length <= 0) {
                //                 UTIL._ecgDrawRangeOn10Strip(chartObj);
                //             }
                //             caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")} .range`);
                //             caliperRect.attr("width", caliperEtc.width)
                //             caliperRect.attr("height", caliperEtc.height)
                //             caliperRect.attr("x", caliperEtc.startX)
                //             caliperRect.attr("y", caliperEtc.startY)
                //
                //             caliperRect.style("stroke-width", 1)
                //             caliperRect.style("stroke", "#0649f3")
                //             caliperRect.style("opacity", "1")
                //             caliperRect.style("fill", "none");
                //         }
                //     }
                // })
                // .on('click', function () {
                //     let mouse = d3.mouse(this);
                //     let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin); // 마우스 위치의 x 값이 구해진다.
                //     if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "caliper") {
                //         if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                //                 theObj = chartObj.d3.scale.y.invert(mouse[1] + mouseLineMargin);
                //             }
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                //                 UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.start`, theObj, true);
                //             }
                //             UTIL._ecgDrawRangeOn10Strip(chartObj);
                //         }
                //         else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) !== -1) {
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                //                 theObj = chartObj.d3.scale.y.invert(mouse[1] + mouseLineMargin);
                //             }
                //
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.end`) === -1) {
                //                 UTIL.STRIP_INFO.set(`ecgFor10Edit.caliper.end`, theObj, true);
                //                 let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`));
                //                 UTIL._ecgDrawRangeOn10Strip(chartObj);
                //                 caliperRect.style("fill", "transparent");
                //                 caliperRect.call(UTIL._runCaliperDrag(mouse, chartObj, size, caliperEtc));
                //             }
                //         }
                //     }
                //     else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "addRhythm") {
                //         if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) === -1) {
                //             UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.start`, theObj, true);
                //             UTIL._ecgDrawRangeOn10Strip(chartObj);
                //         }
                //         else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) !== -1) {
                //             // let theObj = chartObj.d3.scale.x.invert(mouse[0] + mouseLineMargin);
                //             if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.end`) === -1) {
                //                 UTIL.STRIP_INFO.set(`ecgFor10Edit.addRhythm.end`, theObj, true);
                //                 UTIL._ecgDrawRangeOn10Strip(chartObj);
                //                 UTIL.STRIP_INFO.get(`ecgFor10Edit.endCallback`)();
                //             }
                //         }
                //     }
                // })
        }
        else if (type === "forMiddle") {
            // UTIL._ecgDrawRectForStrip(chartObj, {size: size, mousemove: UTIL.MOUSE.forMiddle._mouseActionForMove, click: UTIL.MOUSE.forMiddle._mouseActionForClick, mouseout: UTIL.MOUSE.forMiddle._mouseActionForOut, color: `#0b27aa`, className: `mouse-move-rect`});
            UTIL._ecgDrawRectForStrip(chartObj, {size: size, color: `#0b27aa`, className: `mouse-move-rect`});
            $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-move-rect-border`).attr(`data-pt`, pt);
            // UTIL._ecgDrawRectForStrip(chartObj, {size: size, mousemove: UTIL.MOUSE.forMiddle._mouseActionForMove, click: UTIL.MOUSE.forMiddle._mouseActionForClick, mouseout: UTIL.MOUSE.forMiddle._mouseActionForOut, center: true, dasharray: `3 3`, color: `#071c7b`, width: 2, className: `mouse-click-rect`});
            UTIL._ecgDrawRectForStrip(chartObj, {size: size, center: true, dasharray: `3 3`, color: `#071c7b`, width: 2, className: `mouse-click-rect`});
            $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-click-rect-border`).attr(`data-pt`, pt);

            // UTIL.STRIP_INFO.get(`ecgForMiddleCount`)
            // 아무스 관련 액션 정의
            // 아무스 관련 액션 정의(가장 마지막에 그려서 챠트 영역의 맨 위로 올라가게 하기 위해)
            let length = UTIL.STRIP_INFO.get(`ecgForMiddleCount`);
            let mouseMove = chartObj.d3.svgObj.org.append("g").attr("class", "mouse-move-effects");
            mouseMove.append('rect') // append a rect to catch mouse movements on canvas
                .attr('x', 0) // can't catch mouse events on a g element
                .attr('y', 0) // can't catch mouse events on a g element
                .attr('width', size.width) // can't catch mouse events on a g element
                .attr('height', size.height)
                .attr("fill", `transparent`)
                .attr("data-pt", pt)
                .on('mouseout', UTIL.MOUSE.forMiddle._mouseActionForOut)
                .on('mouseover', UTIL.MOUSE.forMiddle._mouseActionForMove)
                .on('click', UTIL.MOUSE.forMiddle._mouseActionForClick)
                .on('mousemove', UTIL.MOUSE.forMiddle._mouseActionForMove); // mouse moving move canvas
        }



        // 부정맥 표시
        if (UTIL.STRIP_INFO.get(`echJsonForArrhythmia`) !== null) {
            let length = UTIL.STRIP_INFO.get(`echJsonForArrhythmia`).length;
            for (let i = 0; i < length; i++) {
                let xStart = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].startSeconds);
                let xEnd = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].endSeconds);
                let arrhythmiaDrawInfo = {
                    y: margin.top,
                    x: xStart,
                    width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
                    height: size.height,
                    color: UTIL.STRIP_INFO.get(`arrhythmiaInfo`)[`COLOR`][UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].arrhythmiaTypeCode],
                    name: UTIL.STRIP_INFO.get(`arrhythmiaInfo`)[`STRING`][UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].arrhythmiaTypeCode],
                    code: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].arrhythmiaCode,
                    typeCode: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].arrhythmiaTypeCode,
                    id: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].bioSignalEventId,
                    showName: type === `for10` ? true : false,
                    startSeconds: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].startSeconds,
                    endSeconds: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].endSeconds,
                    etc: {
                        'data-event-type': UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].eventType,
                    }
                }
                UTIL._ecgDrawForArrhythmia(chartObj, arrhythmiaDrawInfo);
            }
        }
    },
}