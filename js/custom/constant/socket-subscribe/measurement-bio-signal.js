"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/socket-subscribe/util/bio-signal.js${ver_string}`);
const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
const {API: BATTERY_API} = await import(`/js/custom/constant/battery/api.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const SUBSCRIBE_FUNC = async function(message) {
    const _checkBattery = async function(message) {
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        const {UTIL: MONITORING_LEAD_UTIL} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);

        // type: 디자인상의 해당 장치의 클래스 명
        // mode: show/hide
        /**
         * low battery 표시 변경
         * @param {string} type 디자인상의 해당 장치의 클래스 명
         * @param {number} mode show/hide
         * @description 디자인 상의 표시 클래스를 조건에 맞게 반전한다.
         *              로우 배터리가 아닌 경우는 장치가 연결된것으로 본다.
         * @returns {void}
         */
        const __changeBattery = function(type = 'ECG', mode = "show") {
            const __process = function(objectMeasurement) {
                // let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
                let _t = MONITORING_LEAD_UTIL.GET_PARENT_MEASUREMENT(message.measurementCode, message.parentMeasurementCode);
                let className = DEVICE_CONST.DESIGN_STATUS[type]['low-battery'];
                if (objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).hasClass(DEVICE_CONST.DESIGN_STATUS[type][`lead-off`]) === false && objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).hasClass(DEVICE_CONST.DESIGN_STATUS[type][`disconnect`]) === false) {
                    objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).removeClass(DEVICE_CONST.DESIGN_STATUS[type].on).removeClass(DEVICE_CONST.DESIGN_STATUS[type].off).removeClass(DEVICE_CONST.DESIGN_STATUS[type]['low-battery']).removeClass(DEVICE_CONST.DESIGN_STATUS[type]['lead-off']);
                    if(mode === `show`) {
                        objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).addClass(DEVICE_CONST.DESIGN_STATUS[type]['low-battery']);
                    }
                    else {
                        className = DEVICE_CONST.DESIGN_STATUS[type]['on'];
                        objectMeasurement.find(DEVICE_CONST.DESIGN_STATUS[type].selector).addClass(DEVICE_CONST.DESIGN_STATUS[type]['on']);
                    }
                    _t.deviceClass[type] = className;
                }
            }
            let objectMeasurement = $(`#div${message.measurementCode}`);
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                objectMeasurement = $(`.thync-measurement-monitor-for-header`);
            }
            __process(objectMeasurement);

            // 집중보기 실행시
            if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    __process($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`));
                }
            }
        }
        const __changeBatterInfoForSave = function(measurement, deviceType, checkTime, value) {
            let _d = null;
            let _r = null;
            let passingParams = {
                measurementCode: measurement.measurementCode,
                serialNumber: null,
                macAddress: null,
                deviceType: null,
                batteryValue: null,
                dateTime: null
            }
            if (measurement.deviceInfoList !== null) {
                for (let i = 0; i < measurement.deviceInfoList.length; i++) {
                    if (measurement.deviceInfoList[i].deviceType === deviceType) {
                        _d = measurement.deviceInfoList[i];
                    }
                }
            }
            // 2번 넣기, 알람 시점이라, 시작 시점은 시간만, 알람시점은 배터리 값과, 시간
            passingParams.serialNumber = _d.serialNumber;
            passingParams.macAddress = _d.macAddress;
            passingParams.deviceType = _d.deviceType;
            passingParams.dateTime = checkTime.toString('yyyy-MM-dd HH:mm:ss');
            _r = custom.request.api(BATTERY_API.INSERT_FOR_ALARM_CHECK, Array.deepCopy(passingParams));
            console.log("배터리 알람 체크 시작시간 - ", Array.deepCopy(passingParams), _r);
            if (_r.result === true) {
                passingParams.batteryValue = value;
                passingParams.dateTime = new Date().toString('yyyy-MM-dd HH:mm:ss');
                _r = custom.request.api(BATTERY_API.INSERT_FOR_ALARM_CHECK, Array.deepCopy(passingParams));
                console.log("배터리 알람 체크 종료시간 - ", Array.deepCopy(passingParams), _r);
                if (_r.result === true) {
                    GBL.CONSTANTS.set(`BATTERY_ALARM_FOR_SAVE.${_m.measurementCode}`, true, true);
                }
            }
        }
        const __preChangeBattery = function(message) {
            let type = `ECG`;
            let showType = `hide`;
            let _checkTime = null;
            if (message.deviceType == CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
                type = `TEMP`;
            }
            else if (message.deviceType == CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                type = `SPO2`;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true && message.deviceType == CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                if (message.hasOwnProperty(`batteryValue`) === true) {
                    if (message.batteryValue > 0) {
                        if (message.batteryValue <= CUSTOM.CHART.CHECK_BATTERY_RING_BLOOD_PRESSURE) {
                            __changeBattery(`RING_BLOOD_PRESSURE`, `show`);
                        }
                        else {

                            __changeBattery(`RING_BLOOD_PRESSURE`, `hide`);
                        }
                    }
                }
            }
            else if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true && message.deviceType == CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                if (message.hasOwnProperty(`batteryValue`) === true) {
                    if (message.batteryValue > 0) {
                        if (message.batteryValue <= CUSTOM.CHART.CHECK_BATTERY_CHARM_BLOOD_PRESSURE) {
                            __changeBattery(`CHARM_BLOOD_PRESSURE`, `show`);
                        }
                        else {

                            __changeBattery(`CHARM_BLOOD_PRESSURE`, `hide`);
                        }
                    }
                }
            }
            else {
                if (message.hasOwnProperty(`milliVolt`) === true) {
                    if (message.milliVolt > 0 ) {
                        if (message.milliVolt <= batteryMilliVolt.CHECK[type]) {
                            if (_m.battery.CHECK_TIME[type] === null) {
                                _m.battery.CHECK_TIME[type] = new Date();
                            }
                            else {
                                _checkTime = new Date(_m.battery.CHECK_TIME[type].getTime());
                                if (_checkTime.addSeconds(batteryMilliVolt.CHECK_TERM[type]) <= new Date()) {
                                    showType = `show`;
                                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BATTERY_ALARM_FOR_SAVE.IS_USE === true) {
                                        if (GBL.CONSTANTS.get(`BATTERY_ALARM_FOR_SAVE.${_m.measurementCode}`) === null) {
                                            __changeBatterInfoForSave(_m, message.deviceType, _m.battery.CHECK_TIME[type], message.milliVolt);
                                        }
                                    }
                                }
                            }
                        }
                        // else if (message.milliVolt >= batteryMilliVolt.NEW[type]) {
                        else {
                            _m.battery.CHECK_TIME[type] = null;
                            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BATTERY_ALARM_FOR_SAVE.IS_USE === true) {
                                GBL.CONSTANTS.set(`BATTERY_ALARM_FOR_SAVE.${_m.measurementCode}`, null, true);
                            }
                        }
                        __changeBattery(type, showType);
                    }
                }
            }
        }
        // 5이하
        const checkBattery = CUSTOM.CHART.CHECK_BATTERY;
        const batteryMilliVolt = CUSTOM.CHART.BATTERY_FOR_MILLI_VOLT;
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
        // if(message.deviceType == CUSTOM.DEVICE.TYPE.CODE.ECG) {
        //     if(1 <= message.batteryValue && message.batteryValue <= checkBattery && message.bioSignalData.ecgDataList !== null) {
        //         __changeBattery();
        //     }
        //     else {
        //         __changeBattery("ECG", "hide");
        //     }
        // }
        // // 체온
        // if(message.deviceType == CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
        //     if(1 <= message.batteryValue && message.batteryValue <= checkBattery && message.bioSignalData.tempDataList !== null) {
        //         __changeBattery("TEMP");
        //     }
        //     else {
        //         __changeBattery("TEMP", "hide");
        //     }
        // }
        // // 산소포화도
        // if(message.deviceType == CUSTOM.DEVICE.TYPE.CODE.SPO2) {
        //     if(1 <= message.batteryValue && message.batteryValue <= checkBattery && message.bioSignalData.ppgDataList !== null) {
        //         __changeBattery("SPO2");
        //     }
        //     else {
        //         __changeBattery("SPO2", "hide");
        //     }
        // }
        __preChangeBattery(message);
    }
    const _changeRespondingStatus = function(measurementCode, value) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.respondingStatus = value;
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
    }

    if ((message.hasOwnProperty("bioSignalSimpleData") === true && message.bioSignalSimpleData !== null) || (message.hasOwnProperty("bioSignalData") === true && message.bioSignalData !== null)) {

        let arrhythmiaInfo = null;
        let outOfRangeInfo = null;
        let rtls = null;
        let fallBed = null;


        /**
         * 생체신호(모니터링 목록) 데이타 처리
         */
        if (message.hasOwnProperty("bioSignalSimpleData") === true && message.bioSignalSimpleData !== null)  {
            // 배터리 체크(왜 주석처리했을까? 실수 였겠지,, 특정 측정만 확인하려고 하다가 반영시 실수로 했겠지. 다시 반영
            // 20250808 zaid
            // if(message.measurementCode === "KR_HUMC_2302171351_BD5C") {
            //     CONST.UTIL._checkBattery(message);
            // }
            _checkBattery(message);
            /**
             * 사용하지 않는 측정 여부 확인
             */
            // 개발을 위한 하드 코딩
            if(CUSTOM.CHART.CONFIG.IGNORE.codes.indexOf(message.measurementCode) === -1) {
                /**
                 * 부정맥 관련 처리
                 */
                if(message.bioSignalSimpleData.arrhythmiaCount > 0) {
                    arrhythmiaInfo = {
                        arrhythmiaCount: message.bioSignalSimpleData.arrhythmiaCount,
                        arrhythmiaType: message.bioSignalSimpleData.arrhythmiaType,
                        arrhythmiaStatus: message.bioSignalSimpleData.arrhythmiaStatus,
                        arrhythmiaLevel: message.bioSignalSimpleData.alarmLevel,
                        arrhythmiaDateTime: new Date().toString('yyyy-MM-dd HH:mm:ss'),
                    }
                    // 부정맥이 발생하면, 현재 측정정보의 respondingStatus 값을 none 으로 바꿔준다.
                    // 뒤에서 현재 측정정보의 respondingStatus 값이 end로 되어 있어, 처리가 난감하다.
                    _changeRespondingStatus(message.measurementCode, message.bioSignalSimpleData.arrhythmiaStatus);
                }
                /**
                 * 각 측정별 범위 이탈 처리
                 */
                outOfRangeInfo = {
                    ews: {
                        value: message.bioSignalSimpleData.ews > -1 ? message.bioSignalSimpleData.ews : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    ca: {
                        value: message.bioSignalSimpleData.caLevel > 0 ? message.bioSignalSimpleData.caLevel : -9,
                        // value: [1, 2, 3, 4, 5].random(`val`),
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    resp: {
                        value: message.bioSignalSimpleData.resp > 0 ? message.bioSignalSimpleData.resp : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    temp: {
                        value: message.bioSignalSimpleData.temp > 0 ? message.bioSignalSimpleData.temp : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    spo2: {
                        value: message.bioSignalSimpleData.spo2 > 0 ? message.bioSignalSimpleData.spo2 : -9,
                        type: message.bioSignalSimpleData.spo2DataType
                    },
                    hr: {
                        value: message.bioSignalSimpleData.hr > 0 ? message.bioSignalSimpleData.hr : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    pvc: {
                        value: message.bioSignalSimpleData.pvcCount > 0 ? message.bioSignalSimpleData.pvcCount : -9, // 값을 세팅하기 위해서 처리, 향후 경고를 표시하게 된다면 사용
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    st: {
                        value: message.bioSignalSimpleData.stSegment > -1 ? message.bioSignalSimpleData.stSegment : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    nbp: {
                        dia: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        sys: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        pulse: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        }
                    },
                    measurementCode: message.measurementCode,
                    type: "simple"
                }
                // if (message.bioSignalSimpleData.tempDataList !== null && message.bioSignalSimpleData.tempDataList[0].dataType === BIO_SIGNAL_CONST.SAVE_DATA_TYPE.USER) {
                //     outOfRangeType.temp = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.USER;
                // }
                // if (message.bioSignalData.spO2DataList !== null && message.bioSignalData.spO2DataList[0].dataType === BIO_SIGNAL_CONST.SAVE_DATA_TYPE.USER) {
                //     outOfRangeType.spo2 = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.USER;
                // }

                // 장치 연결 처리 CUSTOM.DEVICE.TYPE.STR.ECG, CUSTOM.DEVICE.TYPE.STR.TEMP, CUSTOM.DEVICE.TYPE.STR.SPO2
                // $(`#div${message.measurementCode}`).find(DEVICE_CONST.DESIGN_STATUS[CUSTOM.DEVICE.TYPE.STR.ECG].selector).removeClass(DEVICE_CONST.DESIGN_STATUS[CUSTOM.DEVICE.TYPE.STR.ECG].on).removeClass(DEVICE_CONST.DESIGN_STATUS[CUSTOM.DEVICE.TYPE.STR.ECG].off).removeClass(DEVICE_CONST.DESIGN_STATUS[CUSTOM.DEVICE.TYPE.STR.ECG]['low-battery']).removeClass(DEVICE_CONST.DESIGN_STATUS[CUSTOM.DEVICE.TYPE.STR.ECG]['lead-off']);
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true || GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
                    const DELETE_YELLOW_ALARM = await BIO_SIGNAL_UTIL._DELETE_YELLOW_ALARM(message);

                    // 범위 이탈 알람 제거
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true) {
                        DELETE_YELLOW_ALARM.CLASS();
                    }
                    // 마지막 신호 제거(장치 상태를 확인하고 처리)
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
                        outOfRangeInfo = DELETE_YELLOW_ALARM.LAST_VALUE(outOfRangeInfo);
                        DELETE_YELLOW_ALARM.CLASS();
                    }
                }

                /**
                 * rtls 처리(현재는 gateway 정보 표시, 그래서 모듈로 처리, 표시할 데이타가 있으면, 해당 측정에 디자인을 추가하여 absolute로 처리)
                 * 목록은 향후에 처리
                 */
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).RTLS.IS_USE === true && message.hasOwnProperty(`serialNumber`) === true && message.serialNumber !== null) {

                }
                /**
                 * 낙상
                 */
                if(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true && message.bioSignalSimpleData.hasOwnProperty(`fallValue`) === true) {
                    let _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.NONE;
                    if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                        // 낙상이 발생했을때만 유효처리
                        if (message.bioSignalSimpleData.fallValue === FALL_BED_CONST_ADD.EVENT_TYPE.LEVEL.WARNING) {
                            _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING;
                            fallBed = {
                                measurementCode: message.measurementCode,
                                fallBed: {
                                    className: _f
                                }
                            }
                        }
                    }
                }
            }
        }

        /**
         * 생체신호(대시보드/ 모니터링 상세보기) 데이타 처리
         */
        if (message.hasOwnProperty("bioSignalData") === true && message.bioSignalData !== null) {
            // 배터리 체크
            _checkBattery(message);
            /**
             * 사용하지 않는 측정 여부 확인
             */
            if(CUSTOM.CHART.CONFIG.IGNORE.codes.indexOf(message.measurementCode) === -1) {
                /**
                 * 부정맥 관련 처리
                 */
                if(message.bioSignalData.arrhythmiaCount > 0) {
                    arrhythmiaInfo = {
                        arrhythmiaCount: message.bioSignalData.arrhythmiaCount,
                        arrhythmiaType: message.bioSignalData.arrhythmiaType,
                        arrhythmiaStatus: message.bioSignalData.arrhythmiaStatus,
                        arrhythmiaLevel: message.bioSignalData.alarmLevel,
                        arrhythmiaDateTime: new Date().toString('yyyy-MM-dd HH:mm:ss'),
                    }
                    // 부정맥이 발생하면, 현재 측정정보의 respondingStatus 값을 none 으로 바꿔준다.
                    // 뒤에서 현재 측정정보의 respondingStatus 값이 end로 되어 있어, 처리가 난감하다.
                    _changeRespondingStatus(message.measurementCode, message.bioSignalData.arrhythmiaStatus);
                }
                /**
                 * 각 측정별 범위 이탈 처리
                 */
                outOfRangeInfo = {
                    ews: {
                        value: message.bioSignalData.ewsDataList !== null ? message.bioSignalData.ewsDataList[0].value : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    ca: {
                        value: message.bioSignalData.ewsDataList !== null ? (message.bioSignalData.ewsDataList[0].caLevel > 0 ? message.bioSignalData.ewsDataList[0].caLevel : -9) : -9,
                        // value: Array.random(`val`, [1, 2, 3, 4, 5]),
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    resp: {
                        value: message.bioSignalData.respDataList !== null ? message.bioSignalData.respDataList[0].value : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    temp: {
                        value: message.bioSignalData.tempDataList !== null ? message.bioSignalData.tempDataList[0].value : -9,
                        type: message.bioSignalData.tempDataList !== null ? message.bioSignalData.tempDataList[0].dataType : BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    spo2: {
                        value: message.bioSignalData.spO2DataList !== null ? message.bioSignalData.spO2DataList[0].value : -9,
                        type: message.bioSignalData.spO2DataList !== null ? message.bioSignalData.spO2DataList[0].dataType : BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    hr: {
                        value: message.bioSignalData.heartRateDataList !== null ? message.bioSignalData.heartRateDataList[0].value : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    pvc: {
                        value: -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    st:{
                        value: message.bioSignalData.stSegment !== 0 ? message.bioSignalData.stSegment : -9,
                        type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                    },
                    nbp: {
                        dia: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        sys: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        pulse: {
                            value: -9,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        }
                    },
                    measurementCode: message.measurementCode,
                    type: "default"
                }

                if (message.bioSignalData.pvcCountData.hasOwnProperty(`value`) === true) {
                    if (message.bioSignalData.pvcCountData.value > 0) {
                        outOfRangeInfo.pvc.value = message.bioSignalData.pvcCountData.value;
                    }
                }

                // 산소 포화도는 3초(3개)중에 max값으로 보이게 처리
                // 3초 모두가 min 이하일 경우에만 이탈로 간주처
                outOfRangeInfo = await BIO_SIGNAL_UTIL._CHANGE_SPO2_VALUE(message, outOfRangeInfo);

                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true || GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
                    const DELETE_YELLOW_ALARM = await BIO_SIGNAL_UTIL._DELETE_YELLOW_ALARM(message);

                    // 범위 이탈 알람 제거
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true) {
                        DELETE_YELLOW_ALARM.CLASS();
                    }
                    // 마지막 신호 제거(장치 상태를 확인하고 처리)
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
                        outOfRangeInfo = DELETE_YELLOW_ALARM.LAST_VALUE(outOfRangeInfo);
                        DELETE_YELLOW_ALARM.CLASS();
                    }
                }

                // // 어쩔수 없이 아산 데모 코드 넣는것으로.(향후 필요 없을경우 제거), # 아산, 아산데모, 아산 데모
                // // 독립적으로 코드 넣기가 어려움
                // if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
                //     const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
                //
                //     // 3개가 모두 범위 이탈을 했을경우에만 경고 처리, 2개 이하일 경우에는 최고값으로 처리
                //     const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
                //     if (outOfRangeInfo.spo2.value !== -9) {
                //     //     const checkTerm = 6; //seconds
                //     //     const spo2 = message.bioSignalData.spO2DataList;
                //     //     const spo2Min = _m.measurementAlarmSetting.spo2Min;
                //     //     const getLastDateTimeObj = Array.deepCopy(_m.measurementAlarmSetting.spo2GetLastDateTime) ?? null;
                //     //     const getValidType = _m.measurementAlarmSetting.spo2GetValidType ?? "none";
                //     //     const _obj = Array.deepCopy(getLastDateTimeObj);
                //     //     let isValid = true;
                //     //     if (outOfRangeInfo.spo2.value < spo2Min) {
                //     //         for (let i = 0; i < spo2.length; i++) {
                //     //             if (spo2[i].value > spo2Min) {
                //     //                 isValid = false;
                //     //                 break;
                //     //             }
                //     //         }
                //     //         if (isValid === true) {
                //     //             if (getLastDateTimeObj !== null) {
                //     //                 if (getLastDateTimeObj.addSeconds(checkTerm) > new Date(spo2[0].dateTime)) {
                //     //                     console.log("false");
                //     //                     isValid = false;
                //     //                 }
                //     //             }
                //     //             else {
                //     //                 isValid = false;
                //     //             }
                //     //         }
                //     //         if (isValid === false) {
                //     //             outOfRangeInfo.spo2.value = -9;
                //     //             if (getValidType === "none") {
                //     //                 _m.measurementAlarmSetting.spo2GetValidType = "start";
                //     //                 _m.measurementAlarmSetting.spo2GetLastDateTime = new Date(spo2[0].dateTime);
                //     //
                //     //             }
                //     //         }
                //     //         else {
                //     //             if (getValidType === "start") {
                //     //                 console.log("getValidType:::", getValidType);
                //     //                 console.log("spo2::::", spo2);
                //     //                 console.log("message.measurementCode::::", message.measurementCode);
                //     //                 console.log("getLastDateTimeObj::::", getLastDateTimeObj);
                //     //                 console.log("getLastDateTimeObj.addSeconds(checkTerm)::::", _obj.addSeconds(checkTerm));
                //     //                 console.log("Date(spo2[0].dateTime::::", new Date(spo2[0].dateTime));
                //     //             }
                //     //         }
                //     //     }
                //     //     else {
                //     //         _m.measurementAlarmSetting.spo2GetLastDateTime = null;
                //     //         _m.measurementAlarmSetting.spo2GetValidType = "none";
                //     //     }
                //     // }
                //     // GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${message.measurementCode}`, _m, true);
                //         const spo2 = message.bioSignalData.spO2DataList;
                //         const spo2Min = _m.measurementAlarmSetting.spo2Min;
                //         let isMin = true;
                //         for (let i = 0; i < spo2.length; i++) {
                //             if (spo2[i].value > spo2Min) {
                //                 isMin = false;
                //                 break;
                //             }
                //         }
                //         if (isMin === false) {
                //             if (outOfRangeInfo.spo2.value < spo2Min) {
                //                 console.log(`spo2,,,1(${new Date().toString('yyyy-MM-dd HH:mm:ss')}):::::`, spo2);
                //             }
                //             outOfRangeInfo.spo2.value = Number.max(spo2, `value`);
                //         }
                //         if (isMin === true) {
                //             console.log(`spo2,,,2(${new Date().toString('yyyy-MM-dd HH:mm:ss')}):::::`, spo2);
                //         }
                //     }
                //
                //     // 산소포화도의 상태가 리드오프,디스커넥트 이면 -9, 알람제거
                //     const classesToCheckSpo2 = [DEVICE_CONST.DESIGN_STATUS['SPO2']['off'], DEVICE_CONST.DESIGN_STATUS['SPO2']['lead-off'], DEVICE_CONST.DESIGN_STATUS['SPO2']['disconnect']];
                //     const classesToCheckHr = [DEVICE_CONST.DESIGN_STATUS['ECG']['off'], DEVICE_CONST.DESIGN_STATUS['ECG']['lead-off'], DEVICE_CONST.DESIGN_STATUS['ECG']['disconnect']];
                //     const hasAnyClassSpo2 = classesToCheckSpo2.some(cls => $(`#div${message.measurementCode} ${DEVICE_CONST.DESIGN_STATUS['SPO2'].selector}`).hasClass(cls));
                //     const hasAnyClassHr = classesToCheckHr.some(cls => $(`#div${message.measurementCode} ${DEVICE_CONST.DESIGN_STATUS['ECG'].selector}`).hasClass(cls));
                //     if (hasAnyClassSpo2 === true) {
                //         $(`#div${message.measurementCode} .sp02-cont.warning-spo2`).removeClass(`warning`);
                //         $(`#div${message.measurementCode} #value-spo2`).text(`-`);
                //         outOfRangeInfo.spo2.value = -9;
                //         $(`#div${message.measurementCode} .sp02-cont.warning-spo2`).css(`cursor`, `default`).off(`click`);
                //     }
                //     if (hasAnyClassHr === true) {
                //         $(`#div${message.measurementCode} .hr-cont.warning-hr`).removeClass(`warning`);
                //         $(`#div${message.measurementCode} #value-hr`).text(`-`);
                //         $(`#div${message.measurementCode} .hr-cont.warning-hr`).css(`cursor`, `default`).off(`click`);
                //         $(`#div${message.measurementCode} #value-pvc`).text(`-`);
                //         $(`#div${message.measurementCode} .resp-cont.warning-resp`).removeClass(`warning`);
                //         $(`#div${message.measurementCode} .resp-cont.warning-resp`).css(`cursor`, `default`).off(`click`);
                //         $(`#div${message.measurementCode} #value-resp`).text(`-`);
                //         $(`#div${message.measurementCode} .ews-cont.warning-ews`).removeClass(`warning`);
                //         $(`#div${message.measurementCode} .ews-cont.warning-ews`).css(`cursor`, `default`).off(`click`);
                //         $(`#div${message.measurementCode} #value-ews`).text(`-`);
                //         outOfRangeInfo.hr.value = -9;
                //         outOfRangeInfo.pvc.value = -9;
                //         outOfRangeInfo.resp.value = -9;
                //         outOfRangeInfo.ews.value = -9;
                //     }
                // }

                /**
                 * 그래프 관련 데이타만 따로 처리릏 한다.
                 */
                for (let key in CUSTOM.CHART.CONFIG) {
                    if(message.deviceType == CUSTOM.CHART.CONFIG[key]['deviceType'] && CUSTOM.CHART.CONFIG[key]['use'] === true && CUSTOM.CHART.CONFIG.IGNORE.codes.indexOf(message.measurementCode) === -1) {
                        if(key !== CUSTOM.DEVICE.TYPE.STR.ECG && key !== CUSTOM.DEVICE.TYPE.STR.SPO2_PPG) {
                            continue;
                        }
                        if(message.bioSignalData[CUSTOM.CHART.CONFIG[key]['receiveVariable']] != null) {
                            // 하위 함수에서 그래프만 처리하는 장치만 처리를 하게 조건이 추가된다.
                            BIO_SIGNAL_UTIL._RECEIVE(key, message);
                        }
                    }
                }

                /**
                 * rtls 처리(현재는 gateway 정보 표시, 그래서 모듈로 처리, 표시할 데이타가 있으면, 해당 측정에 디자인을 추가하여 absolute로 처리)
                 * 목록은 향후에 처리
                 */
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).RTLS.IS_USE === true && message.hasOwnProperty(`serialNumber`) === true && message.serialNumber !== null) {
                    rtls = {
                        measurementCode: message.measurementCode,
                        gateway: {
                            serialNumber: message.requester,
                            etc: message.gatewayInfoEtc,
                        }
                    }
                }

                /**
                 * 낙상
                 */
                if(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true && message.bioSignalData.hasOwnProperty(`fallValue`) === true) {
                    let _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.NONE;
                    if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                        // 낙상이 발생했을때만 유효처리
                        if (message.bioSignalData.fallValue === FALL_BED_CONST_ADD.EVENT_TYPE.LEVEL.WARNING) {
                            _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING;
                            fallBed = {
                                measurementCode: message.measurementCode,
                                fallBed: {
                                    className: _f
                                }
                            }
                        }
                    }
                }
            }
        }
        /**
         * 부정맥 데이타 처리(위에서 정보를 복사하여 공통 처리한다.)
         */
        if (arrhythmiaInfo !== null) {
            // 구독만 하위 리드값으로 하고, 나머지 모든 처리는 부모 측청코드로 사용한다.
            Seers.Loader.moduleLoad("emergency", "index", {measurementCode: message.parentMeasurementCode, type: "red", arrhythmiaCount: arrhythmiaInfo.arrhythmiaCount, arrhythmiaType: arrhythmiaInfo.arrhythmiaType, arrhythmiaStatus: arrhythmiaInfo.arrhythmiaStatus, arrhythmiaLevel: arrhythmiaInfo.arrhythmiaLevel, arrhythmiaDateTime: arrhythmiaInfo.arrhythmiaDateTime});
        }
        /**
         * 각 측정별 범위 이탈 처리(위에서 정보를 복사하여 공통 처리한다.)
         */
        if (outOfRangeInfo !== null && (outOfRangeInfo.ews !== -9 || outOfRangeInfo.resp !== -9 || outOfRangeInfo.temp !== -9 || outOfRangeInfo.spo2 !== -9 || outOfRangeInfo.hr !== -9 || outOfRangeInfo.st !== -9)) {
            Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        }
        /**
         * 혈압 푸시 처리
         */
        if (message.hasOwnProperty("deviceType") === true && (message.deviceType == CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE || message.deviceType == CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE || message.deviceType == CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE)) {
            // emergency 는 하위 모델안에서 따로 처리한다.
            Seers.Loader.moduleLoad("socket-for-blood-pressure", "index", message);
        }
        /**
         * 장치 상태 처리
         */
        if (message.hasOwnProperty("deviceStatusInfo") === true && message.deviceStatusInfo !== null) {
            // /**
            //  * 리드오프, 블루투스 끊김 처리
            //  */
            // if (message.deviceStatusInfo.status === CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF || message.deviceStatusInfo.status === CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED) {
            //     Seers.Loader.moduleLoad(`emergency`, `index`, {measurementCode: message.measurementCode, type: `blue`, status: message.deviceStatusInfo.status, deviceType: message.deviceType});
            // }
            // /**
            //  * 리드 온
            //  */
            // if (message.deviceStatusInfo.status === CUSTOM.DEVICE.STATUS.CODE.LEAD_ON) {
            //     SOCKET_MEASUREMENT_UTIL.CHANGE_DEVICE_CONNECT(message.deviceStatusInfo);
            // }

            // thync 에서는 장비 아이콘을 변경해서 위에서 처럼 할 필요가 없다.
            // 장비의 상태를 변경해주고, 장비 이미지를 바꿔주면 된다.
            // 왜 여기에 했을까?
            // event 쪽으로 온다. event 쪽에다 처리 여긴 주석처리
            // DEVICE_CONNECT_UTIL.RUN_CHANGE(message.deviceStatusInfo);
        }
        /**
         * rtls 처리
         */
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).RTLS.IS_USE === true && rtls !== null) {
            Seers.Loader.moduleLoad("rtls", "index", rtls);
        }
        /**
         * fall-bed의 위치 처리
         */
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true && rtls !== null) {
            rtls.type = `change-location`;
            Seers.Loader.moduleLoad("fall-bed", "index", rtls);
        }
        /**
         * fall-bed의 이벤트 처리
         */
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                if (fallBed !== null) {
                    fallBed.type = `change-class`;
                    // 낙상 독립적으로 처리하기로 해서, 경보해제는 주석처리(25.02.10 개발 시작)
                    // fallBed.callback = FALL_BED_UTIL.PARAM_ACTIVATE;
                    fallBed.createTime = new Date().toString('yyyy-MM-dd HH:mm:ss');
                    Seers.Loader.moduleLoad("fall-bed", "index", fallBed);
                }
            }
        }
    }


    // 배터리 알람 해제를 위해 임시 값
    // if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BATTERY_ALARM_FOR_SAVE.IS_USE === true) {
    //     if (GBL.CONSTANTS.get(`BATTERY_ALARM_FOR_SAVE.THYNC_2412091332_8J17`) === true) {
    //         console.log("setTimeout");
    //         setTimeout(function() {
    //             _checkBattery({
    //                 "deviceType": 1,
    //                 "serialNumber": "A027890",
    //                 "macAddress": "08:D5:C0:50:6C:F2",
    //                 "measurementCode": "THYNC_2412091332_8J17",
    //                 "lead": 2,
    //                 "parentMeasurementCode": "THYNC_2412091332_8J17",
    //                 "batteryValue": 85,
    //                 "milliVolt": 3000,
    //                 "deviceStatusInfo": null,
    //                 "dateTime": "2024-12-19 10:17:22",
    //                 "requester": "B002247",
    //                 "gatewayInfoEtc": "테스트 용"
    //             });
    //         }, 1000);
    //     }
    // }
}

export const UN_SUBSCRIBE_FUNC = function(addParams) {
    for(let objKey in CUSTOM.CHART.CONFIG) {
        if(CUSTOM.CHART.CONFIG[objKey].use === true) {
            custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), function(data) {console.log("init")}, {processType: "init", measurementCode: addParams.measurementCode, type: objKey});
        }
    }
}