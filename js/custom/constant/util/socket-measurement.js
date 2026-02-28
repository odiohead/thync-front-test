`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
const {API: TEMP_API} = await import(`/js/custom/constant/data-init/api/temp.js${ver_string}`);
const {API: SPO2_API} = await import(`/js/custom/constant/data-init/api/spo2.js${ver_string}`);
const {UTIL: ARTERIOTONY_UTIL} = await import(`/js/custom/constant/util/arteriotony.js${ver_string}`);
const {UTIL: ALARM_UTIL} = await import(`/js/custom/constant/util/monitoring/alarm.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {CONST: NBP_CONST} = await import(`/js/custom/constant/monitoring/nbp.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    // GET_DEVICE_STATUS_MATCH_CLASS: function(type = CUSTOM.DEVICE.TYPE.CODE.ECG, measurement = null) {
    //     let statusClass = `on`;
    //     // 모니터링 > 상세, 대시보드 에서는 현재 다른 측정의 이벤트가 올 수 있다.
    //     // 그렇기 때문에 예외 처리 추가
    //     if (measurement !== null && measurement.deviceInfoList.length > 0) {
    //         for (let i = 0; i < measurement.deviceInfoList.length; i++) {
    //             if (measurement.deviceInfoList[i].deviceType === type) {
    //                 if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF) {
    //                     statusClass = `lead-off`;
    //                     break;
    //                 }
    //                 if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED) {
    //                     statusClass = `disconnect`;
    //                     break;
    //                 }
    //             }
    //         }
    //     }
    //     return statusClass;
    // },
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
                if (deviceList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                    result += ",RING_BLOOD_PRESSURE";
                }
                if (deviceList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                    result += ",CHARM_BLOOD_PRESSURE";
                }
            }
        }
        return result;
    },

    SET_DASHBOARD_ALL_DATAS: function() {
        let _r = GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`);
        if (_r !== null) {
            for (let j = 0; j < _r.length; j++) {
                let _m = _r[j].sickBedDatas;
                _r[j].monitoringMeasurements = 0;
                if (_m !== null) {
                    for (let i = 0; i < _m.length; i++) {
                        _m[i].measurement = null;
                        if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                            _r[j].monitoringMeasurements++;
                            _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                        }
                    }
                }
            }
            GBL.CONSTANTS.set(`FULL-MONITORING.all-dashboard-datas`, _r, true);
        }
    },

    SET_DEFAULT_MEASUREMENT_INFO: function(measurement) {
        measurement.emergencyInfo = {
            red: {
                arrhythmiaCount: 0,
                arrhythmiaType: null,
                arrhythmiaStatus: null,
                arrhythmiaLevel: null,
                arrhythmiaDateTime: null
            },
            yellowHr: false,
            yellowEws: false,
            yellowCa: false,
            yellowTemp: false,
            yellowTempMin: false,
            yellowTempMax: false,
            yellowSpo2: false,
            yellowResp: false,
            yellowNbp: false,
            blueHr: false,
            blueTemp: false,
            blueSpo2: false,
            pause: {
                startDateTime: null,
                endDateTime: null,
                time: 60, // seconds
                intervalObj: null
            }
        };
        measurement.fallBedInfo = {
            happened: false,
            happenedDatetime: null
        };
        if (measurement.measurementAlarmSetting === null) {
            measurement.measurementAlarmSetting = {};
        }
        measurement.measurementAlarmSetting.nowValue = {
            hr: `-`,
            hrDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            resp: `-`,
            respDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            temp: `-`,
            tempDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            spo2: `-`,
            spo2DataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            ews: `-`,
            ewsDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            ca: `-`,
            caDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            pvc: `-`,
            pvcDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            nbpDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            nbpPulse: `-`, // 초기 세팅을 위해 사용만 한다.
            nbpSystolic: `-`, // 초기 세팅을 위해 사용만 한다.
            nbpDiastolic: `-`, // 초기 세팅을 위해 사용만 한다.
            nbpRecordDateTime: null,// 초기 세팅을 위해 사용만 한다.
            nbpBloodPressureTypeForParsing: `NBP`,
            st: `-`,
            stDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        };
        if (measurement.hasOwnProperty(`alarmClearStatus`) === false) {
            let _p = ALARM_UTIL.GET_ALARM_PAUSE(measurement.measurementCode);
            if (_p.result === true && _p.alarmClearStatus !== null) {
                measurement.emergencyInfo.pause.alarmClearStatus = _p.alarmClearStatus.alarmClearStatus;
                measurement.emergencyInfo.pause.startDateTime = _p.alarmClearStatus.startDateTime;
                measurement.emergencyInfo.pause.endDateTime = _p.alarmClearStatus.endDateTime;
                measurement.emergencyInfo.pause.time = _p.alarmClearStatus.alarmClearDuration * 60;
            }
        }
        else {
            if (measurement.alarmClearStatus !== null && measurement.alarmClearStatus.hasOwnProperty(`alarmClearStatus`) === true) {
                measurement.emergencyInfo.pause.alarmClearStatus = measurement.alarmClearStatus.alarmClearStatus;
                measurement.emergencyInfo.pause.startDateTime = measurement.alarmClearStatus.startDateTime;
                measurement.emergencyInfo.pause.endDateTime = measurement.alarmClearStatus.endDateTime;
                measurement.emergencyInfo.pause.time = measurement.alarmClearStatus.alarmClearDuration * 60;
            }
            else {
                measurement.emergencyInfo.pause.alarmClearStatus = MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_END;
                measurement.emergencyInfo.pause.startDateTime = null;
                measurement.emergencyInfo.pause.endDateTime = null;
                measurement.emergencyInfo.pause.time = 5 * 60;
            }
        }
        if (measurement.hasOwnProperty(`lastBloodPressure`) === false) {
            measurement.lastBloodPressure = ARTERIOTONY_UTIL.SYNC_LATEST_ARTERIOTONY(measurement.measurementCode);
            measurement.lastSpo2 = UTIL.SYNC_LATEST_SP02(measurement.measurementCode);
            measurement.lastTemperature = UTIL.SYNC_LATEST_TEMP(measurement.measurementCode);
        }
        // if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
        //     measurement.lastSpo2 = null;
        // }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
            measurement.lastSpo2 = null;
            measurement.lastTemperature = null;
            measurement.lastBloodPressure = null;
        }
        if (measurement.hasOwnProperty(`global`) === false) {
            measurement.global = UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurement.measurementCode);
        }
        if (measurement.lastBloodPressure !== null && measurement.lastBloodPressure.pulse !== `-` && measurement.lastBloodPressure.pulse !== ``) {
            measurement.measurementAlarmSetting.nowValue.nbpPulse = measurement.lastBloodPressure.pulse;
            measurement.measurementAlarmSetting.nowValue.nbpSystolic = measurement.lastBloodPressure.systolic;
            measurement.measurementAlarmSetting.nowValue.nbpDiastolic = measurement.lastBloodPressure.diastolic;
            measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = measurement.lastBloodPressure.recordDateTime;
            measurement.measurementAlarmSetting.nowValue.nbpDataType = measurement.lastBloodPressure.dataType;
            measurement.measurementAlarmSetting.nowValue.nbpBloodPressureType = measurement.lastBloodPressure.bloodPressureType;
            measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[measurement.lastBloodPressure.bloodPressureType];
        }
        if (measurement.lastTemperature !== null) {
            measurement.measurementAlarmSetting.nowValue.temp = measurement.lastTemperature.value.toFixed(1);
            measurement.measurementAlarmSetting.nowValue.tempDataType = measurement.lastTemperature.dataType;
        }
        if (measurement.lastSpo2 !== null) {
            measurement.measurementAlarmSetting.nowValue.spo2 = measurement.lastSpo2.value;
            measurement.measurementAlarmSetting.nowValue.spo2DataType = measurement.lastSpo2.dataType;
        }
        // if (measurement.lastSt !== null) {
        //     measurement.measurementAlarmSetting.nowValue.st = measurement.lastSt;
        //     measurement.measurementAlarmSetting.nowValue.stDataType = measurement.lastSt.dataType;
        // }
        // if (measurement.useDeviceList.indexOf(`ECG`) === -1 && measurement.lastBloodPressure !== null && (measurement.lastBloodPressure.diastolic !== `-` || measurement.lastBloodPressure.systolic !== `-` || measurement.lastBloodPressure.pulse !== `-` || measurement.lastBloodPressure.recordDateTime !== null)) {
        //     measurement.useDeviceList += `,ECG`;
        // }
        // if (measurement.useDeviceList.indexOf(`TEMP`) === -1 && measurement.lastTemperature !== null) {
        //     measurement.useDeviceList += `,TEMP`;
        // }
        // if (measurement.useDeviceList.indexOf(`SPO2`) === -1 && measurement.lastSpo2 !== null) {
        //     measurement.useDeviceList += `,SPO2`;
        // }
        measurement.deviceClass = {
            'ECG': measurement.useDeviceList.indexOf(`ECG`) === -1 ? DEVICE_CONST.DESIGN_STATUS['ECG'].off : DEVICE_CONST.DESIGN_STATUS['ECG'][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE.ECG, measurement)],
            'TEMP': measurement.useDeviceList.indexOf(`TEMP`) === -1 ? DEVICE_CONST.DESIGN_STATUS['TEMP'].off : DEVICE_CONST.DESIGN_STATUS['TEMP'][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE, measurement)],
            'SPO2': measurement.useDeviceList.indexOf(`SPO2`) === -1 ? DEVICE_CONST.DESIGN_STATUS['SPO2'].off : DEVICE_CONST.DESIGN_STATUS['SPO2'][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE.SPO2, measurement)],
            'RING_BLOOD_PRESSURE': measurement.useDeviceList.indexOf(`RING_BLOOD_PRESSURE`) === -1 ? DEVICE_CONST.DESIGN_STATUS['RING_BLOOD_PRESSURE'].off : DEVICE_CONST.DESIGN_STATUS['RING_BLOOD_PRESSURE'][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, measurement)],
            'CHARM_BLOOD_PRESSURE': measurement.useDeviceList.indexOf(`CHARM_BLOOD_PRESSURE`) === -1 ? DEVICE_CONST.DESIGN_STATUS['CHARM_BLOOD_PRESSURE'].off : DEVICE_CONST.DESIGN_STATUS['CHARM_BLOOD_PRESSURE'][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE, measurement)]
        };
        // 측정이 종료된 상태에서는 장비 연결, 생체 신호값이 모두 초기값으로 보여야 한다.
        if (measurement.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || measurement.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
            measurement.deviceClass = {
                'ECG': DEVICE_CONST.DESIGN_STATUS['ECG'].off,
                'TEMP': DEVICE_CONST.DESIGN_STATUS['TEMP'].off,
                'SPO2': DEVICE_CONST.DESIGN_STATUS['SPO2'].off,
                'RING_BLOOD_PRESSURE': DEVICE_CONST.DESIGN_STATUS['RING_BLOOD_PRESSURE'].off,
                'CHARM_BLOOD_PRESSURE': DEVICE_CONST.DESIGN_STATUS['CHARM_BLOOD_PRESSURE'].off
            };
            measurement.measurementAlarmSetting.nowValue.hr = `-`;
            measurement.measurementAlarmSetting.nowValue.resp = `-`;
            measurement.measurementAlarmSetting.nowValue.temp = `-`;
            measurement.measurementAlarmSetting.nowValue.spo2 = `-`;
            measurement.measurementAlarmSetting.nowValue.ews = `-`;
            measurement.measurementAlarmSetting.nowValue.ca = `-`;
            measurement.measurementAlarmSetting.nowValue.pvc = `-`;
            measurement.measurementAlarmSetting.nowValue.nbpPulse = `-`;
            measurement.measurementAlarmSetting.nowValue.nbpSystolic = `-`;
            measurement.measurementAlarmSetting.nowValue.nbpDiastolic = `-`;
            measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = `-`;
            measurement.measurementAlarmSetting.nowValue.st = `-`;
        }

        // 배터리 관련
        // millivolt 값 기준 교체를 위한 변수
        // 2750 이하의 값이 들어오면 최초 그 당시 시간을 설정하고, 이후 2750이 들어올때마다 비교하여, 4시간이 경과되면 배터리 교체라고 표시
        // 2990 이상이 들어오면, 새배터리로 교환이 됐다고 가정하여, 값을 계속 초기화 한다.
        // 2024-08-14 기준) 심전계만 적용(파나소닉 배터리 기준이지만, 다른 배터리에도 적용)
        measurement.battery = {
            'CHECK_TIME': {
                'ECG': null,
                'TEMP': null,
                'SPO2': null,
                'RING_BLOOD_PRESSURE': null,
                'CHARM_BLOOD_PRESSURE': null
            }
        };

        // 마지막 부정맥 관련
        // 현재는 사용자가 해제를 했는지 확인은 안되고, 무조건 마지막 부정맥 표시
        // 2초이내에 발생한것만 유지되게
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.ARRHYTHMIA.MAINTAIN.USE === true && measurement.hasOwnProperty(`arrhythmiaSimpleLast`) === true && measurement.arrhythmiaSimpleLast !== null) {
            if (Date.elapsedSeconds(new Date(measurement.arrhythmiaSimpleLast.eventDateTime)) < GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.ARRHYTHMIA.MAINTAIN.CHECK_TIME / 1000) {
                measurement.emergencyInfo.red = {
                    arrhythmiaCount: 1,
                    arrhythmiaType: measurement.arrhythmiaSimpleLast.arrhythmiaType,
                    arrhythmiaStatus: SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE,
                    arrhythmiaLevel: measurement.arrhythmiaSimpleLast.alarmLevel,
                    arrhythmiaDateTime: measurement.arrhythmiaSimpleLast.eventDateTime
                }
            }
        }
        return measurement;
    },
    CHANGE_MEASUREMENT_INFO: function(measurement) {
        let _o = null;
        if (GBL.CONSTANTS.has(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`) === true) {
            _o = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`)}`);
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${_o.sickBedCode}`, _o.measurementCode, true);
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`, _o, true);
            GBL.CONSTANTS.del(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`);
        }
    },
    DELETE_HISTORY_MEASUREMENT_INFO: function(measurement) {
        if (GBL.CONSTANTS.has(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`) === true) {
            GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`)}`);
            GBL.CONSTANTS.del(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`);
        }
    },
    /**
     * 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
     * @param {object} measurement 조회된 measurement 정보
     * @description 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
     * @returns {object} 초기화를 추가한 measurement 결과값
     */
    GET_DEFAULT_MEASUREMENT_INFO: function(measurement, DEVICE_CONST, backMeasurement = null, mode = `default`) {
        // 최초 아닌, 수정시
        const _setUseDevice = function() {
            if ((GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true || GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true || GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true)) {
                if (measurement.useDeviceList.indexOf(`ECG`) === -1 && measurement.measurementAlarmSetting.nowValue.hr !== null && measurement.measurementAlarmSetting.nowValue.hr !== `-` && measurement.measurementAlarmSetting.nowValue.hr !== ``) {
                    measurement.useDeviceList += `,ECG`;
                }
            }
            else {
                if (measurement.useDeviceList.indexOf(`ECG`) === -1 && measurement.measurementAlarmSetting.nowValue.nbpPulse !== null && measurement.measurementAlarmSetting.nowValue.nbpPulse !== `-` && measurement.measurementAlarmSetting.nowValue.nbpPulse !== ``) {
                    measurement.useDeviceList += `,ECG`;
                }
            }
            if (measurement.useDeviceList.indexOf(`TEMP`) === -1 && measurement.measurementAlarmSetting.nowValue.temp !== null && measurement.measurementAlarmSetting.nowValue.temp !== `-` && measurement.measurementAlarmSetting.nowValue.temp !== ``) {
                measurement.useDeviceList += `,TEMP`;
            }
            if (measurement.useDeviceList.indexOf(`SPO2`) === -1 && measurement.measurementAlarmSetting.nowValue.spo2 !== null && measurement.measurementAlarmSetting.nowValue.spo2 !== `-` && measurement.measurementAlarmSetting.nowValue.spo2 !== ``) {
                measurement.useDeviceList += `,SPO2`;
            }
            measurement.deviceClass = {
                'ECG': measurement.useDeviceList.indexOf(`ECG`) === -1 ? DEVICE_CONST.DESIGN_STATUS['ECG'].off : DEVICE_CONST.DESIGN_STATUS['ECG'].on,
                'TEMP': measurement.useDeviceList.indexOf(`TEMP`) === -1 ? DEVICE_CONST.DESIGN_STATUS['TEMP'].off : DEVICE_CONST.DESIGN_STATUS['TEMP'].on,
                'SPO2': measurement.useDeviceList.indexOf(`SPO2`) === -1 ? DEVICE_CONST.DESIGN_STATUS['SPO2'].off : DEVICE_CONST.DESIGN_STATUS['SPO2'].on,
                'RING_BLOOD_PRESSURE': measurement.useDeviceList.indexOf(`RING_BLOOD_PRESSURE`) === -1 ? DEVICE_CONST.DESIGN_STATUS['RING_BLOOD_PRESSURE'].off : DEVICE_CONST.DESIGN_STATUS['RING_BLOOD_PRESSURE'].on,
                'CHARM_BLOOD_PRESSURE': measurement.useDeviceList.indexOf(`CHARM_BLOOD_PRESSURE`) === -1 ? DEVICE_CONST.DESIGN_STATUS['CHARM_BLOOD_PRESSURE'].off : DEVICE_CONST.DESIGN_STATUS['CHARM_BLOOD_PRESSURE'].on
            };
        }
        measurement.useDeviceList = UTIL.GET_USE_DEVICE(measurement.deviceInfoList);
        if (backMeasurement === null) {
            measurement = UTIL.SET_DEFAULT_MEASUREMENT_INFO(measurement);
            // measurement.emergencyInfo = {
            //     red: {
            //         arrhythmiaCount: 0,
            //         arrhythmiaType: null,
            //         arrhythmiaStatus: null,
            //         arrhythmiaLevel: null,
            //     },
            //     yellowHr: false,
            //     yellowEws: false,
            //     yellowTemp: false,
            //     yellowSpo2: false,
            //     yellowResp: false,
            //     blueHr: false,
            //     blueTemp: false,
            //     blueSpo2: false,
            //     pause: {
            //         startDateTime: null,
            //         endDateTime: null,
            //         time: 60, // seconds
            //         intervalObj: null
            //     }
            // };
            // if (measurement.measurementAlarmSetting === null) {
            //     measurement.measurementAlarmSetting = {};
            // }
            // measurement.measurementAlarmSetting.nowValue = {
            //     hr: `-`,
            //     hrDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     resp: `-`,
            //     respDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     temp: `-`,
            //     tempDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     spo2: `-`,
            //     spo2DataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     ews: `-`,
            //     ewsDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     pvc: `-`,
            //     pvcDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     nbpDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
            //     nbpPulse: `-`, // 초기 세팅을 위해 사용만 한다.
            //     nbpSystolic: `-`, // 초기 세팅을 위해 사용만 한다.
            //     nbpDiastolic: `-`, // 초기 세팅을 위해 사용만 한다.
            //     nbpRecordDateTime: null // 초기 세팅을 위해 사용만 한다.
            // };
            // let _p = ALARM_UTIL.GET_ALARM_PAUSE(measurement.measurementCode);
            // if (_p.result === true && _p.alarmClearStatus !== null) {
            //     measurement.emergencyInfo.pause.alarmClearStatus = _p.alarmClearStatus.alarmClearStatus;
            //     measurement.emergencyInfo.pause.startDateTime = _p.alarmClearStatus.startDateTime;
            //     measurement.emergencyInfo.pause.endDateTime = _p.alarmClearStatus.endDateTime;
            //     measurement.emergencyInfo.pause.time = _p.alarmClearStatus.alarmClearDuration * 60;
            // }
            // if (measurement.hasOwnProperty(`lastBloodPressure`) === false) {
            //     measurement.lastBloodPressure = ARTERIOTONY_UTIL.SYNC_LATEST_ARTERIOTONY(measurement.measurementCode);
            //     measurement.lastSpo2 = UTIL.SYNC_LATEST_SP02(measurement.measurementCode);
            //     measurement.lastTemperature = UTIL.SYNC_LATEST_TEMP(measurement.measurementCode);
            // }
            // if (measurement.hasOwnProperty(`global`) === false) {
            //     measurement.global = UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurement.measurementCode);
            // }
            // if (measurement.lastBloodPressure !== null && measurement.lastBloodPressure.pulse !== `-` && measurement.lastBloodPressure.pulse !== ``) {
            //     measurement.measurementAlarmSetting.nowValue.nbpPulse = measurement.lastBloodPressure.pulse;
            //     measurement.measurementAlarmSetting.nowValue.nbpSystolic = measurement.lastBloodPressure.systolic;
            //     measurement.measurementAlarmSetting.nowValue.nbpDiastolic = measurement.lastBloodPressure.diastolic;
            //     measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = measurement.lastBloodPressure.recordDateTime;
            //     measurement.measurementAlarmSetting.nowValue.nbpDataType = measurement.lastBloodPressure.dataType;
            // }
            // if (measurement.lastTemperature !== null) {
            //     measurement.measurementAlarmSetting.nowValue.temp = measurement.lastTemperature.value.toFixed(1);
            //     measurement.measurementAlarmSetting.nowValue.tempDataType = measurement.lastTemperature.dataType;
            // }
            // if (measurement.lastSpo2 !== null) {
            //     measurement.measurementAlarmSetting.nowValue.spo2 = measurement.lastSpo2.value;
            //     measurement.measurementAlarmSetting.nowValue.spo2DataType = measurement.lastSpo2.dataType;
            // }
            // if (measurement.useDeviceList.indexOf(`ECG`) === -1 && measurement.lastBloodPressure !== null && measurement.lastBloodPressure.pulse !== `-` && measurement.lastBloodPressure.pulse !== ``) {
            //     measurement.useDeviceList += `,ECG`;
            // }
            // if (measurement.useDeviceList.indexOf(`TEMP`) === -1 && measurement.lastTemperature !== null) {
            //     measurement.useDeviceList += `,TEMP`;
            // }
            // if (measurement.useDeviceList.indexOf(`SPO2`) === -1 && measurement.lastSpo2 !== null) {
            //     measurement.useDeviceList += `,SPO2`;
            // }
            // measurement.deviceClass = {
            //     'ECG': measurement.useDeviceList.indexOf(`ECG`) === -1 ? DEVICE_CONST.DESIGN_STATUS['ECG'].off : DEVICE_CONST.DESIGN_STATUS['ECG'].on,
            //     'TEMP': measurement.useDeviceList.indexOf(`TEMP`) === -1 ? DEVICE_CONST.DESIGN_STATUS['TEMP'].off : DEVICE_CONST.DESIGN_STATUS['TEMP'].on,
            //     'SPO2': measurement.useDeviceList.indexOf(`SPO2`) === -1 ? DEVICE_CONST.DESIGN_STATUS['SPO2'].off : DEVICE_CONST.DESIGN_STATUS['SPO2'].on
            // };
        }
        else {
            // 현재 respondingStatus 값은 경보 관련 처리를 했을때만 사용자가 보낸값으로 보내준다.
            // 만약 경보 관련 처리를 안하고, 환자 정보만 수정을 했다면,
            // thync에는 대응중이 없어, 해제일 경우만 처리
            // 24.10.10 해제 후 다시 부정맥이 발생되면, arrhythmiaStatus 이 다시 해제로(end)로
            //    바뀌게 되어, 현재 발생시 변경된 값도 해제일 경우만 세팅되게.
            //    이유는 목록에서 부정맥이 발생됐는데, 상세에서 유지가 안되는 문제를 해결하기 위해서..
            // 24.10.10 처리가 조금 부족해서, 명시적으로 업데이트를 하게끔 추가함
            //    measurement-change에서 호출할때만 update 되게(이유는 부정맥 해제시에만 주문 정보를 스트리밍하기 때문에, 나머지에서는 저장된 디비값을 가지고 처리)
            if (measurement.respondingStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END && mode !== `default`) {
                // 부정맥이 발생될 경우 해당 값으로 변경이 될테니, 상태값만 업데이트 하면 해제시 도움되겠다.
                // backMeasurement.emergencyInfo.red = {
                //     arrhythmiaCount: 0,
                //     arrhythmiaType: null,
                //     arrhythmiaStatus: measurement.respondingStatus,
                //     arrhythmiaLevel: null,
                // };
                backMeasurement.emergencyInfo.red.arrhythmiaStatus = measurement.respondingStatus;
            }
            measurement.emergencyInfo = Array.deepCopy(backMeasurement.emergencyInfo);
            measurement.fallBedInfo = Array.deepCopy(backMeasurement.fallBedInfo);
            measurement.measurementAlarmSetting.nowValue = Array.deepCopy(backMeasurement.measurementAlarmSetting.nowValue);
            measurement.battery = Array.deepCopy(backMeasurement.battery);
            _setUseDevice();
            // measurement.useDeviceList = backMeasurement.useDeviceList;
            // measurement.deviceClass = backMeasurement.deviceClass;
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`, measurement, true);
        // 측정이력에서 종료된 측정을 선택하면, 현재 병상에는 측정종료된 정보로 세팅이 된다.
        // 그래서 원래정보를 다시 저장한다.
        // if (measurement.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || measurement.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
        //     // 그런데, 해당 병상에 측정이 없을 경우도 있다.
        //     let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`)}`);
        //     if (_m !== null) {
        //         GBL.CONSTANTS.set(`GLOBAL.ORIGINAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, _m.measurementCode, true);
        //     }
        // }
        // // 병상 코드로 직접찾기 위해
        // GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, measurement.measurementCode, true);
        if (measurement.measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.RECODING_END && measurement.measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, measurement.measurementCode, true);
        }
        else {
            GBL.CONSTANTS.set(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, measurement.measurementCode, true);
        }

        UTIL.SET_DASHBOARD_ALL_DATAS();

        // GBL.CONSTANTS.allData();
        return measurement;
    },
    /**
     * 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
     * @param {object} measurement 조회된 measurement 정보
     * @description 측정에 ui상에 필요한 경보, 측정의 현재값 변수를 초기화하여, 해당 정보를 전역 변수에 저장한다.
     * @returns {object} 초기화를 추가한 measurement 결과값
     */
    SET_INIT_DEFAULT_MEASUREMENT_INFO: async function(measurement) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        measurement.useDeviceList = UTIL.GET_USE_DEVICE(measurement.deviceInfoList);
        measurement = UTIL.SET_DEFAULT_MEASUREMENT_INFO(measurement);
        // measurement.emergencyInfo = {
        //     red: {
        //         arrhythmiaCount: 0,
        //         arrhythmiaType: null,
        //         arrhythmiaStatus: null,
        //         arrhythmiaLevel: null,
        //     },
        //     yellowHr: false,
        //     yellowEws: false,
        //     yellowTemp: false,
        //     yellowSpo2: false,
        //     yellowResp: false,
        //     blueHr: false,
        //     blueTemp: false,
        //     blueSpo2: false,
        //     pause: {
        //         startDateTime: null,
        //         endDateTime: null,
        //         time: 60, // seconds
        //         intervalObj: null
        //     }
        // };
        // if (measurement.measurementAlarmSetting === null) {
        //     measurement.measurementAlarmSetting = {};
        // }
        // measurement.measurementAlarmSetting.nowValue = {
        //     hr: `-`,
        //     hrDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     resp: `-`,
        //     respDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     temp: `-`,
        //     tempDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     spo2: `-`,
        //     spo2DataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     ews: `-`,
        //     ewsDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     pvc: `-`,
        //     pvcDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     nbpDataType: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH,
        //     nbpPulse: `-`, // 초기 세팅을 위해 사용만 한다.
        //     nbpSystolic: `-`, // 초기 세팅을 위해 사용만 한다.
        //     nbpDiastolic: `-`, // 초기 세팅을 위해 사용만 한다.
        //     nbpRecordDateTime: null // 초기 세팅을 위해 사용만 한다.
        // };
        // let _p = ALARM_UTIL.GET_ALARM_PAUSE(measurement.measurementCode);
        // if (_p.result === true && _p.alarmClearStatus !== null) {
        //     measurement.emergencyInfo.pause.alarmClearStatus = _p.alarmClearStatus.alarmClearStatus;
        //     measurement.emergencyInfo.pause.startDateTime = _p.alarmClearStatus.startDateTime;
        //     measurement.emergencyInfo.pause.endDateTime = _p.alarmClearStatus.endDateTime;
        //     measurement.emergencyInfo.pause.time = _p.alarmClearStatus.alarmClearDuration * 60;
        // }
        // if (measurement.hasOwnProperty(`lastBloodPressure`) === false) {
        //     measurement.lastBloodPressure = ARTERIOTONY_UTIL.SYNC_LATEST_ARTERIOTONY(measurement.measurementCode);
        //     measurement.lastSpo2 = UTIL.SYNC_LATEST_SP02(measurement.measurementCode);
        //     measurement.lastTemperature = UTIL.SYNC_LATEST_TEMP(measurement.measurementCode);
        // }
        // if (measurement.hasOwnProperty(`global`) === false) {
        //     measurement.global = UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurement.measurementCode);
        // }
        // if (measurement.lastBloodPressure !== null && measurement.lastBloodPressure.pulse !== `-` && measurement.lastBloodPressure.pulse !== ``) {
        //     measurement.measurementAlarmSetting.nowValue.nbpPulse = measurement.lastBloodPressure.pulse;
        //     measurement.measurementAlarmSetting.nowValue.nbpSystolic = measurement.lastBloodPressure.systolic;
        //     measurement.measurementAlarmSetting.nowValue.nbpDiastolic = measurement.lastBloodPressure.diastolic;
        //     measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = measurement.lastBloodPressure.recordDateTime;
        //     measurement.measurementAlarmSetting.nowValue.nbpDataType = measurement.lastBloodPressure.dataType;
        // }
        // if (measurement.lastTemperature !== null) {
        //     measurement.measurementAlarmSetting.nowValue.temp = measurement.lastTemperature.value.toFixed(1);
        //     measurement.measurementAlarmSetting.nowValue.tempDataType = measurement.lastTemperature.dataType;
        // }
        // if (measurement.lastSpo2 !== null) {
        //     measurement.measurementAlarmSetting.nowValue.spo2 = measurement.lastSpo2.value;
        //     measurement.measurementAlarmSetting.nowValue.spo2DataType = measurement.lastSpo2.dataType;
        // }
        // if (measurement.useDeviceList.indexOf(`ECG`) === -1 && measurement.lastBloodPressure !== null) {
        //     measurement.useDeviceList += `,ECG`;
        // }
        // if (measurement.useDeviceList.indexOf(`TEMP`) === -1 && measurement.lastTemperature !== null) {
        //     measurement.useDeviceList += `,TEMP`;
        // }
        // if (measurement.useDeviceList.indexOf(`SPO2`) === -1 && measurement.lastSpo2 !== null) {
        //     measurement.useDeviceList += `,SPO2`;
        // }
        // measurement.deviceClass = {
        //     'ECG': measurement.useDeviceList.indexOf(`ECG`) === -1 ? DEVICE_CONST.DESIGN_STATUS['ECG'].off : DEVICE_CONST.DESIGN_STATUS['ECG'].on,
        //     'TEMP': measurement.useDeviceList.indexOf(`TEMP`) === -1 ? DEVICE_CONST.DESIGN_STATUS['TEMP'].off : DEVICE_CONST.DESIGN_STATUS['TEMP'].on,
        //     'SPO2': measurement.useDeviceList.indexOf(`SPO2`) === -1 ? DEVICE_CONST.DESIGN_STATUS['SPO2'].off : DEVICE_CONST.DESIGN_STATUS['SPO2'].on
        // };
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`, measurement, true);
        // 병상 코드로 직접찾기 위해
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, measurement.measurementCode, true);
    },
    SYNC_LATEST_SP02: function (measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : measurementCode
        }
        let result = {
            value: "-",
            recordDateTime: null
        }
        let response = custom.request.api(SPO2_API.SELECT_LATEST, passingParams);
        if (response.result === true) {
            if (response.spO2 !== null){
                return response.spO2;
            }
        }
        return null;
    },
    SYNC_LATEST_TEMP: function (measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : measurementCode
        }
        let result = {
            value: "-",
            recordDateTime: null
        }
        let response = custom.request.api(TEMP_API.SELECT_LATEST, passingParams);
        if (response.result === true) {
            if (response.temperature !== null){
                return response.temperature;
            }
        }
        return null;
    },
    SYNC_GET_MEASUREMENT_GLOBAL: function(measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode
        }
        let result = custom.request.api(MEASUREMENT_API.GLOBAL.SELECT, passingParams);
        if (result.globalVariableSetting !== null){
            return result.globalVariableSetting;
        }
        else {
            return result;
        }
    },
    /**
     * 소켓 연결을 비동기로 넘겨 그 연결 시점을 알기가 어려워, 반복적으로 연결됐는지 확인하는 함수
     * @param {function} callBack 연결 확인후 처리해야되는 함수
     * @param {string[]} callBackParams callBack함수에서 필요한 파라미터들
     * @description 소켓 연결을 비동기로 넘겨 그 연결 시점을 알기가 어려워, 반복적으로 연결됐는지 확인하는 함수
     * @returns {void}
     */
    RUN_CONNECT_STREAM: function(callBack = null, callBackParams = []) {
        // 자동화 툴 접근시 소켓 연결 안함
        if (GBL.AUTOMATION === true) {
            if (callBack !== null) {
                callBack(...callBackParams);
            }
            return;
        }
        /**
         * 실질적인 데이타 처리를 실행하는 함수
         * @description 실질적인 데이타 처리를 실행하는 함수
         * @returns {void}
         */
        let __runProcess = function() {
            if (callBack !== null) {
                callBack(...callBackParams);
            }
        }
        /**
         * 소켓 연결을 보장하기 위한 함수
         * @description 소켓 연결을 보장하기 위한 함수
         *              가끔 소켓 연결이 지연되는 경우가 있어, 최종 연결이 될때까지 기다림
         * @returns {void}
         */
        let _runConnectStream = function() {
            // if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {\
            const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
            if (Object.keys(_s.streamServer).length === 0) {
                setTimeout(function() {
                    _runConnectStream()
                }, 100);
            }
            else {
                __runProcess();
            }
        }
        setTimeout(function() {
            _runConnectStream();
        }, 50);
    },
    CHANGE_DEVICE_CONNECT: function(message) {
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
        if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
            if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.ECG) === -1) {
                _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.ECG}`;
            }
        }
        // 체온
        if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
            if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.TEMP) === -1) {
                _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.TEMP}`;
            }
        }
        // 산소포화도
        if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
            if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.SPO2) === -1) {
                _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.SPO2}`;
            }
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${_m.measurementCode}`, _m, true);
        UTIL.DEVICE_CONNECT($(`#div${_m.measurementCode}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_m.measurementCode}`).useDeviceList);
    },
    DEVICE_CONNECT: async function(obj, useDevice, measurementCode = null) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        let _m = obj.find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`);
        if (measurementCode !== null) {
            _m = measurementCode;
        }
        let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_m}`);
        // 모니터링 > 상세, 대시보드 에서는 현재 다른 측정의 이벤트가 올 수 있다.
        // 그렇기 때문에 예외 처리 추가
        if (_t === null) {
            return;
        }
        if (_m === undefined) {
            console.log("measurementCode:::", measurementCode);
            console.log("useDevice:::", useDevice);
            console.log("obj:::", obj);
            console.log("obj.class:::", obj.attr('class'));
            console.log("obj.id:::", obj.attr('id'));
            console.log("_m:::::::::::", _m);
            console.log("_t::::::::::::", _t);
        }
        if (obj.hasClass(`standby-alarm`) === false) {
            obj.addClass(`no-alarm`);
            obj.removeClass(`none-device-alarm`);
            obj.find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
            if (String.isNullOrWhitespace(useDevice) === true) {
                obj.removeClass(`no-alarm`);
                obj.addClass(`none-device-alarm`);
                obj.find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE_DEVICE]);
            }
        }

        let _checkKey = null;
        for(let key in DEVICE_CONST.DESIGN_STATUS) {
            _checkKey = key;
            if (key === `TEMP`) {
                _checkKey = `TEMPERATURE`;
            }
            obj.find(DEVICE_CONST.DESIGN_STATUS[key].selector).removeClass(DEVICE_CONST.DESIGN_STATUS[key].on).removeClass(DEVICE_CONST.DESIGN_STATUS[key].off).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['low-battery']);
            if(useDevice.indexOf(key) === -1) {
                obj.find(DEVICE_CONST.DESIGN_STATUS[key].selector).addClass(DEVICE_CONST.DESIGN_STATUS[key].off);
                _t.deviceClass[key] = DEVICE_CONST.DESIGN_STATUS[key].off;
            }
            else {
                obj.find(DEVICE_CONST.DESIGN_STATUS[key].selector).addClass(DEVICE_CONST.DESIGN_STATUS[key][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE[_checkKey], _t)]);
                _t.deviceClass[key] = DEVICE_CONST.DESIGN_STATUS[key][DEVICE_CONNECT_UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE[_checkKey], _t)];
            }
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${_t.measurementCode}`, _t, true);
    },
    RUN_UPDATE_RESPONSE: function(changeValue, choiceMeasurement) {
        let header = {
            "Content-Type": "application/json;charset=UTF-8",
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null,
            'SX-API-ROUTE': choiceMeasurement.apiRoute,
        }
        let passingParams = {
            measurementCode: choiceMeasurement.measurementCode,
            respondingStatus: changeValue
        }
        return custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
    },
    'IS_STAND_BY': function(measurementCode = null, SOCKET_MEASUREMENT_CONST) {
        return SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY === Number($(`#div${measurementCode} .btn-standby`).attr(`data-responding-status`));
    },
    'IS_PAUSE': function(measurementCode = null) {
        if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.${measurementCode}`) === true) {
            let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
            if (_m.emergencyInfo.pause.startDateTime !== null) {
                if (new Date(_m.emergencyInfo.pause.endDateTime) > new Date()) {
                    return true;
                }
            }
        }
        return false;
    },
    'PAUSE_STATUS_UPDATE': function(measurementCode, alarmClearStatus = MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_START) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode,
            updateType: MEASUREMENT_CONST.CLEAR_STATUS.UPDATE_CODE.PAUSE,
            alarmClearStatus: alarmClearStatus,
        }
        let result = custom.request.api(MEASUREMENT_API.UPDATE_ALARM_CLEAR_STATUS, passingParams);
        return result.result;
    },
    'PAUSE_START': function(measurementCode) {
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        let _m_i = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.INTERVAL`);
        if (_m.emergencyInfo.pause.intervalObj === null) {
            _m.emergencyInfo.pause.time = Date.elapsedSeconds(new Date(), new Date(_m.emergencyInfo.pause.endDateTime)); // seconds
            let intervalCount = 0;
            let intervalTime = 1 * 1000;
            _m.emergencyInfo.pause.intervalObj = _m_i[measurementCode] = setInterval(function() {
                intervalCount++;
                if (intervalCount < _m.emergencyInfo.pause.time) {
                    UTIL.PAUSE_ING(intervalCount, measurementCode);
                }
                else {
                    UTIL.PAUSE_END(measurementCode);
                }
            }, intervalTime);
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.INTERVAL`, _m_i, true);
        }
        let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle`).removeClass(`emergency-alarm pause`);
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle`).addClass(`pause`);
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle .contents-by-alarm-pause-text`).text(Date.elapsedTimeForDurationSeconds(`m_s`, _m.emergencyInfo.pause.time));
            }
        }
        else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) || (MONITORING_CONST.MENU.NAME.DASHBOARD_SIMPLE.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD_SIMPLE.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1)) {
            if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                $(`#div${measurementCode} .contents-by-alarm`).hide();
                $(`#div${measurementCode} .contents-by-pause`).css(`display`, `flex`);
                $(`#div${measurementCode} .contents-by-pause .img`).css(`-webkit-mask-image`, `url(/assets/images/theme/thync/icon/alarm_off.svg)`);
            }
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-alarm`).hide();
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).css(`display`, `inline-block`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause .img`).css(`-webkit-mask-image`, `url(/assets/images/theme/thync/icon/alarm_off.svg)`);
            }
        }
        UTIL.INIT_ALL_ALARM(measurementCode);

    },
    'PAUSE_ING': function(intervalCount, measurementCode) {
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        let textObj = null;
        let focusTextObj = null;
        if (UTIL.IS_PAUSE(measurementCode) === true) {
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                    textObj = $(`.thync-measurement-monitor-for-header .btn-alarm-toggle .contents-by-alarm-pause-text`);
                }
            }
            else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) || (MONITORING_CONST.MENU.NAME.DASHBOARD_SIMPLE.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD_SIMPLE.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1)) {
                if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                    textObj = $(`#div${measurementCode} .contents-by-pause .contents-by-memo`);
                }
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).length > 0) {
                        focusTextObj = $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause .contents-by-memo`);
                    }
                }
            }
            if (textObj !== null) {
                textObj.text(Date.elapsedTimeForDurationSeconds(`m_s`, _m.emergencyInfo.pause.time - intervalCount));
                if (focusTextObj !== null) {
                    focusTextObj.text(Date.elapsedTimeForDurationSeconds(`m_s`, _m.emergencyInfo.pause.time - intervalCount));
                }
            }
        }
    },
    'PAUSE_END': function(measurementCode) {
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        let _m_i = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.INTERVAL`);
        _m.emergencyInfo.pause.startDateTime = null;
        _m.emergencyInfo.pause.endDateTime = null;
        _m.emergencyInfo.pause.alarmClearStatus = MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_END;
        if (_m.emergencyInfo.pause.intervalObj !== null) {
            clearInterval(_m.emergencyInfo.pause.intervalObj);
            if (_m_i.hasOwnProperty(measurementCode) === true) {
                clearInterval(_m_i[measurementCode]);
                delete _m_i[measurementCode];
            }
            _m.emergencyInfo.pause.intervalObj = null;
        }
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle`).removeClass(`emergency-alarm pause`);
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle`).addClass(`emergency-alarm`);
                $(`.thync-measurement-monitor-for-header .btn-alarm-toggle .contents-by-alarm-pause-text`).text(`${_language.MONITORING_BASE.BUTTON.PAUSE}`);
            }
        }
        else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) || (MONITORING_CONST.MENU.NAME.DASHBOARD_SIMPLE.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD_SIMPLE.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1)) {
            if ($(`#div${measurementCode} .contents-by-pause`).length > 0) {
                $(`#div${measurementCode} .contents-by-pause .contents-by-memo`).text(`Monitoring`);
                $(`#div${measurementCode} .contents-by-pause .img`).css(`-webkit-mask-image`, `url(/assets/images/theme/thync/icon/alarm_on.svg)`);
            }
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause`).length > 0) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause .contents-by-memo`).text(`Monitoring`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .contents-by-pause .img`).css(`-webkit-mask-image`, `url(/assets/images/theme/thync/icon/alarm_on.svg)`);
                }
            }
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.INTERVAL`, _m_i, true);
    },
    'SET_MEASUREMENT_VALUE': function(measurementCode) {
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `hr`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.hr, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `resp`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.resp, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `spo2`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.spo2, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `temp`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.temp, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `ews`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.ews, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `pvc`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.pvc, SOCKET_MEASUREMENT_CONST);
        UTIL.SET_MEASUREMENT_TYPE_VALUE(measurementCode, `st`,  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.st, SOCKET_MEASUREMENT_CONST);
        let _m = {
            'measurementCode': measurementCode,
            'bioSignalSimpleData': {
                'pulse': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.nbpPulse,
                'systolic': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.nbpSystolic,
                'diastolic': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.nbpDiastolic,
                'recordDateTime': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.nbpRecordDateTime,
                'bloodPressureTypeForParsing': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing
            }
        }
        Seers.Loader.moduleLoad("socket-for-blood-pressure", "index", _m);
    },
    'SET_MEASUREMENT_TYPE_VALUE': function(measurementCode, type = `hr`, value = null, SOCKET_MEASUREMENT_CONST) {
        // ews, ca 특별 처리
        const _getImgCss = function(type = `ews`) {
            const _r = {
                'value': null,
                'img-css': {
                    'font-size': `64px`,
                    'margin-top': `0px`,
                    'margin-right': `0px`,
                    'margin-left': `0px`,
                },
                'equal-css': {
                    'font-size': `64px`,
                    'margin-top': `10px`,
                    'margin-right': `8px`,
                    'margin-left': `0px`,
                }
            };
            if (type === `ca`) {
                _r['img-css']['margin-top'] = `0px`;
                _r['img-css']['margin-right'] = `-8px`;
                _r['equal-css']['margin-right'] = `0px`;
                _r['equal-css']['margin-top'] = `10px`;
            }
            return _r;
        }
        const ewsBackInfo = _getImgCss();
        ewsBackInfo.value = null;
        const caBackInfo = _getImgCss(`ca`);
        caBackInfo.value = null;
        caBackInfo.color = {
            1: `Silver`,
            2: `Lime`,
            3: `Gold`,
            4: `Orange`,
            5: `Red`
        }
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            ewsBackInfo['img-css']['font-size'] = `32px`;
            ewsBackInfo['img-css']['margin-top'] = `2px`;
            ewsBackInfo['img-css']['margin-right'] = `4px`;
            ewsBackInfo['equal-css']['font-size'] = `32px`;
            ewsBackInfo['equal-css']['margin-top'] = `4px`;
            ewsBackInfo['equal-css']['margin-right'] = `0px`;
            ewsBackInfo['equal-css']['margin-left'] = `4px`;
            caBackInfo['img-css']['font-size'] = `32px`;
            caBackInfo['img-css']['margin-top'] = `2px`;
            caBackInfo['img-css']['margin-right'] = `4px`;
            caBackInfo['equal-css']['font-size'] = `32px`;
            caBackInfo['equal-css']['margin-top'] = `4px`;
            caBackInfo['equal-css']['margin-right'] = `0px`;
            caBackInfo['equal-css']['margin-left'] = `4px`;
        }
        if (type === `ews`) {
            ewsBackInfo.value = $(`#div${measurementCode}`).find(`#value-${type}`).text();
        }
        if (type === `ca`) {
            caBackInfo.value = $(`#div${measurementCode}`).find(`#value-${type}`).text();
        }
        if(CHART_COMMON_UTIL._IS_LEAD_OFF(measurementCode) === false || type === `spo2`) {
            $(`#div${measurementCode}`).find(`#value-${type}`).text(value);
        }
        // ca 특별 처리
        if (type === `ca`) {
            if (caBackInfo.color.hasOwnProperty(value) === true) {
                $(`#div${measurementCode}`).find(`#value-${type}`).css(`color`, caBackInfo.color[value]);
            }
            else {
                $(`#div${measurementCode}`).find(`#value-${type}`).css(`color`, `var(--select)`);
            }
        }
        for (let i = 0; i < SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT.length; i++) {
            $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.PARENT[i]).each(function(index, item){
                if ($(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).attr(`data-unique-id`) === measurementCode) {
                    if(CHART_COMMON_UTIL._IS_LEAD_OFF(measurementCode) === false) {
                        $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-${type}`).text(value);
                    }

                    // ca 특별 처리
                    if (type === `ca`) {
                        if (caBackInfo.color.hasOwnProperty(value) === true) {
                            $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-${type}`).css(`color`, caBackInfo.color[value]);
                        }
                        else {
                            $(item).find(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.CHILD).find(`#value-${type}`).css(`color`, `var(--select)`);
                        }
                    }
                }
            });
        }

        // ews 특별 처리
        if (type === `ews` && ewsBackInfo.value !== null) {
            try {
                $(`#change-ews`).css({'font-size': ewsBackInfo['img-css']['font-size'], 'margin-top': ewsBackInfo['img-css']['margin-top'], 'margin-right': ewsBackInfo['img-css']['margin-right'], 'margin-left': ewsBackInfo['img-css']['margin-left']});
                $(`#change-ews`).removeClass(`img`).addClass(`img`);
                if (Number(ewsBackInfo.value) > value) {
                    $(`#change-ews`).css({'transform': `rotate(360deg)`});
                }
                else if (Number(ewsBackInfo.value) < value) {
                    $(`#change-ews`).css({'transform': `rotate(180deg)`});
                }
                else {
                    $(`#change-ews`).removeClass(`img`);
                    $(`#change-ews`).css({'font-size': ewsBackInfo['equal-css']['font-size'], 'margin-top': ewsBackInfo['equal-css']['margin-top'], 'margin-right': ewsBackInfo['equal-css']['margin-right'], 'margin-left': ewsBackInfo['equal-css']['margin-left'], 'transform': `none`});
                }
            }
            catch (error) {
                console.error(error);
            }
        }
        // ca 특별 처리
        if (type === `ca` && caBackInfo.value !== null) {
            try {
                $(`#change-ca`).css({'font-size': caBackInfo['img-css']['font-size'], 'margin-top': caBackInfo['img-css']['margin-top'], 'margin-right': caBackInfo['img-css']['margin-right'], 'margin-left': caBackInfo['img-css']['margin-left']});
                $(`#change-ca`).removeClass(`img`).addClass(`img`);
                if (Number(caBackInfo.value) > value) {
                    $(`#change-ca`).css({'transform': `rotate(360deg)`});
                }
                else if (Number(caBackInfo.value) < value) {
                    $(`#change-ca`).css({'transform': `rotate(180deg)`});
                }
                else {
                    $(`#change-ca`).removeClass(`img`);
                    $(`#change-ca`).css({'font-size': caBackInfo['equal-css']['font-size'], 'margin-top': caBackInfo['equal-css']['margin-top'], 'margin-right': caBackInfo['equal-css']['margin-right'], 'margin-left': caBackInfo['equal-css']['margin-left'], 'transform': `none`});
                }
            }
            catch (error) {
                console.error(error);
            }
        }
    },
    'SET_MEASUREMENT_INIT': function(measurementCode) {
        // 측정 챠트 지움
        UTIL.DELETE_MEASUREMENT_CHART(measurementCode);
        // 측정 값 초기화
        UTIL.SET_MEASUREMENT_VALUE_INIT(measurementCode);
    },
    'DELETE_MEASUREMENT_CHART': function(measurementCode) {
        let type = `ECG`;
        $(`#div${measurementCode} #chart-${type.toLowerCase()} > svg`).remove();
        if (measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
            if ($(`#vital #chart-${type.toLowerCase()} > svg`).length > 0) {
                $(`#vital #chart-${type.toLowerCase()} > svg`).remove();
            }
        }
    },
    'SET_MEASUREMENT_VALUE_INIT': function(measurementCode) {
        let selector = [`#div${measurementCode}`, `.thync-measurement-monitor-for-focus`];
        for (let i = 0; i < selector.length; i++) {
            let _run = false;
            if (selector[i].indexOf(`#div`) !== -1) {
                _run = true;
            }
            if ((selector[i] === `.thync-measurement-monitor-for-focus`) && measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
                _run = true;
            }
            if ($(`${selector[i]}`).length > 0 && _run === true) {
                $(`${selector[i]} .warning-hr`).removeClass(`warning`);
                $(`${selector[i]} .warning-resp`).removeClass(`warning`);
                $(`${selector[i]} .warning-temp`).removeClass(`warning`);
                $(`${selector[i]} .warning-spo2`).removeClass(`warning`);
                $(`${selector[i]} .warning-ews`).removeClass(`warning`);
                $(`${selector[i]} .warning-nbp`).removeClass(`warning`);
                $(`${selector[i]}`).find(`#value-hr`).text(`-`);
                $(`${selector[i]}`).find(`#value-resp`).text(`-`);
                $(`${selector[i]}`).find(`#value-spo2`).text(`-`);
                $(`${selector[i]}`).find(`#value-temp`).text(`-`);
                $(`${selector[i]}`).find(`#value-ews`).text(`-`);
                $(`${selector[i]}`).find(`#value-pvc`).text(`-`);
                $(`${selector[i]}`).find(`#value-nbpSystolic`).text(`-`);
                $(`${selector[i]}`).find(`#value-nbpDiastolic`).text(`-`);
                $(`${selector[i]}`).find(`#value-nbpPulse`).text(`-`);
                $(`${selector[i]}`).find(`#value-st`).text(`-`);
            }
        }
        // $(`#div${measurementCode} .warning-hr`).removeClass(`warning`);
        // $(`#div${measurementCode} .warning-resp`).removeClass(`warning`);
        // $(`#div${measurementCode} .warning-temp`).removeClass(`warning`);
        // $(`#div${measurementCode} .warning-spo2`).removeClass(`warning`);
        // $(`#div${measurementCode} .warning-ews`).removeClass(`warning`);
        // $(`#div${measurementCode}`).find(`#value-hr`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-resp`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-spo2`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-temp`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-ews`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-pvc`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-nbpSystolic`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).text(`-`);
        // $(`#div${measurementCode}`).find(`#value-nbpPulse`).text(`-`);
        //
        //
        // $(`.thync-measurement-monitor-for-focus .warning-hr`).removeClass(`warning`);
        // $(`.thync-measurement-monitor-for-focus .warning-resp`).removeClass(`warning`);
        // $(`.thync-measurement-monitor-for-focus .warning-temp`).removeClass(`warning`);
        // $(`.thync-measurement-monitor-for-focus .warning-spo2`).removeClass(`warning`);
        // $(`.thync-measurement-monitor-for-focus .warning-ews`).removeClass(`warning`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-hr`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-resp`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-spo2`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-temp`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-ews`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-pvc`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-nbpSystolic`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-nbpDiastolic`).text(`-`);
        // $(`.thync-measurement-monitor-for-focus`).find(`#value-nbpPulse`).text(`-`);
    },

    'CHANGE_MEASUREMENT_PATIENT_INFO': function(measurement) {
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            $(`#div${measurement.measurementCode} .patient-device-info .measurement-name`).text(custom.etc.maskingName(measurement.name, `*`));
            $(`#div${measurement.measurementCode}.patient-device-info .measurement-gender-age`).text(`(${custom.etc.genderParsing(measurement.gender, false)},${custom.etc.ageParsing(measurement.birthday, measurement.age)})`);
        }

        else if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {

            $(`.patient-info .measurement-name`).text(custom.etc.maskingName(measurement.name, `*`));
            $(`.patient-info .measurement-gender`).text(custom.etc.genderParsing(measurement.gender, false));
            $(`.patient-info .measurement-age`).text(custom.etc.ageParsing(measurement.birthday, measurement.age));
        }

        else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            // 환자정보 변경
            $(`#div${measurement.measurementCode} .patient-detail-name .measurement-name`).text(custom.etc.maskingName(measurement.name, `*`));
            $(`#div${measurement.measurementCode} .patient-detail-name .measurement-gender`).text(custom.etc.genderParsing(measurement.gender, false));
            $(`#div${measurement.measurementCode} .patient-detail-name .measurement-age`).text(custom.etc.ageParsing(measurement.birthday, measurement.age));

            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurement.measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-name`).text(custom.etc.maskingName(measurement.name, `*`));
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-gender`).text(custom.etc.genderParsing(measurement.gender, false));
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-age`).text(custom.etc.ageParsing(measurement.birthday, measurement.age));
            }
        }
    },
    'INIT_ALL_ALARM': function(measurementCode) {
        // 측정범위 이탈 경고 해제
        $(`#div${measurementCode} .warning-hr`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-resp`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-spo2`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-temp`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-ews`).removeClass(`warning`);
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-hr`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-resp`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-spo2`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-temp`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-ews`).removeClass(`warning`);

            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info`).removeClass(`alarm emergency-alarm less-urgency-alarm`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .alarm-text`).text(`Monitoring`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .arrhythmia-time-status`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .thync-measurement-info .emergency-text .arrhythmia-time-status-div`).hide();
        }

        // 부정맥 경고 해제(상세화면)
        $(`#div${measurementCode} .vital-toolBar`).removeClass(`emergency-alarm less-urgency-alarm`);
        $(`#div${measurementCode} .vital-toolBar .alarm-text`).text(`Monitoring`);
        $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status`).text(`-`);
        $(`#div${measurementCode} .vital-toolBar .time-status`).hide();
        $(`#div${measurementCode} .vital-toolBar .time-status .arrhythmia-time-status-div`).hide();

        // 부정맥 경고 해제(중앙모니터 > 팝업)
        $(`#div${measurementCode} .patient-detail-monitoring`).removeClass(`alarm emergency-alarm less-urgency-alarm`);
        $(`#div${measurementCode} .patient-detail-monitoring .emergency-text .alarm-text`).text(``);
        $(`#div${measurementCode} .patient-detail-monitoring .patient-detail-bed`).css(`height`, `31px`);
        $(`#div${measurementCode} .patient-detail-monitoring .button-emergency`).hide();
        $(`#div${measurementCode} .patient-detail-monitoring .time-status .arrhythmia-time-status`).text(`-`);
        $(`#div${measurementCode} .patient-detail-monitoring .time-status .arrhythmia-time-status-div`).hide();
    }
}