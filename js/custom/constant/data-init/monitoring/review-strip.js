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
    UTIL: {

    },
    MOUSE: {
        'for10': {
            'mousemove': function() {
                let mouse = d3.mouse(this);
                let selectedForSeconds = chartObj.d3.scale.x.invert(mouse[0]); // 마우스 위치의 x 값이 구해진다.
                let theObj = mouse[0] + mouseLineMargin;
                if(UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "caliper") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) === -1) {
                        UTIL._ecgDrawMouseLineOn10Strip(chartObj);
                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                                    return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                                }
                                else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                                    theObj = mouse[1] + mouseLineMargin;
                                    return `M${margin.left},${theObj} ${size.width - margin.right},${theObj}`;
                                }
                            }).style("opacity", "1");
                    }
                    else if(UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        UTIL._ecgDrawCaliperTooltipOn10Strip(chartObj);
                        let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.caliper.start`));

                        caliperRect = d3.select(`#${chartObj.d3.svgObj.org.attr("id")}  .range`);
                        if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) == "horizontal") {
                            caliperRect.attr("width", caliperEtc.width - 1)
                            caliperRect.attr("height", caliperEtc.height)
                            caliperRect.attr("x", caliperEtc.startX)
                            caliperRect.attr("y", caliperEtc.startY)
                        }
                        else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.action`) === `vertical`) {
                            caliperRect.attr("width", caliperEtc.width)
                            caliperRect.attr("height", caliperEtc.height)
                            caliperRect.attr("x", caliperEtc.startX)
                            caliperRect.attr("y", caliperEtc.startY + 1)
                        }

                        caliperRect.style("stroke-width", 1)
                        caliperRect.style("stroke", "red")
                        caliperRect.style("opacity", "1")
                        caliperRect.style("fill", "none");
                        UTIL._runCaliperTooltip({calc: true, ret: "normal"}, mouse, chartObj, size, caliperEtc);
                    }
                }
                else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.mode`) === "addRhythm") {
                    if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) === -1) {
                        UTIL._ecgDrawMouseLineOn10Strip(chartObj.d3.svgObj.org, "#0649f3");

                        d3.select(".mouse-line-move")
                            .attr("d", function () {
                                return `M${theObj},${size.height - margin.bottom} ${theObj},${margin.top}`;
                            }).style("opacity", "1");
                    }
                    else if (UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`) !== -1 && UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.end`) === -1) {
                        $(`#${chartObj.d3.svgObj.org.attr("id")} .mouse-line-move`).remove();
                        let caliperEtc = UTIL._getMoveLinePosition(mouse, chartObj, size, UTIL.STRIP_INFO.get(`ecgFor10Edit.addRhythm.start`));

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
            }
        },
        'forMiddle': {

        },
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

    },
    TREND: [

    ],
    ARRHYTHMIA: [

    ]
}