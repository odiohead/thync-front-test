"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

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
    '___GET_OPTIONS': function(choiceChartObj, info, showName = false) {
        const xStart = choiceChartObj.d3.scale.x(info.start);
        const xEnd = choiceChartObj.d3.scale.x(info.end);
        const margin = choiceChartObj.d3.getSvgMargin();
        const size = choiceChartObj.d3.getSvgSize();
        const result = {
            y: margin.top,
            x: xStart,
            width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
            height: size.height,
            color: null,
            name: null,
            code: info.code,
            typeCode: info.typeCode,
            id: info.id,
            showName: showName,
            startSeconds: info.start,
            endSeconds: info.end
        };
        if (info.typeCode !== null) {
            result.color = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaInfo`)[`COLOR`][info.typeCode];
            result.name = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaInfo`)[`STRING`][info.typeCode];
        }
        else if (info.level !== null) {
            result.color = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaLevel`)[`RGB`][info.level];
        }
        if (info.hasOwnProperty(`type`) === true) {
            result.etc = {
                'data-event-type': info.type,
            }
        }
        return result
    },
    '__IS_ARRHYTHMIA': function(range, element) {
        if((element.startSeconds <= range.startSeconds && range.startSeconds <= element.endSeconds) || (element.startSeconds <= range.endSeconds && range.endSeconds <= element.endSeconds) || (range.startSeconds <= element.startSeconds && element.startSeconds <= range.endSeconds) || (range.startSeconds <= element.endSeconds && element.endSeconds <= range.endSeconds))  {
            return true;
        }
    },
    '__RUN': function(chartObj, type, range, mouseCallback = null) {
        if (GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`) !== null && GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`).length > 0) {
            // https://stackoverflow.com/questions/38664706/javascript-array-filter-with-bind
            GBL.CONSTANTS.set(`STRIP_INFO.echJsonForArrhythmia`, GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`).filter(UTIL.__IS_ARRHYTHMIA.bind(this, range)), true);
            if (GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`) !== null) {
                const length = GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`).length;
                for (let i = 0; i < length; i++) {
                    const info = {
                        start: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].startSeconds,
                        end: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].endSeconds,
                        typeCode: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].arrhythmiaTypeCode,
                        code: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].arrhythmiaCode,
                        id: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].bioSignalEventId,
                        type: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].eventType,
                        level: GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].hasOwnProperty(`alarmLevel`) === true ? GBL.CONSTANTS.get(`STRIP_INFO.echJsonForArrhythmia`)[i].alarmLevel : null,
                    }
                    const arrhythmiaDrawInfo = UTIL.___GET_OPTIONS(chartObj, info, type === `for10` ? true : false);
                    const className = type === `for10` ? `arrhythmiaFor10` : `arrhythmiaForMiddle`;
                    UTIL.___DRAW(chartObj, arrhythmiaDrawInfo, mouseCallback, className);
                }
            }
        }
    },
    '__PROCESS_END_RUN': function(info) {
        // 미들그리고, 10초 그리고
        let length = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleCount`);
        for (let m = 0; m < length; m++) {
            UTIL.___DRAW(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`), UTIL.___GET_OPTIONS(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${m}`), info), null, `arrhythmiaForMiddle`);
        }
        UTIL.___DRAW(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), UTIL.___GET_OPTIONS(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`), info, true), null, );
    },
    '___DRAW': function (chartObj, info, mouseCallback = null, className = `arrhythmiaFor10`) {
        const arrhy = CHART_COMMON_UTIL.____CREATE_ARRHYTHMIA_RECT(chartObj, info, className);
        if (info.showName === true) {
            if (mouseCallback !== null) {
                if (mouseCallback.hasOwnProperty(`move`) === true) {
                    arrhy.on('mousemove', mouseCallback.move);
                }
                if (mouseCallback.hasOwnProperty(`click`) === true) {
                    arrhy.on('click', UTIL.MOUSE.ACTION.FOR_10.__MOUSE_ACTION_FOR_CLICK);
                }
            }
            GBL.CONSTANTS.get(`STRIP_INFO._clickArrhythmiaEditOn10`)();
        }
    },
}