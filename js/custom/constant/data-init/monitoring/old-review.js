"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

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
export const DATA_INIT = {
    MEASUREMENT: null,
    UTIL: {
        /**
         * 트렌드 챠트의 그래프별 구분선 처리
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @description 트렌드 챠트의 그래프별 구분선을 처리한다.
         * @returns {void}
         */
        createDividingLine: function(type = `trend`) {
            let yPt = 0;
            for (let i = 0; i < DATA_INIT.TREND.length; i++) {
                // 설정된 데이타의 높이 바로 아래(+1px)에 표시
                yPt = yPt + DATA_INIT.TREND[i].size.height;
                if (i > 0) {
                    yPt = yPt + 1;
                }
                if (i < DATA_INIT.TREND.length - 1) {
                    customD3.drawSimpleLine(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, {
                        d: `M0,${DATA_INIT.COMMON.margin.top + (yPt)} L${DATA_INIT.COMMON.size.realWidth - DATA_INIT.COMMON.margin.right},${DATA_INIT.COMMON.margin.top + (yPt)}`,
                        fill: "none",
                        stroke_width: 1,
                        stroke: DATA_INIT.COMMON.color.dividingLine,
                        opacity: 1
                    });
                }
            }
        },
        /**
         * 트렌드 챠트의 위쪽(x축) 날짜와 시간을 표시
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @description 트렌드 챠트의 위쪽(x축) 날짜와 시간을 표시
         * @returns {void}
         */
        createLegend: function(type = `trend`) {
            // 화면에 표시가 가능한 개수를 파악
            // 24시간까지는 1시간 간격으로 표시, 이후부터는 2시간 간격으로 표시
            let checkUnitHourForSecond = DATA_INIT.COMMON.time.durationHour > 24 ? DATA_INIT.COMMON.time.unitHourForSecond * 2 : DATA_INIT.COMMON.time.unitHourForSecond;
            for (let i = DATA_INIT.COMMON.time.calcStart * -1; i < DATA_INIT.COMMON.time.duration; i = i + checkUnitHourForSecond * 2) {
                customD3.drawNormalShape(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, `rect`,{
                    x: DATA_INIT.COMMON.chartObj[type].d3.scale.x(i),
                    y: 0,
                    width: DATA_INIT.COMMON.chartObj[type].d3.scale.x(i + checkUnitHourForSecond) - DATA_INIT.COMMON.chartObj[type].d3.scale.x(i),
                    height: DATA_INIT.TREND[0].size.height,
                    fill: DATA_INIT.COMMON.color.legendBox,
                    opacity: 0.5,
                    stroke: `none`,
                    stroke_width: 0,
                    class: null
                });
            }
            let textAnchor = "start";
            let dateString = null;
            let checkDay = 0;
            let _t = new Date(DATA_INIT.COMMON.time.calcStartDate);
            // 처음과 날짜가 바뀔때에만 날짜를 표시, 이외에는 시간을 표시
            for (let i = DATA_INIT.COMMON.time.calcStart * -1; i < DATA_INIT.COMMON.time.duration; i = i + checkUnitHourForSecond) {
                if (i === DATA_INIT.COMMON.time.calcStart * -1) {
                    dateString = _t.toString(`dd(ddd)`);
                    checkDay = _t.toString(`ddd`);
                }
                else {
                    dateString = _t.add(checkUnitHourForSecond).second().toString(`HH`);
                    if (dateString === `00` || checkDay !== _t.toString(`ddd`)) {
                        checkDay = _t.toString(`ddd`);
                        dateString = _t.toString(`dd(ddd)`);
                    }
                }
                customD3.drawSimpleText(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, dateString, {
                    font_family: "sans-serif",
                    font_size: 14,
                    font_weight: 700,
                    fill: DATA_INIT.COMMON.color.legendTitle,
                    x: DATA_INIT.COMMON.chartObj[type].d3.scale.x(i),
                    y: DATA_INIT.TREND[0].size.height - (Math.round((DATA_INIT.TREND[0].size.height / 4) * 100) / 100),
                    text_anchor: textAnchor
                });
            }
        },
        /**
         * 트렌드 챠트의 세부 종류별 그래프의 측정 범위와 챠트 표시
         * @param {object} info 현재 선택된 그래프의 정보
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @description 트렌드 챠트의 세부 종류별 그래프의 측정 범위와 챠트 표시
         * @returns {void}
         */
        createTrend: function(info, type = `trend`) {
            let max = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.heartRateMax;
            let min = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.heartRateMin;
            if (info.name === `resp`) {
                max = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.respMax;
                min = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.respMin;
            }
            else if (info.name === `spo2`) {
                max = 100;
                min = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.spo2Min;
            }
            else if (info.name === `temp`) {
                max = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.tempMax;
                min = CUSTOM.MEASUREMENT_INFO.selected.measurementAlarmSetting.tempMin;
            }
            // 해당 종류 그래프의 범위 표시
            customD3.drawNormalShape(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, `rect`,{
                x: 0,
                y: DATA_INIT.COMMON.chartObj[type].d3.scale.y(max),
                width: DATA_INIT.COMMON.size.realWidth,
                height: DATA_INIT.COMMON.chartObj[type].d3.scale.y(min) - DATA_INIT.COMMON.chartObj[type].d3.scale.y(max),
                fill: info.color.range,
                opacity: 0.2,
                stroke: `none`,
                stroke_width: 0,
                class: null
            });
            // 해당 종류 그래프의 이름 표시
            for (let key in info.legendName.title) {
                let pt = 2.3;
                if (info.name === `hr`) {
                    pt = 5;
                }
                customD3.drawSimpleText(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, info.legendName.title[key], {
                    font_family: "sans-serif",
                    font_size: 10,
                    font_weight: 500,
                    fill: info.color.legend,
                    opacity: 0.5,
                    x: 10,
                    y: DATA_INIT.COMMON.chartObj[type].d3.scale.y(info.value.max - (Math.round((info.value.max / pt) * 100) / 100)),
                    text_anchor: "start"
                });
            }
            // 해당 종류 그래프
            if (DATA_INIT.COMMON.trendDatas.hasOwnProperty(info.name) === true) {
                DATA_INIT.COMMON.chartObj[type].path = DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("path");
                DATA_INIT.COMMON.chartObj[type].linearGenerator = d3.line();
                DATA_INIT.COMMON.chartObj[type].linearGenerator.x(d => DATA_INIT.COMMON.chartObj[type].d3.scale.x(d[DATA_INIT.COMMON.column.x]));
                DATA_INIT.COMMON.chartObj[type].linearGenerator.y(d => DATA_INIT.COMMON.chartObj[type].d3.scale.y(d[DATA_INIT.COMMON.column.y]));
                // null 데이타는 공백으로 처리하는 부분
                DATA_INIT.COMMON.chartObj[type].linearGenerator.defined(function (d) {
                        return d[DATA_INIT.COMMON.column.y] !== null;
                    }
                );
                DATA_INIT.COMMON.chartObj[type].path.data(DATA_INIT.COMMON.trendDatas[info.name]);
                DATA_INIT.COMMON.chartObj[type].path.attr("d", DATA_INIT.COMMON.chartObj[type].linearGenerator(DATA_INIT.COMMON.trendDatas[info.name]));
                DATA_INIT.COMMON.chartObj[type].path.attr(`fill`, "none");
                DATA_INIT.COMMON.chartObj[type].path.attr("stroke-width", 1);
                DATA_INIT.COMMON.chartObj[type].path.attr(`stroke`, info.color.line);
            }
        },
        /**
         * 챠트의 세부 종류 중 부정맥 데이타 표시
         * @param {object} info 현재 선택된 그래프의 정보
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @description 챠트의 세부 종류 중 부정맥 데이타 표시(부정맥 챠트에서도 사용)
         * @returns {void}
         */
        createArrhythmia: function(info, type = `trend`) {
            let check = -1;
            let checkArrhythmia = {};
            let ptY = DATA_INIT.ARRHYTHMIA[0].size.height + 1 + DATA_INIT.ARRHYTHMIA[1].size.height + 1;
            /**
             * 부정맥 챠트에서 부정맥 종류에 해당하는 위치를 반환
             * @param {string} code 부정맥 코드
             * @description 부정맥 챠트에서 심전도 챠트 아래로 세부 종류 4개를 표시하는데, 그 위치를 반환
             * @returns {number} 계산된 값
             */
            const _getPointY = function(code) {
                if (checkArrhythmia.hasOwnProperty(code) === false) {
                    check++;
                    // 현재 순서대로 4종류만 표시(향후 표시할 내용 협의)
                    if (check < 4) {
                        if (check > 0) {
                            ptY = ptY + DATA_INIT.ARRHYTHMIA[check + 1].size.height + 1;
                        }
                        checkArrhythmia[code] = {
                            y: ptY
                        }
                        // 좌/우(양끝쪽에 표시) - 좌
                        customD3.drawSimpleText(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, DATA_INIT.COMMON.arrhythmiaColor.STRING[code], {
                            font_family: "sans-serif",
                            font_size: 10,
                            font_weight: 500,
                            fill: DATA_INIT.COMMON.arrhythmiaColor.COLOR[code],
                            x: 10,
                            y: checkArrhythmia[code].y + (Math.round((DATA_INIT.ARRHYTHMIA[check + 2].size.height / 2.5) * 100) / 100),
                            text_anchor: `start`,
                            opacity: 0.5,
                        });
                        // 좌/우(양끝쪽에 표시) - 우
                        customD3.drawSimpleText(DATA_INIT.COMMON.chartObj[type].d3.svgObj.org, DATA_INIT.COMMON.arrhythmiaColor.STRING[code], {
                            font_family: "sans-serif",
                            font_size: 10,
                            font_weight: 500,
                            fill: DATA_INIT.COMMON.arrhythmiaColor.COLOR[code],
                            x: DATA_INIT.COMMON.size.realWidth - 100,
                            y: checkArrhythmia[code].y + (Math.round((DATA_INIT.ARRHYTHMIA[check + 2].size.height / 2.5) * 100) / 100),
                            text_anchor: `start`,
                            opacity: 0.5,
                        });
                        return checkArrhythmia[code].y;
                    }
                    return 0;
                }
                else {
                    return checkArrhythmia[code].y;
                }
            }
            if (DATA_INIT.COMMON.arrhythmiaDatas !== null) {
                let length = DATA_INIT.COMMON.arrhythmiaDatas.length;
                for (let i = 0; i < length; i++) {
                    let xStart = DATA_INIT.COMMON.chartObj[type].d3.scale.x(DATA_INIT.COMMON.arrhythmiaDatas[i].startSeconds);
                    let xEnd = DATA_INIT.COMMON.chartObj[type].d3.scale.x(DATA_INIT.COMMON.arrhythmiaDatas[i].endSeconds);
                    DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("rect")
                        .attr("x", xStart)
                        .attr("y", info.margin.top)
                        .attr("width", (xEnd - xStart) < 1 ? 1 : (xEnd - xStart))
                        .attr("height", info.size.height)
                        .style(`fill`, DATA_INIT.COMMON.arrhythmiaColor.COLOR[DATA_INIT.COMMON.arrhythmiaDatas[i].arrhythmiaTypeCode]);

                    // 위에 4줄에 표시
                    if (type === `arrhythmia`) {
                        let y = _getPointY(DATA_INIT.COMMON.arrhythmiaDatas[i].arrhythmiaTypeCode);
                        if (y > 0) {
                            DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("rect")
                                .attr("x", xStart)
                                .attr("y", y)
                                .attr("width", (xEnd - xStart) < 1 ? 1 : (xEnd - xStart))
                                .attr("height", DATA_INIT.ARRHYTHMIA[2].size.height - 1)
                                .style(`fill`, DATA_INIT.COMMON.arrhythmiaColor.COLOR[DATA_INIT.COMMON.arrhythmiaDatas[i].arrhythmiaTypeCode]);
                        }
                    }
                }
            }
        },
        /**
         * 챠트의 내부에서 사용하는 마우스 액션 정의
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @description 챠트의 내부에서 사용하는 마우스 액션 정의
         * @returns {void}
         */
        createMouseAction: function(type) {
            // 영역을 다시 전체로 변경
            let data = {
                datas: null,
                info: {
                    x: DATA_INIT.COMMON.column.x,
                    y: DATA_INIT.COMMON.column.y
                },
                minMax: Array.deepCopy(DATA_INIT.COMMON.minMax),
                time: null
            }
            DATA_INIT.COMMON.chartObj[type].d3.reSetNewChartInfo({data: data, margin: DATA_INIT.COMMON.margin});
            // 마우스 액션에 필요한 데이타를 표시하는 부분은 감싸는 태그를 만든후 그 안에 세부 내용을 정의한다.
            // 현재 마우스가 표시하고 있는 시간을 표시하는 툴팁 생성
            if (DATA_INIT.MOUSE.action.hasOwnProperty("tooltip") === true) {
                let tooltip = DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("g")
                    .attr(`class`, "tooltip")
                    .style(`opacity`, DATA_INIT.MOUSE.action.tooltip.opacity);

                tooltip.append("rect")
                    .attr("width", DATA_INIT.MOUSE.action.tooltip.size.width)
                    .attr("height", DATA_INIT.MOUSE.action.tooltip.size.height)
                    .attr(`fill`, DATA_INIT.MOUSE.action.tooltip.fill);

                tooltip.append("text")
                    .attr(`class`, DATA_INIT.MOUSE.action.tooltip.class)
                    .attr("dx", DATA_INIT.MOUSE.action.tooltip.position.dx)
                    .attr("dy", DATA_INIT.MOUSE.action.tooltip.position.dy)
                    .style("text-anchor", "middle");
            }
            if (DATA_INIT.MOUSE.action.hasOwnProperty("over") === true) {
                // 현재 마우스(움직일때)가 표시하고 있는 시간을 표시하는 라인 생성
                let mouseG = DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("g")
                    .attr(`class`, "mouse-over-effects");
                mouseG.append("path")
                    .attr(`class`, DATA_INIT.MOUSE.action.over.class)
                    .style(`stroke`, DATA_INIT.MOUSE.action.over.stroke)
                    .style("stroke-width", DATA_INIT.MOUSE.action.over.stroke_width)
                    .style(`opacity`, DATA_INIT.MOUSE.action.over.opacity);
                // 현재 마우스(선택됐을때)가 표시하고 있는 시간을 표시하는 라인 생성
                let mouseS = DATA_INIT.COMMON.chartObj[type].d3.svgObj.org.append("g")
                    .attr(`class`, "mouse-click-effects");
                mouseS.append("path") // this is the black vertical line to follow mouse
                    .attr(`class`, `${DATA_INIT.MOUSE.action.click.class}`)
                    .style(`stroke`, DATA_INIT.MOUSE.action.click.stroke)
                    .style("stroke-width", DATA_INIT.MOUSE.action.click.stroke_width)
                    .style(`opacity`, DATA_INIT.MOUSE.action.click.opacity);
                mouseS.append("path") // this is the black vertical line to follow mouse
                    .attr(`class`, `${DATA_INIT.MOUSE.action.click.class}-triangle`)
                    .style(`stroke`, DATA_INIT.MOUSE.action.click.stroke)
                    .style(`opacity`, DATA_INIT.MOUSE.action.click.opacity)
                    .style(`fill`, DATA_INIT.MOUSE.action.click.stroke);
                mouseS.append("path") // this is the black vertical line to follow mouse
                    .attr(`class`, `${DATA_INIT.MOUSE.action.click.class}-triangle2`)
                    .style(`stroke`, DATA_INIT.MOUSE.action.click.stroke)
                    .style(`opacity`, DATA_INIT.MOUSE.action.click.opacity)
                    .style(`fill`, DATA_INIT.MOUSE.action.click.stroke);
                let bisectA = d3.bisector(function (item) {
                    return item[DATA_INIT.COMMON.column.x];
                }).left;
                // 영역과 동일한 크기의 사각형을 만들고, 그 사각형에 마우스 액션을 정의한다.
                mouseG.append(`svg:rect`)
                    .attr(`x`, DATA_INIT.COMMON.margin.left)
                    .attr(`y`, DATA_INIT.COMMON.margin.top)
                    .attr(`width`, DATA_INIT.COMMON.chartObj[type].d3.size.width - DATA_INIT.COMMON.margin.left - DATA_INIT.COMMON.margin.right)
                    .attr(`height`, DATA_INIT.COMMON.size.height - DATA_INIT.COMMON.margin.top - DATA_INIT.COMMON.margin.bottom)
                    .attr(`fill`, 'none')
                    .attr(`pointer-events`, 'all')
                    .on(`mouseout`, function () { // on mouse out hide line, circles and text
                        d3.select(`#${DATA_INIT.COMMON.divName[type].parent} .${DATA_INIT.MOUSE.action.over.class}`)
                            .style(`opacity`, "0")
                            .style(`stroke`, DATA_INIT.MOUSE.action.over.stroke);
                        if(DATA_INIT.MOUSE.action.hasOwnProperty("tooltip") === true) {
                            d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                .style(`opacity`, "0");
                        }
                    })
                    .on('mouseover', function () { // on mouse in show line, circles and text
                        d3.select(`#${DATA_INIT.COMMON.divName[type].parent} .${DATA_INIT.MOUSE.action.over.class}`)
                            .style(`opacity`, "1")
                            .style(`stroke`, DATA_INIT.MOUSE.action.over.stroke);
                        if(DATA_INIT.MOUSE.action.hasOwnProperty("tooltip") === true) {
                            d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                .style(`opacity`, "1");
                        }
                    })
                    .on('click', function () {
                        let mouse = d3.mouse(this);
                        let selectedX = parseInt(DATA_INIT.COMMON.chartObj[type].d3.scale.x.invert(mouse[0]));
                        // let selectedXIndex = bisectA(DATA_INIT.COMMON.trendDatas.hr, selectedX);
                        // if (selectedXIndex === DATA_INIT.COMMON.trendDatas.hr.length) {
                        //     selectedXIndex = selectedXIndex - 1;
                        // }
                        if(DATA_INIT.MOUSE.action.hasOwnProperty("click") === true) {
                            // let foundItem = DATA_INIT.COMMON.trendDatas.hr.find(function(item) {
                            //     return item[DATA_INIT.COMMON.column.x] === selectedX;
                            // });
                            // if(foundItem === null || foundItem === undefined) {
                            //     foundItem = DATA_INIT.COMMON.trendDatas.hr[selectedXIndex];
                            // }
                            // if (foundItem !== null || foundItem !== undefined) {
                            //     // 안보이는 챠트에도 적용을 해야 한다.
                            //     DATA_INIT.UTIL.selectedLine(`trend`, `click`, foundItem, selectedXIndex, true);
                            //     DATA_INIT.UTIL.selectedLine(`arrhythmia`, `click`, foundItem, selectedXIndex, true);
                            //     DATA_INIT.MOUSE.action.click.callback(foundItem.dateTime);
                            // }
                            DATA_INIT.UTIL.selectedLine(`trend`, `click`, {seconds: selectedX}, true);
                            DATA_INIT.UTIL.selectedLine(`arrhythmia`, `click`, {seconds: selectedX}, true);
                            DATA_INIT.MOUSE.action.click.callback(selectedX);
                        }
                    })
                    .on('mousemove', function () { // mouse moving over canvas
                        let mouse = d3.mouse(this);
                        let selectedX = parseInt(DATA_INIT.COMMON.chartObj[type].d3.scale.x.invert(mouse[0]));
                        // let selectedXIndex = bisectA(DATA_INIT.COMMON.trendDatas.hr, selectedX);
                        // if (selectedXIndex === DATA_INIT.COMMON.trendDatas.hr.length) {
                        //     selectedXIndex = selectedXIndex - 1;
                        // }
                        // let foundItem = DATA_INIT.COMMON.trendDatas.hr.find(function(item) {
                        //     return item[DATA_INIT.COMMON.column.x] === selectedX;
                        // });
                        // if(foundItem === null || foundItem === undefined) {
                        //     foundItem = DATA_INIT.COMMON.trendDatas.hr[selectedXIndex];
                        // }
                        // if(DATA_INIT.MOUSE.action.hasOwnProperty("over") === true) {
                        //     if (foundItem !== null || foundItem !== undefined) {
                        //         DATA_INIT.UTIL.selectedLine(type, `over`, foundItem, false);
                        //     }
                        // }
                        if (selectedX < 0) {
                            selectedX = 0;
                        }
                        else if (selectedX > DATA_INIT.COMMON.trendDatas.hr[DATA_INIT.COMMON.trendDatas.hr.length - 1].seconds) {
                            selectedX = DATA_INIT.COMMON.trendDatas.hr[DATA_INIT.COMMON.trendDatas.hr.length - 1].seconds;
                        }
                        DATA_INIT.UTIL.selectedLine(type, `over`, {seconds: selectedX}, false);
                        if(DATA_INIT.MOUSE.action.hasOwnProperty("tooltip") === true) {
                            if (foundItem !== null || foundItem !== undefined) {
                                if(selectedXIndex < 4) {
                                    d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                        .attr("transform", "translate(" + eval(DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) - 0) + "," + eval(mouse[1] - 50) + ")");
                                }
                                else if(DATA_INIT.COMMON.trendDatas.hr.length - 4 < selectedXIndex) {
                                    d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                        .attr("transform", "translate(" + eval(DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) - 150) + "," + eval(mouse[1] - 50) + ")");
                                }
                                else {
                                    d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                        .attr("transform", "translate(" + eval(DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) - 75) + "," + eval(mouse[1] - 50) + ")");
                                }
                                d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip-text`).html(`${foundItem.dateTime}`);
                                d3.selectAll(`#${DATA_INIT.COMMON.divName[type].parent} .tooltip`)
                                    .style(`opacity`, "1");
                            }
                        }
                    });
            }
        },
        /**
         * 챠트의 내부에서 마우스 over/move/click 시 라인을 보이게 처리
         * @param {string} type trend/ arrhythmia 챠트인지 구분
         * @param {string} mode 마우스 액션 종류(over, click), move도 오버로 간주
         * @param {object} foundItem 마우스의 우치와 가장 근접한 데이타 정보(move시 시간을 보여주기 위해, 트렌드 데이타로 처리)
         * @param {boolean} triangle 라인의 위, 아래 삼격형 표시 여부
         * @description 트의 내부에서 마우스 over/move/click 시 라인을 보이게 처리
         * @returns {void}
         */
        selectedLine: function(type = `trend`, mode = `over`, foundItem, triangle = false, scrollMove = false) {
            d3.select(`#${DATA_INIT.COMMON.divName[type].parent} .${DATA_INIT.MOUSE.action[mode].class}`)
                .attr(`d`, function () {
                    return `M${DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds)},${(DATA_INIT.COMMON.size.height - DATA_INIT.COMMON.margin.bottom)} ${DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds)},${DATA_INIT.COMMON.margin.top}`;
                })
                .style(`opacity`, "1")
                .style(`stroke`, DATA_INIT.MOUSE.action[mode].stroke);
            if (triangle === true) {
                d3.select(`#${DATA_INIT.COMMON.divName[type].parent} .${DATA_INIT.MOUSE.action[mode].class}-triangle`)
                    .attr("d", function () {
                        let x1 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) - 5;
                        let y1 = DATA_INIT.COMMON.margin.top;
                        let x2 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) + 5;
                        let y2 = DATA_INIT.COMMON.margin.top;
                        let x3 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds);
                        let y3 = (DATA_INIT.COMMON.margin.top) + (2 * 5);
                        return `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`;
                    })
                    .style(`opacity`, "1");
                d3.select(`#${DATA_INIT.COMMON.divName[type].parent} .${DATA_INIT.MOUSE.action[mode].class}-triangle2`)
                    .attr("d", function () {
                        let x1 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) - 5;
                        let y1 = DATA_INIT.COMMON.size.height + (DATA_INIT.COMMON.margin.top);
                        let x2 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds) + 5;
                        let y2 = DATA_INIT.COMMON.size.height + (DATA_INIT.COMMON.margin.top);
                        let x3 = DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds);
                        let y3 = DATA_INIT.COMMON.size.height + DATA_INIT.COMMON.margin.top - (2 * 5);
                        return `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`;
                    })
                    .style(`opacity`, "1");
            }
            if (scrollMove === true) {
                let scrollLeft = $('#trendChartForParent .chartScrollParent').scrollLeft(DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds));
                if (type === `arrhythmia`) {
                    scrollLeft = $('#trendChartForArrhythmiaForParent .chartScrollParent').scrollLeft(DATA_INIT.COMMON.chartObj[type].d3.scale.x(foundItem.seconds));
                }
            }
            // $(`#trendChartForParent`).hide();
            // $(`#trendChartForArrhythmiaForParent`).show();
            // $('#trendChartForArrhythmiaForParent .chartScrollParent').scrollLeft(scrollLeft);
            // $(this).addClass(`selected`);
        }
    },
    MOUSE: {
        action: {
            'over': {
                'class': 'mouse-line',
                'stroke': '#547fff',
                'stroke_width': '1px',
                'opacity': 0
            },
            'click': {
                'class': 'mouse-line-selected-hr',
                'stroke': '#547fff',
                'stroke_width': '1px',
                'opacity': 0,
                'callback': null
            },
            // 'tooltip': {
            //     size: {
            //         width: 150,
            //         height: 25
            //     },
            //     position: {
            //         dx: 75,
            //         dy: 18
            //     },
            //     fill: "#FFFFFF", // transparent
            //     opacity: 0,
            //     class: "tooltip-text"
            // }
        }
    },
    COMMON: {
        arrhythmiaDatas: null,
        arrhythmiaColor: null,
        trendDatas: null,
        chartObj: {
            trend: null,
            arrhythmia: null
        },
        divName: {
            trend: {
                forScrollParent: `trendChartScroll-svg`,
                parent: `trendChart`,
                chart: `trendChart-svg`,
            },
            arrhythmia: {
                forScrollParent: `trendChartForArrhythmiaScroll-svg`,
                parent: `trendChartForArrhythmia`,
                chart: `trendChartForArrhythmia-svg`,
            }
        },
        column: {
            x: "seconds",
            y: "value"
        },
        margin: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
        },
        size: {
            realWidth: null,
            width: null,
            height: null,
        },
        time: {
            calcStart: null,
            calcStartDate: null,
            duration: null,
            checkDuration: null,
            durationHour: 12,
            unitHourForSecond: 3600,
            startDateTime: null,
            endDateTime: null
        },
        guide: {
            y: [`minMaxRange`] // "area"-y축 칼럼 구분 선, "area-point"-y축 칼럼 대응 작은 선, "guide"-y축 칼럼 가이드, "min", "max", "average"
        },
        minMax: null,
        color: {
            dividingLine: `white`,
            legendBox: `#0465f5`,
            legendTitle: `white`,
        }
    },
    TREND: [
        {
            type: `legend`,
            size: {
                height: 33
            }
        },
        {
            type: `line`,
            name: `hr`,
            value: {
                min: 0,
                max: 200
            },
            size: {
                height: 73
            },
            margin: {
                left: 0,
                right: 0,
                top: 34, // 위에서부터의 여백
                bottom: 192 // 바닥에서부터의 여백
            },
            color: {
                line: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
                range: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
                legend: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
            },
            legendName: {
                // title: [`HR`, `(bpm)`],
                title: [`HR`],
                margin: -70
            }
        },
        {
            type: `line`,
            name: "resp",
            value: {
                min: 0,
                max: 40
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 108,
                bottom: 155
            },
            color: {
                line: CUSTOM.CHART.CONFIG[`RESP`].chartOption.stroke_color,
                range: CUSTOM.CHART.CONFIG[`RESP`].chartOption.stroke_color,
                legend: CUSTOM.CHART.CONFIG[`RESP`].chartOption.stroke_color
            },
            legendName: {
                title: ["RESP"],
                margin: -70
            }
        },
        {
            type: `line`,
            name: "spo2",
            value: {
                min: 0,
                max: 100
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 145,
                bottom: 118
            },
            color: {
                line: CUSTOM.CHART.CONFIG[`SPO2`].chartOption.stroke_color,
                range: CUSTOM.CHART.CONFIG[`SPO2`].chartOption.stroke_color,
                legend: CUSTOM.CHART.CONFIG[`SPO2`].chartOption.stroke_color
            },
            legendName: {
                title: ["SPO2"],
                margin: -70
            }
        },
        {
            type: `line`,
            name: "temp",
            value: {
                min: 0,
                max: 42
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 182,
                bottom: 81
            },
            color: {
                line: CUSTOM.CHART.CONFIG[`TEMP`].chartOption.stroke_color,
                range: CUSTOM.CHART.CONFIG[`TEMP`].chartOption.stroke_color,
                legend: CUSTOM.CHART.CONFIG[`TEMP`].chartOption.stroke_color
            },
            legendName: {
                // title: ["TEMP", "(°C)"],
                title: ["TEMP"],
                margin: -70
            }
        },
        {
            type: `line`,
            name: "nbp",
            value: {
                min: 0,
                max: 200
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 219,
                bottom: 44
            },
            color: {
                line: CUSTOM.DEVICE.MONITORING_COLOR.NBP.NBP,
                range: CUSTOM.DEVICE.MONITORING_COLOR.NBP.NBP,
                legend: CUSTOM.DEVICE.MONITORING_COLOR.NBP.NBP
            },
            legendName: {
                title: ["NBP"],
                margin: -70
            }
        },
        {
            type: `arrhythmia`,
            name: "arrhythmia",
            value: {
                min: 0,
                max: 100
            },
            size: {
                height: 42
            },
            margin: {
                left: 0,
                right: 0,
                top: 256,
                bottom: 1
            }
        }
    ],
    ARRHYTHMIA: [
        {
            type: `legend`,
            size: {
                height: 33
            }
        },
        {
            type: `line`,
            name: `hr`,
            value: {
                min: 0,
                max: 200
            },
            size: {
                height: 73
            },
            margin: {
                left: 0,
                right: 0,
                top: 34, // 위에서부터의 여백
                bottom: 192 // 바닥에서부터의 여백
            },
            color: {
                line: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
                range: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
                legend: CUSTOM.CHART.CONFIG[`ECG`].chartOption.stroke_color,
            },
            legendName: {
                // title: [`HR`, `(bpm)`],
                title: [`HR`],
                margin: -70
            }
        },
        {
            type: `detail-arrhythmia`,
            name: null,
            value: {
                min: 0,
                max: 100
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 108,
                bottom: 155
            },
        },
        {
            type: `detail-arrhythmia`,
            name: null,
            value: {
                min: 0,
                max: 100
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 145,
                bottom: 118
            }
        },
        {
            type: `detail-arrhythmia`,
            name: null,
            value: {
                min: 0,
                max: 42
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 182,
                bottom: 81
            },
        },
        {
            type: `detail-arrhythmia`,
            name: null,
            value: {
                min: 0,
                max: 200
            },
            size: {
                height: 36
            },
            margin: {
                left: 0,
                right: 0,
                top: 219,
                bottom: 44
            }
        },
        {
            type: `arrhythmia`,
            name: "arrhythmia",
            value: {
                min: 0,
                max: 100
            },
            size: {
                height: 42
            },
            margin: {
                left: 0,
                right: 0,
                top: 256,
                bottom: 1
            }
        }
    ]
}