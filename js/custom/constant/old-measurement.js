const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/arteriotony.js${ver_string}`);
export const CONST = {
    PATIENT: {
        STATUS: {
            TYPE: {
                CODE: {
                    NONE: 0,
                    READY: 1,
                    RESERVATION: 2,
                    ENTRANCE: 3,
                    EXIT: 4,
                    OVER: 5,
                    ETC: 9
                },
                STRING: {}
            }
        },
    },
    PARENT_CLASS: {
        INDEX: "nurse nurse_measure",
        VIEW: "nurse nurse_measure"
    },
    GENDER: {
        CODE: {
            NONE: 0,
            MALE: 1,
            FEMALE: 2
        },
        STRING: {}
    },
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    DEFAULT: {
        VALUE: {
            DURATION: 360,
            TRUE: 1,
            FALSE: 0
        }
    },
    DATA: {
        HEADER: {
            MESSAGE: {
                TITLE: "관리",
                INFO: "담당 병동, 병실, 병상을 생성하고 관리합니다. 또한 환자를 등록하고, 생체신호 장비를 관리합니다."
            }
        },
        CONTENT_NAME: {
            index: "datas",
            index_for_history: "datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "measurement",
                    "name": "SelectMeasurementInfoPage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            },
            index_for_history: {
                "callback": {
                    "controller": "history",
                    "name": "SelectMeasurementInfoPage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        },
        CHOICE_MEASUREMENT: null,
        FLAG: {
            ALARM_UPDATE_ING: false
        }
    },
    UTIL: {
        SYNC_GET_MEASUREMENT: function(measurementCode) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode
            }
            let response = custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_DETAIL, passingParams);
            return response;
        },
        SYNC_GET_MEASUREMENT_ALARM: function(measurementCode) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode
            }
            let response = custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_ALARM, passingParams);
            return response;
        },
        SYNC_GET_MEASUREMENT_GLOBAL: function(measurementCode) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode
            }
            let response = custom.request.api(GBL.API.URL.GLOBAL.SELECT, passingParams);
            return response;
        },
        MEASUREMENT_EXIST: function(wardCode, sickRoomCode, sickBedCode) {
            // 선택한 병동, 병실, 병상에 측정 중인것이 있는지 확인
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                wardCode: wardCode,
                sickRoomCode: sickRoomCode,
                sickBedCode: sickBedCode,
                measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START]
            }
            let response = custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_LIST, passingParams);
            if (response.result === true) {
                if (response.measurementInfoSimpleList != null) {
                    let measurement = response.measurementInfoSimpleList[0];
                    // alert(`${measurement.ward} / ${measurement.sickRoom} / ${measurement.sickBed} 에는 이미 환자가 등록되어 있습니다.\n다른 병상을 선택해주세요.`);
                    return true;
                }
            }
            return false;
        },
        SYNC_MEASUREMENT_ALARM_UPDATE: function(measurementInfo, params = null) {
            const _result = function(response) {
                if (response.result === false) {
                    params.buttonObj.prop('checked', !params.buttonObj.is(':checked'));
                }
            }
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementInfo.measurementCode
            }
            let _t = Array.deepCopy(params);
            // Object.assign 시 html dom 복사가 되지 않는 문제가 발생하여, worker 에러가 발생
            // Uncaught DOMException: Failed to execute 'postMessage' on 'Worker': HTMLInputElement object could not be cloned.
            delete _t['buttonObj'];
            Object.assign(passingParams, Object.assign(measurementInfo.measurementAlarmSetting, _t));
            // let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);
            custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams, _result);
            // alarmUpdating = false;
            CONST.DATA.FLAG.ALARM_UPDATE_ING = false;
            // if (response.result === false) {
            //     params.buttonObj.prop('checked', !params.buttonObj.is(':checked'));
            // }
            return void(0);
        },
        GET_USE_DEVICE: function(deviceList = null) {
            let result = "";
            if (deviceList !== null) {
                for(let i = 0; i < deviceList.length; i++) {
                    if (deviceList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
                        result += ",ECG";
                    }
                    if (deviceList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
                        result += ",TEMP";
                    }
                    if (deviceList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                        result += ",SPO2";
                    }
                }
            }
            return result;
        },
        /**
         * 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
         * @param {object} measurement 조회된 measurement 정보
         * @description 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
         * @returns {object} 초기화를 추가한 measurement 결과값
         */
        GET_DEFAULT_MEASUREMENT_INFO: function(measurement) {
            measurement.useDeviceList = CONST.UTIL.GET_USE_DEVICE(measurement.deviceInfoList);
            measurement.emergencyInfo = {
                red: false,
                yellowHr: false,
                yellowEws: false,
                yellowTemp: false,
                yellowSpo2: false,
                yellowResp: false,
                blue: false,
                redProcess: null, // "null(경보발생) / ing(대응중) / end(해제)"
                redType: null // 부정맥 종류
            };
            measurement.measurementAlarmSetting.nowValue = {
                hrVal: `-`,
                respVal: `-`,
                tempVal: `-`,
                spo2Val: `-`,
                ewsVal: `-`,
                pvcVal: `-`,
                nbpPulse: null, // 초기 세팅을 위해 사용만 한다.
                nbpSystolic: null, // 초기 세팅을 위해 사용만 한다.
                nbpDiastolic: null, // 초기 세팅을 위해 사용만 한다.
                nbpRecordDateTime: null // 초기 세팅을 위해 사용만 한다.
            };
            if (measurement.hasOwnProperty(`lastBloodPressure`) === false) {
                measurement.lastBloodPressure = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurement.measurementCode);
                measurement.lastSpo2 = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_SP02(measurement.measurementCode);
                measurement.lastTemperature = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_TEMP(measurement.measurementCode);
            }
            if (measurement.lastBloodPressure !== null) {
                measurement.measurementAlarmSetting.nowValue.nbpPulse = measurement.lastBloodPressure.pulse;
                measurement.measurementAlarmSetting.nowValue.nbpSystolic = measurement.lastBloodPressure.systolic;
                measurement.measurementAlarmSetting.nowValue.nbpDiastolic = measurement.lastBloodPressure.diastolic;
                measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = measurement.lastBloodPressure.recordDateTime;
            }
            if (measurement.lastTemperature !== null) {
                measurement.measurementAlarmSetting.nowValue.tempVal = measurement.lastTemperature.value.toFixed(1);
            }
            if (measurement.lastSpo2 !== null) {
                measurement.measurementAlarmSetting.nowValue.spo2Val = measurement.lastSpo2.value;
            }
            CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode] = measurement;
            return measurement;
        },
        EVENT: {
            SELECT_TOGGLE: function(parentDivName = null, childDivName = null) {
                $(`${parentDivName}`).toggleClass('on');
                $(`${parentDivName}`).toggleClass('active');
                $(`${childDivName}`).slideToggle(200);
            },
            MEASUREMENT_END: function(choiceObjHtml, successFunction, successParams = null) {
                let buttonObj = $(choiceObjHtml);
                if (buttonObj.data("uniqueId") === undefined) {
                    buttonObj = buttonObj.parent().parent();
                }
                let measurementCode = buttonObj.data("uniqueId");
                let apiRoute = buttonObj.data("apiRoute");
                let ward = buttonObj.data("ward");
                let sickRoom = buttonObj.data("sickRoom");
                let sickBed = buttonObj.data("sickBed");
                let name = buttonObj.data("name");
                let patientCode = buttonObj.data("patientCode");
                let measurementStatus = Number(buttonObj.data("measurementStatus"));
                let measurementInfo = `${ward}병동. ${sickRoom}호실. ${sickBed}병상. ${name}(${patientCode})`;
                if (measurementStatus !== CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START) {
                    // alert("측정 대기중에는 종료를 할 수 없습니다. \n삭제를 하셔야 합니다!");
                    custom.etc.customAlertForError(`측정 대기중에는 종료를 할 수 없습니다. \n삭제를 하셔야 합니다!`);
                    return false;
                }
                // let msg = `[${measurementInfo}] 측정을 완료하시겠습니까?`;
                // if (confirm(msg) === true) {
                //     if (measurementCode != null) {
                //         let passingParams = {
                //             measurementCode: measurementCode,
                //             // measurementStatus: CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,
                //             measurementStatus: CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START,
                //             dateTime: Date.getNow(),
                //             processType: "end"
                //         }
                //         let header = {
                //             "Content-Type": "application/json;charset=UTF-8",
                //             'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                //             'SX-Client-IP': null,
                //             'SX-API-ROUTE': apiRoute,
                //         }
                //         custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_INFO_STATUS, passingParams, successFunction, successParams, header);
                //         // custom.request.api(GBL.API.URL.MEASUREMENT.DELETE_MEASUREMENT_INFO, passingParams, successFunction, {}, header);
                //     }
                // }

                let processRun = function() {
                    let passingParams = {
                        measurementCode: measurementCode,
                        measurementStatus: CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,
                        dateTime: Date.getNow(),
                        processType: "end"
                    }
                    let header = {
                        "Content-Type": "application/json;charset=UTF-8",
                        'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                        'SX-Client-IP': null,
                        'SX-API-ROUTE': apiRoute,
                    }
                    custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_INFO_STATUS, passingParams, successFunction, successParams, header);
                }
                let modalId = "customAlert";
                let initParameter = {
                    msg: `[${measurementInfo}] <Br/ >측정을 종료하시겠습니까?`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        ok: {
                            callback: [
                                {
                                    name: processRun,
                                    params: [null]
                                },
                                {
                                    name: modal.globalClose,
                                    params: [modalId]
                                }
                            ]
                        },
                        cancel: {
                            callback: [
                                {
                                    name: modal.globalClose,
                                    params: [modalId]
                                }
                            ]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);


            },
            MEASUREMENT_ADD: function(choiceObjHtml, html) {
                let runFindPatient = function() {
                    let passingParams = {
                        inputValue: {
                            ward: selectObj.data("wardCode"),
                            sickRoom: selectObj.data("sickRoomCode")
                        }
                    }
                    GBL.MODULE.IS_LOADING['find_patient'] = Seers.Loader.moduleLoad("find_patient", "index", passingParams);
                }
                let selectObj = $(choiceObjHtml);
                let ward = selectObj.data("ward");
                let wardCode = selectObj.data("wardCode");
                let sickRoom = selectObj.data("sickRoom");
                let sickRoomCode = selectObj.data("sickRoomCode");
                let sickBed = selectObj.data("sickBed");
                let sickBedCode = selectObj.data("sickBedCode");
                let templateValue = {
                    id: "modalProcess",
                    processTitle: "등록",
                    ward: ward,
                    wardCode: wardCode,
                    sickRoom: sickRoom,
                    sickRoomCode: sickRoomCode,
                    sickBed: sickBed,
                    sickBedCode: sickBedCode,
                    DEVICE_TYPE: CUSTOM.DEVICE.TYPE.CODE
                }
                let m = new modal(templateValue);
                m.open(html, templateValue, [{name: CONST.UTIL.EVENT.MEASUREMENT_ADD_POST, params: [null]}, {name: runFindPatient, params: [null]}]);
            },
            MEASUREMENT_ADD_POST: function() {
                // 성별 셀렉트 박스 클릭
                CUSTOM.EVENT.HTML.push(".select_gender_for_data_form .label");
                $('.select_gender_for_data_form .label').on('click', function(){
                    CONST.UTIL.EVENT.SELECT_TOGGLE(".select_gender_for_data_form", ".select_gender_for_data_form .sex_option2");
                });
                // 성별 셀렉트 옵션 클릭
                CUSTOM.EVENT.HTML.push(".select_gender_for_data_form .sex_option2 .optionItem");
                $('.select_gender_for_data_form .sex_option2 .optionItem').off("click").on('click', function(e) {
                    e.preventDefault();
                    let selectOptionObj = $(this);
                    let gender = selectOptionObj.data("gender");
                    $('#dataForm').find("#gender").val(gender);
                    $('.select_gender_for_data_form').find("#buttonForDataFormSelectGender").text(selectOptionObj.text());
                    CONST.UTIL.EVENT.SELECT_TOGGLE(".select_gender_for_data_form", ".select_gender_for_data_form .sex_option2");
                });

                CUSTOM.EVENT.HTML.push(".buttonForDeviceFind");
                $('.buttonForDeviceFind').off("click").click(function(e) {
                    e.preventDefault();
                    DEVICE_CONST.UTIL.EVENT.BUTTON_FOR_DEVICE_FIND(e, this);
                });

                CUSTOM.EVENT.HTML.push(".buttonForDeviceInit");
                $('.buttonForDeviceInit').off("click").click(function(e) {
                    e.preventDefault();
                    DEVICE_CONST.UTIL.EVENT.BUTTON_FOR_DEVICE_INIT(e, this);
                });
                CUSTOM.EVENT.HTML.push("#dataForm");
                $('#dataForm').off("submit").submit(function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    CONST.UTIL.EVENT.MEASUREMENT_DATA_PROCESS();
                });
            },
            MEASUREMENT_DATA_PROCESS: function() {
                let successFunction = function(response, obj, passingParameter = null) {
                    if (response != null) {
                        if (passingParameter !== null) {
                            modal.globalClose(passingParameter.id);
                        }
                    }
                }
                let dataFormId = "dataForm";
                let form = etc.formParser(dataFormId);
                if (etc.formCheck(dataFormId) === true) {

                    // 장비정보는 하드코딩
                    let deviceInfoList = new Array();
                    if (form.hasOwnProperty("deviceECGMacAddress") === true && form.deviceECGMacAddress !== null) {
                        deviceInfoList.push({deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG, serialNumber: form.deviceECGSerialNumber, deviceCode: form.deviceECGDeviceCode, macAddress: form.deviceECGMacAddress})
                    }
                    if (form.hasOwnProperty("deviceTEMPMacAddress") === true && form.deviceTEMPMacAddress !== null) {
                        deviceInfoList.push({deviceType: CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE, serialNumber: form.deviceTEMPSerialNumber, deviceCode: form.deviceTEMPDeviceCode, macAddress: form.deviceTEMPMacAddress})
                    }
                    if (form.hasOwnProperty("deviceTAGMacAddress") === true && form.deviceTAGMacAddress !== null) {
                        deviceInfoList.push({deviceType: CUSTOM.DEVICE.TYPE.CODE.TAG, serialNumber: form.deviceTAGSerialNumber, deviceCode: form.deviceTAGDeviceCode, macAddress: form.deviceTAGMacAddress})
                    }
                    if (form.hasOwnProperty("deviceSPO2MacAddress") === true && form.deviceSPO2MacAddress !== null) {
                        deviceInfoList.push({deviceType: CUSTOM.DEVICE.TYPE.CODE.SPO2, serialNumber: form.deviceSPO2SerialNumber, deviceCode: form.deviceSPO2DeviceCode, macAddress: form.deviceSPO2MacAddress})
                    }
                    // 환자 정보
                    let patientInfo = null;

                    // 환자 기저질환 정보
                    let patientInfoDisease = null;

                    // 환자 입소증상 정보
                    let patientInfoSymptom = null;
                    let passingParams = {
                        requestUserCode: GBL.ACCOUNT.INFO.userCode,
                        organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                        wardCode: form.wardCode,
                        sickRoomCode: form.sickRoomCode,
                        sickBedCode: form.sickBedCode,
                        patientCode: form.patientCode,
                        name: form.name,
                        gender: form.gender,
                        age: form.age,
                        birthday: form.birthday,
                        ssn: null,
                        foreigner: CONST.DEFAULT.VALUE.FALSE,
                        phoneNumber: null,
                        guardianPhoneNumber: null,
                        duration: CONST.DEFAULT.VALUE.DURATION,
                        startDateTime: Date.getNow(),
                        deviceInfoList: deviceInfoList,
                        measurementStatus: CUSTOM.MEASUREMENT.STATUS.WAITING,
                        patientStatus: CONST.PATIENT.STATUS.TYPE.CODE.READY,
                        patientInfo: patientInfo,
                        patientInfoDisease: patientInfoDisease,
                        patientInfoSymptom: patientInfoSymptom
                    }
                    if (CONST.UTIL.MEASUREMENT_EXIST(form.wardCode, form.sickRoomCode, form.sickBedCode) === false) {
                        custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_INFO, passingParams, successFunction, {id: form.modalId});
                    }
                }
                return false;
            },
            MEASUREMENT_ALARM_ADD: function(selectObj, html, measurementInfo, styleParams = null) {
                measurementInfo.measurementAlarmSetting.scale = Number(measurementInfo.measurementAlarmSetting.scale);
                CONST.DATA.CHOICE_MEASUREMENT = measurementInfo;
                // let selectObj = $(choiceObjHtml);
                let type = selectObj.data("type");
                let templateValue = {
                    id: "modalProcessForRangeChange",
                    processTitle: "확인",
                    type: type,
                    measurementInfo: measurementInfo,
                }
                if (styleParams !== null) {
                    templateValue.styleParams = styleParams;
                }
                let m = new modal(templateValue);
                m.open(html, templateValue, CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD_POST);
            },
            MEASUREMENT_ALARM_ADD_POST: function() {
                CUSTOM.EVENT.HTML.push(".btn_check");
                $(`.btn_check`).off("click").click(function (e) {
                    e.preventDefault();
                    CONST.UTIL.EVENT.MEASUREMENT_ALARM_DATA_PROCESS();
                });
            },
            MEASUREMENT_ALARM_DATA_PROCESS: function() {
                let successFunction = function(response, obj, passingParameter = null) {
                    if (response != null) {
                        if (passingParameter !== null) {
                            modal.globalClose(passingParameter.id);
                        }
                    }
                }
                let dataFormId = "dataForm";
                let form = etc.formParser(dataFormId);
                if (etc.formCheck(dataFormId) === true) {
                    let passingParams = {
                        requester: GBL.ACCOUNT.INFO.userCode,
                        // measurementCode: CONST.DATA.CHOICE_MEASUREMENT.measurementCode
                        organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    }
                    let response = null;
                    if (form.type !== "GLOBAL") {
                        Object.assign(passingParams, Object.assign(CONST.DATA.CHOICE_MEASUREMENT.measurementAlarmSetting, form));
                        response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM, passingParams);
                    }
                    else {
                        let apiUrl = GBL.API.URL.GLOBAL.UPDATE;
                        if (CONST.DATA.CHOICE_MEASUREMENT.global === null) {
                            CONST.DATA.CHOICE_MEASUREMENT.global = {};
                            apiUrl = GBL.API.URL.GLOBAL.INSERT;
                        }
                        form['bioSignalsTrendSecond'] = Number(form['bioSignalsTrendSecond']);
                        Object.assign(passingParams, Object.assign(CONST.DATA.CHOICE_MEASUREMENT.global, form));
                        response = custom.request.api(apiUrl, passingParams);
                    }
                    // alarmUpdating = false;
                    // if (response.result === false) {
                    //     params.buttonObj.prop('checked', !params.buttonObj.is(':checked'));
                    // }
                    if (response.result === true) {
                        // alarm-change(푸시 수신) 모듈에서 공통으로 처리
                        // if (form.type === "ECG") {
                        //     $(`#HEART_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", true);
                        //     if (form.hrAlertAlarm === "1") {
                        //         $(`#HEART_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", false);
                        //     }
                        //     $(`#hrMax_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.heartRateMax);
                        //     $(`#hrMin_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.heartRateMin);
                        //     // 대시보드에서 측정을 선택했을 경우
                        //     if ($(`#hrMax_detail`).length > 0) {
                        //         $(`#hrMax_detail`).text(form.heartRateMax);
                        //         $(`#hrMin_detail`).text(form.heartRateMin);
                        //         $(`#HEART_MUTE_detail`).prop("checked", true);
                        //         if (form.hrAlertAlarm === "1") {
                        //             $(`#HEART_MUTE_detail`).prop("checked", false);
                        //         }
                        //     }
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.heartRateMax = form.heartRateMax;
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.heartRateMin = form.heartRateMin;
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.scale = Number(form.scale);
                        // }
                        // else if (form.type === "SPO2") {
                        //     $(`#SPO2_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", true);
                        //     if (form.spo2AlertAlarm === "1") {
                        //         $(`#SPO2_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", false);
                        //     }
                        //     // $(`#spo2Max_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.spo2Max);
                        //     $(`#spo2Min_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.spo2Min);
                        //     $(`#spo2HrMax_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.spo2HrMax);
                        //     $(`#spo2HrMin_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.spo2HrMin);
                        //     // 대시보드에서 측정을 선택했을 경우
                        //     if ($(`#spo2Min_detail`).length > 0) {
                        //         $(`#spo2Min_detail`).text(form.spo2Min);
                        //         $(`#SPO2_MUTE_detail`).prop("checked", true);
                        //         if (form.spo2AlertAlarm === "1") {
                        //             $(`#SPO2_MUTE_detail`).prop("checked", false);
                        //         }
                        //     }
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.spo2Min = form.spo2Min;
                        // }
                        // else if (form.type === "RESP") {
                        //     if (form.respAlertAlarm === "1") {
                        //         $(`#RESP_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", false);
                        //     }
                        //     else {
                        //         $(`#RESP_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", true);
                        //     }
                        //     $(`#respMax_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.respMax);
                        //     $(`#respMin_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.respMin);
                        //     // 대시보드에서 측정을 선택했을 경우
                        //     if ($(`#respMax_detail`).length > 0) {
                        //         $(`#respMax_detail`).text(form.respMax);
                        //         $(`#respMin_detail`).text(form.respMin);
                        //         $(`#RESP_MUTE_detail`).prop("checked", true);
                        //         if (form.respAlertAlarm === "1") {
                        //             $(`#RESP_MUTE_detail`).prop("checked", false);
                        //         }
                        //     }
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.respMax = form.respMax;
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.respMin = form.respMin;
                        // }
                        // else if (form.type === "TEMP") {
                        //     if (form.tempAlertAlarm === "1") {
                        //         $(`#TEMP_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", false);
                        //     }
                        //     else {
                        //         $(`#TEMP_MUTE_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).prop("checked", true);
                        //     }
                        //     $(`#tempMax_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.tempMax);
                        //     $(`#tempMin_${CONST.DATA.CHOICE_MEASUREMENT.measurementCode}`).text(form.tempMin);
                        //     // 대시보드에서 측정을 선택했을 경우
                        //     if ($(`#tempMax_detail`).length > 0) {
                        //         $(`#tempMax_detail`).text(form.tempMax);
                        //         $(`#tempMin_detail`).text(form.tempMin);
                        //         $(`#TEMP_MUTE_detail`).prop("checked", true);
                        //         if (form.tempAlertAlarm === "1") {
                        //             $(`#TEMP_MUTE_detail`).prop("checked", false);
                        //         }
                        //     }
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.tempMax = form.tempMax;
                        //     CUSTOM.MEASUREMENT_INFO.list[CONST.DATA.CHOICE_MEASUREMENT.measurementCode].measurementAlarmSetting.tempMin = form.tempMin;
                        // }
                        // else if (form.type === "GLOBAL") {
                        //     if (CONST.DATA.CHOICE_MEASUREMENT.global.hasOwnProperty("globalSettingId") === false) {
                        //         let temp = CONST.UTIL.SYNC_GET_MEASUREMENT_GLOBAL(CONST.DATA.CHOICE_MEASUREMENT.measurementCode);
                        //         CONST.DATA.CHOICE_MEASUREMENT.global = temp.globalVariableSetting;
                        //     }
                        // }
                        modal.globalClose(form.id);
                    }
                }
                return false;
            },
            SYNC_LATEST_SP02: function (measurementCode) {
                // 아래 부분에 실제 코드를 작성해주세요.
                // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
                // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
                // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode : measurementCode

                }
                let result = {
                    value: "-",
                    recordDateTime: null
                }
                let response = custom.request.api(GBL.API.URL.SP02.SELECT_LATEST, passingParams);
                if (response.result === true) {
                    if (response.spO2){
                        return response.spO2;
                    }else{
                        return result;
                    }
                }
                return result;
            },
            SYNC_LATEST_TEMP: function (measurementCode) {
                // 아래 부분에 실제 코드를 작성해주세요.
                // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
                // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
                // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode : measurementCode
                }
                let result = {
                    value: "-",
                    recordDateTime: null
                }
                let response = custom.request.api(GBL.API.URL.TEMP.SELECT_LATEST, passingParams);
                if (response.result === true) {
                    if (response.temperature){
                        return response.temperature;
                    }else{
                        return result;
                    }
                }
                return result;
            },
            SYNC_LATEST_ARTERIOTONY: function (measurementCode) {
                // 아래 부분에 실제 코드를 작성해주세요.
                // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
                // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
                // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode : measurementCode,
                    pageNumber : "1",
                    count : "1",
                    order : "DESC"
                }
                let result = {
                    diastolic: "-",
                    systolic: "-",
                    pulse: "-",
                    recordDateTime: null
                }
                let response = custom.request.api(GBL.API.URL.ARTERIOTONY.SELECT_PAGE, passingParams);
                if (response.result === true) {
                    if (response.bloodPressureList !== null) {
                        if (response.bloodPressureList.length > 0) {
                            return response.bloodPressureList[0]
                        }
                    }
                    return result;
                }
                return result;
            }
        }
    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
        CONST.DATA.INFO.index_for_history.contentName = CONST.DATA.CONTENT_NAME.index_for_history;


        CONST.GENDER.STRING[CONST.GENDER.CODE.NONE] = "-";
        CONST.GENDER.STRING[CONST.GENDER.CODE.MALE] = "남";
        CONST.GENDER.STRING[CONST.GENDER.CODE.FEMALE] = "여";
    }
}
CONST.INIT();