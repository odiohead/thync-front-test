"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */


await import(`/js/util/datejs/date-ko-KR.js${ver_string}`);
await import(`/js/util/util.js${ver_string}`);
Array.deepCopy = function(targetArray, type = null) {
    try {
        return structuredClone(targetArray);
    }
    catch(e) {
        return JSON.parse(JSON.stringify(targetArray));
    }
}
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const PARSING = {
    'LIST': function(res) {
        const _findIndexForStart = function(element, index) {
            return new Date(element.dateTime) >= new Date(_d.start.dateString);
        }
        const _findIndexForEnd = function(element, index) {
            return new Date(element.dateTime) > new Date(_d.end.dateString);
        }
        const _getHours = function(dateObj) {
            let result = [];
            for (let i = 0; i < 24; i = i + 6) {
                result.push(new Date(res.startDateTime).add({hours: i}).toString(`HH`))
            }
            return result;
        }
        const _getDays = function(dateObj) {
            let result = [dateObj.toString(`yyyy-MM-dd`)];
            for (let i = 0; i < 6; i++) {
                result.push(dateObj.add({days: 1}).toString(`yyyy-MM-dd`))
            }
            return result;
        }

        res.response.bioSignalsGraphicalTrendDataList = structuredClone(res.response.bioSignalsGraphicalSummaryTrendDataList);
        delete res.response.bioSignalsGraphicalSummaryTrendDataList;

        res.parsingForEndDateTime = res.endDateTime;
        if (res.measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.RECODING_END) {
            res.parsingForEndDateTime = new Date().toString("yyyy-MM-dd HH:mm:ss");
        }
        let elapsedDays = (Date.elapsedSeconds(new Date(res.startDateTime), new Date(res.parsingForEndDateTime)) + 1) / 86400;


        // let resultDatas = {
        //     'startDateTime': measurement.startDateTime,
        //     'endDateTime': date.toString('yyyy-MM-dd HH:mm:ss'),
        //     'duration': Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss'))),
        //     'arrhythmia': [],
        //     'st': [],
        //     'hr': [],
        //     'spo2': [],
        //     'resp': [],
        //     'temp': [],
        //     'manual': [],
        //     'event': [],
        //     'nbp': {
        //         'systolic': [],
        //         'diastolic': []
        //     }
        // };
        // if (response.bioSignalsGraphicalTrendDataList != null) {
        //     if (response.bioSignalsGraphicalTrendDataList.length > 0) {
        //         for (let key in response.bioSignalsGraphicalTrendDataList) {
        //             let choice = response.bioSignalsGraphicalTrendDataList[key];
        //             choice.seconds = Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(choice.dateTime));
        //             if (choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.TREND) {
        //                 choice.value = choice.hr;
        //                 resultDatas.hr.push(Array.deepCopy(choice));
        //                 choice.value = choice.resp;
        //                 resultDatas.resp.push(Array.deepCopy(choice));
        //                 choice.value = choice.spo2;
        //                 resultDatas.spo2.push(Array.deepCopy(choice));
        //                 choice.value = choice.temp;
        //                 resultDatas.temp.push(Array.deepCopy(choice));
        //                 choice.value = choice.systolic;
        //                 resultDatas.nbp.systolic.push(Array.deepCopy(choice));
        //                 choice.value = choice.diastolic;
        //                 resultDatas.nbp.diastolic.push(Array.deepCopy(choice));
        //             }
        //             // 시간대만 표시를 할거라서 값은 임으로 변경
        //             else if (choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.EVENT) {
        //                 choice.value = 5;
        //                 resultDatas.event.push(Array.deepCopy(choice));
        //             }
        //         }
        //     }
        // }


        // 원본 데이타, 가공 데이타를 넘긴다.
        // 가공 데이타는 트렌드데이타의 날짜 레전드, 해당 범위의 데이타로 구성
        res.response.parsingForBioSignalsGraphicalTrendDataList = [];
        let _d = null;
        let _s = null;
        let _e = null;
        let _a = {
            'hr': {
                'min': [],
                'max': [],
                'avg': []
            },
            'resp': {
                'min': [],
                'max': [],
                'avg': []
            },
            'spo2': {
                'min': [],
                'max': [],
                'avg': []
            },
            'temp': {
                'min': [],
                'max': [],
                'avg': []
            },
            'nbp': {
                'systolic': [],
                'diastolic': [],
                'pulse': []
            }
        }
        for (let i = 0; i < elapsedDays; i = i + 7) {
            // console.log("start, end:::::", new Date(res.startDateTime).add({days: i}).toString(`yyyy-MM-dd HH:mm:ss`), new Date(res.startDateTime).add({days: i + 7 - 1}).toString(`yyyy-MM-dd 23:59:59`))
            _s = new Date(res.startDateTime).add({days: i});
            _e = new Date(res.startDateTime).add({days: i + 7 - 1});
            _d = {
                'start': {
                    'pt': -1,
                    'dateString': _s.toString(`yyyy-MM-dd HH:mm:ss`),
                    'elapsedSeconds': Date.elapsedSeconds(new Date(res.startDateTime), new Date(_s.toString(`yyyy-MM-dd HH:mm:ss`)))
                },
                'end': {
                    'pt': -1,
                    'dateString': _e.toString(`yyyy-MM-dd 23:59:59`),
                    'elapsedSeconds': Date.elapsedSeconds(new Date(res.startDateTime), new Date(_e.toString(`yyyy-MM-dd 23:59:59`)))
                },
                'data': {
                    'date': {
                        'days': _getDays(_s)
                        // 'hours': _getHours(_s)
                    },
                    'datas': [],
                    'parsingDatas': {
                        'duration': null,
                        'hr': [],
                        'spo2': [],
                        'resp': [],
                        'temp': [],
                        'nbp': {
                            'systolic': [],
                            'diastolic': [],
                            'pulse': [],
                        }
                    },
                    'parsingDataInfo': {
                        'hr': {
                            'min': `-`,
                            'max': `-`,
                            'average': `-`
                        },
                        'spo2': {
                            'min': `-`,
                            'max': `-`,
                            'average': `-`
                        },
                        'resp': {
                            'min': `-`,
                            'max': `-`,
                            'average': `-`
                        },
                        'temp': {
                            'min': `-`,
                            'max': `-`,
                            'average': `-`
                        },
                        'nbp': {
                            'min': `-`,
                            'max': `-`,
                            'average': `-`
                        }
                    }
                }
            }
            _d.data.parsingDatas.duration = _d.end.elapsedSeconds - _d.start.elapsedSeconds;
            if (res.response.bioSignalsGraphicalTrendDataList !== null) {
                _d.start.pt = res.response.bioSignalsGraphicalTrendDataList.findIndex(_findIndexForStart);
                _d.end.pt = res.response.bioSignalsGraphicalTrendDataList.findIndex(_findIndexForEnd);
                if (_d.start.pt > -1 && _d.end.pt === -1) {
                    _d.end.pt = res.response.bioSignalsGraphicalTrendDataList.length - 1;
                }
            }
            // else if (data.end.pt > -1) {
            //     data.end.pt--;
            // }
            if (_d.start.pt > -1 && _d.end.pt > -1) {
                _d.data.datas = res.response.bioSignalsGraphicalTrendDataList.slice(_d.start.pt, _d.end.pt);
                for (let j = 0; j < _d.data.datas.length; j++) {
                    let choice = _d.data.datas[j];
                    choice.seconds = Date.elapsedSeconds(new Date(res.startDateTime), new Date(choice.dateTime));
                    if (choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.TREND) {
                        choice.value = choice.hrAvg;
                        _d.data.parsingDatas.hr.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.hr.min.push(choice.hrMin);
                            _a.hr.max.push(choice.hrMax);
                            _a.hr.avg.push(choice.hrAvg);
                        }
                        choice.value = choice.respAvg;
                        _d.data.parsingDatas.resp.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.resp.min.push(choice.respMin);
                            _a.resp.max.push(choice.respMax);
                            _a.resp.avg.push(choice.respAvg);
                        }
                        choice.value = choice.spo2Avg;
                        _d.data.parsingDatas.spo2.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.spo2.min.push(choice.spo2Min);
                            _a.spo2.max.push(choice.spo2Max);
                            _a.spo2.avg.push(choice.spo2Avg);
                        }
                        choice.value = choice.tempAvg;
                        _d.data.parsingDatas.temp.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.temp.min.push(choice.tempMin);
                            _a.temp.max.push(choice.tempMin);
                            _a.temp.avg.push(choice.tempAvg);
                        }
                        choice.value = choice.systolic;
                        _d.data.parsingDatas.nbp.systolic.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.nbp.systolic.push(choice.value);
                        }
                        choice.value = choice.diastolic;
                        _d.data.parsingDatas.nbp.diastolic.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.nbp.diastolic.push(choice.value);
                        }
                        choice.value = choice.pulse;
                        _d.data.parsingDatas.nbp.pulse.push(Array.deepCopy(choice));
                        if (choice.value > 0) {
                            _a.nbp.pulse.push(choice.value);
                        }

                    }
                }
            }
            res.response.parsingForBioSignalsGraphicalTrendDataList.push(_d);
        }

        // 평균, min/max 구하기
        for (let j = 0; j < res.response.parsingForBioSignalsGraphicalTrendDataList.length; j++) {
            for (let key in _a) {
                if (key !== `nbp`) {
                    if (_a[key]['min'].length > 0) {
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].min = Math.min(..._a[key]['min']);
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].max = Math.max(..._a[key]['max']);
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].average = Number(Array.average(_a[key]['avg']).toFixed(1));
                    }
                }
                else {
                    if (_a[key].pulse.length > 0) {
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].min = Math.min(..._a[key].pulse);
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].max = Math.max(..._a[key].pulse);
                        res.response.parsingForBioSignalsGraphicalTrendDataList[j].data.parsingDataInfo[key].average = Number(Array.average(_a[key].pulse).toFixed(1));
                    }
                }
            }
        }

        //
        // if (res.response.result === true) {
        //     if(res.response.bioSignalEventSimpleList != null) {
        //         if(res.response.bioSignalEventSimpleList.length > 0) {
        //             let startVirtualNumber = Number.getStartVirtualNumber(res.response.totalCount, res.response.passingParameter.count, res.response.passingParameter.pageNumber);
        //             for(let i = 0; i < res.response.bioSignalEventSimpleList.length; i++) {
        //                 let choice = res.response.bioSignalEventSimpleList[i];
        //                 choice.parsingEventType = BIO_SIGNAL_CONST.EVENT_TYPE.STRING[choice.eventType];
        //                 choice.eventTypeInfo = _getEventTypeInfo(choice.eventType);
        //                 choice.virtualNumber = startVirtualNumber - i;
        //                 if (res.response.hasOwnProperty(`add`) === true) {
        //                     choice.alarmClass = getAlarmClass(choice.alarmCode);
        //                     choice.parsingForAlarmName = getAlarmName(choice.alarmCode);
        //                 }
        //             }
        //             res.response.CONST = {
        //                 REPORT_TYPE: BIO_SIGNAL_CONST.REPORT_TYPE
        //             };
        //             // res.response.CONST = BIO_SIGNAL_CONST;
        //         }
        //     }
        // }
        return res;
    },
}