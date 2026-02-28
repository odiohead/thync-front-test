"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/bio-chart/constant/device.js${ver_string}`);
const {UTIL: BIO_CHART_REAL_TIME_UTIL} = await import(`/js/custom/bio-chart/util/real-time/chart.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);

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
    'CHART': {
        'INIT': function(measurementCode, type, clone = false, minMax = null) {
            // 챠트 초기화
            const chartObj = BIO_CHART_REAL_TIME_UTIL._CHART.INIT(measurementCode, type, clone, minMax);
            // null 일 경우 init 이 실행된 상태
            let _o = null;
            let _count = {
                width: null,
                height: null
            };
            if (chartObj !== null) {
                // 백그라운드 설정
                if(GBL.ACCOUNT.INFO.isZaid === true && type === DEVICE_CONST.TYPE.STR.ECG) {
                    _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `background-line`);
                    _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `term_for_list`);
                    _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `volt`);
                    if (clone === true) {
                        _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `background-line`);
                        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `term_for_vital`);
                        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `volt`);
                    }
                    CHART_COMMON_UTIL._CREATE_BACKGROUND_LINE(chartObj, _o, _count.width, _count.height);
                }
            }
        },
        'RUN': function (type, chartData, measurementCode, chartObjectName = "chartObject", receiveOption = null, unit, clone = false) { // ten/ middle/ recoding/ real-time ....
            let _o = null;
            let _count = {
                width: null,
                height: null
            };
            BIO_CHART_REAL_TIME_UTIL._RUN(type, chartData, CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode], receiveOption, measurementCode);

            // 유닛 라인
            if(type === DEVICE_CONST.TYPE.STR.ECG) {
                _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `unit-line`);
                _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `term_for_list`);
                _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-${type.toLowerCase()}`, `volt`);
                if (clone === true) {
                    _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `unit-line`);
                    _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `term_for_vital`);
                    _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`.thync-measurement-monitor-for-focus #chart-${type.toLowerCase()}`, `volt`);
                }
                CHART_COMMON_UTIL._CREATE_UNIT_LINE(CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode], _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, 10, 10, unit, {x: 15, y: -5});
            }
        }
    }
}