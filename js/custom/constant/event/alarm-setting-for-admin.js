"use strict";
/**
 * @file 관리자 > alarm-setting에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 관리자 > alarm-setting에서 사용되는 이벤트관련 정의 파일
 * @author ella
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement-for-admin.js${ver_string}`);
const {UTIL: ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/alarm-setting-for-admin.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_ALARM_SETTING': LANGUAGE}, true);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);

export const EVENT = {
    setDisabledTimeBtnOk: function(){
        // 경보해제 시간설정 & 설정완료 버튼 disabled
        $(`.manual-input .input-cont`).addClass('disabled');
        $(`.manual-input .input-cont .input`).attr('disabled', true).focusout();
        $(`.manual-input .btn`).attr('disabled', true);
        $(`.alarm-complete-btn`).removeClass('selected').attr('disabled', true);
    },
    setActiveBtn: function(mode, dataCode=null){
        let setListArray = [];
        for(let i=0; i<$(`input[type="hidden"]:not(.selectWard)`).length; i++){
            setListArray.push($(`input[type="hidden"]:not(.selectWard)`)[i].name.replace("check-",""))
        }

        let ifConditional;
        let passingBasicParams = ALARM_SETTING_UTIL.getAlarm(mode, dataCode);
        let _passingAddParams = passingBasicParams.passingAddParams;
        let _passingParams = passingBasicParams.passingParams;

        for(let i=0; i<setListArray.length; i++){
            if(setListArray[i] === "checkAlarmTimeValue" || setListArray[i] === "checkAlarmTimeAlarm" || setListArray[i] === "checkApplyMonitoring") setListArray[i] = "a" + setListArray[i].slice(6);
            ifConditional = ifConditional || + _passingAddParams[`check-${setListArray[i]}`] !== _passingParams[`default-${setListArray[i]}`];
        }

        // 설정완료 버튼 활성화
        if(ifConditional){
            $(".alarm-complete-btn").addClass("selected").attr("disabled", false);
        }
        else{
            $(".alarm-complete-btn").removeClass("selected").attr("disabled", true);
        }
    },
    setResetForHr: function(mode="hr", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function([key, value]){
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
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    if(value > 0){
                        $(`#applyMonitoring`).prop("checked", true);
                        $(`#checkApplyMonitoring`).prop("checked", true).val(value);
                    }
                    else {
                        $(`#applyMonitoring`).prop("checked", value);
                        $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                    }
                }
            });
        }
    },
    setResetForResp: function(mode="resp", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                $(`#check-${key}`).val(value);
                if (key.includes('Alarm')) {
                    $(`#${key}`).prop("checked", value)
                } else {
                    $(`#${key}`).val(value);
                }
                if (key.includes('alarmTimeAlarm')) {
                    $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    $(`#applyMonitoring`).prop("checked", value);
                    $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                }
            });
        }
    },
    setResetForSp02: function(mode="sp02", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                $(`#check-${key}`).val(value);
                if (key.includes('Alarm')) {
                    $(`#${key}`).prop("checked", value)
                } else {
                    $(`#${key}`).val(value);
                }
                if (key.includes('alarmTimeAlarm')) {
                    $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    $(`#applyMonitoring`).prop("checked", value);
                    $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                }
            });
        }
    },
    setResetForTemp: function(mode="temp", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function([key, value]){
                $(`#check-${key}`).val(value);
                if(key.includes('tempUnit')){
                    if(value === 0){
                        $(`#rdTempUnitC`).prop("checked", true);
                        $(`#check-tempMax`).attr("data-unit", ($(`#check-tempMax`).val()*1.8)+32)
                        $(`#check-tempMin`).attr("data-unit", ($(`#check-tempMin`).val()*1.8)+32)
                    }
                    else{
                        $(`#rdTempUnitF`).prop("checked", true);$(`#check-tempMax`).attr("data-unit", ($(`#check-tempMax`).val()*1.8)+32)
                        $(`#check-tempMin`).attr("data-unit", ($(`#check-tempMin`).val()*1.8)+32)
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
                }
                if(key.includes('alarmTimeAlarm')){
                    $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    $(`#applyMonitoring`).prop("checked", value);
                    $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                }
            });
        }
    },
    setResetForBp: function(mode="bp", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function ([key, value]) {
                $(`#check-${key}`).val(value);
                if (key.includes('Alarm')) {
                    $(`#${key}`).prop("checked", value)
                } else {
                    $(`#${key}`).val(value);
                }
                if (key.includes('alarmTimeAlarm')) {
                    $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    $(`#applyMonitoring`).prop("checked", value);
                    $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                }
            });
        }
    },
    setResetForArrhythmia: function(mode="arrhythmia",dataCode){
        if(dataCode !== null) {
            let defaultAlarm = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            let defaultAlarmData = defaultAlarm.defaultParams;
            let defaultAlarmDataAll = defaultAlarmData.all;

            Object.entries(defaultAlarmDataAll).forEach(function ([key, value]) {
                $(`#check-${key}`).val(value);
                if(key.includes('Alarm')){
                    $(`#${key}`).prop("checked", value)
                } else {
                    $(`#${key}`).val(value);
                }
                if(key.includes('alarmTimeAlarm')){
                    $(`#checkAlarmTimeAlarm`).prop("checked", value).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                    $(`#applyMonitoring`).prop("checked", value);
                }
            });
            if (
                defaultAlarmDataAll.asystoleAlarm === 1
                && defaultAlarmDataAll.pauseAlarm === 1
                && defaultAlarmDataAll.extremeBradycardiaAlarm === 1
                && defaultAlarmDataAll.extremeTachycardiaAlarm === 1
                && defaultAlarmDataAll.vtachAlarm === 1
            ) {
                $(`#redArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#redArrhythmiaAlarm`).prop("checked", false)
            }
            if (
                defaultAlarmDataAll.highHeartRateAlarm === 1
                && defaultAlarmDataAll.lowHeartRateAlarm === 1
                && defaultAlarmDataAll.svtAlarm === 1
                && defaultAlarmDataAll.pvcsMinHighAlarm === 1
                && defaultAlarmDataAll.ventRhythmAlarm === 1
                && defaultAlarmDataAll.nonSustainVtAlarm === 1
                && defaultAlarmDataAll.runPvcsHighAlarm === 1
                && defaultAlarmDataAll.afibAlarm === 1
                && defaultAlarmDataAll.missedBeatAlarm === 1
                && defaultAlarmDataAll.ventBigeminyAlarm === 1
                && defaultAlarmDataAll.pairPvcsAlarm === 1
                && defaultAlarmDataAll.ventTrigeminyAlarm === 1
            ) {
                $(`#orangeArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#orangeArrhythmiaAlarm`).prop("checked", false)
            }
        }

        /*if(dataCode == "adult"){
            let defaultAdultAlarm = defaultAlarm.defaultParamsAdult;
            let defaultAdultAlarmAll = defaultAdultAlarm.all;

            Object.entries(defaultAdultAlarmAll).forEach(function([key, value]){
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
                    $(`#alarmTimeValue`).val(value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
            });
            if(defaultAdultAlarmAll.asystoleAlarm === 1 && defaultAdultAlarmAll.extremeBradycardiaAlarm === 1 && defaultAdultAlarmAll.pauseAlarm && defaultAdultAlarmAll.extremeTachycardiaAlarm  === 1 && defaultAdultAlarmAll.vtachAlarm === 1 && defaultAdultAlarmAll.runPvcsHighAlarm  === 1){
                $(`#redArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#redArrhythmiaAlarm`).prop("checked", false)
            }
            if(defaultAdultAlarmAll.highHeartRateAlarm === 1 && defaultAdultAlarmAll.lowHeartRateAlarm === 1 && defaultAdultAlarmAll.svtAlarm && defaultAdultAlarmAll.ventBigeminyAlarm  === 1 && defaultAdultAlarmAll.pvcsMinHighAlarm === 1 && defaultAdultAlarmAll.afibAlarm  === 1 && defaultAdultAlarmAll.missedBeatAlarm === 1 && defaultAdultAlarmAll.nonSustainVtAlarm === 1 && defaultAdultAlarmAll.pairPvcsAlarm && defaultAdultAlarmAll.ventRhythmAlarm  === 1 && defaultAdultAlarmAll.ventTrigeminyAlarm === 1){
                $(`#orangeArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#orangeArrhythmiaAlarm`).prop("checked", false)
            }
        }
        else {
            let defaultChildAlarm = defaultAlarm.defaultParamsChild;
            let defaultChildAlarmAll = defaultChildAlarm.all;
            console.log("defaultChildAlarmAll", defaultChildAlarmAll)

            Object.entries(defaultChildAlarmAll).forEach(function([key, value]){
                $(`#check-${key}`).val(value);
                if(key.includes('Alarm')){
                    $(`#${key}`).prop("checked", value)
                } else{
                    $(`#${key}`).val(value);
                }
                if(key.includes('alarmTimeValue')){
                    $(`#checkAlarmTimeValue`).val(value);
                }
            });
            if(defaultChildAlarmAll.asystoleAlarm === 1 && defaultChildAlarmAll.extremeBradycardiaAlarm === 1 && defaultChildAlarmAll.pauseAlarm && defaultChildAlarmAll.extremeTachycardiaAlarm  === 1 && defaultChildAlarmAll.vtachAlarm === 1 && defaultChildAlarmAll.runPvcsHighAlarm  === 1){
                $(`#redArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#redArrhythmiaAlarm`).prop("checked", false)
            }
            if(defaultChildAlarmAll.highHeartRateAlarm === 1 && defaultChildAlarmAll.lowHeartRateAlarm === 1 && defaultChildAlarmAll.svtAlarm && defaultChildAlarmAll.ventBigeminyAlarm  === 1 && defaultChildAlarmAll.pvcsMinHighAlarm === 1 && defaultChildAlarmAll.afibAlarm  === 1 && defaultChildAlarmAll.missedBeatAlarm === 1 && defaultChildAlarmAll.nonSustainVtAlarm === 1 && defaultChildAlarmAll.pairPvcsAlarm && defaultChildAlarmAll.ventRhythmAlarm  === 1 && defaultChildAlarmAll.ventTrigeminyAlarm === 1){
                $(`#orangeArrhythmiaAlarm`).prop("checked", true)
            } else {
                $(`#orangeArrhythmiaAlarm`).prop("checked", false)
            }
        }*/
    },
    setResetForSt: function(mode="st", dataCode){
        if(dataCode !== null){
            let defaultAlarmData = ALARM_SETTING_UTIL.getDefaultAlarm(mode, dataCode);
            Object.entries(defaultAlarmData).forEach(function([key, value]){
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
                    $(`#alarmTimeValue`).attr("value",value);
                    $(`#checkAlarmTimeValue`).val(value);
                }
                if(key.includes('applyMonitoring')){
                    if(value > 0){
                        $(`#applyMonitoring`).prop("checked", true);
                        $(`#checkApplyMonitoring`).prop("checked", true).val(value);
                    }
                    else {
                        $(`#applyMonitoring`).prop("checked", value);
                        $(`#checkApplyMonitoring`).prop("checked", value).val(value);
                    }
                }
            });
        }
    },
    setReset: function(mode=null, dataCode=null){
        if(mode === "hr"){
            this.setResetForHr(mode, dataCode);
        }
        if(mode === "resp"){
            this.setResetForResp(mode, dataCode);
        }
        if(mode === "sp02"){
            this.setResetForSp02(mode, dataCode);
        }
        if(mode === "temp"){
            this.setResetForTemp(mode, dataCode);
        }
        if(mode === "bp"){
            this.setResetForBp(mode, dataCode);
        }
        if(mode === "arrhythmia"){
            this.setResetForArrhythmia(mode, dataCode);
        }
        if(mode === "st"){
            this.setResetForSt(mode, dataCode);
        }
    },
    setCancel: function(){
        let modalId = "customAlertAlarmSettingCancel";
        const cancelBtnCallback = function () {
            modal.globalClose(modalId);
        }
        const okBtnCallback = function() {
            etc.moveBack(1, `/`);
            modal.globalClose(modalId);
        }
        let initParameter = {
            msg: `<p class="customAlertText">${_language.ADMIN_ALARM_SETTING.MESSAGE.PAGE_MOVE}</p>`,
            id: modalId,
            isBackgroundClickForClose: true,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel customAlertButtonForCancelByAlarm">       
                        <span class="span">${_language.ADMIN_ALARM_SETTING.MESSAGE.NO}</span></button>`,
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
                        <span class="span">${_language.ADMIN_ALARM_SETTING.MESSAGE.MOVE}</span></button>`,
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
    setSubmitForHr: function(mode="hr", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            hrAlertAlarm: changeData["check-hrAlertAlarm"],
            heartRateMax: changeData["check-heartRateMax"],
            heartRateMin: changeData["check-heartRateMin"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForResp: function(mode="resp", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            respAlertAlarm: changeData["check-respAlertAlarm"],
            wardCode: dataCode,
            respMax: changeData["check-respMax"],
            respMin: changeData["check-respMin"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForSp02: function(mode="sp02", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            spo2AlertAlarm: changeData["check-spo2AlertAlarm"],
            spo2Min: changeData["check-spo2Min"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForTemp: function(mode="temp", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            tempAlertAlarm: changeData["check-tempAlertAlarm"],
            tempMin: changeData["check-tempMin"],
            tempMax: changeData["check-tempMax"],
            tempUnit: changeData["check-tempUnit"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForBp: function(mode="temp", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            bpAlertAlarm: changeData["check-bpAlertAlarm"],
            sysMax: changeData["check-sysMax"],
            sysMin: changeData["check-sysMin"],
            diaMax: changeData["check-diaMax"],
            diaMin: changeData["check-diaMin"],
            pulseMax: changeData["check-pulseMax"],
            pulseMin: changeData["check-pulseMin"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForArrhythmia: function(mode="arrhythmia", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let settingInfo = ALARM_SETTING_UTIL.GET_SELECT_ORG_ARRHYTHMIA_ALARM_LIST(dataCode).orgArrhythmiaAlarmList;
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
                            "adultValue": changeData[i]
                        })
                        /*if(dataCode === "adult"){
                            newParams.push({
                                "parameter": v.parameter,
                                "parameterType": v.parameterType,
                                "adultValue": changeData[i]
                            })
                        }
                        if(dataCode === "child"){
                            newParams.push({
                                "parameter": v.parameter,
                                "parameterType": v.parameterType,
                                "childValue": changeData[i]
                            })
                        }*/
                    }
                }
            }
        })
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            orgArrhythmiaAlarmList: newParams
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ORG_ARRHYTHMIA_ALARM_LIST, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForSt: function(mode="st", dataCode){
        let _data = ALARM_SETTING_UTIL.getAlarm(mode,dataCode);
        let defaultData = _data.passingParams;
        let changeData = _data.passingAddParams;
        let updateAlarmClear = false;
        let passingAddParams, responseAlarm;

        if(defaultData["default-alarmTimeValue"] !== changeData["check-alarmTimeValue"] || defaultData["default-applyMonitoring"] !== changeData["check-applyMonitoring"]){
            updateAlarmClear = true;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            wardCode: dataCode,
            stAlertAlarm: changeData["check-stAlertAlarm"],
            stMax: changeData["check-stMax"],
            stMin: changeData["check-stMin"],
        }

        if(updateAlarmClear){
            passingAddParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: dataCode,
                alarmClearDuration: changeData["check-alarmTimeValue"],
                applyMonitoring: changeData["check-applyMonitoring"],
            }
            responseAlarm = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_ORG,passingAddParams);
        }

        let response = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_SETTING_ORG, passingParams);
        if(response || responseAlarm){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_COMPLETED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            this.setDisabledTimeBtnOk();
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : _language.ADMIN_ALARM_SETTING.MESSAGE.SETTING_FAILED,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmit: function(mode=null, dataCode=null){
        if(mode==="hr"){
            this.setSubmitForHr(mode, dataCode);
        }
        if(mode==="resp"){
            this.setSubmitForResp(mode, dataCode);
        }
        if(mode==="sp02"){
            this.setSubmitForSp02(mode, dataCode);
        }
        if(mode==="temp"){
            this.setSubmitForTemp(mode, dataCode);
        }
        if(mode==="bp"){
            this.setSubmitForBp(mode, dataCode);
        }
        if(mode==="arrhythmia"){
            this.setSubmitForArrhythmia(mode, dataCode);
        }
        if(mode==="st"){
            this.setSubmitForSt(mode, dataCode);
        }
    },
}