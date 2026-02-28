"use strict";

/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
const {UTIL: BIO_CHART_RECORDING_UTIL} = await import(`/js/custom/bio-chart/util/recording/chart.js${ver_string}`);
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
    'RUN': function(divName, eventDetail) {
        let chartObj = null;
        const paramEcgDatas = eventDetail.ecgJson;
        // 양끝에 5초씩 더하고, 그 값이 10초 단위가 아니면, 10초 단위가 되게 다시 더해준다.
        // let term = {
        //     start: paramEcgDatas !== null ? Math.floor(paramEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS]) : 0,
        //     end: paramEcgDatas !== null ? Math.ceil(paramEcgDatas[paramEcgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]) : 0
        // }
        // let originTerm = {
        //     start: paramEcgDatas !== null ? Math.floor(paramEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS]) : 0,
        //     end: paramEcgDatas !== null ? Math.ceil(paramEcgDatas[paramEcgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]) : 0
        // }
        // if (eventDetail.seconds > 0 && eventDetail.endSeconds > 0) {
        //     originTerm = {
        //         start: Math.floor(eventDetail.seconds),
        //         end: Math.ceil(eventDetail.endSeconds)
        //     }
        //     term = {
        //         start: Math.floor(eventDetail.seconds),
        //         end: Math.ceil(eventDetail.endSeconds)
        //     }
        // }
        let term = {
            start: paramEcgDatas !== null ? paramEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] : 0,
            end: paramEcgDatas !== null ? paramEcgDatas[paramEcgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] : 0
        }
        let originTerm = {
            start: paramEcgDatas !== null ? paramEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS] : 0,
            end: paramEcgDatas !== null ? paramEcgDatas[paramEcgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS] : 0
        }
        if (eventDetail.seconds > 0 && eventDetail.endSeconds > 0) {
            originTerm = {
                start: eventDetail.seconds,
                end: eventDetail.endSeconds
            }
            term = {
                start: eventDetail.seconds,
                end: eventDetail.endSeconds
            }
        }
        // 10초 단위로 굳이 맞추지 않아도 됨.
        // term.start = term.start - 5;
        // term.end = term.end + 5;
        // if ((term.end - term.start) % 10 !== 0) {
        //     let _r = Math.round(((10 - (term.end - term.start) % 10)) / 2 * 100) / 100;
        //     term.startSeconds = term.start - _r;
        //     term.endSeconds = term.end + _r;
        // }

        // 양 끝에 5초만 붙이자.
        term.startSeconds = term.start - 5;
        term.endSeconds = term.end + 5;
        const ecgDatas = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS(term);
        if (ecgDatas !== null) {
            // 스트립 그리기
            // 부정맥 구간의 파형 데이타로 y축을 구하기위해, 부정맥 파형데이타를 파라미터로 전달
            chartObj = BIO_CHART_RECORDING_UTIL._RUN(ecgDatas, divName, term, paramEcgDatas);
            // 부정맥 그리기
            const margin = chartObj.d3.getSvgMargin();
            const size = chartObj.d3.getSvgSize();
            // const xStart = chartObj.d3.scale.x(Math.floor(paramEcgDatas[0][CHART_BASE_CONST.USE_COLUMN.SECONDS]));
            // const xEnd = chartObj.d3.scale.x(Math.ceil(paramEcgDatas[paramEcgDatas.length - 1][CHART_BASE_CONST.USE_COLUMN.SECONDS]));
            const xStart = chartObj.d3.scale.x(originTerm.start);
            const xEnd = chartObj.d3.scale.x(originTerm.end);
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
                startSeconds: term.start,
                endSeconds: term.end
            };
            CHART_COMMON_UTIL.____CREATE_ARRHYTHMIA_RECT(chartObj, arrhythmiaDrawInfo);
        }
        return chartObj;
    }
}