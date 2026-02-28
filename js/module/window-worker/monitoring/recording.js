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
const _getEventTypeInfo = function(eventType) {
    let result = {
        color: "#00FF22",
        title: "HR.bpm"
    }
    if(eventType === BIO_SIGNAL_CONST.EVENT_TYPE.CODE.SPO2) {
        result = {
            color: "#00FFFF",
            title: "SpO2"
        }
    }
    if(eventType === BIO_SIGNAL_CONST.EVENT_TYPE.CODE.RESP) {
        result = {
            color: "#EEFF00",
            title: "RESP"
        }
    }
    if(eventType === BIO_SIGNAL_CONST.EVENT_TYPE.CODE.TEMP) {
        result = {
            color: "#FF3184",
            title: "Temp.°C"
        }
    }
    return result;
}
/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const PARSING = {
    'LIST': function(res) {
        const getAlarmClass = function(alarmCode, eventDetail = null) {
            if (res.response.add.searchAlarmData.reds.hasOwnProperty(alarmCode) === true) {
                return `emergency-alarm`;
            }
            else if (res.response.add.searchAlarmData.yellows.hasOwnProperty(alarmCode) === true) {
                return `less-urgency-alarm`;
            }
            else if (eventDetail !== null) {
                return `none-alarm`;
            }
            else if (alarmCode === null && eventDetail === null) {
                return `none-alarm`;
            }
            // 낙상 관련 설정
            else if (alarmCode === RECORDING_CONST.EVENT_TYPE.HARD_CORDING.FALL_DETECTION) {
                return `fall-accident-alarm`
            }
            return `NONE`;
        }
        const getAlarmName = function(alarmCode, eventDetail = null) {
            if (res.response.add.searchAlarmData.reds.hasOwnProperty(alarmCode) === true) {
                return res.response.add.searchAlarmData.reds[alarmCode].displayName;
            }
            else if (res.response.add.searchAlarmData.yellows.hasOwnProperty(alarmCode) === true) {
                return res.response.add.searchAlarmData.yellows[alarmCode].displayName;
            }
            else if (eventDetail !== null) {
                return eventDetail;
            }
            if (alarmCode === null) {
                return `기타`;
            }
            return alarmCode;
        }
        const isLeadView = function(alarmCode, eventDetail = null) {
            let name = null;
            if (res.response.add.searchAlarmData.reds.hasOwnProperty(alarmCode) === true) {
                name = res.response.add.searchAlarmData.reds[alarmCode].displayName;
            }
            else if (res.response.add.searchAlarmData.yellows.hasOwnProperty(alarmCode) === true) {
                name = res.response.add.searchAlarmData.yellows[alarmCode].displayName;
            }
            else if (eventDetail !== null) {
                name = eventDetail;
            }
            else {
                name = alarmCode;
            }
            if (name === null) {
                name = `NONE`;
            }
            if (name.indexOf(`SpO2`) !== -1 || name.indexOf(`TEMP`) !== -1) {
                return false;
            }
            return true;
        }
        const isArrhythmia = function(eventType) {
            let arrhythmia = false;
            if (eventType === REPORT_CONST.EVENT_TYPE.CODE.ARRHYTHMIA || eventType === REPORT_CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA) {
                arrhythmia = true;
            }
            return arrhythmia;
        }
        if (res.response.result === true) {
            if(res.response.bioSignalEventSimpleList != null) {
                if(res.response.bioSignalEventSimpleList.length > 0) {
                    let startVirtualNumber = Number.getStartVirtualNumber(res.response.totalCount, res.response.passingParameter.count, res.response.passingParameter.pageNumber);
                    for(let i = 0; i < res.response.bioSignalEventSimpleList.length; i++) {
                        let choice = res.response.bioSignalEventSimpleList[i];
                        choice.parsingEventType = BIO_SIGNAL_CONST.EVENT_TYPE.STRING[choice.eventType];
                        choice.parsingForAlarmCode = choice.alarmCode;
                        choice.parsingForEventDetail = choice.eventDetail;
                        // if (choice.parsingForAlarmCode === null) {
                        //     if (res.response.add.parsingAlarmData.hasOwnProperty(choice.arrhythmiaType) === true) {
                        //         choice.parsingForAlarmCode = res.response.add.parsingAlarmData[choice.arrhythmiaType];
                        //     }
                        //     else if (choice.parsingForEventDetail === null) {
                        //         choice.parsingForEventDetail = choice.arrhythmiaType;
                        //     }
                        // }
                        if (choice.parsingForAlarmCode === null) {
                            if (choice.parsingForEventDetail === null) {
                                choice.parsingForEventDetail = choice.arrhythmiaType;
                            }
                        }
                        choice.eventTypeInfo = _getEventTypeInfo(choice.eventType);
                        choice.virtualNumber = startVirtualNumber - i;

                        if (res.response.hasOwnProperty(`add`) === true) {
                            choice.alarmClass = getAlarmClass(choice.parsingForAlarmCode, choice.parsingForEventDetail);
                            choice.parsingForAlarmName = getAlarmName(choice.parsingForAlarmCode, choice.parsingForEventDetail);
                            choice.parsingForIsLeadView = isLeadView(choice.parsingForAlarmCode, choice.parsingForEventDetail);
                            choice.parsingForIsArrhythmia = isArrhythmia(choice.eventType);
                            if (choice.alarmClass === `fall-accident-alarm`) {
                                choice.parsingForIsArrhythmia = true;
                            }
                        }
                    }
                    res.response.CONST = {
                        REPORT_TYPE: BIO_SIGNAL_CONST.REPORT_TYPE
                    };
                    // res.response.CONST = BIO_SIGNAL_CONST;
                }
            }
        }
        return res;
    },
}