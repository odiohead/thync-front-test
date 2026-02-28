"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/bio-chart/constant/device.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);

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
    '_CHART': {
        'INIT': function(measurementCode, type, clone, minMax) {
            // 챠트 영역
            let chartId = `div${measurementCode} #chart-${type.toLowerCase()}`;
            let chartObjectName = `chartObject`;
            let childId = `${type}-Strip-Chart-${measurementCode}`;
            if(clone === true) {
                chartId = `vital #chart-${type.toLowerCase()}`;
                chartObjectName = `chartObjectForFocus`;
                childId = `${type}-Strip-Chart-Focus-${measurementCode}`;
            }
            // 생성된 챠트가 없을 경우 챠트 생성
            if($(`#${chartId} > svg`).length <= 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                const d3Options = CHART_COMMON_UTIL.____GET_D3_CHART_OPTIONS({'chartId': chartId, 'childId': childId}, {'datas': null, 'minMax': minMax});
                const _paceBeatLine = function(d) {
                    if(CHART_BASE_CONST.USE_PACEMAKER_LINE === true && d.hasOwnProperty(CHART_BASE_CONST.USE_COLUMN.PACE_MAKER) === true && d[CHART_BASE_CONST.USE_COLUMN.PACE_MAKER] > 0) {
                        const _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-ecg`, `pace-beat-line`);
                        let targetY = 1;
                        if(d[CHART_BASE_CONST.USE_COLUMN.PACE_MAKER] === 1) {
                            targetY = -1;
                        }
                        chartObj.d3.svgObj.org.append('path')
                            .attr('class', `${chartObj.d3.getUniqueId()}_pacemakerLine`)
                            .attr('d', `M${chartObj.d3.scale.x(d[CHART_BASE_CONST.USE_COLUMN.SECONDS])},${chartObj.d3.scale.y(d[CHART_BASE_CONST.USE_COLUMN.VALUE])} L${chartObj.d3.scale.x(d[CHART_BASE_CONST.USE_COLUMN.SECONDS])},${chartObj.d3.scale.y(d[CHART_BASE_CONST.USE_COLUMN.VALUE] + targetY)}`)
                            .attr("fill", "none")
                            .attr("stroke_width", _o.STROKE_WIDTH)
                            .attr("stroke", _o.STROKE)
                            .attr("opacity", _o.OPACITY)
                    }
                }

                const chartObj = CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode] = CHART_COMMON_UTIL._CHART_INIT(d3Options, null, _paceBeatLine);
                return CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode];
            }
            return null;
        },
    },
    '_RUN': function(type, chartData, chartObj, receiveOption, measurementCode = null) {
        const backMinMax = chartObj.d3.getMinMax();

        // 페이스메이커 라인은 항상 지우고 다시 그린다.
        if(CHART_BASE_CONST.USE_PACEMAKER_LINE === true && type === DEVICE_CONST.TYPE.STR.ECG) {
            $(`.${chartObj.d3.getUniqueId()}_pacemakerLine`).remove();
        }
        // 최초 x/y 축 범위 설정
        if (receiveOption.first === true || backMinMax === null) {
            chartObj.d3.reSetMinMax(receiveOption.minMax, [`x`, `y`]);
        }
        // 기존 x/y 축 범위를 확인하여 비교 후 설정
        else {
            // let backMinMax = chartObj.d3.getMinMax();
            if (backMinMax.y[0] !== receiveOption.minMax.y[0] || backMinMax.y[1] !== receiveOption.minMax.y[0]) {
                chartObj.d3.reSetMinMax(receiveOption.minMax, [`x`, `y`]);
            }
            else {
                chartObj.d3.reSetMinMax(receiveOption.minMax);
            }
        }
        // 평균값(baseline)을 기준으로 심전도의 리드오프를 확인한다.
        if (type === DEVICE_CONST.TYPE.STR.ECG) {
            UTIL._RUN_CHANGE_LEAD(measurementCode, receiveOption.baseline, false);
        }
        // 데이타가 있을 경우 라인 생성
        if (chartData.length > 0) {
            CHART_COMMON_UTIL._CREATE_CHART_LINE(chartObj, chartData, CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `normal`));
        }
    },
    '_RUN_CHANGE_LEAD': function (measurementCode= null, baseLine = 0, force = false) {
        let type = "on";
        // 리드오프라고 예측이 되는 조건을 추가하면 된다.
        if(baseLine === 29.999 || baseLine === 29.99 || baseLine === 29.9 || baseLine === 29.9999 || force === true) {
            type = "off";
        }
        if (measurementCode === `SEERS_2312261019_3WAL`) {
            type = "off";
        }
        let obj = {
            background: $(`#div${measurementCode}`).find(`#chart-ecg`),
            backgroundClone: $(`.thync-measurement-monitor-for-focus`).find(`#chart-ecg`),
            chart: $(`#div${measurementCode}`).find(`#chart-ecg > svg`),
            chartClone: $(`.thync-measurement-monitor-for-focus`).find(`#chart-ecg > svg`),
            // chartCloneDetail: $(`#ECG-Strip-Chart-Clone-Detail-${measurementCode}`),
            hr: $(`#div${measurementCode}`).find(`#value-hr`),
            resp: $(`#div${measurementCode}`).find(`#value-resp`),
            hrClone: $(`.thync-measurement-monitor-for-focus`).find(`#value-hr`),
            respClone: $(`.thync-measurement-monitor-for-focus`).find(`#value-resp`)
        }
        if(type === "off") {
            obj.background.removeClass("leadOff").addClass("leadOff");
            if ($(`.thync-measurement-monitor-for-focus .thync-measurement-info`).attr(`data-unique-id`) === measurementCode) {
                obj.chartClone.hide();
                obj.backgroundClone.removeClass("leadOff").addClass("leadOff");
                obj.hrClone.text("-");
                obj.respClone.text("-");
            }
            obj.chart.hide();
            obj.hr.text("-");
            obj.resp.text("-");
        }
        if(type === "on") {
            obj.background.removeClass("leadOff");
            obj.chart.show();
            if ($(`.thync-measurement-monitor-for-focus .thync-measurement-info`).attr(`data-unique-id`) === measurementCode) {
                obj.chartClone.show();
                obj.backgroundClone.removeClass("leadOff");
            }
        }
    }
}