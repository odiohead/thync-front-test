"use strict";
/**
 * @file 모니터링 > alarm-setting에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author ella
 */

const {CONST: CONST} = await import(`/js/module/toast-message/constant.js${ver_string}`);
const {UTIL: ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/monitoring/alarm-setting.js${ver_string}`);
const {UTIL: ALARM_ORGAN_SETTING_UTIL} = await import(`/js/custom/constant/util/alarm-setting.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_ALARM_SETTING': LANGUAGE}, true);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);

export const EVENT = {
    setDisabledTimeBtnOk: function(){
        // 경보해제 시간설정 & 설정완료 버튼 disabled
        $(`.manual-input .input-cont`).addClass('disabled');
        $(`.manual-input .input-cont .input`).attr('disabled', true).focusout();
        $(`.manual-input .btn`).attr('disabled', true);
        $(`.btn-ok`).removeClass('selected').attr('disabled', true);
    },
    setActiveBtn: function(mode){
        // 설정완료 버튼 활성/비활성화
        let setListArray = [];
        for(let i=0; i<$(`input[type="hidden"]`).length; i++){
            setListArray.push($(`input[type="hidden"]`)[i].name.replace("check-",""))
        }

        let ifConditional;
        let passingBasicParams = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let _passingAddParams = passingBasicParams.passingAddParams;
        let _passingParams = passingBasicParams.passingParams;

        for(let i=0; i<setListArray.length; i++){
            if(setListArray[i] === "checkAlarmTimeValue" || setListArray[i] === "checkAlarmTimeAlarm") setListArray[i] = "a" + setListArray[i].slice(6);
            ifConditional = ifConditional || + _passingAddParams[`check-${setListArray[i]}`] !== _passingParams[`default-${setListArray[i]}`];
        }
        // 설정완료 버튼 활성화
        if(ifConditional){
            $(".btn-ok").addClass("selected").attr("disabled", false);
        }
        else{
            $(".btn-ok").removeClass("selected").attr("disabled", true);
        }
    },
    setResetForHr: function(mode="hr"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value).val(value)
            } else{
                $(`#${key}.${key}`).attr("value",value).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setResetForResp: function(mode="resp"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setResetForSp02: function(mode="sp02"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setResetForTemp: function(mode="temp"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('tempUnit')){
                if(value === 0){
                    $(`#rdTempUnitC`).prop("checked", true)
                    $(`#check-tempMax`).attr("data-unit", ($(`#check-tempMax`).val()*1.8)+32)
                    $(`#check-tempMin`).attr("data-unit", ($(`#check-tempMin`).val()*1.8)+32)
                    $(`.displayUnitView`).text("°C");
                }
                else{
                    $(`#rdTempUnitF`).prop("checked", true)
                    $(`#check-tempMax`).attr("data-unit", ($(`#check-tempMax`).val()*1.8)+32)
                    $(`#check-tempMin`).attr("data-unit", ($(`#check-tempMin`).val()*1.8)+32)
                    $(`.displayUnitView`).text("℉");
                    // $(`#check-tempMax`).attr("data-unit", $(`#check-tempMax`).val()).val(($(`#check-tempMax`).val()*1.8)+32)
                    // $(`#check-tempMin`).attr("data-unit", $(`#check-tempMin`).val()).val(($(`#check-tempMin`).val()*1.8)+32)
                }
            }

            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                if($(`#check-tempUnit`).val() === "1"){
                    $(`#tempMax`).val($(`#check-tempMax`).data("unit"))
                    $(`#tempMin`).val($(`#check-tempMin`).data("unit"))
                } else{
                    $(`#${key}`).val(value);
                }
                // 화씨&섭씨 value 변경
                /*if(key.includes("temp")){
                    if(!key.includes("Unit")){
                        console.log(value)
                        value = (value*1.8)+32;
                        $(`#${key}`).val(value);
                    }
                    else{
                        $(`#${key}`).val(value);
                    }
                }*/
            }

            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setResetForBp: function(mode="bp"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setResetForArrhythmia: function(mode="arrhythmia"){
        let defaultAlarm = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).defaultParams;
        let defaultAlarmAll = defaultAlarm.all;

        Object.entries(defaultAlarmAll).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
        if(
            defaultAlarmAll.asystoleAlarm === 1
            && defaultAlarmAll.pauseAlarm === 1
            && defaultAlarmAll.extremeBradycardiaAlarm === 1
            && defaultAlarmAll.extremeTachycardiaAlarm  === 1
            && defaultAlarmAll.vtachAlarm === 1
        ){
            $(`#redArrhythmiaAlarm`).prop("checked", true)
        } else {
            $(`#redArrhythmiaAlarm`).prop("checked", false)
        }
        if(
            defaultAlarmAll.highHeartRateAlarm === 1
            && defaultAlarmAll.lowHeartRateAlarm === 1
            && defaultAlarmAll.svtAlarm === 1
            && defaultAlarmAll.pvcsMinHighAlarm === 1
            && defaultAlarmAll.ventRhythmAlarm === 1
            && defaultAlarmAll.nonSustainVtAlarm === 1
            && defaultAlarmAll.runPvcsHighAlarm === 1
            && defaultAlarmAll.afibAlarm === 1
            && defaultAlarmAll.missedBeatAlarm === 1
            && defaultAlarmAll.ventBigeminyAlarm === 1
            && defaultAlarmAll.pairPvcsAlarm === 1
            && defaultAlarmAll.ventTrigeminyAlarm === 1
        ){
            $(`#orangeArrhythmiaAlarm`).prop("checked", true)
        } else {
            $(`#orangeArrhythmiaAlarm`).prop("checked", false)
        }
    },
    setResetForSt: function(mode="st"){
        let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value).val(value)
            } else{
                $(`#${key}.${key}`).attr("value",value).val(value);
            }
            if(key.includes('alarmTimeAlarm')){
                $(`#checkAlarmTimeAlarm`).val(value);
            }
            if(key.includes('alarmTimeValue')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
    },
    setReset: function(mode=null){
        if(mode === "hr"){
            this.setResetForHr();
        }
        if(mode === "resp"){
            this.setResetForResp();
        }
        if(mode === "sp02"){
            this.setResetForSp02();
        }
        if(mode === "temp"){
            this.setResetForTemp();
        }
        if(mode === "bp"){
            this.setResetForBp();
        }
        if(mode === "arrhythmia"){
            this.setResetForArrhythmia();
        }
        if(mode === "st"){
            this.setResetForSt();
        }
    },
    setResetBtnForHr: function(mode="hr"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
        let paramsSetting = {
            defaultAlarm : defaultAlarmData.hrAlertAlarm,
            defaultLimitMax : defaultAlarmData.heartRateMax,
            defaultLimitMin : defaultAlarmData.heartRateMin,
            defaultAlarmTime : defaultAlarmData.alarmTimeValue,
        }

        $(`#check-hrAlertAlarm`).val(paramsSetting.defaultAlarm);
        $(`#check-heartRateMax`).val(paramsSetting.defaultLimitMax);
        $(`#check-heartRateMin`).val(paramsSetting.defaultLimitMin);
        $(`#checkAlarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        $(`#hrAlertAlarm`).prop("checked", paramsSetting.defaultAlarm);
        $(`#heartRateMax`).val(paramsSetting.defaultLimitMax);
        $(`#heartRateMin`).val(paramsSetting.defaultLimitMin);
        $(`#alarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        EVENT.setActiveBtn(mode);
    },
    setResetBtnForResp: function(mode="resp"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode,dataCode);
        let paramsSetting = {
            defaultAlarm : defaultAlarmData.respAlertAlarm,
            defaultLimitMax : defaultAlarmData.respMax,
            defaultLimitMin : defaultAlarmData.respMin,
            defaultAlarmTime : defaultAlarmData.alarmTimeValue,
        }

        $(`#check-respAlertAlarm`).val(paramsSetting.defaultAlarm);
        $(`#check-respMax`).val(paramsSetting.defaultLimitMax);
        $(`#check-respMin`).val(paramsSetting.defaultLimitMin);
        $(`#checkAlarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        $(`#respAlertAlarm`).prop("checked", paramsSetting.defaultAlarm);
        $(`#respMax`).val(paramsSetting.defaultLimitMax);
        $(`#respMin`).val(paramsSetting.defaultLimitMin);
        $(`#alarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        EVENT.setActiveBtn(mode);
    },
    setResetBtnForSp02: function(mode="sp02"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
        let paramsSetting = {
            defaultAlarm : defaultAlarmData.spo2AlertAlarm,
            defaultLimitMin : defaultAlarmData.spo2Min,
            defaultAlarmTime : defaultAlarmData.alarmTimeValue,
        }

        $(`#check-spo2AlertAlarm`).val(paramsSetting.defaultAlarm);
        $(`#check-spo2Min`).val(paramsSetting.defaultLimitMin);
        $(`#checkAlarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        $(`#spo2AlertAlarm`).prop("checked", paramsSetting.defaultAlarm);
        $(`#spo2Min`).val(paramsSetting.defaultLimitMin);
        $(`#alarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        EVENT.setActiveBtn(mode);
    },
    setResetBtnForTemp: function(mode="temp"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
        let paramsSetting = {
            defaultAlarm : defaultAlarmData.tempAlertAlarm,
            defaultLimitMax : defaultAlarmData.tempMax,
            defaultLimitMin : defaultAlarmData.tempMin,
            defaultAlarmUnit : defaultAlarmData.tempUnit,
            defaultAlarmTime : defaultAlarmData.alarmTimeValue,
        }

        $(`#check-tempAlertAlarm`).val(paramsSetting.defaultAlarm);
        $(`#check-tempMax`).val(paramsSetting.defaultLimitMax);
        $(`#check-tempMin`).val(paramsSetting.defaultLimitMin);
        $(`#check-tempUnit`).val(paramsSetting.defaultAlarmUnit);
        $(`#checkAlarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        $(`#tempAlertAlarm`).prop("checked", paramsSetting.defaultAlarm);
        $(`#tempMax`).val(paramsSetting.defaultLimitMax);
        $(`#tempMin`).val(paramsSetting.defaultLimitMin);
        $(`#alarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        // 섭씨/화씨 checked
        $(`input[name="rdTempUnit"]`).prop("checked", false);
        if(paramsSetting.defaultAlarmUnit === 0){
            $(`#rdTempUnitC`).prop("checked", true);
        }
        else {
            $(`#rdTempUnitF`).prop("checked", true);
        }

        EVENT.setActiveBtn(mode);
    },
    setResetBtnForBp: function(mode="bp"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);

        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTime')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });

        EVENT.setActiveBtn(mode);
    },
    setResetBtnForArrhythmia: function(mode="arrhythmia"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarm = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
        let defaultAlarmData = defaultAlarm.defaultParams.all;

        Object.entries(defaultAlarmData).forEach(function([key, value]){
            $(`#check-${key}`).val(value);
            if(key.includes('Alarm')){
                $(`#${key}`).prop("checked", value)
            } else{
                $(`#${key}`).val(value);
            }
            if(key.includes('alarmTime')){
                $(`#checkAlarmTimeValue`).val(value);
            }
        });
        if(
            defaultAlarmData.asystoleAlarm === 1
            && defaultAlarmData.pauseAlarm === 1
            && defaultAlarmData.extremeBradycardiaAlarm === 1
            && defaultAlarmData.extremeTachycardiaAlarm  === 1
            && defaultAlarmData.vtachAlarm  === 1
        ){
            $(`#redArrhythmiaAlarm`).prop("checked", true)
        } else {
            $(`#redArrhythmiaAlarm`).prop("checked", false)
        }
        if(
            defaultAlarmData.highHeartRateAlarm === 1
            && defaultAlarmData.lowHeartRateAlarm === 1
            && defaultAlarmData.svtAlarm === 1
            && defaultAlarmData.pvcsMinHighAlarm === 1
            && defaultAlarmData.ventRhythmAlarm === 1
            && defaultAlarmData.nonSustainVtAlarm === 1
            && defaultAlarmData.runPvcsHighAlarm === 1
            && defaultAlarmData.afibAlarm === 1
            && defaultAlarmData.missedBeatAlarm === 1
            && defaultAlarmData.ventBigeminyAlarm === 1
            && defaultAlarmData.pairPvcsAlarm === 1
            && defaultAlarmData.ventTrigeminyAlarm === 1
        ){
            $(`#orangeArrhythmiaAlarm`).prop("checked", true)
        } else {
            $(`#orangeArrhythmiaAlarm`).prop("checked", false)
        }

        $(`#alarmTimeValue`).val(defaultAlarmData.alarmTimeValue);

        EVENT.setActiveBtn(mode);

    },
    setResetBtnForSt: function(mode="st"){
        let dataCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).wardCode;
        let defaultAlarmData = ALARM_ORGAN_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
        let paramsSetting = {
            defaultAlarm : defaultAlarmData.stAlertAlarm,
            defaultLimitMax : defaultAlarmData.stMax,
            defaultLimitMin : defaultAlarmData.stMin,
            defaultAlarmTime : defaultAlarmData.alarmTimeValue,
        }

        $(`#check-stAlertAlarm`).val(paramsSetting.defaultAlarm);
        $(`#check-stMax`).val(paramsSetting.defaultLimitMax);
        $(`#check-stMin`).val(paramsSetting.defaultLimitMin);
        $(`#checkAlarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        $(`#stAlertAlarm`).prop("checked", paramsSetting.defaultAlarm);
        $(`#stMax`).val(paramsSetting.defaultLimitMax);
        $(`#stMin`).val(paramsSetting.defaultLimitMin);
        $(`#alarmTimeValue`).val(paramsSetting.defaultAlarmTime);

        EVENT.setActiveBtn(mode);
    },
    setResetBtn: function(mode=null){
        if(mode === "hr"){
            this.setResetBtnForHr();
        }
        if(mode === "resp"){
            this.setResetBtnForResp();
        }
        if(mode === "sp02"){
            this.setResetBtnForSp02();
        }
        if(mode === "temp"){
            this.setResetBtnForTemp();
        }
        if(mode === "bp"){
            this.setResetBtnForBp();
        }
        if(mode === "arrhythmia"){
            this.setResetBtnForArrhythmia();
        }
        if(mode === "st"){
            this.setResetBtnForSt();
        }
    },
    setCancel: async function(){
        let modalId = "customAlertAlarmSettingCancel";
        const cancelBtnCallback = function () {
            modal.globalClose(modalId);
        }
        const okBtnCallback = function() {
            etc.move(`/monitoring/vital?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            modal.globalClose(modalId);
        }
        let initParameter = {
            msg: `<p class="customAlertText">${_language.MONITORING_ALARM_SETTING.MESSAGE.PAGE_MOVE}</p>`,
            id: modalId,
            isBackgroundClickForClose: true,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel customAlertButtonForCancelByAlarm">       
                        <span class="span">${_language.MONITORING_ALARM_SETTING.MESSAGE.NO}</span></button>`,
                    isUse: true,
                    callback :[
                        {
                            name : cancelBtnCallback ,
                            params : [null]
                        }
                    ]
                },
                ok: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkByAlarm">       
                        <img src="/assets/images/theme/thync/icon/ok.svg" alt="ok img">
                        <span class="span">${_language.MONITORING_ALARM_SETTING.MESSAGE.MOVE}</span></button>`,
                    isUse: true,
                    callback :[
                        {
                            name : okBtnCallback ,
                            params : [null]
                        }
                    ]
                },
                del:{
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
    },
    setSubmitForHr: function(mode="hr"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            changeAlarm : changeData["check-hrAlertAlarm"],
            changeLimitMax : changeData["check-heartRateMax"],
            changeLimitMin : changeData["check-heartRateMin"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            hrAlertAlarm: changeParams.changeAlarm,
            heartRateMax: changeParams.changeLimitMax,
            heartRateMin: changeParams.changeLimitMin,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForResp: async function(mode="resp"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            changeAlarm : changeData["check-respAlertAlarm"],
            changeLimitMax : changeData["check-respMax"],
            changeLimitMin : changeData["check-respMin"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            respAlertAlarm: changeParams.changeAlarm,
            respMax: changeParams.changeLimitMax,
            respMin: changeParams.changeLimitMin,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForSp02: function(mode="sp02"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            changeAlarm : changeData["check-spo2AlertAlarm"],
            changeLimitMin : changeData["check-spo2Min"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            spo2AlertAlarm: changeParams.changeAlarm,
            // spo2Max: changeParams.changeLimitMax,
            spo2Min: changeParams.changeLimitMin,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForTemp: function(mode="temp"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            changeAlarm : changeData["check-tempAlertAlarm"],
            changeLimitMax : changeData["check-tempMax"],
            changeLimitMin : changeData["check-tempMin"],
            changeAlarmUnit : changeData["check-tempUnit"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            tempAlertAlarm: changeParams.changeAlarm,
            tempMax: changeParams.changeLimitMax,
            tempMin: changeParams.changeLimitMin,
            tempUnit: changeParams.changeAlarmUnit,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForBp: function(mode="bp"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            bpAlertAlarm : changeData["check-bpAlertAlarm"],
            sysMax : changeData["check-sysMax"],
            sysMin : changeData["check-sysMin"],
            diaMax : changeData["check-diaMax"],
            diaMin : changeData["check-diaMin"],
            pulseMax : changeData["check-pulseMax"],
            pulseMin : changeData["check-pulseMin"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            bpAlertAlarm: changeParams.bpAlertAlarm,
            sysMax: changeParams.sysMax,
            sysMin: changeParams.sysMin,
            diaMax: changeParams.diaMax,
            diaMin: changeParams.diaMin,
            pulseMax: changeParams.pulseMax,
            pulseMin: changeParams.pulseMin,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForArrhythmia: function(mode="arrhythmia"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }

        let changeParams = {
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let settingInfo = ALARM_SETTING_UTIL.GET_SELECT_ARRHYTHMIA_ALARM_LIST(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).arrhythmiaAlarmList;
        let newParams = [];
        settingInfo.forEach(function(v){
            for(let i in changeData){
                if (v.parameter === i.slice(6)) {
                    if (v.parameterType === 1) {
                        newParams.push({
                            "parameter": v.parameter,
                            "parameterType": v.parameterType,
                            "alarmOn": changeData[i]
                        })
                    }
                    else {
                        newParams.push({
                            "parameter": v.parameter,
                            "parameterType": v.parameterType,
                            "value": changeData[i]
                        })
                    }
                }
            }
        })
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            arrhythmiaAlarmList: newParams
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ARRHYTHMIA_ALARM, passingParams);
        console.log("경보해제시간설정", updateType)
        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForSt: function(mode="st"){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateType, responseAlarm;
        if(defaultData["default-alarmTimeValue"] === changeData["check-alarmTimeValue"]){
            updateType = 0;
        } else{
            updateType = 1;
        }
        let changeParams = {
            changeAlarm : changeData["check-stAlertAlarm"],
            changeLimitMax : changeData["check-stMax"],
            changeLimitMin : changeData["check-stMin"],
            changeAlarmTimeAlarm : changeData["check-alarmTimeAlarm"],
            changeAlarmTimeValue : changeData["check-alarmTimeValue"],
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            stAlertAlarm: changeParams.changeAlarm,
            stMax: changeParams.changeLimitMax,
            stMin: changeParams.changeLimitMin,
        }
        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);

        if(updateType === 1){
            let passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                updateType: updateType,
                alarmClearDuration: changeParams.changeAlarmTimeValue,
            }
            responseAlarm = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_ALARM_CLEAR_STATUS, passingAddParams);
        }

        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            EVENT.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmit: function(mode=null){
        if(mode==="hr"){
            this.setSubmitForHr();
        }
        if(mode==="resp"){
            this.setSubmitForResp();
        }
        if(mode==="sp02"){
            this.setSubmitForSp02();
        }
        if(mode==="temp"){
            this.setSubmitForTemp();
        }
        if(mode==="bp"){
            this.setSubmitForBp();
        }
        if(mode==="arrhythmia"){
            this.setSubmitForArrhythmia();
        }
        if(mode==="st"){
            this.setSubmitForSt();
        }
    },
}