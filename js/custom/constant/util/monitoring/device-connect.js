`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    '__GET_DEVICE_STATUS_MATCH_CLASS': function(type = CUSTOM.DEVICE.TYPE.CODE.ECG, measurement = null) {
        let statusClass = `on`;
        // 모니터링 > 상세, 대시보드 에서는 현재 다른 측정의 이벤트가 올 수 있다.
        // 그렇기 때문에 예외 처리 추가
        if (measurement !== null && measurement.deviceInfoList.length > 0) {
            for (let i = 0; i < measurement.deviceInfoList.length; i++) {
                if (measurement.deviceInfoList[i].deviceType === type) {
                    if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF) {
                        statusClass = `lead-off`;
                        break;
                    }
                    else if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED) {
                        statusClass = `disconnect`;
                        break;
                    }
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                        if (measurement.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                            if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.NONE) {
                                statusClass = `disconnect`;
                                break;
                            }
                        }
                    }
                    // if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
                    //     if (measurement.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                    //         if (measurement.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.NONE) {
                    //             statusClass = `disconnect`;
                    //             break;
                    //         }
                    //     }
                    // }
                }
            }
        }
        return statusClass;
    },
    '_CHANGE_IMAGE_STATUS': function(obj, useDevice, measurementCode) {
        const _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        let _checkKey = null;
        for(let key in DEVICE_CONST.DESIGN_STATUS) {
            _checkKey = key;
            if (key === `TEMP`) {
                _checkKey = `TEMPERATURE`;
            }
            obj.find(DEVICE_CONST.DESIGN_STATUS[key]['selector']).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['on']).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['off']).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['low-battery']).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['lead-off']).removeClass(DEVICE_CONST.DESIGN_STATUS[key]['disconnect']);
            if(useDevice.indexOf(key) === -1) {
                obj.find(DEVICE_CONST.DESIGN_STATUS[key].selector).addClass(DEVICE_CONST.DESIGN_STATUS[key].off);
                _t.deviceClass[key] = DEVICE_CONST.DESIGN_STATUS[key].off;
            }
            else {
                obj.find(DEVICE_CONST.DESIGN_STATUS[key].selector).addClass(DEVICE_CONST.DESIGN_STATUS[key][UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE[_checkKey], _t)]);
                _t.deviceClass[key] = DEVICE_CONST.DESIGN_STATUS[key][UTIL.__GET_DEVICE_STATUS_MATCH_CLASS(CUSTOM.DEVICE.TYPE.CODE[_checkKey], _t)];
            }
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${_t.measurementCode}`, _t, true);
    },
    '_LIST': function(obj, useDevice) {
        if (obj.hasClass(`standby-alarm`) === false && obj.hasClass(`emergency-alarm`) === false && obj.hasClass(`less-urgency-alarm`) === false) {
            obj.addClass(`no-alarm`);
            obj.removeClass(`none-device-alarm`);
            obj.find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
            if (String.isNullOrWhitespace(useDevice) === true) {
                obj.removeClass(`no-alarm`);
                obj.addClass(`none-device-alarm`);
                obj.find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE_DEVICE]);
                // 위 상수에서 직접 처리를 했어야 하는데, 캐싱때문에 최초 로딩된 언어로 처리가 된다. 임시 방편 처리
                // 향후 영어로 통일하면 좋겠는데..
                if (GBL.CONSTANTS.get(`APP.LOCALE`) === `en-US`) {
                    obj.find(`.contents-by-memo`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[`NONE_DEVICE_ENG`]);
                }
            }
        }
    },
    '_VIEW': function(obj, useDevice) {
        if (obj.hasClass(`standby-alarm`) === false && obj.find(`.vital-toolBar`).hasClass(`emergency-alarm`) === false && obj.find(`.vital-toolBar`).hasClass(`less-urgency-alarm`) === false) {
            obj.addClass(`no-alarm vitalize`);
            obj.removeClass(`none-device-alarm`);
            obj.find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
            if (String.isNullOrWhitespace(useDevice) === true) {
                obj.removeClass(`no-alarm vitalize`);
                obj.addClass(`none-device-alarm`);
                obj.find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE_DEVICE]);
                // 위 상수에서 직접 처리를 했어야 하는데, 캐싱때문에 최초 로딩된 언어로 처리가 된다. 임시 방편 처리
                // 향후 영어로 통일하면 좋겠는데..
                if (GBL.CONSTANTS.get(`APP.LOCALE`) === `en-US`) {
                    obj.find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[`NONE_DEVICE_ENG`]);
                }
            }
        }
    },
    // '_DASHBOARD_VIEW': function(obj, useDevice) {
    //     if (obj.hasClass(`standby-alarm`) === false) {
    //         obj.addClass(`no-alarm`);
    //         obj.removeClass(`none-device-alarm`);
    //         obj.find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE]);
    //         if (String.isNullOrWhitespace(useDevice) === true) {
    //             obj.removeClass(`no-alarm`);
    //             obj.addClass(`none-device-alarm`);
    //             obj.find(`.alarm-text`).text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE_DEVICE]);
    //         }
    //     }
    // },
    'RUN': function(measurementCode) {
        const useDevice = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).useDeviceList;
        // 모니터링 > 목록
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            UTIL._LIST($(`#div${measurementCode}`), useDevice);
            UTIL._CHANGE_IMAGE_STATUS($(`#div${measurementCode}`), useDevice, measurementCode);
        }

        // 모니터링 > 목록(제외 - 모두)
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) === -1) {
            UTIL._VIEW($(`#div${measurementCode}`), useDevice);
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                UTIL._CHANGE_IMAGE_STATUS($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER}`), useDevice, measurementCode);
            }
        }

        // 대시보드 > 목록
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            UTIL._LIST($(`#div${measurementCode}`), useDevice);
            UTIL._CHANGE_IMAGE_STATUS($(`#div${measurementCode}`), useDevice, measurementCode);
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                UTIL._LIST($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`), useDevice);
                UTIL._CHANGE_IMAGE_STATUS($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`), useDevice, measurementCode);
            }
            // 장비 상태에 다른 알람 발생 처리
            BEEP_MULTI_UTIL.PLAY_BLUE();
        }
    },
    'RUN_CHANGE': function(message) {
        // 예시, deviceStatusInfo = message
        /*
        {
           "deviceType":1,
           "serialNumber":"A027890",
           "macAddress":"08:D5:C0:50:6C:F2",
           "measurementCode":"SEERS_2406240938_WL93",
           "bioSignalData":null,
           "batteryValue":100,
           "milliVolt":0,
           "deviceStatusInfo":{
              "deviceStatusInfoId":0,
              "measurementCode":"SEERS_2406240938_WL93",
              "deviceType":1,
              "serialNumber":"A027890",
              "macAddress":"08:D5:C0:50:6C:F2",
              "status":4,
              "batteryValue":100,
              "message":null,
              "deviceKind":11,
              "dateTime":"2024-06-24 09:41:28"
           },
           "dateTime":"2024-06-24 09:41:28"
        }
         */
        // let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
        // if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
        //     if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.ECG) === -1) {
        //         _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.ECG}`;
        //     }
        // }
        // // 체온
        // if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
        //     if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.TEMP) === -1) {
        //         _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.TEMP}`;
        //     }
        // }
        // // 산소포화도
        // if(message.deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
        //     if (_m.useDeviceList.indexOf(CUSTOM.DEVICE.TYPE.STR.SPO2) === -1) {
        //         _m.useDeviceList += `,${CUSTOM.DEVICE.TYPE.STR.SPO2}`;
        //     }
        // }
        // GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${_m.measurementCode}`, _m, true);

        // 장비의 등록/삭제는 측정 정보 변경 이벤트로 온다.
        // 여기서는 기존에 있던 장비의 상태를 변경한다.
        // 다른 기관의 변경 사항도 넘어오게 돼있다. 그런데 해당 이벤트에서는 기관 값은 없다.
        // 그냥 측정의 null 여부만 체크해서 처리를 한다.
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
        if (_m !== null) {
            for (let i = 0; i < _m.deviceInfoList.length; i++) {
                if (_m.deviceInfoList[i].deviceType === message.deviceType) {
                    _m.deviceInfoList[i].status = message.status;
                    break;
                }
            }
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${_m.measurementCode}`, _m, true);
            UTIL.RUN(_m.measurementCode);
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.SHOW_LAST_VALUE.IS_USE === false) {
                UTIL.RUN_LAST_VALUE_INIT(_m.measurementCode);
            }
        }
    },
    'RUN_LAST_VALUE_INIT': function(measurementCode) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        if (_m !== null) {
            for (let i = 0; i < _m.deviceInfoList.length; i++) {
                if (_m.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF || _m.deviceInfoList[i].status === CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED) {
                    UTIL._INIT_VITAL_SIGNS(measurementCode, _m.deviceInfoList[i].deviceType);
                }
            }
        }
    },
    '__INIT_VITAL_SIGNS_ALARM_FOR_ECG': function(measurementCode, valueInit = false) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.emergencyInfo.yellowHr = false;
        _m.emergencyInfo.yellowResp = false;
        _m.emergencyInfo.yellowEws = false;
        _m.measurementAlarmSetting.nowValue.hr = `-`;
        _m.measurementAlarmSetting.nowValue.hrDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        _m.measurementAlarmSetting.nowValue.resp = `-`;
        _m.measurementAlarmSetting.nowValue.respDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        _m.measurementAlarmSetting.nowValue.ews = `-`;
        _m.measurementAlarmSetting.nowValue.ewsDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        $(`#div${measurementCode} .warning-hr`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-resp`).removeClass(`warning`);
        $(`#div${measurementCode} .warning-ews`).removeClass(`warning`);
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-hr`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-resp`).removeClass(`warning`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-ews`).removeClass(`warning`);
        }
        if (valueInit === true) {
            $(`#div${measurementCode}`).find(`#value-hr`).text(`-`);
            $(`#div${measurementCode}`).find(`#value-resp`).text(`-`);
            $(`#div${measurementCode}`).find(`#value-ews`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-hr`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-resp`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-ews`).text(`-`);
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-hr`).text(`-`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-resp`).text(`-`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-ews`).text(`-`);
            }

        }
    },
    '__INIT_VITAL_SIGNS_ALARM_FOR_PULSE_OXIMETER': function(measurementCode, valueInit = false) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.emergencyInfo.yellowSpo2 = false;
        _m.measurementAlarmSetting.nowValue.spo2 = `-`;
        _m.measurementAlarmSetting.nowValue.spo2DataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        $(`#div${measurementCode} .warning-spo2`).removeClass(`warning`);
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-spo2`).removeClass(`warning`);
        }
        if (valueInit === true) {
            $(`#div${measurementCode}`).find(`#value-spo2`).text(`-`);
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-spo2`).text(`-`);
            }
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-spo2`).text(`-`);
        }
    },
    '__INIT_VITAL_SIGNS_ALARM_FOR_TEMPERATURE': function(measurementCode, valueInit = false) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.emergencyInfo.yellowTemp = false;
        _m.measurementAlarmSetting.nowValue.temp = `-`;
        _m.measurementAlarmSetting.nowValue.tempDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        $(`#div${measurementCode} .warning-temp`).removeClass(`warning`);
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-temp`).removeClass(`warning`);
        }
        if (valueInit === true) {
            $(`#div${measurementCode}`).find(`#value-temp`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-temp`).text(`-`);
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-temp`).text(`-`);
            }
        }
    },
    '__INIT_VITAL_SIGNS_ALARM_FOR_BLOOD_PRESSURE': function(measurementCode, valueInit = false) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        _m.emergencyInfo.yellowNbp = false;
        _m.measurementAlarmSetting.nowValue.nbp = `-`;
        _m.measurementAlarmSetting.nowValue.nbpDataType = BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH;
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        $(`#div${measurementCode} .warning-nbp`).removeClass(`warning`);
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-nbp`).removeClass(`warning`);
        }
        if (valueInit === true) {
            $(`#div${measurementCode}`).find(`#value-nbpSystolic`).text(`-`);
            $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).text(`-`);
            $(`#div${measurementCode}`).find(`#value-nbpPulse`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-nbpSystolic`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-nbpDiastolic`).text(`-`);
            $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${measurementCode}"] #value-nbpPulse`).text(`-`);
            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-temp`).text(`-`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-nbpDiastolic`).text(`-`);
                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).find(`#value-nbpPulse`).text(`-`);
            }
        }
    },
    '_INIT_VITAL_SIGNS': function(measurementCode, type) {
        if (type === CUSTOM.DEVICE.TYPE.CODE.ECG) {
            UTIL.__INIT_VITAL_SIGNS_ALARM_FOR_ECG(measurementCode, true);
        }
        else if (type === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
            UTIL.__INIT_VITAL_SIGNS_ALARM_FOR_PULSE_OXIMETER(measurementCode, true);
        }
        else if (type === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
            UTIL.__INIT_VITAL_SIGNS_ALARM_FOR_TEMPERATURE(measurementCode, true);
        }
        else if (type === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE || type === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE || type === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
            UTIL.__INIT_VITAL_SIGNS_ALARM_FOR_BLOOD_PRESSURE(measurementCode, true);
        }
    }
    // 'RUN_HIDE': function(measurementCode) {
    //     // 목록
    //     $(`#div${measurementCode}`).removeClass(`none-device-alarm`);
    //     $(`#div${measurementCode}`).find(`.alarm-text`).text(``);
    //     $(`#div${measurementCode}`).find(`.contents-by-memo`).text(``);
    // }
}