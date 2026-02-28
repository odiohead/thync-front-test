"use strict";

/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
const {CONST: CHART_OPTION_CONST} = await import(`/js/custom/bio-chart/constant/chart-option.js${ver_string}`);
const {UTIL: BIO_CHART_REPORT_UTIL} = await import(`/js/custom/bio-chart/util/report/chart.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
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
    'RUN': function(chartDivName, eventDetail, ecgFindTerm, rangeX, force = true, nowMv = null, nowTerm = null) {
        let chartObj = null;
        const divName = {
            'chartId': chartDivName,
            'childId': `${chartDivName}_svg`
        }
        // y축을 정하는 부분을 공통으로 뺌(recording/report), 필요없는 부분 주석 처리
        // CHART_COMMON_UTIL.___GET_MIN_MAX_Y
        // const minMaxValue = customD3.getDataMinMax(eventDetail.ecgJson, CHART_BASE_CONST.USE_COLUMN.VALUE, false, [29.999, -100]);
        // const _checkVolt = Math.floor((CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
        // const term = Math.round((minMaxValue[1] - minMaxValue[0]) * 10000) / 10000; // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
        // const ecgScale = Math.round((term / 5) * 10000) / 10000;
        // const range = {
        //     x: rangeX,
        //     // y: [minMaxValue[0] - ecgScale, minMaxValue[1] + (ecgScale * 2)]
        //     y: [minMaxValue[0] - _checkVolt, minMaxValue[1] + _checkVolt]
        // };
        const range = {
            x: rangeX,
            // y: [minMaxValue[0] - ecgScale, minMaxValue[1] + (ecgScale * 2)]
            // y: [minMaxValue[0] - _checkVolt, minMaxValue[1] + _checkVolt]
            y: null
        };
        // const minMaxValue = customD3.getDataMinMax(eventDetail.ecgJson, CHART_BASE_CONST.USE_COLUMN.VALUE, false, [29.999, -100]);
        // const median = customD3.getMedian(eventDetail.ecgJson, CHART_BASE_CONST.USE_COLUMN.VALUE, [29.999, -100]);
        // const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 10) / 10;
        // const _volt = Math.floor(CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT * 2 / 2 * 10) / 10; // recording 부분과 맞추기 위해 *2를 한번 더 함.. 칸수로 보이기 위해서.
        // const _checkVolt = Math.floor(_volt / 2 * 10) / 10;
        // const _checkVolt2 = Math.floor((_volt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
        // console.log("minMaxValue, median, _checkRange, _volt, _checkVolt, _checkVolt2::::", minMaxValue, median, _checkRange, _volt, _checkVolt, _checkVolt2);
        // if (_checkRange > _volt) {
        //     console.log("1111111");
        //     const _cv = Math.floor(_volt / 5 * 10) / 10;
        //     if (median <= _checkRange) {
        //         range.y = [median - _cv, median + (_cv * 4)];
        //     }
        //     else {
        //         range.y = [median - (_cv * 4), median + _cv];
        //     }
        // }
        // else {
        //     range.y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
        // }
        range.y = CHART_COMMON_UTIL.___GET_MIN_MAX_Y(eventDetail.ecgJson, divName);
        if (nowMv !== null && nowMv === 10) {
            range.y[0] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - CHART_BASE_CONST.OFFSET['10'].MIN;
            range.y[1] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + CHART_BASE_CONST.OFFSET['10'].MAX;
        }
        else if (nowMv !== null && nowMv === 5) {
            range.y[0] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - CHART_BASE_CONST.OFFSET['5'].MIN;
            range.y[1] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + CHART_BASE_CONST.OFFSET['5'].MAX;
        }
        else if (nowMv !== null && nowMv === 20) {
            range.y[0] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - CHART_BASE_CONST.OFFSET['20'].MIN;
            range.y[1] = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + CHART_BASE_CONST.OFFSET['20'].MAX;
        }
        const ecgDatas = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS(ecgFindTerm);
        if (ecgDatas !== null) {
            // 10초 스트립 그리기
            chartObj = BIO_CHART_REPORT_UTIL._RUN(ecgDatas, divName, range, nowMv, nowTerm);

            // 부정맥 그리기
            if (force === true) {
                const margin = chartObj.d3.getSvgMargin();
                const size = chartObj.d3.getSvgSize();
                // const xStart = chartObj.d3.scale.x(ecgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS]);
                // const xEnd = chartObj.d3.scale.x(ecgDatas[ecgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]);
                const xStart = chartObj.d3.scale.x(eventDetail.seconds);
                const xEnd = chartObj.d3.scale.x(eventDetail.endSeconds);
                const arrhythmiaDrawInfo = {
                    y: margin.top,
                    x: xStart,
                    width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
                    height: size.height,
                    color: ARRHYTHMIA_CONST.LEVEL.RGB[eventDetail.alarmLevel],
                    name: null,
                    code: null,
                    typeCode: null,
                    id: null,
                    showName: false,
                    startSeconds: null,
                    endSeconds: null
                };
                CHART_COMMON_UTIL.____CREATE_ARRHYTHMIA_RECT(chartObj, arrhythmiaDrawInfo);
            }
        }
        return chartObj;
    }
}