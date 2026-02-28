`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */


const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'EVENT_DETAIL': function(eventId, measurementCodeForLead = null) {
        const searchMeasurementCode =  measurementCodeForLead === null ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : measurementCodeForLead;
        let passingParams = {
            measurementCode: searchMeasurementCode,
            bioSignalEventId: eventId
        }
        let response = custom.request.api(BIO_SIGNAL_API.SELECT_EVENT_INFO, passingParams);
        if (response.result === true && response.bioSignalEvent !== null) {
            let _t = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`);
            for (let i = 0; i < _t.length; i++) {
                if (_t[i].bioSignalEventId === eventId && _t[i].hasOwnProperty(`bioSignalLastSimpleData`) === false) {
                    if (response.bioSignalEvent.hasOwnProperty(`bioSignalLastSimpleData`) === true) {
                        _t[i].bioSignalLastSimpleData = response.bioSignalEvent.bioSignalLastSimpleData;
                    }
                    UTIL.VIEW_LAST_BIO_SIGNAL(_t[i]);
                    break;
                }
            }
        }
    },
    'EXIST_EVENT_DETAIL': function(eventId) {
        let exist = false;
        let _t = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`);
        for (let i = 0; i < _t.length; i++) {
            if (_t[i].bioSignalEventId === eventId && _t[i].hasOwnProperty(`bioSignalLastSimpleData`) === true) {
                exist = true;
                break;
            }
        }
        return exist;
    },
    'VIEW_LAST_BIO_SIGNAL': function(choiceObj = null) {
        let arrhythmiaCodeColumnName = `arrhythmiaTypeCode`;
        let selectorAlarm = `.examine-monitoring-cont .examine-toolBar`;
        if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            selectorAlarm = `.thync-dashboard-main-cont .alarm-caption-bar`;
            if (choiceObj !== null && choiceObj.hasOwnProperty(`alarmCode`) === true) {
                arrhythmiaCodeColumnName = `alarmCode`;
            }
        }
        const _t = GBL.CONSTANTS.get(`MONITORING.RECORDING.SEARCH_ALARM_DATA`);
        const _setNoneAlarm = function() {
            let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            let key = {
                'hr': `hr`,
                'resp': `resp`,
                'spo2': `spo2`,
                'temp': `temp`
            };
            if (custom.etc.isTrendCandle() === true) {
                key = {
                    'hr': `hrCandle`,
                    'resp': `respCandle`,
                    'spo2': `spo2Candle`,
                    'temp': `tempCandle`
                };
            }

            $(`${selectorAlarm}`).addClass(`none-alarm`);
            if (GBL.CONSTANTS.get(`STRIP_INFO._clickIndex`) !== null) {
                let selectedXIndex = GBL.CONSTANTS.get(`STRIP_INFO._clickIndex`);
                let trendDatas = GBL.CONSTANTS.get(`MONITORING.TREND_DATA`);
                if (trendDatas !== null && selectedXIndex !== null) {
                    if (trendDatas.hasOwnProperty(key.hr) === true && trendDatas[key.hr].hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-hr`).text(trendDatas[key.hr][selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(key.resp) === true && trendDatas[key.resp].hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-resp`).text(trendDatas[key.resp][selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(key.spo2) === true && trendDatas[key.spo2].hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-spo2`).text(trendDatas[key.spo2][selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(key.temp) === true && trendDatas[key.temp].hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-temp`).text(trendDatas[key.temp][selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(`nbp`) === true && trendDatas.nbp.hasOwnProperty(`systolic`) === true && trendDatas.nbp.systolic.hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-nbp-systolic`).text(trendDatas.nbp.systolic[selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(`nbp`) === true && trendDatas.nbp.hasOwnProperty(`diastolic`) === true && trendDatas.nbp.systolic.hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-nbp-diastolic`).text(trendDatas.nbp.diastolic[selectedXIndex][`value`]);
                    }
                    if (trendDatas.hasOwnProperty(`nbp`) === true && trendDatas.nbp.hasOwnProperty(`pulse`) === true && trendDatas.nbp.pulse.hasOwnProperty(selectedXIndex) === true) {
                        $(`#contents-by-choice-arrhythmia-nbp-pulse`).text(trendDatas.nbp.pulse[selectedXIndex][`value`]);
                    }
                }
            }
        }
        $(`#contents-by-choice-arrhythmia-hr`).text(`-`);
        $(`#contents-by-choice-arrhythmia-resp`).text(`-`);
        $(`#contents-by-choice-arrhythmia-spo2`).text(`-`);
        $(`#contents-by-choice-arrhythmia-temp`).text(`-`);
        $(`#contents-by-choice-arrhythmia-nbp-systolic`).text(`-`);
        $(`#contents-by-choice-arrhythmia-nbp-diastolic`).text(`-`);
        $(`#contents-by-choice-arrhythmia-nbp-pulse`).text(`-`);
        $(`#contents-by-choice-arrhythmia-pvc`).text(`-`);
        $(`${selectorAlarm}`).removeClass(`none-alarm emergency-alarm less-urgency-alarm`);
        $(`#contents-by-choice-arrhythmia-name`).text(`Monitoring`);
        if (choiceObj !== null) {
            GBL.CONSTANTS.set(`REVIEW.FIND.ARRHYTHMIA`, true, true);
            if (_t.reds.hasOwnProperty(choiceObj[arrhythmiaCodeColumnName]) === true) {
                $(`${selectorAlarm}`).addClass(`emergency-alarm`);
            }
            else if (_t.yellows.hasOwnProperty(choiceObj[arrhythmiaCodeColumnName]) === true) {
                $(`${selectorAlarm}`).addClass(`less-urgency-alarm`);
            }
            else {
                _setNoneAlarm();
            }
            if (choiceObj.hasOwnProperty(`bioSignalLastSimpleData`) === true && choiceObj.bioSignalLastSimpleData !== null) {
                $(`.arrhythmia-vital-record`).show();
                $(`.normal-vital-record`).hide();
                $(`#contents-by-choice-arrhythmia-hr`).text(choiceObj.bioSignalLastSimpleData.hr);
                $(`#contents-by-choice-arrhythmia-resp`).text(choiceObj.bioSignalLastSimpleData.resp);
                $(`#contents-by-choice-arrhythmia-spo2`).text(choiceObj.bioSignalLastSimpleData.spo2);
                $(`#contents-by-choice-arrhythmia-temp`).text(choiceObj.bioSignalLastSimpleData.temp);
                $(`#contents-by-choice-arrhythmia-nbp-systolic`).text(choiceObj.bioSignalLastSimpleData.systolic);
                $(`#contents-by-choice-arrhythmia-nbp-diastolic`).text(choiceObj.bioSignalLastSimpleData.diastolic);
                $(`#contents-by-choice-arrhythmia-nbp-pulse`).text(choiceObj.bioSignalLastSimpleData.pulse);
                $(`#contents-by-choice-arrhythmia-pvc`).text(choiceObj.bioSignalLastSimpleData.pvcCount);
            }
            else {
                $(`.arrhythmia-vital-record`).hide();
                $(`.normal-vital-record`).show();
                $(`#contents-by-choice-normal-value`).text(choiceObj.value);
                $(`#contents-by-choice-normal-min`).text(choiceObj.minValue);
                $(`#contents-by-choice-normal-max`).text(choiceObj.maxValue);
            }
            if (choiceObj.arrhythmiaType !== null) {
                $(`#contents-by-choice-arrhythmia-name`).text(choiceObj.arrhythmiaType);
            }
            else if (choiceObj.parsingForAlarmName !== null) {
                $(`#contents-by-choice-arrhythmia-name`).text(choiceObj.parsingForAlarmName);
            }
        }
        else {
            _setNoneAlarm();
        }
    },
    'RUN_ARRHYTHMIA_TREND': function(measurementInfo, measurementCode, lead = 2, processName = `RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW`) {
        if ($(`#trendChart svg`).length > 0) {
            TREND_UTIL.ASYNC_GET_ARRHYTHMIA_DATA_FOR_NEW(measurementInfo, measurementCode, lead, null, processName);
        }
        else {
            setTimeout(function() {
                UTIL.RUN_ARRHYTHMIA_TREND(measurementInfo, measurementCode, lead, processName);
            }, 100);
        }
    }
}