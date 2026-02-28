"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: CHART_OPTION_CONST} = await import(`/js/custom/bio-chart/constant/chart-option.js${ver_string}`);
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

    '_GET_ECG_FOR_STRIP_DATAS': function(term) {
        const _setInit = function(response) {
            response.ecgRawDataSimpleList = new Array();
            _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.startSeconds;
            _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = -100;
            response.ecgRawDataSimpleList.push(_t);
            _t = {};
            _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.endSeconds;
            _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = -100;
            response.ecgRawDataSimpleList.push(_t);
        }
        const params = UTIL.__GET_ECG_FOR_STRIP_PARAMS(term);
        const response = custom.request.api(GBL.API.URL.ECG.GET_ECG, params, null, null);
        let result = null;
        let _t = {};
        if (response.result === true) {
            // 데이타 없을때 안오비게 처리를 위해 가상의 데이타 넣기
            if (response.ecgRawDataSimpleList === null || response.ecgRawDataSimpleList.length === 0) {
                // response.ecgRawDataSimpleList = new Array();
                // _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.startSeconds;
                // _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = -100;
                // response.ecgRawDataSimpleList.push(_t);
                // _t = {};
                // _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.endSeconds;
                // _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = -100;
                // response.ecgRawDataSimpleList.push(_t);
                _setInit(response);
            }
            else {
                // 이상하게 데이타 중에 null 값이 있어서... 제외하는걸 추가
                response.ecgRawDataSimpleList = response.ecgRawDataSimpleList.filter(item => (item !== null && item[CHART_BASE_CONST.USE_COLUMN.SECONDS] >= params.startSeconds && item[CHART_BASE_CONST.USE_COLUMN.SECONDS] <= params.endSeconds));
                // if (response.ecgRawDataSimpleList[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] !== params.startSeconds) {
                //     _t = {};
                //     _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.startSeconds;
                //     _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[0][CHART_BASE_CONST.USE_COLUMN.VALUE];
                //     response.ecgRawDataSimpleList.unshift(_t)
                // }
                // if (response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] !== params.endSeconds) {
                //     _t = {};
                //     _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = params.endSeconds;
                //     _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = response.ecgRawDataSimpleList[response.ecgRawDataSimpleList.length - 1][CHART_BASE_CONST.USE_COLUMN.VALUE];
                //     response.ecgRawDataSimpleList.push(_t)
                // }
                if (response.ecgRawDataSimpleList === null || response.ecgRawDataSimpleList.length === 0) {
                    _setInit(response);
                }
            }
            result = response.ecgRawDataSimpleList;
        }
        return result;
    },
    // '__GET_ECG_FOR_STRIP_PARAMS': function(choiceSeconds, mode = `for10`, term = null) {
    //     // const searchMeasurementCode =  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) === null ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
    //     // GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) 해당값 undefined 값 때문에 에러 발생하여 수정
    //     const searchMeasurementCode =  (!GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`)) ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
    //     let result = {
    //         measurementCode: searchMeasurementCode,
    //         startSeconds: choiceSeconds - (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2),
    //         endSeconds: choiceSeconds + (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2)
    //         // startSeconds: choiceSeconds - !GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) ? 0 : (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2),
    //         // endSeconds: choiceSeconds + !GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) ? 0 : (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2)
    //     }
    //     if (mode === `forMiddle`) {
    //         result.startSeconds = choiceSeconds - (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2);
    //         result.endSeconds = choiceSeconds + (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2);
    //     }
    //     if (term !== null) {
    //         result.startSeconds = term.startSeconds;
    //         result.endSeconds = term.endSeconds;
    //     }
    //     return result;
    // },

    '__GET_ECG_FOR_STRIP_PARAMS': function(term) {
        // const searchMeasurementCode =  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) === null ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
        // GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) 해당값 undefined 값 때문에 에러 발생하여 수정
        return {
            measurementCode: (!GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`)) ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`),
            startSeconds: term.startSeconds,
            endSeconds: term.endSeconds
        };
    },

    '__GET_ECG_DATA_FOR_PT': function (firstSeconds, pt, ecgDatas, type) {
        let resultEcgDatas = [];
        let checkTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
        if(type === "for10") {
            checkTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
        }
        let checkFirstSeconds = firstSeconds + (pt * checkTerm);
        for (let i = 0; i < ecgDatas.length; i++) {
            if((checkFirstSeconds) < ecgDatas[i][CHART_BASE_CONST.USE_COLUMN.SECONDS] && (checkFirstSeconds + checkTerm) >= ecgDatas[i][CHART_BASE_CONST.USE_COLUMN.SECONDS]) {
                resultEcgDatas.push(ecgDatas[i]);
            }
        }
        if(resultEcgDatas.length === 0) {
            let _t = {};
            _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = checkFirstSeconds;
            _t[CHART_BASE_CONST.USE_COLUMN.VALUE] = -100;
            resultEcgDatas.push(_t);
            _t[CHART_BASE_CONST.USE_COLUMN.SECONDS] = checkFirstSeconds + checkTerm;
            resultEcgDatas.push(_t)
        }
        return [resultEcgDatas, checkFirstSeconds, (checkFirstSeconds + checkTerm)];
    },
    '___GET_D3_CHART_OPTIONS': function(allDatas, pt, datas, chartIdForPrefix, type, term = null) {
        // 제외값이 원래 29.999, -100 인데, 100으로 한 부분 수정
        const minMaxValue = customD3.getDataMinMax(datas, CUSTOM.CHART.CHART_USE_COLUMN.VALUE, false, [29.999, -100]);
        const _checkVolt = Math.floor((CHART_OPTION_CONST.DEFAULT.TERM.DEFAULT_VOLT - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
        let _baseline = CHART_BASE_CONST.BASELINE_ZERO;
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX === true) {
            if (GBL.CONSTANTS.has(`STRIP_INFO.ecgBaseLine`) === true) {
                _baseline = GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`);
            }
        }
        let checkTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
        if(type === "for10") {
            checkTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
        }
        let startSeconds = allDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] + (pt * checkTerm);
        if (term !== null) {
            startSeconds = term['start'];
        }
        let minMax = {
            x: [startSeconds, startSeconds + checkTerm],
            // y: [GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - 1, GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + 3]
            y: [minMaxValue[0] - _checkVolt, minMaxValue[1] + _checkVolt]
        };
        // // 일단 빌리브세웅부터 검토 메뉴에서는 baseline = 0 으로 고정)
        // 검토에서는 항상 베이스라인을 고정(cardio 처럼 베이스라인이 정해져 나오는게 아니기때문에, 빌리브세웅부터 할 거를 미리적용)
        // 미들스트립에서 일단 베이스라인을 만들어주고 시작을 하기에 그 값을 기본으로 사용, 버그에 의해 그값이 없을 경우는 0으로 고정
        // 그리고 검토에서 베이스라인을 위,아래로 조정할수도 있는데, 그때 베이스라인이 변경된다.
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX === true) {
            minMax.y = [_baseline - CHART_BASE_CONST.OFFSET['10'].MIN, _baseline + CHART_BASE_CONST.OFFSET['10'].MAX]
        }
        if(GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) !== 10) {
            if(GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) === 5) {
                // minMax.y = [GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - 2, GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + 6];
                minMax.y = [minMaxValue[0] - (Math.floor((_checkVolt * 2) * 10) / 10), minMaxValue[1] + (Math.floor((_checkVolt * 2) * 10) / 10)];
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX === true) {
                    minMax.y = [_baseline - CHART_BASE_CONST.OFFSET['5'].MIN, _baseline + CHART_BASE_CONST.OFFSET['5'].MAX]
                }
            }
            else if(GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) === 20) {
                // minMax.y = [GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) - 0.5, GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + 1.5];
                minMax.y = [minMaxValue[0] - (Math.floor((_checkVolt / 2) * 10) / 10), minMaxValue[1] + (Math.floor((_checkVolt / 2) * 10) / 10)];
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.BASELINE_FIX === true) {
                    minMax.y = [_baseline - CHART_BASE_CONST.OFFSET['20'].MIN, _baseline + CHART_BASE_CONST.OFFSET['20'].MAX]
                }
            }
        }
        const divInfo = {
            chartId: `${chartIdForPrefix}${pt}`,
            childId: `${chartIdForPrefix}${pt}_chart`
        };
        const dataInfo = {
            datas: datas,
            minMax: minMax
        }
        return CHART_COMMON_UTIL.____GET_D3_CHART_OPTIONS( divInfo, dataInfo);
    },
    '_ACTIVATE_MOUSE_EVENT_AREA': function(mode = `view`, areaId = 'mouse-event-for-10') {
        if (mode === `show`) {
            $(`#${areaId}`).show();
        }
        else {
            $(`#${areaId}`).hide();
        }
    }
}