`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */




const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: RECORDING_CONST} = await import(`/js/custom/constant/monitoring/recording.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SYNC_GET_EVENT_INFO: function(measurementCode = null, bioSignalEventId = null, getEcg = false) {
        if(measurementCode !== null || bioSignalEventId !== null) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode,
                bioSignalEventId: bioSignalEventId,
            }
            let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_EVENT_INFO, passingParams);
            if(response.result === true && response.bioSignalEvent !== null && getEcg === true) {
                // 이벤트 파형 실제 조회하게 파라미터에 따라 조회되게 변경
                // 생체 신호 범위 이탈 duration 이 0 이라서,, seconds === endSeconds 와 같으면 seconds - 5, seconds + 5해준다.
                if (response.bioSignalEvent.seconds !== response.bioSignalEvent.endSeconds) {
                    response.bioSignalEvent.ecgJson = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS({startSeconds: response.bioSignalEvent.seconds, endSeconds: response.bioSignalEvent.endSeconds});
                }
                else {
                    response.bioSignalEvent.ecgJson = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS({startSeconds: response.bioSignalEvent.seconds - 5, endSeconds: response.bioSignalEvent.endSeconds + 5});
                }
                // response.bioSignalEvent.ecgJson = CONST.UTIL.GET_ECG_DATA(response.bioSignalEvent.ecgJson);
            }
            return response;
        }
        return null;
    },
    GET_ECG_GRAPH_WIDTH: function(datas) {
        // 10초가 916px
        let widthPer = {
            width: 916,
            seconds: 10
        }
        if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
            widthPer = {
                width: 560,
                seconds: 4
            };
        }
        let totalSeconds = datas[datas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS];
        let numPer10 = (totalSeconds / widthPer.seconds).toFixed(1);
        return Math.round(numPer10 * widthPer.width);
    },
    GET_D3_CHART_OPTIONS: function(eventDetail, yAuto = false, scrollHeight = 10) {
        let scrollParentId = `ecg-parent-scroll-svg-${eventDetail.bioSignalEventId}`;
        let chartId = `ecg-parent-${eventDetail.bioSignalEventId}`;
        let childId = `ecg-parent-svg-${eventDetail.bioSignalEventId}`;
        let type = "ECG";
        let datas = eventDetail.ecgJson;
        let baseline = parseFloat(SOCKET_D3.CHART.getBaseline(datas).toFixed(4));
        let minMax = {
            x: [datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS], datas[datas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]],
            y: [baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.min, baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.max]
        };
        if(yAuto === true) {
            let minMaxValue = customD3.getDataMinMax(datas, CUSTOM.CHART.CHART_USE_COLUMN.VALUE, false, [29.999, -100]);
            let term = Math.round((minMaxValue[1] - minMaxValue[0]) * 10000) / 10000; // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
            let scale = Math.round((term / 5) * 10000) / 10000;
            minMax.y[0] = minMaxValue[0] - scale;
            minMax.y[1] = minMaxValue[1] + (scale * 2);
        }
        let duration = datas[datas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] < 10 ? 10 : datas[datas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS];
        let d3Options = {
            type: "line",
            divName: {
                forScrollParent: scrollParentId,
                parent: chartId,
                chart: childId
            },
            size: {
                defaultWidth: 1535,
                width: $(`#${chartId}`).innerWidth(),
                height: $(`#${chartId}`).innerHeight(),
                scrollHeight: scrollHeight
            },
            data: {
                datas: datas,
                info: {
                    x: CUSTOM.CHART.CHART_USE_COLUMN.SECONDS,
                    y: CUSTOM.CHART.CHART_USE_COLUMN.VALUE
                },
                minMax: minMax
            },
            time: {
                duration: duration,
                checkDuration: 10
            }
            // TREND_DATA.COMMON.time.duration = calcDuration < unitHourForSecond * durationHour ? unitHourForSecond * durationHour : calcDuration;
            // // 화면에 표시하는 기본시간(12시간)
            // TREND_DATA.COMMON.time.checkDuration = unitHourForSecond * durationHour;
        };
        return d3Options;
    },
    SYNC_GET_ALARM_LIST: function() {
        let searchAlarmData = {
            'reds': {},
            'yellows': {},
            'fallDetection': {}
        }
        let parsingAlarmData = {};
        let alarmCodeList = [`NO_LEVEL`];
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            wardCode: GBL.ACCOUNT.INFO.hasOwnProperty(`wardSimple`) === true ? GBL.ACCOUNT.INFO.wardSimple.wardCode : null,
            alarmLevelList: null
        }
        let response = custom.request.api(BIO_SIGNAL_API.SELECT_ALARM_LEVEL_LIST, passingParams);
        if (response.result === true && response.bioSignalAlarmLevelList !== null) {
            for (let i = 0; i < response.bioSignalAlarmLevelList.length; i++) {
                if (response.bioSignalAlarmLevelList[i].alarmLevel === RECORDING_CONST.EVENT_TYPE.LEVEL.RED) {
                    searchAlarmData.reds[response.bioSignalAlarmLevelList[i].alarmCode] = response.bioSignalAlarmLevelList[i];
                    alarmCodeList.push(response.bioSignalAlarmLevelList[i].alarmCode);
                    parsingAlarmData[response.bioSignalAlarmLevelList[i].displayName] = response.bioSignalAlarmLevelList[i].alarmCode;
                }
                else if (response.bioSignalAlarmLevelList[i].alarmLevel === RECORDING_CONST.EVENT_TYPE.LEVEL.YELLOW) {
                    searchAlarmData.yellows[response.bioSignalAlarmLevelList[i].alarmCode] = response.bioSignalAlarmLevelList[i];
                    alarmCodeList.push(response.bioSignalAlarmLevelList[i].alarmCode);
                    parsingAlarmData[response.bioSignalAlarmLevelList[i].displayName] = response.bioSignalAlarmLevelList[i].alarmCode;
                }
                else if (response.bioSignalAlarmLevelList[i].alarmLevel === RECORDING_CONST.EVENT_TYPE.LEVEL.FALL_DETECTION) {
                    searchAlarmData.fallDetection[response.bioSignalAlarmLevelList[i].alarmCode] = response.bioSignalAlarmLevelList[i];
                    alarmCodeList.push(response.bioSignalAlarmLevelList[i].alarmCode);
                    parsingAlarmData[response.bioSignalAlarmLevelList[i].displayName] = response.bioSignalAlarmLevelList[i].alarmCode;
                }
            }
        }
        GBL.CONSTANTS.set(`MONITORING.RECORDING.SEARCH_ALARM_DATA`, searchAlarmData, true);
        // 모니터링 > 기록실(검토에서 추가한 수동 부정맥의 코드값이 없어, 할 수 없이 추가함)
        GBL.CONSTANTS.set(`MONITORING.RECORDING.PARSING_ALARM_DATA`, parsingAlarmData, true);
        return alarmCodeList;
    },
    SYNC_GET_ALARM_CATEGORY_LIST: function(ARRHYTHMIA_CONST) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            wardCode: GBL.ACCOUNT.INFO.hasOwnProperty(`wardSimple`) === true ? GBL.ACCOUNT.INFO.wardSimple.wardCode : null,
        }
        const response = custom.request.api(BIO_SIGNAL_API.SELECT_ARRHYTHMIA_CATEGORY_LIST, passingParams);
        if (response.result === true && response.arrhythmiaCategoryList !== null) {
            GBL.CONSTANTS.set(`MONITORING.REVIEW.ARRHYTHMIA_CATEGORY`, response.arrhythmiaCategoryList, true);
            ARRHYTHMIA_CONST.SET(response.arrhythmiaCategoryList);
        }
        return custom.request.api(BIO_SIGNAL_API.SELECT_ARRHYTHMIA_CATEGORY_LIST, passingParams);
    }
}