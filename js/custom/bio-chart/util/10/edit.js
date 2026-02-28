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
export const UTIL = {
    '__ECG_DRAW_RANGE_ON_10_STRIP': function(chartObj, type = `create`) {
        if(chartObj !== null){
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
        }
        return void(0)
    },
    '__ECG_DRAW_MOUSE_LINE_ON_10_STRIP': function(chartObj, color = "#f30622", type = `create`) {
        if(chartObj !== null){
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
        }
        return void(0);
    },
    '__ECG_DRAW_CALIPER_TOOL_TIP_ON_10_STRIP': function(chartObj, type = `create`) {
        if(chartObj !== null) {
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
        }
        return void(0);
    }
}