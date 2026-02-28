`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */



const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MONITORING_MEASUREMENT_CONST} = await import(`/js/custom/constant/monitoring/measurement.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
const selector = {
    yellow: MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.YELLOW,
    red: MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.RED,
    parent: MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.PARENT
}

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SET_SELECTOR: function() {
        if ($(`${MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.YELLOW}`).length <= 0) {
            selector.yellow = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.YELLOW2
            selector.red = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.RED2
            selector.parent = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.PARENT2
        }
        else {
            selector.yellow = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.YELLOW
            selector.red = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.RED
            selector.parent = MONITORING_MEASUREMENT_CONST.SELECTOR.EMERGENCY.PARENT
        }
    },
    CALC_MEASUREMENT_STATUS: function() {
        let measurementCount = 0;
        let _m = GBL.CONSTANTS.get(`MONITORING.allBedDatas`);
        let percent = 0;
        let totalCount = 0;
        if(_m){
            for (let i = 0; i < _m.length; i++) {
                if (_m[i].measurement !== null) {
                    measurementCount = measurementCount + 1;
                }
            }
            percent = Math.round((measurementCount / _m.length) * 100);
            totalCount = _m.length;
        }

        $(`.measurementPercentNumber`).css(`width`, percent);
        $(`.measurementPercentString`).text(`${percent}%`);
        $(`.measurementCount`).text(measurementCount);
        $(`.totalCount`).text(totalCount);
    },
    SET_EMERGENCY_DIV_COUNT: function(measurementCode) {
        /**
         * @type {number}
         * @description 빨강, 주황, 노랑 총 개수, 해당 개수가 > 0 일때 경보 영역이 보이게 처리된다.
         */
        let emergencyCount = 0;
        UTIL.SET_SELECTOR();
        $(`${MONITORING_MEASUREMENT_CONST.SELECTOR.COUNT.ALL} .less-urgency-alarm .count-number`).text($(`${selector.yellow} .thync-measurement-monitor`).length);
        if ($(`${selector.red} .thync-measurement-monitor`).length > 0) {
            emergencyCount = emergencyCount + $(`${selector.red} .thync-measurement-monitor`).length;
        }
        if ($(`${selector.yellow} .thync-measurement-monitor`).length > 0) {
            emergencyCount = emergencyCount + $(`${selector.yellow} .thync-measurement-monitor`).length;
        }
        if (emergencyCount > 0) {
            $(`${selector.parent}`).css(`margin-bottom`, `15px`);
            $(`${selector.parent}`).show();
        }
        else {
            $(`${selector.parent}`).css(`margin-bottom`, `0px`);
            $(`${selector.parent}`).hide();
        }

        if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).view === `bed`) {
            $(`#div${measurementCode}`).parent().parent(`.toggle-list`).find(`.emergency-alarm .count-number`).text($(`${selector.red} .thync-measurement-monitor`).length);
            $(`#div${measurementCode}`).parent().parent(`.toggle-list`).find(`.less-urgency-alarm .count-number`).text($(`${selector.yellow} .thync-measurement-monitor`).length);
        }
    },
    DELETE_EMERGENCY_DIV: function(measurementCode) {
        $(`#red-emergency-div${measurementCode}`).remove();
        $(`#yellow-emergency-div${measurementCode}`).remove();
        UTIL.SET_EMERGENCY_DIV_COUNT(measurementCode);
    },
    CHECK_EMERGENCY: async function(data) {
        const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
        if(data.sickBedList !== null){
            for (let i = 0; i < data.sickBedList.length; i++) {
                // 빨강 경보 확인
                if (data.sickBedList[i].measurement !== null) {
                    let choice = data.sickBedList[i].measurement;
                    // 해제일 경우에는 arrhythmiaCount = 0 이다.
                    // if(choice.emergencyInfo.red.arrhythmiaCount > 0) {
                    //     await Seers.Loader.moduleLoad("emergency", "index", {measurementCode: choice.measurementCode, type: "red", arrhythmiaCount: choice.emergencyInfo.red.arrhythmiaCount, arrhythmiaType: choice.emergencyInfo.red.arrhythmiaType, arrhythmiaStatus: choice.emergencyInfo.red.arrhythmiaStatus, arrhythmiaLevel: choice.emergencyInfo.red.arrhythmiaLevel, arrhythmiaDateTime: choice.emergencyInfo.red.arrhythmiaDateTime});
                    // }
                    await Seers.Loader.moduleLoad("emergency", "index", {measurementCode: choice.measurementCode, type: "red", arrhythmiaCount: choice.emergencyInfo.red.arrhythmiaCount, arrhythmiaType: choice.emergencyInfo.red.arrhythmiaType, arrhythmiaStatus: choice.emergencyInfo.red.arrhythmiaStatus, arrhythmiaLevel: choice.emergencyInfo.red.arrhythmiaLevel, arrhythmiaDateTime: choice.emergencyInfo.red.arrhythmiaDateTime});
                    // 노랑 경보 확인
                    let outOfRangeInfo = {
                        ews: {
                            value: choice.measurementAlarmSetting.nowValue.ews !== `-` ? choice.measurementAlarmSetting.nowValue.ews : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        ca: {
                            value: choice.measurementAlarmSetting.nowValue.ca !== `-` ? choice.measurementAlarmSetting.nowValue.ca : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        resp: {
                            value: choice.measurementAlarmSetting.nowValue.resp !== `-` ? choice.measurementAlarmSetting.nowValue.resp : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        temp: {
                            value: choice.measurementAlarmSetting.nowValue.temp !== `-` ? Number(choice.measurementAlarmSetting.nowValue.temp) : -9,
                            type: choice.measurementAlarmSetting.nowValue.tempDataType,
                        },
                        spo2: {
                            value: choice.measurementAlarmSetting.nowValue.spo2 !== `-` ? choice.measurementAlarmSetting.nowValue.spo2 : -9,
                            type: choice.measurementAlarmSetting.nowValue.spo2DataType,
                        },
                        hr: {
                            value: choice.measurementAlarmSetting.nowValue.hr !== `-` ? choice.measurementAlarmSetting.nowValue.hr : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        pvc: {
                            value: choice.measurementAlarmSetting.nowValue.pvc !== `-` ? choice.measurementAlarmSetting.nowValue.pvc : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        st: {
                            value: choice.measurementAlarmSetting.nowValue.st !== `-` ? choice.measurementAlarmSetting.nowValue.st : -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        nbp: {
                            dia: {
                                value: choice.measurementAlarmSetting.nowValue.nbpDiastolic !== `-` ? choice.measurementAlarmSetting.nowValue.nbpDiastolic : -9,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            },
                            sys: {
                                value: choice.measurementAlarmSetting.nowValue.nbpSystolic !== `-` ? choice.measurementAlarmSetting.nowValue.nbpSystolic : -9,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            },
                            pulse: {
                                value: choice.measurementAlarmSetting.nowValue.nbpPulse !== `-` ? choice.measurementAlarmSetting.nowValue.nbpPulse : -9,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            }
                        },
                        measurementCode: choice.measurementCode,
                        type: "default"
                    }
                    if(outOfRangeInfo !== null && (outOfRangeInfo.ews !== -9 || outOfRangeInfo.resp !== -9 || outOfRangeInfo.temp !== -9 || outOfRangeInfo.spo2 !== -9 || outOfRangeInfo.hr !== -9 || outOfRangeInfo.st !== -9)) {
                        await Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
                    }

                    // 부정맥이 아닐경우 스탠바이인지 확인한다.
                    if(choice.emergencyInfo.red.arrhythmiaCount <= 0) {
                        await MONITORING_MEASUREMENT_UTIL.CHANGE_STAND_BY(choice.measurementCode);
                    }
                }
            }
        }
    },
    SET_EMERGENCY_DIV: async function(emergency, mode = `red`) {
        const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);

        // 의료기기 없음 클래스 제거(있든 없드)
        $(`#div${emergency.measurementCode}`).removeClass(`none-device-alarm no-alarm`);

        UTIL.SET_SELECTOR();
        let clone = null;
        // 전체 병실 보기에서 처리
        if (mode === `red` && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(emergency.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
            if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE && emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.RED && emergency.arrhythmiaCount > 0) {
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.RED) {
                    if ($(`#div${emergency.measurementCode}`).hasClass(`less-urgency-alarm`) === true || $(`#div${emergency.measurementCode}`).hasClass(`yellow-alarm`) === true) {
                        $(`#div${emergency.measurementCode}`).removeClass(`yellow-alarm`);
                        $(`#div${emergency.measurementCode}`).removeClass(`less-urgency-alarm`);
                    }
                }
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
                    if ($(`#div${emergency.measurementCode} .vital-toolBar`).hasClass(`emergency-alarm`) === true) {
                        return;
                    }
                }
                $(`#div${emergency.measurementCode}`).removeClass(`no-alarm vitalize emergency-alarm`);
                $(`#div${emergency.measurementCode}`).addClass(`emergency-alarm`);
                if ($(`#div${emergency.measurementCode} .contents-by-pause`).length > 0) {
                    $(`#div${emergency.measurementCode} .contents-by-alarm`).css(`display`, `flex`);
                    $(`#div${emergency.measurementCode} .contents-by-pause`).hide();
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                }

                if ($(`${selector.red} #red-emergency-div${emergency.measurementCode}`).length > 0) {
                    $(`${selector.red} #red-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                }
                clone = $(`#div${emergency.measurementCode}`).clone();
                // #Current alarm 노랑 경고가 있으면 삭제를 한다.
                if ($(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).length > 0) {
                    $(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).remove();
                }
                if ($(`${selector.red} #red-emergency-div${emergency.measurementCode}`).length <= 0) {
                    clone.attr(`id`, `red-emergency-div${emergency.measurementCode}`);
                    $(`${selector.red}`).prepend(clone);
                }
                else {
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm`).show();
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-pause`).hide();
                    $(`#red-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                    $(`#red-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm`).show();
                    $(`#red-emergency-div${emergency.measurementCode}`).find(`.contents-by-pause`).hide();
                }
            }
            else if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE && emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW && $(`${selector.red} #red-emergency-div${emergency.measurementCode}`).length <= 0) {
                $(`#div${emergency.measurementCode}`).removeClass(`no-alarm vitalize yellow-alarm less-urgency-alarm`);
                if ($(`#div${emergency.measurementCode} .contents-by-pause`).length > 0) {
                    $(`#div${emergency.measurementCode} .contents-by-alarm`).css(`display`, `flex`);
                    $(`#div${emergency.measurementCode} .contents-by-pause`).hide();
                }
                $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                    $(`#div${emergency.measurementCode}`).addClass(`yellow-alarm`);
                }
                else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                    $(`#div${emergency.measurementCode}`).addClass(`less-urgency-alarm`);
                }
                clone = $(`#div${emergency.measurementCode}`).clone();
                if ($(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).length <= 0) {
                    clone.attr(`id`, `yellow-emergency-div${emergency.measurementCode}`);
                    $(`${selector.yellow}`).prepend(clone);
                }
                else {
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-alarm`).show();
                    $(`#div${emergency.measurementCode}`).find(`.contents-by-pause`).hide();
                    $(`#yellow-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm .alarm-text`).text(emergency.arrhythmiaType);
                    $(`#yellow-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm`).show();
                    $(`#yellow-emergency-div${emergency.measurementCode}`).find(`.contents-by-pause`).hide();
                }
            }
            else if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END) {
                // 기존 부정맥 경고를 모두 제거
                UTIL.DELETE_EMERGENCY_DIV(emergency.measurementCode);
                await UTIL.SET_EMERGENCY_HIDE(emergency.measurementCode);
                DEVICE_CONNECT_UTIL.RUN(emergency.measurementCode);
            }
        }
        if (mode === `yellow`) {
            // 상태값으로 처리(경보 발생)
            if (emergency.yellow === true && $(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).length <= 0 && $(`${selector.red} #red-emergency-div${emergency.measurementCode}`).length <= 0) {
                $(`#div${emergency.measurementCode}`).removeClass(`no-alarm vitalize`);
                if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                    $(`#div${emergency.measurementCode}`).addClass(`yellow-alarm`);
                }
                else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                    $(`#div${emergency.measurementCode}`).addClass(`less-urgency-alarm`);
                }

                clone = $(`#div${emergency.measurementCode}`).clone();
                clone.attr(`id`, `yellow-emergency-div${emergency.measurementCode}`);
                // clone.removeClass(`no-alarm`);
                // clone.removeClass(`vitalize`);
                // if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                //     clone.addClass(`yellow-alarm`);
                // }
                // else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                //     clone.addClass(`less-urgency-alarm`);
                // }
                $(`${selector.yellow}`).prepend(clone);
            }
            else if (emergency.yellow === false) {
                if ($(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).length > 0) {
                    if ($(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).find(`.contents-by-alarm`).is(':visible') === false) {
                        $(`${selector.yellow} #yellow-emergency-div${emergency.measurementCode}`).remove();
                    }
                }
                if ($(`#div${emergency.measurementCode}`).length > 0) {
                    $(`#div${emergency.measurementCode}`).addClass(`no-alarm vitalize`);
                }
            }
        }
        UTIL.SET_EMERGENCY_DIV_COUNT(emergency.measurementCode);

        // 기존이벤트모두 삭제, 환자등록, 바이탈로 이동
        MONITORING_INDEX_EVENT.DELETE_EVENT();
        MONITORING_INDEX_EVENT.PATIENT_ADD();
        MONITORING_INDEX_EVENT.MOVE_VITAL();
    },
    SET_EMERGENCY_VIEW: async function(emergency, mode = `red`) {
        // 의료기기 없음 클래스 제거(있든 없드)
        $(`#div${emergency.measurementCode}`).removeClass(`none-device-alarm no-alarm`);
        // 전체 병실 보기에서 처리
        if (mode === `red`) {
            const {EVENT: MONITORING_EMERGENCY_EVENT} = await import(`/js/custom/constant/event/monitoring/emergency.js${ver_string}`);
            let alarmClass = `emergency-alarm`;
            if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
                alarmClass = `less-urgency-alarm`;
            }
            if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE && emergency.arrhythmiaCount > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(emergency.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.RED) {
                    if ($(`#div${emergency.measurementCode} .vital-toolBar`).hasClass(`less-urgency-alarm`) === true) {
                        $(`#div${emergency.measurementCode} .vital-toolBar`).removeClass(`less-urgency-alarm`);
                    }
                }
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
                    if ($(`#div${emergency.measurementCode} .vital-toolBar`).hasClass(`emergency-alarm`) === true) {
                        return;
                    }
                }
                $(`#div${emergency.measurementCode} .vital-toolBar`).removeClass(alarmClass);
                $(`#div${emergency.measurementCode} .vital-toolBar`).addClass(alarmClass);
                $(`#div${emergency.measurementCode} .vital-toolBar .alarm-text`).text(emergency.arrhythmiaType);
                $(`#div${emergency.measurementCode} .vital-toolBar .time-status .arrhythmia-time-status`).text(emergency.arrhythmiaDateTime);
                $(`#div${emergency.measurementCode} .vital-toolBar .time-status .button-alarm-check`).attr(`data-arrhythmia-time`, emergency.arrhythmiaDateTime);
                $(`#div${emergency.measurementCode} .vital-toolBar .time-status .arrhythmia-time-status-div`).show();
                $(`#div${emergency.measurementCode} .vital-toolBar .time-status .button-alarm-check`).show();
                $(`#div${emergency.measurementCode} .vital-toolBar .time-status`).show();
                MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF();
                MONITORING_EMERGENCY_EVENT.BUTTON_FOR_ALARM_CHECK();
            }
            else if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END) {
                // 부정맥이 발생했다는것은 심전도를 달고 있어, 장비가 없지는 않겠지만, 그래도 넣어둔다.
                await UTIL.SET_EMERGENCY_HIDE(emergency.measurementCode);
                DEVICE_CONNECT_UTIL.RUN(emergency.measurementCode);
            }
        }
    },
    SET_EMERGENCY_DASHBOARD: async function(emergency, mode = `red`) {
        // 전체 병실 보기에서 처리
        if (mode === `red`) {
            const {EVENT: MONITORING_EMERGENCY_EVENT} = await import(`/js/custom/constant/event/monitoring/emergency.js${ver_string}`);
            let alarmClass = `emergency-alarm`;
            if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
                alarmClass = `less-urgency-alarm`;
            }
            if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE && emergency.arrhythmiaCount > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(emergency.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                if ($(`#div${emergency.measurementCode} .contents-by-pause`).length > 0) {
                    $(`#div${emergency.measurementCode} .contents-by-alarm`).css(`display`, `flex`);
                    $(`#div${emergency.measurementCode} .contents-by-pause`).hide();
                }
                $(`#div${emergency.measurementCode} .patient-detail-monitoring .button-emergency`).css(`display`, `flex`);
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.RED) {
                    if ($(`#div${emergency.measurementCode} .thync-measurement-info`).hasClass(`less-urgency-alarm`) === true) {
                        $(`#div${emergency.measurementCode} .thync-measurement-info`).removeClass(`less-urgency-alarm`);
                    }
                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === emergency.measurementCode) {
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).hasClass(`less-urgency-alarm`) === true) {
                            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).removeClass(`less-urgency-alarm`);
                        }
                    }
                }
                if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
                    if ($(`#div${emergency.measurementCode} .thync-measurement-info`).hasClass(`emergency-alarm`) === true) {
                        return;
                    }
                }
                $(`#div${emergency.measurementCode}`).removeClass(`alarm-on`);
                $(`#div${emergency.measurementCode} .thync-measurement-info`).removeClass(`alarm ${alarmClass}`);
                $(`#div${emergency.measurementCode} .thync-measurement-info`).addClass(`alarm ${alarmClass}`);
                $(`#div${emergency.measurementCode}`).addClass(`alarm-on`);
                $(`#div${emergency.measurementCode} .thync-measurement-info .emergency-text .alarm-text`).text(emergency.arrhythmiaType);
                // if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length <= 0) {
                //     $(`#div${emergency.measurementCode} .thync-measurement-info .time-status .arrhythmia-time-status`).text(emergency.arrhythmiaDateTime);
                //     $(`#div${emergency.measurementCode} .thync-measurement-info .time-status .arrhythmia-time-status-div`).show();
                // }

                MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF(`.patient-detail-monitoring .button-emergency`, emergency.measurementCode);

                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === emergency.measurementCode) {
                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).length > 0) {
                        $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-alarm`).css(`display`, `flex`);
                        $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).hide();
                    }
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).removeClass(`alarm-on`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).removeClass(`alarm ${alarmClass}`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).addClass(`alarm ${alarmClass}`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).addClass(`alarm-on`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .alarm-text`).text(emergency.arrhythmiaType);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .arrhythmia-time-status`).text(emergency.arrhythmiaDateTime);
                    // $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .time-status .arrhythmia-time-status-div`).show();

                    MONITORING_EMERGENCY_EVENT.BUTTON_FOR_EMERGENCY_OFF(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .button-emergency`, emergency.measurementCode);
                }
                BEEP_MULTI_UTIL.PLAY_RED();
            }
            else if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END) {
                // 기존 부정맥 경고를 모두 제거
                await UTIL.SET_EMERGENCY_HIDE(emergency.measurementCode);
                DEVICE_CONNECT_UTIL.RUN(emergency.measurementCode);
                // BEEP_MULTI_UTIL.STOP_RED();
            }
        }
    },
    SET_EMERGENCY_DASHBOARD_ALARM: async function(emergency, mode = `red`) {
        if (mode === `red`) {
            const html = await import(`/template/${GBL.DESIGN.THEME}/content/alarm-monitoring.js${ver_string}`);
            const _runDeactivate = async function() {
                // 기존 부정맥 경고를 모두 제거
                await UTIL.SET_EMERGENCY_HIDE(emergency.measurementCode);
                // 상단에 추가한 div 제거
                $(`#emergency-div${emergency.measurementCode}`).remove();
            }
            let alarmClass = `emergency-alarm`;
            if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.RED) {
                if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE && emergency.arrhythmiaCount > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(emergency.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                    if ($(`#div${emergency.measurementCode} .contents-by-pause`).length > 0) {
                        $(`#div${emergency.measurementCode} .contents-by-alarm`).css(`display`, `flex`);
                        $(`#div${emergency.measurementCode} .contents-by-pause`).hide();
                    }

                    $(`#div${emergency.measurementCode} .thync-measurement-info`).removeClass(`alarm ${alarmClass}`);
                    $(`#div${emergency.measurementCode} .thync-measurement-info`).addClass(`alarm ${alarmClass}`);
                    $(`#div${emergency.measurementCode}`).addClass(`alarm-on`);
                    $(`#div${emergency.measurementCode} .thync-measurement-info .emergency-text .alarm-text`).text(emergency.arrhythmiaType);

                    // 기존에 있던거 지우고, 새로 추가(알람이 바뀌면 최신것으로 간주)
                    // 상단에 div 추가
                    const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${emergency.measurementCode}`);
                    measurement.emergency = emergency;
                    if ($(`#emergency-div${emergency.measurementCode}`).length > 0) {
                        $(`#emergency-div${emergency.measurementCode} .right .bottom .name`).text(emergency.arrhythmiaType);
                    }
                    else {
                        etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`), html.dataTable, {measurement: measurement}, true, null, `prepend`);

                        // 알람 끄기 설정
                        CUSTOM.EVENT.HTML.push(`#emergency-div${emergency.measurementCode}`);
                        $(`#emergency-div${emergency.measurementCode}`).off(`click`).click(function (e) {
                            etc.stopBubbling(e);
                            const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${$(this).attr(`data-measurement-code`)}`);
                            SOCKET_MEASUREMENT_UTIL.RUN_UPDATE_RESPONSE(SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END, _m);
                        });
                    }
                    BEEP_MULTI_UTIL.PLAY_RED();
                }
                else if (emergency.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END) {
                    await _runDeactivate();
                }
            }
            // 응급 부정맥이 아니면, 표시를 하지 않게 처리
            // 기존 응급부정맥 정보를 날려버린다.
            // else if (emergency.arrhythmiaLevel === SOCKET_MEASUREMENT_CONST.RESPOND.LEVEL.YELLOW) {
            //     await _runDeactivate();
            // }
            // 수량 표시
            UTIL.SET_EMERGENCY_DASHBOARD_ALARM_FOR_CHANGE_COUNT();
        }
    },
    SET_EMERGENCY_DASHBOARD_ALARM_FOR_CHANGE_COUNT: async function() {
        const emergencyCount = $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container .alarm-data`).length;
        $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).find(`.alarm-data .left .count`).text(emergencyCount);
        $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).removeClass(`alarm-none alarm-exist`);
        if (emergencyCount > 0) {
            $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).addClass(`alarm-exist`);
        }
        else {
            $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).addClass(`alarm-none`);
        }
    },
    SET_EMERGENCY_HIDE: async function(measurementCode) {
        const {CONST: DASHBOARD_CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
        const _d = await DASHBOARD_CONST.UTIL.SYNC_GET_DISPLAY_INFO(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`));

        // 목록(대시보드 > 목록 포함)
        $(`#div${measurementCode}`).removeClass(`emergency-alarm less-urgency-alarm`);
        $(`#div${measurementCode}`).find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
        $(`#div${measurementCode}`).find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
        if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
            $(`#div${measurementCode} .contents-by-alarm`).hide();
            $(`#div${measurementCode} .contents-by-pause`).css(`display`, `flex`);
        }

        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                $(`#div${measurementCode}`).addClass(`no-alarm`);
            }
            else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                $(`#div${measurementCode}`).addClass(`vitalize`);
            }
        }
        // 상세보기에서
        $(`#div${measurementCode} .vital-toolBar`).removeClass(`emergency-alarm less-urgency-alarm`);
        $(`#div${measurementCode} .vital-toolBar .alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
        $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status`).text(`-`);
        $(`#div${measurementCode} .vital-toolBar .time-status`).hide();
        $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status-div`).hide();

        // 대시보드 > 상세보기 시 작은 목록으로 변경될때의 측정(집중보기시 monitoring 글자가 작은 목록에서는 보이면 안된다.)
        $(`#div${measurementCode}`).removeClass(`alarm-on`);
        $(`#div${measurementCode} .thync-measurement-info`).removeClass(`alarm emergency-alarm less-urgency-alarm`);
        $(`#div${measurementCode} .thync-measurement-info .emergency-text .alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
        $(`#div${measurementCode} .thync-measurement-info .patient-detail-bed`).css(`height`, `31px`);
        $(`#div${measurementCode} .thync-measurement-info .button-emergency`).hide();
        $(`#div${measurementCode} .thync-measurement-info .time-status .arrhythmia-time-status`).text(`-`);
        $(`#div${measurementCode} .thync-measurement-info .time-status .arrhythmia-time-status-div`).hide();

        // 대시보드 > 상세보기 > 하단 집중보기
        if (measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).removeClass(`alarm emergency-alarm less-urgency-alarm`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .arrhythmia-time-status`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .arrhythmia-time-status-div`).hide();

            // layout-30, layout-24 에서는 작은 목록에서 monitoring 영역이 안보이게
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                if (_d.displayInfo.monitorLayout.monitorLayoutName === DASHBOARD_CONST.LAYOUT.CODE.LAYOUT_30 || _d.displayInfo.monitorLayout.monitorLayoutName === DASHBOARD_CONST.LAYOUT.CODE.LAYOUT_24) {
                    if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                        $(`#div${measurementCode} .contents-by-pause`).hide();
                    }
                }
            }
        }
    },
    SET_ALARM: function(choiceObj, value) {
        choiceObj.removeClass(`off`);
        if (value === 0) {
            choiceObj.addClass(`off`);
        }
        if(choiceObj.hasClass("st-top-cont")){
            choiceObj.removeClass(`off`);
            choiceObj.siblings(`.alarm-tit`).addClass(`off`);
            if (value === 0) {
                choiceObj.addClass(`off`);
                choiceObj.siblings(`.alarm-tit`).removeClass(`off`);
            }
        }
    },
    CHECK_ALARM: function(data) {
        for (let i = 0; i < data.sickBedList.length; i++) {
            // 빨강 경보 확인
            if (data.sickBedList[i].measurement !== null) {
                let choice = data.sickBedList[i].measurement;
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .btn-alarm[data-column='hr']`), choice.measurementAlarmSetting.hrAlertAlarm);
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .btn-alarm[data-column='ews']`), choice.measurementAlarmSetting.ewsAlertAlarm);
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .btn-alarm[data-column='spo2']`), choice.measurementAlarmSetting.spo2AlertAlarm);
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .btn-alarm[data-column='resp']`), choice.measurementAlarmSetting.respAlertAlarm);
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .btn-alarm[data-column='temp']`), choice.measurementAlarmSetting.tempAlertAlarm);
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .st-top-cont`), choice.measurementAlarmSetting.stAlertAlarm);
            }
        }
    },
    CHECK_SCALE_AUTO: async function(data) {
        for (let i = 0; i < data.sickBedList.length; i++) {
            // 빨강 경보 확인
            if (data.sickBedList[i].measurement !== null) {
                let choice = data.sickBedList[i].measurement;
                $(`#div${choice.measurementCode} .vital-toolBar .scale-button`).removeClass(`off`);
                if (choice.measurementAlarmSetting.scale === SOCKET_MEASUREMENT_CONST.ECG.CHART.SCALE.NORMAL) {
                    $(`#div${choice.measurementCode} .vital-toolBar .scale-button`).addClass(`off`);
                }
            }
        }
    },
    GET_ALL_MONITORING_MEASUREMENT: async function(wardCode = null, addParams = null) {
        const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
        let formData = etc.formParser("searchForm");
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            search: formData.search,
            wardCode: formData.wardCode,
            sickRoomCode: formData.sickRoomCode,
            measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            patientStatusList: null,
            includeAlarmSetting: true,
            includeAlarmClearStatus: true,
            includeDeviceStatus: true,
            measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
            includeLastBioData: true,
            includeOtherLead: true
        }
        if(wardCode !== null){
            passingParams.wardCode = wardCode;
            if(wardCode === "init"){
                passingParams.wardCode = null;
            }
        }
        else if(custom.etc.isNurse(USER_CONST) === true) {
            passingParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }
        if (addParams !== null) {
            for (let key in addParams) {
                passingParams[key] = addParams[key];
            }
        }
        return custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_LIST, passingParams);
    },
    CHANGE_MEASUREMENT_DASHBOARD: async function(measurementCode) {
        let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        // 관련된 처리를 모두 한다.
        // 스탠바이 처리
        $(`#div${measurementCode}`).removeClass(`standby`);
        $(`#div${measurementCode} .btn-standby`).attr(`data-responding-status`, _t.respondingStatus);
        $(`#div${measurementCode} .btn-standby`).removeClass(`selected`);
        $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).attr(`data-responding-status`, _t.respondingStatus);
        $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).removeClass(`selected`);

        // 챠트 다시 생성
        let type = `ECG`;
        SOCKET_D3.CHART.setInitD3ChartForNew(measurementCode, type, "line");
        if ($(`#vital #chart-${type.toLowerCase()}`).length > 0) {
            SOCKET_D3.CHART.setInitD3ChartForNew(measurementCode, type, "line", true);
        }

        // 측정 값 세팅
        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_VALUE(measurementCode, SOCKET_MEASUREMENT_CONST);
        if (SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === true) {
            $(`#div${measurementCode}`).addClass(`standby`);
            $(`#div${measurementCode} .btn-standby`).addClass(`selected`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).addClass(`selected`);

            // 측정 초기화(챠트안보이게, 값 `-` 표시)
            SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_INIT(measurementCode, SOCKET_MEASUREMENT_CONST);
        }

        // 장치 연결 처리

    },
    CHANGE_STAND_BY: async function(measurementCode) {
        let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        $(`#div${measurementCode} .btn-standby`).attr(`data-responding-status`, _t.respondingStatus);
        if (measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).attr(`data-responding-status`, _t.respondingStatus);
        }

        // 측정 값 세팅
        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_VALUE(measurementCode);
        if (SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === true) {
            // $(`#div${measurementCode}`) 이 객체는 모니터링 > 목록/상세보기, 대시보드 > 목록에 공통으로 쓰인다.
            $(`#div${measurementCode}`).addClass(`standby standby-alarm`);
            $(`#div${measurementCode}`).removeClass(`no-alarm none-device-alarm`);
            $(`#div${measurementCode} .btn-standby`).addClass(`selected`);
            if (measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).addClass(`selected`);
            }

            // 기존 부정맥 경고를 모두 제거
            await UTIL.SET_EMERGENCY_HIDE(measurementCode);

            // 측정 초기화(챠트안보이게, 값 `-` 표시)
            SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_INIT(measurementCode, SOCKET_MEASUREMENT_CONST);
            // 모니터링 > 상세보기용
            $(`#div${measurementCode}`).find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY]);
            // 모니터링 > 목록
            $(`#div${measurementCode}`).find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY]);

            // 대시보드 상세보기가 있을 경우
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).length > 0) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).addClass(`selected`);
                }
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .alarm-text`).length > 0) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).addClass(`standby-alarm`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).removeClass(`no-alarm none-device-alarm`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY]);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY]);
                }
            }
        }
        else {
            // 관련된 처리를 모두 한다.
            // 스탠바이 처리
            $(`#div${measurementCode}`).removeClass(`standby standby-alarm`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).removeClass(`standby standby-alarm`);
            if ($(`#div${measurementCode}`).hasClass(`none-device-alarm`) === false) {
                $(`#div${measurementCode}`).addClass(`no-alarm`);
                $(`#div${measurementCode}`).find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
                $(`#div${measurementCode}`).find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
            }
            $(`#div${measurementCode} .btn-standby`).removeClass(`selected`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .btn-standby`).removeClass(`selected`);

            // 챠트 다시 생성
            // 데이타를 수신하고 없을때는 챠트를 다시 그린다. 이 부분이 필요없다.
            // const type = `ECG`;
            // const objectName = `chartObject`;
            // const objectNameForClone = `chartObjectForFocus`;
            // if (CUSTOM.CHART.CONFIG[type][objectName].hasOwnProperty(measurementCode) === true && $(`#div${measurementCode} #chart-${type.toLowerCase()}`).length > 0) {
            //     console.log("123234455::::SOCKET_D3.CHART.setInitD3ChartForNew");
            //     // SOCKET_D3.CHART.setInitD3ChartForNew(measurementCode, type, "line");
            // }
            // if (CUSTOM.CHART.CONFIG[type][objectNameForClone].hasOwnProperty(measurementCode) === true && $(`#vital #chart-${type.toLowerCase()}`).length > 0) {
            //     console.log("123234455::::SOCKET_D3.CHART.setInitD3ChartForNew222222");
            //     // SOCKET_D3.CHART.setInitD3ChartForNew(measurementCode, type, "line", true);
            // }
        }
    },
    // GET_HISTORY_MEASUREMENT: function() {
    //     const _l = GBL.CONSTANTS.get(`LANGUAGE`);
    //     let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
    //     let choiceMeasurement = null;
    //     const historyMeasurements = new Object();
    //     const _p = {
    //         startDateTime: new Date().add(-365).day().toString('yyyy-MM-dd 00:00:00'),
    //         endDateTime: new Date().toString('yyyy-MM-dd 23:59:59'),
    //         measurementType: MEASUREMENT_CONST.TYPE.MONITORING,
    //         measurementStatusList: [MEASUREMENT_CONST.STATUS.CODE.WAITING, MEASUREMENT_CONST.STATUS.CODE.RECODING_START, MEASUREMENT_CONST.STATUS.CODE.RECODING_END, MEASUREMENT_CONST.STATUS.CODE.COMPLETED],
    //         search: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode,
    //         "pageNumber" : 1,
    //         "count" : 999,
    //         "orderType": 1 // 0: 병상/병실/측정생성시간정렬(Default), 1: 측정 종료 시간 내림차순
    //     }
    //     const _r =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST_PAGE(_p);
    //     if (_r.result === true) {
    //         if (_r.measurementInfoSimpleList.length > 0) {
    //             for (let i = 0; i < _r.measurementInfoSimpleList.length; i++) {
    //                 if (_r.measurementInfoSimpleList[i].measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.RECODING_END && _r.measurementInfoSimpleList[i].measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
    //                     _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(`2099-12-31 23:59:59`).getTime();
    //                     _r.measurementInfoSimpleList[i].parsingEndDateTime = `${_l.MONITORING_REVIEW.WORD.PRESENT}`;
    //                 }
    //                 else {
    //                     _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(_r.measurementInfoSimpleList[i].endDateTime).getTime();
    //                     _r.measurementInfoSimpleList[i].parsingEndDateTime = _r.measurementInfoSimpleList[i].endDateTime;
    //                 }
    //                 if ( _r.measurementInfoSimpleList[i].measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
    //                     choiceMeasurement = _r.measurementInfoSimpleList[i]
    //                 }
    //                 historyMeasurements[_r.measurementInfoSimpleList[i].parsingEndDateTimeKey] = _r.measurementInfoSimpleList[i];
    //             }
    //         }
    //     }
    //     return [historyMeasurements, choiceMeasurement];
    // },
    GET_HISTORY_MEASUREMENT: function() {
        const _l = GBL.CONSTANTS.get(`LANGUAGE`);
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        let choiceMeasurement = null;
        const historyMeasurements = new Object();
        let sftpSetting = false;

        // 현재 측정중인 데이타가 있는지 확인(현재 측정이 가장 최근에 등록한 것으로 가정)
        let _p = {
            startDateTime: new Date().add(-365).day().toString('yyyy-MM-dd 00:00:00'),
            endDateTime: new Date().toString('yyyy-MM-dd 23:59:59'),
            measurementType: MEASUREMENT_CONST.TYPE.MONITORING,
            measurementStatusList: [MEASUREMENT_CONST.STATUS.CODE.WAITING, MEASUREMENT_CONST.STATUS.CODE.RECODING_START],
            search: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode,
            "pageNumber" : 1,
            "count" : 999,
            "orderType": 1 // 0: 병상/병실/측정생성시간정렬(Default), 1: 측정 종료 시간 내림차순
        }
        let _r =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST_PAGE(_p);
        if (_r.result === true) {
            sftpSetting = _r.sftpSetting;
            if (_r.measurementInfoSimpleList !== null && _r.measurementInfoSimpleList.length > 0) {
                for (let i = 0; i < _r.measurementInfoSimpleList.length; i++) {
                    _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(`2099-12-31 23:59:59`).getTime();
                    _r.measurementInfoSimpleList[i].parsingEndDateTime = `${_l.MONITORING_REVIEW.WORD.PRESENT}`;
                    choiceMeasurement = _r.measurementInfoSimpleList[i];
                    historyMeasurements[_r.measurementInfoSimpleList[i].parsingEndDateTimeKey] = _r.measurementInfoSimpleList[i];
                }
            }
        }

        // 측정이력에서 검색(측정이력 조회 기간과 일치시키기)
        _p = {
            "completedStartDateTime" : `${new Date().addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.VIEW * -1).toString(`yyyy-MM-dd`)} 00:00:00`,
            "completedEndDateTime" : `${new Date().toString(`yyyy-MM-dd`)} 23:59:59`,
            measurementType: MEASUREMENT_CONST.TYPE.MONITORING,
            measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED],
            search: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode,
            "pageNumber" : 1,
            "count" : 999,
            "orderType": 1 // 0: 병상/병실/측정생성시간정렬(Default), 1: 측정 종료 시간 내림차순
        }
        _r =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST_PAGE(_p);
        if (_r.result === true) {
            sftpSetting = _r.sftpSetting;
            if (_r.measurementInfoSimpleList !== null && _r.measurementInfoSimpleList.length > 0) {
                for (let i = 0; i < _r.measurementInfoSimpleList.length; i++) {
                    _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(_r.measurementInfoSimpleList[i].endDateTime).getTime();
                    _r.measurementInfoSimpleList[i].parsingEndDateTime = _r.measurementInfoSimpleList[i].endDateTime;
                    if ( _r.measurementInfoSimpleList[i].measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
                        choiceMeasurement = _r.measurementInfoSimpleList[i]
                    }
                    historyMeasurements[_r.measurementInfoSimpleList[i].parsingEndDateTimeKey] = _r.measurementInfoSimpleList[i];
                }
            }
        }
        return [historyMeasurements, choiceMeasurement, sftpSetting];
    }
}