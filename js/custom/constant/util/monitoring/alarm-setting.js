`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author ella
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);

export const UTIL = {
    GET_SELECT_MEASUREMENT_ALARM: function(measurementCode){
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode
        }
        return custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_ALARM, passingParams);
    },
    GET_SELECT_ARRHYTHMIA_ALARM_LIST: function(measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ARRHYTHMIA_ALARM_LIST, passingParams);
    },
    GET_SELECT_ARRHYTHMIA_ALARM_PARAM_LIST: function() {
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let language = CookieHelper.get(`language`).substr(0,2);
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode : dataCode,
            languageType: language,
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ARRHYTHMIA_ALARM_PARAM_LIST, passingParams);
    },
    GET_SELECT_ALARM_CLEAR_STATUS: function(measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ALARM_CLEAR_STATUS, passingParams);
    },
    getAlarmForHr: function(measurement=null) {
        let defaultAlarmData = this.getDefaultAlarm("hr", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-hrAlertAlarm"] = 1;
            passingParams["default-heartRateMax"] = 100;
            passingParams["default-heartRateMin"] = 50;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-hrAlertAlarm"] = Number($(`#check-hrAlertAlarm`).val());
            passingAddParams["check-heartRateMax"] = Number($(`#check-heartRateMax`).val());
            passingAddParams["check-heartRateMin"] = Number($(`#check-heartRateMin`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }

        return {passingParams, passingAddParams}
    },
    getAlarmForResp: function(measurement=null) {
        let defaultAlarmData = this.getDefaultAlarm("resp", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-respAlertAlarm"] = 1;
            passingParams["default-respMax"] = 20;
            passingParams["default-respMin"] = 10;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-respAlertAlarm"] = Number($(`#check-respAlertAlarm`).val());
            passingAddParams["check-respMax"] = Number($(`#check-respMax`).val());
            passingAddParams["check-respMin"] = Number($(`#check-respMin`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        return {passingParams, passingAddParams}
    },
    getAlarmForSpo2: function(measurement) {
        let defaultAlarmData = this.getDefaultAlarm("sp02", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-spo2AlertAlarm"] = 1;
            passingParams["default-spo2Min"] = 95;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-spo2AlertAlarm"] = Number($(`#check-spo2AlertAlarm`).val());
            passingAddParams["check-spo2Min"] = Number($(`#check-spo2Min`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        return {passingParams, passingAddParams}
    },
    getAlarmForTemp: function(measurement){
        let defaultAlarmData = this.getDefaultAlarm("temp", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-tempAlertAlarm"] = 1;
            passingParams["default-tempMax"] = 38.5;
            passingParams["default-tempMin"] = 35.1;
            passingParams["default-tempUnit"] = 0;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-tempAlertAlarm"] = Number($(`#check-tempAlertAlarm`).val());
            passingAddParams["check-tempMax"] = Number($(`#check-tempMax`).val());
            passingAddParams["check-tempMin"] = Number($(`#check-tempMin`).val());
            passingAddParams["check-tempUnit"] = Number($(`#check-tempUnit`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        return {passingParams, passingAddParams}
    },
    getAlarmForBp: function(measurement){
        let defaultAlarmData = this.getDefaultAlarm("bp", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-bpAlertAlarm"] = 1;
            passingParams["default-sysMax"] = 160;
            passingParams["default-sysMin"] = 90;
            passingParams["default-diaMax"] = 90;
            passingParams["default-diaMin"] = 50;
            passingParams["default-pulseMax"] = 110;
            passingParams["default-pulseMin"] = 70;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-bpAlertAlarm"] = Number($(`#bpAlertAlarm`).val());
            passingAddParams["check-sysMax"] = Number($(`#check-sysMax`).val());
            passingAddParams["check-sysMin"] = Number($(`#check-sysMin`).val());
            passingAddParams["check-diaMax"] = Number($(`#check-diaMax`).val());
            passingAddParams["check-diaMin"] = Number($(`#check-diaMin`).val());
            passingAddParams["check-pulseMax"] = Number($(`#check-pulseMax`).val());
            passingAddParams["check-pulseMin"] = Number($(`#check-pulseMin`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        return {passingParams, passingAddParams}
    },
    getAlarmForArrhythmia: function(measurement) {
        let defaultAlarmData = this.getDefaultAlarm("arrhythmia").defaultParams;
        let defaultAlarmDataAll = defaultAlarmData.all;
        let passingParams = {}
        if(measurement) {
            Object.entries(defaultAlarmDataAll).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });
        }

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        if(measurement) {
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }

        return {passingParams, passingAddParams}
    },
    getAlarmForSt: function(measurement=null) {
        let defaultAlarmData = this.getDefaultAlarm("st", measurement);
        let passingParams = {}
        let passingAddParams = {}
        if(measurement){
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                passingParams[`default-${key}`] = value;
            });

            let formData = etc.formParser("dataForm");
            Object.entries(formData).forEach(function ([key, value]) {
                if(key.includes("check-")){
                    passingAddParams[`${key}`] = Number(value);
                }
            });

            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }
        else {
            passingParams["default-stAlertAlarm"] = 1;
            passingParams["default-stMax"] = 2;
            passingParams["default-stMin"] = -2;
            passingParams["default-alarmTimeAlarm"] = 1;
            passingParams["default-alarmTimeValue"] = 1;
            passingAddParams["check-stAlertAlarm"] = Number($(`#check-stAlertAlarm`).val());
            passingAddParams["check-stMax"] = Number($(`#check-stMax`).val());
            passingAddParams["check-stMin"] = Number($(`#check-stMin`).val());
            passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
            passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        }

        return {passingParams, passingAddParams}
    },
    getAlarm: function(mode, measurement=null) {
        if(mode === "hr"){
            return this.getAlarmForHr(measurement);
        }
        if(mode === "resp"){
            return this.getAlarmForResp(measurement);
        }
        if(mode === "sp02"){
            return this.getAlarmForSpo2(measurement);
        }
        if(mode === "temp"){
            return this.getAlarmForTemp(measurement);
        }
        if(mode === "bp"){
            return this.getAlarmForBp(measurement);
        }
        if(mode === "arrhythmia"){
            return this.getAlarmForArrhythmia(measurement);
        }
        if(mode === "st"){
            return this.getAlarmForSt(measurement);
        }
    },
    getDefaultAlarm: function(mode, measurement=null) {
        let dataInfo = this.GET_SELECT_MEASUREMENT_ALARM(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).measurementAlarmSetting;
        let dataAlarmClearStatus = this.GET_SELECT_ALARM_CLEAR_STATUS(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).alarmClearStatus;
        if(mode === "hr"){
            return {
                hrAlertAlarm : dataInfo.hrAlertAlarm,
                heartRateMax : dataInfo.heartRateMax,
                heartRateMin : dataInfo.heartRateMin,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
        if(mode === "resp"){
            return {
                respAlertAlarm : dataInfo.respAlertAlarm,
                respMax : dataInfo.respMax,
                respMin : dataInfo.respMin,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
        if(mode === "sp02"){
            return {
                spo2AlertAlarm : dataInfo.spo2AlertAlarm,
                spo2Min : dataInfo.spo2Min,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
        if(mode === "temp"){
            return {
                tempAlertAlarm : dataInfo.tempAlertAlarm,
                tempMax : dataInfo.tempMax,
                tempMin : dataInfo.tempMin,
                tempUnit : dataInfo.tempUnit,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
        if(mode === "bp"){
            return {
                bpAlertAlarm : dataInfo.bpAlertAlarm,
                sysMax : dataInfo.sysMax,
                sysMin : dataInfo.sysMin,
                diaMax : dataInfo.diaMax,
                diaMin : dataInfo.diaMin,
                pulseMax : dataInfo.pulseMax,
                pulseMin : dataInfo.pulseMin,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
        if(mode === "arrhythmia"){
            let settingInfo = this.GET_SELECT_ARRHYTHMIA_ALARM_LIST(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).arrhythmiaAlarmList;
            let defaultParams ={}
            defaultParams.all = {};
            defaultParams.key = {};
            defaultParams.value = {};
            defaultParams.alarmOn = {};
            defaultParams.alarmCode = {};
            settingInfo.forEach(function(v){
                if(v.parameterType === 1){
                    defaultParams.all[`${v.parameter}`] = v.alarmOn;
                }
                else {
                    defaultParams.all[`${v.parameter}`] = v.value;
                }
                defaultParams["key"][`${v.parameter}`] = v.parameter;
                defaultParams["value"][`default-${v.parameter}-value`] = v.value;
                defaultParams["alarmOn"][`default-${v.parameter}-alarmOn`] = v.alarmOn;
                defaultParams["alarmCode"][`default-${v.parameter}-alarmCode`] = v.alarmCode;
            })
            defaultParams.all["alarmTimeAlarm"] = dataAlarmClearStatus.alarmClearStatus;
            defaultParams.all["alarmTimeValue"] = dataAlarmClearStatus.alarmClearDuration;

            return {defaultParams};
        }
        if(mode === "st"){
            return {
                stAlertAlarm : dataInfo.stAlertAlarm,
                stMax : dataInfo.stMax,
                stMin : dataInfo.stMin,
                alarmTimeAlarm : dataAlarmClearStatus.alarmClearStatus,
                alarmTimeValue : dataAlarmClearStatus.alarmClearDuration,
            }
        }
    },
    getLayoutForArrhythmia: function(){
        let arrhythmiaParamList = this.GET_SELECT_ARRHYTHMIA_ALARM_PARAM_LIST();
        let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
        let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
        return {arrhythmiaAlarmParamList,arrhythmiaValueParamList}
    },
    getLayout: function(mode){
        if(mode === "arrhythmia"){
            return this.getLayoutForArrhythmia();
        }
    },
}