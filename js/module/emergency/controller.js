"use strict";

const {CONST: EMERGENCY_CONST} = await import(`/js/module/emergency/constant.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MONITORING_MEASUREMENT_CONST} = await import(`/js/custom/constant/monitoring/measurement.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
const promise = async () => {
    const ignoreAuthAction = ["index"];
    const index = async function(emergency = null) {
        let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${emergency.measurementCode}`);
        if(emergency.measurementCode != null) {
            if(emergency.type.indexOf("red") !== -1) {
                _t.emergencyInfo.red = {
                    arrhythmiaCount: emergency.arrhythmiaCount,
                    arrhythmiaType: emergency.arrhythmiaType,
                    arrhythmiaStatus: emergency.arrhythmiaStatus,
                    arrhythmiaLevel: emergency.arrhythmiaLevel,
                    arrhythmiaDateTime: emergency.arrhythmiaDateTime
                }
                // 경보 처리
                if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE(emergency.measurementCode) === false) {
                    await EMERGENCY_CONST.UTIL.SET_EMERGENCY(emergency);
                }
            }
            else if(emergency.type.indexOf("blue") !== -1) {
                const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
                const __process = function(objectMeasurement) {
                    let className = DEVICE_CONST.DESIGN_STATUS[type]['lead-off'];
                    objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).removeClass(DEVICE_CONST.DESIGN_STATUS[type].on).removeClass(DEVICE_CONST.DESIGN_STATUS[type].off).removeClass(DEVICE_CONST.DESIGN_STATUS[type]['low-battery']).removeClass(DEVICE_CONST.DESIGN_STATUS[type]['lead-off']).removeClass(DEVICE_CONST.DESIGN_STATUS[type]['disconnect']);
                    if(mode === `off`) {
                        objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).addClass(DEVICE_CONST.DESIGN_STATUS[type]['lead-off']);
                    }
                    else if (mode === `disconnect`) {
                        objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).addClass(DEVICE_CONST.DESIGN_STATUS[type]['disconnect']);
                    }
                    else {
                        className = DEVICE_CONST.DESIGN_STATUS[type]['on'];
                        objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).addClass(DEVICE_CONST.DESIGN_STATUS[type]['on']);
                    }
                    _t.deviceClass[type] = className;
                }

                let type = `ECG`;
                let mode = `yes`;
                if(emergency.status === CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF) {
                    mode = `off`;
                }
                else if(emergency.status === CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED) {
                    mode = `disconnect`;
                }
                if (CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE === emergency.deviceType) {
                    type = `TEMP`;
                }
                else if (CUSTOM.DEVICE.TYPE.CODE.SPO2 === emergency.deviceType) {
                    type = `SPO2`;
                }
                let objectMeasurement = $(`#div${emergency.measurementCode}`);
                if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                    objectMeasurement = $(`.thync-measurement-monitor-for-header`);
                }
                __process(objectMeasurement);
                // 집중보기 실행시
                if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0) {
                        __process($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`));
                    }
                }
            }
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${emergency.measurementCode}`, _t, true);
    };

    const warning = async function(info = null) {
        // 어쩔수 없이 아산 데모 코드 넣는것으로.(향후 필요 없을경우 제거), # 아산, 아산데모, 아산 데모
        // 독립적으로 코드 넣기가 어려움
        const _validAddEvent = function(measurementCode, type = `hr`) {
            const _checkObject = $(`#div${measurementCode} .warning-${type}`);
            const _run = async function() {
                const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
                const _checkTerm = 9; //seconds
                if (String.isNullOrWhitespace(_checkObject.attr(`data-warning-time`)) === true || new Date(_checkObject.attr(`data-warning-time`)) < new Date()) {
                    // 해당 알람 종료하고, 시간세팅
                    _checkObject.attr(`data-warning-time`, new Date().addSeconds(_checkTerm).toString('yyyy-MM-dd HH:mm:ss'));
                    _checkObject.removeClass(`warning`);
                    console.log("measurementCode, type:::", measurementCode, type, new Date().addSeconds(_checkTerm).toString('yyyy-MM-dd HH:mm:ss'));

                    // 최종 모든 알람이 없을경우 소리 중지
                    if (BEEP_MULTI_UTIL.EXIST_FALL_BED_ALARM() === false && BEEP_MULTI_UTIL.EXIST_BLUE_ALARM() === false && BEEP_MULTI_UTIL.EXIST_YELLOW_ALARM(measurementCode) === false && BEEP_MULTI_UTIL.EXIST_EMERGENCY_ALARM() === false) {
                        BEEP_MULTI_UTIL.BEEP.IS_PLAY = false;
                        // 인터벌 중지
                        clearInterval(BEEP_MULTI_UTIL.BEEP.OBJ.PLAY_INTERVAL);
                        BEEP_MULTI_UTIL.BEEP.OBJ.PLAY_INTERVAL = null;
                        BEEP_MULTI_UTIL.BEEP.PLAY_TYPE = null;
                        try {
                            BEEP_MULTI_UTIL.BEEP.OBJ.AUDIO.pause(); // stop() 이 아니였다고 ??
                            BEEP_MULTI_UTIL.BEEP.OBJ.AUDIO.currentTime = 0;  // 재생 위치를 처음으로 되돌림 (사실상 stop)
                        } catch (e) {
                            console.log("e:::", e);
                        }
                    }
                }
            }

            _checkObject.css(`cursor`, `pointer`).off(`click`).click(function (e) {
                etc.stopBubbling(e);
                _run();
            });
        };
        const _validDeleteEvent = function(measurementCode, type = `hr`) {
            const _checkObject = $(`#div${measurementCode} .warning-${type}`);
            _checkObject.css(`cursor`, `default`).off(`click`);
        };
        /////////////////////////////////////////////////////////////////////////////////////////////////////////////
        let _isWaring = function(type = "simple", mode = "hr", data = null, subMode = null) {
            let max = 0;
            let min = 0;
            let alarm = 0;
            let checkValue = 0;
            let checkDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
            let result = false;
            if(data !== null) {
                if(mode === "hr") {
                    max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.heartRateMax;
                    min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.heartRateMin;
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.hrAlertAlarm;
                    checkValue = info.data.hr.value;
                }
                else if(mode === "resp") {
                    max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.respMax;
                    min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.respMin;
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.respAlertAlarm;
                    checkValue = info.data.resp.value;
                }
                else if(mode === "temp") {
                    max = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.tempMax;
                    min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.tempMin;
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.tempAlertAlarm;
                    checkValue = info.data.temp.value;
                    checkDataType = info.data.temp.type;
                }
                else if(mode === "ews") {
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.ewsAlertAlarm;
                    checkValue = info.data.ews.value;
                    if (2 < checkValue && alarm === 1) {
                        result = true;
                        // return true;
                    }
                }
                else if(mode === "ca") {
                    // alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.ewsAlertAlarm;
                    checkValue = info.data.ca.value;
                    if (4 < checkValue) {
                        result = true;
                        // return true;
                    }
                }
                else if(mode === "spo2") {
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.spo2AlertAlarm;
                    min = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.spo2Min;
                    checkValue = info.data.spo2.value;
                    checkDataType = info.data.spo2.type;
                    if (min > checkValue && alarm === 1 && checkDataType === BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH) {
                        result = true;
                        // return true;
                    }
                }
                else if(mode === "st") {
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.stAlertAlarm;
                    checkValue = info.data.st.value;
                }
                else if(mode === "nbp") {
                    max = {
                        dia: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.diaMax,
                        sys: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.sysMax,
                        pulse: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.pulseMax
                    };
                    min = {
                        dia: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.diaMin,
                        sys: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.sysMin,
                        pulse: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.pulseMin
                    };
                    alarm = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${data.measurementCode}`).measurementAlarmSetting.bpAlertAlarm;
                    checkValue = {
                        dia: info.data.nbp.dia.value,
                        sys: info.data.nbp.sys.value,
                        pulse: info.data.nbp.pulse.value,
                    };
                }
                // else {
                //     if(checkValue > 0) {
                //         if ((min > checkValue || max < checkValue) && alarm === 1) {
                //             return true;
                //         }
                //     }
                // }
                if(((mode === `nbp` && (checkValue.dia > -1 && checkValue.sys > -1 && checkValue.pulse > -1)) || (mode !== `nbp` && checkValue > 0)) && (mode !== "ews" && mode !== "spo2" && mode !== "ca")) {
                    if (alarm === 1 && checkDataType === BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH) {
                        if (mode !== `nbp` && subMode === null && (min > checkValue || max < checkValue)) {
                            result = true;
                            // return true;
                        }
                        else if (mode !== `nbp` && subMode === `min` && min > checkValue) {
                            result = true;
                            // return true;
                        }
                        else if (mode !== `nbp` && subMode === `max` && max < checkValue) {
                            result = true;
                            // return true;
                        }
                        else if (mode === `nbp` && subMode === null && ((min.dia > checkValue.dia || max.dia < checkValue.dia) || (min.sys > checkValue.sys || max.sys < checkValue.sys) || (min.pulse > checkValue.pulse || max.pulse < checkValue.pulse))) {
                            result = true;
                            // return true;
                        }
                    }
                }
            }
            max = null;
            min = null;
            checkValue = null;
            // return false;

            // 어쩔수 없이 아산 데모 코드 넣는것으로.(향후 필요 없을경우 제거), # 아산, 아산데모, 아산 데모
            // 독립적으로 코드 넣기가 어려움
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true) {
            // if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
                if (result === true) {
                    const _checkObject = $(`#div${data.measurementCode} .warning-${mode}`);
                    if (_checkObject.length > 0 && (String.isNullOrWhitespace(_checkObject.attr(`data-warning-time`)) === true || (new Date(_checkObject.attr(`data-warning-time`)) < new Date()))) {
                        _validAddEvent(data.measurementCode, mode);
                    }
                    else {
                        result = false;
                    }
                }
                else {
                    _validDeleteEvent(data.measurementCode, mode);
                }
            }
            return result;
        };
        if (info != null) {
            let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${info.data.measurementCode}`);
            if (info.type === "simple" || info.type === "default") {
                if (info.data.hr.value > 0 || info.data.resp.value > 0 || info.data.spo2.value > 0 || info.data.temp.value > 0 || info.data.ews.value > -2 || info.data.ca.value > 0 || info.data.pvc.value > 0 || info.data.st.value > -1 || (info.data.nbp.dia.value > 0 && info.data.nbp.sys.value > 0 && info.data.nbp.pulse.value > 0)) {
                    let yellow = false;
                    let yellowMin = false;
                    let yellowMax = false;
                    if($(`#div${info.data.measurementCode}.yellow-alarm`).length > 0){
                        yellow = true;
                    }

                    // 아래 부분에 pause 부분은 삭제
                    if (info.data.hr.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                    // if (info.data.hr.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false && SOCKET_MEASUREMENT_UTIL.IS_PAUSE(info.data.measurementCode) === false) {
                        $(`#div${info.data.measurementCode} .warning-hr`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-hr`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-hr`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "hr", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-hr`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-hr`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-hr`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowHr = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowHr = false;
                        }
                        _t.measurementAlarmSetting.nowValue.hr = info.data.hr.value;
                        _t.measurementAlarmSetting.nowValue.hrDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
                        // $(`#div${info.data.measurementCode}`).find(`#value-hr`).text(info.data.hr);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-hr`).text(info.data.hr);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `hr`, info.data.hr.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.resp.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        $(`#div${info.data.measurementCode} .warning-resp`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-resp`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-resp`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "resp", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-resp`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-resp`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-resp`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowResp = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowResp = false;
                        }
                        _t.measurementAlarmSetting.nowValue.resp = info.data.resp.value;
                        _t.measurementAlarmSetting.nowValue.respDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
                        // $(`#div${info.data.measurementCode}`).find(`#value-resp`).text(info.data.resp);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-resp`).text(info.data.resp);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `resp`, info.data.resp.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.spo2.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        $(`#div${info.data.measurementCode} .warning-spo2`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-spo2`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-spo2`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "spo2", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-spo2`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-spo2`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-spo2`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowSpo2 = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowSpo2 = false;
                        }
                        _t.measurementAlarmSetting.nowValue.spo2 = info.data.spo2.value;
                        // $(`#div${info.data.measurementCode}`).find(`#value-spo2`).text(info.data.spo2);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-spo2`).text(info.data.spo2);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `spo2`, info.data.spo2.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.temp.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        // check는 화순용 특별 클래스다.(트렌드 첫번째 데이타가 0이거나 하루동안 데이타가 없을경우 사용)
                        // 헤더 영역(.no-alarm .card-header-view)에서도 사용
                        $(`#div${info.data.measurementCode} .warning-temp`).removeClass(`warning min max check`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-temp`).removeClass(`warning min max check`); // current alarm 삭제
                        $(`#div${info.data.measurementCode} .card-header-view`).removeClass(`warning check`);
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-temp`).removeClass(`warning min max check`);
                        }
                        if (_isWaring("simple", "temp", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-temp`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-temp`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-temp`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowTemp = true;
                            yellow = true;
                            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).WARNING_MIN_MAX.TEMP.IS_USE === true) {
                                if (_isWaring("simple", "temp", info.data, `min`) === true) {
                                    $(`#div${info.data.measurementCode} .warning-temp`).addClass(`min`);
                                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                        $(`.thync-measurement-monitor-for-focus .warning-temp`).addClass(`min`);
                                    }
                                    _t.emergencyInfo.yellowTempMin = true;
                                    yellowMin = true;
                                }
                                if (_isWaring("simple", "temp", info.data, `max`) === true) {
                                    $(`#div${info.data.measurementCode} .warning-temp`).addClass(`max`);
                                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                        $(`.thync-measurement-monitor-for-focus .warning-temp`).addClass(`max`);
                                    }
                                    _t.emergencyInfo.yellowTempMax = true;
                                    yellowMax = true;
                                }
                            }
                        }
                        else {
                            _t.emergencyInfo.yellowTemp = false;
                        }
                        _t.measurementAlarmSetting.nowValue.temp = info.data.temp.value.toFixed(1);
                        // $(`#div${info.data.measurementCode}`).find(`#value-temp`).text(info.data.temp.toFixed(1));
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-temp`).text(info.data.temp.toFixed(1));
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `temp`, info.data.temp.value.toFixed(1), SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.ews.value > -2 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        $(`#div${info.data.measurementCode} .warning-ews`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-ews`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-ews`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "ews", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-ews`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-ews`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-ews`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowEws = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowEws = false;
                        }
                        _t.measurementAlarmSetting.nowValue.ews = info.data.ews.value;
                        // $(`#div${info.data.measurementCode}`).find(`#value-ews`).text(info.data.ews);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-ews`).text(info.data.ews);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `ews`, info.data.ews.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.ca.value !== -9 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        $(`#div${info.data.measurementCode} .warning-ca`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-ca`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-ca`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "ca", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-ca`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-ca`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-ca`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowCa = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowCa = false;
                        }
                        _t.measurementAlarmSetting.nowValue.ca = info.data.ca.value;
                        // $(`#div${info.data.measurementCode}`).find(`#value-ews`).text(info.data.ews);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-ews`).text(info.data.ews);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `ca`, info.data.ca.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.pvc.value > 0 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        _t.measurementAlarmSetting.nowValue.pvc = info.data.pvc.value;
                        // $(`#div${info.data.measurementCode}`).find(`#value-pvc`).text(info.data.pvc);
                        // for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
                        //     $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                        //         if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === info.data.measurementCode) {
                        //             $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-pvc`).text(info.data.pvc);
                        //         }
                        //     });
                        // }
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `pvc`, info.data.pvc.value, SOCKET_MEASUREMENT_CONST);
                    }
                    if (info.data.st.value !== -9 && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false){
                        _t.measurementAlarmSetting.nowValue.st = info.data.st.value;
                        _t.measurementAlarmSetting.nowValue.stDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;

                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `st`, Math.floor(info.data.st.value * 1000) / 1000, SOCKET_MEASUREMENT_CONST);
                    }
                    if ((info.data.nbp.dia.value > 0 && info.data.nbp.sys.value > 0 && info.data.nbp.pulse.value > 0) && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(info.data.measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                        $(`#div${info.data.measurementCode} .warning-nbp`).removeClass(`warning`);
                        $(`#yellow-emergency-div${info.data.measurementCode} .warning-nbp`).removeClass(`warning`); // current alarm 삭제
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                            $(`.thync-measurement-monitor-for-focus .warning-nbp`).removeClass(`warning`);
                        }
                        if (_isWaring("simple", "nbp", info.data) === true) {
                            $(`#div${info.data.measurementCode} .warning-nbp`).addClass(`warning`);
                            $(`#yellow-emergency-div${info.data.measurementCode} .warning-nbp`).addClass(`warning`); // current alarm 추가
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === info.data.measurementCode) {
                                $(`.thync-measurement-monitor-for-focus .warning-nbp`).addClass(`warning`);
                            }
                            _t.emergencyInfo.yellowNbp = true;
                            yellow = true;
                        }
                        else {
                            _t.emergencyInfo.yellowNbp = false;
                        }
                        /*
                        // 이건 socket-for-blood-pressure 에서 처리하고 왔다.
                        _t.measurementAlarmSetting.nowValue.hr = info.data.hr.value;
                        _t.measurementAlarmSetting.nowValue.hrDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
                        SOCKET_MEASUREMENT_UTIL.SET_MEASUREMENT_TYPE_VALUE(info.data.measurementCode, `nbp`, info.data.hr.value, SOCKET_MEASUREMENT_CONST);
                        */
                    }

                    // 각 card 또는 list 하나에 warning class의 개수가 0개 일때 yellow 값 false 처리
                    // 모니터링 부분
                    if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                        if($(`#div${info.data.measurementCode} .card-alarm-contents .warning`).length === 0 && $(`#div${info.data.measurementCode} .alarm-cont .warning`).length === 0){
                            yellow = false;
                        }
                    }

                    // 경보 처리 (노랑 경보는 부정맥의 level 3으로 처리)
                    if (yellow === true) {
                        // await EMERGENCY_CONST.UTIL.SET_EMERGENCY({yellow: yellow, measurementCode: info.data.measurementCode}, `yellow`);
                        // 대시보드 > 목록, 알람 대시보드 에서만 울리게 처리
                        if ((MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) || MONITORING_CONST.MENU.NAME.DASHBOARD_ALARM.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                            BEEP_MULTI_UTIL.PLAY_YELLOW();
                        }
                    }
                    await EMERGENCY_CONST.UTIL.SET_EMERGENCY({yellow: yellow, measurementCode: info.data.measurementCode}, `yellow`);
                }
            }
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${info.data.measurementCode}`, _t, true);
        }


    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index,
        warning: warning
    };
};

export { promise }
