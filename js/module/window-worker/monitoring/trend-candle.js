"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: REPORT_CONST} = await import(`/js/custom/constant/monitoring/report.js${ver_string}`);
const {CONST: RECORDING_CONST} = await import(`/js/custom/constant/monitoring/recording.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const PARSING = {
    'LIST': function(res) {
        if (res.response.result === true) {
            if (res.response.hasOwnProperty(`bioSignalsGraphicalSummaryTrendDataList`) === true) {
                res.response.bioSignalsGraphicalTrendDataList = structuredClone(res.response.bioSignalsGraphicalSummaryTrendDataList);
                delete res.response.bioSignalsGraphicalSummaryTrendDataList;
                if(res.response.bioSignalsGraphicalTrendDataList != null) {
                    if(res.response.bioSignalsGraphicalTrendDataList.length > 0) {
                        for(let i = 0; i < res.response.bioSignalsGraphicalTrendDataList.length; i++) {
                            let choice = res.response.bioSignalsGraphicalTrendDataList[i];
                            choice.seconds = Date.elapsedSeconds(new Date(res.measurement.startDateTime), new Date(choice.dateTime));
                            choice.hrCandle = {
                                min: choice.hrMin,
                                max: choice.hrMax,
                                value: choice.hrAvg,
                                seconds: choice.seconds
                            };
                            choice.respCandle = {
                                min: choice.respMin,
                                max: choice.respMax,
                                value: choice.respAvg,
                                seconds: choice.seconds
                            };
                            choice.spo2Candle = {
                                min: choice.spo2Min,
                                max: choice.spo2Max,
                                value: choice.spo2Avg,
                                seconds: choice.seconds
                            };
                            choice.tempCandle = {
                                min: choice.tempMin,
                                max: choice.tempMax,
                                value: choice.tempAvg,
                                seconds: choice.seconds
                            };
                        }
                    }
                }
            }
            else {
                if (res.response.bioSignalsGraphicalTrendDataList != null) {
                    if (res.response.bioSignalsGraphicalTrendDataList.length > 0) {
                        for (let i = 0; i < res.response.bioSignalsGraphicalTrendDataList.length; i++) {
                            let choice = res.response.bioSignalsGraphicalTrendDataList[i];
                            choice.seconds = Date.elapsedSeconds(new Date(res.measurement.startDateTime), new Date(choice.dateTime));
                        }
                    }
                }
            }
        }
        return res;
    },
}