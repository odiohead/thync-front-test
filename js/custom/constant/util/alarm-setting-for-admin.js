`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author ella
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement-for-admin.js${ver_string}`);

export const UTIL = {
    GET_SELECT_ALARM_SETTING_ORG: function(dataCode=null){
        let passingParams;
        if(dataCode!==null){
            passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode : dataCode,
            }
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ALARM_SETTING_ORG, passingParams);
    },
    GET_SELECT_ARRHYTHMIA_ALARM_PARAM_LIST: function(dataCode=null) {
        let passingParams;
        let language = CookieHelper.get(`language`).substr(0,2);
        if(dataCode!==null){
            passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode : dataCode,
                languageType: language,
            }
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ARRHYTHMIA_ALARM_PARAM_LIST, passingParams);
    },
    GET_SELECT_ORG_ARRHYTHMIA_ALARM_LIST: function(dataCode=null) {
        let passingParams;
        if(dataCode!==null){
            passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode : dataCode,
            }
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ORG_ARRHYTHMIA_ALARM_LIST, passingParams);
    },
    GET_SELECT_ALARM_CLEAR_ORG: function(dataCode=null) {
        let passingParams;
        if(dataCode!==null){
            passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode : dataCode,
            }
        }
        return custom.request.api(MEASUREMENT_API.SELECT_ALARM_CLEAR_ORG, passingParams);
    },
    getAlarmForHr: function(dataCode) {
        let defaultAlarmData = this.getDefaultAlarm("hr", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());
        return {passingParams, passingAddParams}
    },
    getAlarmForResp: function(dataCode) {
        let defaultAlarmData = this.getDefaultAlarm("resp", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());
        return {passingParams, passingAddParams}
    },
    getAlarmForSpo2: function(dataCode) {
        let defaultAlarmData = this.getDefaultAlarm("sp02", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());

        return {passingParams, passingAddParams}
    },
    getAlarmForTemp: function(dataCode){
        let defaultAlarmData = this.getDefaultAlarm("temp", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());

        return {passingParams, passingAddParams}
    },
    getAlarmForBp: function(dataCode){
        let defaultAlarmData = this.getDefaultAlarm("bp", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());

        return {passingParams, passingAddParams}
    },
    getAlarmForArrhythmia: function(dataCode) {
        let passingParams = {}, passingAddParams = {};

        let defaultParams = UTIL.getDefaultAlarm("arrhythmia", dataCode).defaultParams;
        let defaultParamsAll = defaultParams.all;
        // console.log(defaultParamsAll)

        Object.entries(defaultParamsAll).forEach(function ([key, value]) {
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
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());

        return {passingParams, passingAddParams}
    },
    getAlarmForSt: function(dataCode) {
        let defaultAlarmData = this.getDefaultAlarm("st", dataCode);

        let passingParams = {}
        Object.entries(defaultAlarmData).forEach(function ([key, value]) {
            passingParams[`default-${key}`] = value;
        });

        let formData = etc.formParser("dataForm");
        let passingAddParams = {}
        Object.entries(formData).forEach(function ([key, value]) {
            if(key.includes("check-")){
                passingAddParams[`${key}`] = Number(value);
            }
        });

        passingAddParams["check-alarmTimeAlarm"] = Number($(`#checkAlarmTimeAlarm`).val());
        passingAddParams["check-alarmTimeValue"] = Number($(`#checkAlarmTimeValue`).val());
        passingAddParams["check-applyMonitoring"] = Number($(`#checkApplyMonitoring`).val());
        return {passingParams, passingAddParams}
    },
    getAlarm: function(mode, dataCode=null) {
        if(mode === "hr"){
            return this.getAlarmForHr(dataCode);
        }
        if(mode === "resp"){
            return this.getAlarmForResp(dataCode);
        }
        if(mode === "sp02"){
            return this.getAlarmForSpo2(dataCode);
        }
        if(mode === "temp"){
            return this.getAlarmForTemp(dataCode);
        }
        if(mode === "bp"){
            return this.getAlarmForBp(dataCode);
        }
        if(mode === "arrhythmia"){
            return this.getAlarmForArrhythmia(dataCode);
        }
        if(mode === "st"){
            return this.getAlarmForSt(dataCode);
        }
    },
    getDefaultAlarm: function(mode, dataCode=null) {
        let dataAlarmClearOrg = UTIL.GET_SELECT_ALARM_CLEAR_ORG(dataCode).alarmClearOrg;
        let alarmClearDuration = dataAlarmClearOrg.alarmClearDuration;
        let applyMonitoring = dataAlarmClearOrg.applyMonitoring;

        if(mode === "hr"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;
            return {
                hrAlertAlarm : dataInfo.hrAlertAlarm,
                heartRateMax : dataInfo.heartRateMax,
                heartRateMin : dataInfo.heartRateMin,
                alarmTimeAlarm : 0,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
        if(mode === "resp"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;

            return {
                respAlertAlarm : dataInfo.respAlertAlarm,
                respMax : dataInfo.respMax,
                respMin : dataInfo.respMin,
                alarmTimeAlarm : 1,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
        if(mode === "sp02"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;

            return {
                spo2AlertAlarm : dataInfo.spo2AlertAlarm,
                spo2Min : dataInfo.spo2Min,
                alarmTimeAlarm : 1,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
        if(mode === "temp"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;

            return {
                tempAlertAlarm : dataInfo.tempAlertAlarm,
                tempMax : dataInfo.tempMax,
                tempMin : dataInfo.tempMin,
                tempUnit : dataInfo.tempUnit,
                alarmTimeAlarm : 1,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
        if(mode === "bp"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;

            return {
                bpAlertAlarm : dataInfo.bpAlertAlarm,
                sysMax : dataInfo.sysMax,
                sysMin : dataInfo.sysMin,
                diaMax : dataInfo.diaMax,
                diaMin : dataInfo.diaMin,
                pulseMax : dataInfo.pulseMax,
                pulseMin : dataInfo.pulseMin,
                alarmTimeAlarm : 1,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
        if(mode === "arrhythmia"){
            let settingInfo = UTIL.GET_SELECT_ORG_ARRHYTHMIA_ALARM_LIST(dataCode).orgArrhythmiaAlarmList;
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
                    defaultParams.all[`${v.parameter}`] = v.adultValue;
                }
                defaultParams["key"][`${v.parameter}`] = v.parameter;
                defaultParams["value"][`default-${v.parameter}-value`] = v.adultValue;
                defaultParams["alarmOn"][`default-${v.parameter}-alarmOn`] = v.alarmOn;
                defaultParams["alarmCode"][`default-${v.parameter}-alarmCode`] = v.alarmCode;
            })
            defaultParams.all["alarmTimeAlarm"] = 0;
            defaultParams.all["alarmTimeValue"] = alarmClearDuration;
            defaultParams.all["applyMonitoring"] = applyMonitoring;
            defaultParams.key["alarmTimeAlarm"] = "alarmTimeAlarm";
            defaultParams.key["alarmTimeValue"] = "alarmTimeValue";
            defaultParams.key["applyMonitoring"] = "applyMonitoring";

            return {defaultParams}
        }
        if(mode === "st"){
            let _dataInfo = UTIL.GET_SELECT_ALARM_SETTING_ORG(dataCode);
            let dataInfo = _dataInfo.orgAlarmSetting;
            return {
                stAlertAlarm : dataInfo.stAlertAlarm,
                stMax : dataInfo.stMax,
                stMin : dataInfo.stMin,
                alarmTimeAlarm : 0,
                alarmTimeValue : alarmClearDuration,
                applyMonitoring: applyMonitoring,
            }
        }
    },
    getLayoutForArrhythmia: function(dataCode){
        let arrhythmiaParamList = UTIL.GET_SELECT_ARRHYTHMIA_ALARM_PARAM_LIST(dataCode);
        let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
        let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
        return {arrhythmiaAlarmParamList,arrhythmiaValueParamList}
    },
    getLayout: function(mode, dataCode=null){
        if(mode === "arrhythmia"){
            return this.getLayoutForArrhythmia(dataCode);
        }
    },
}