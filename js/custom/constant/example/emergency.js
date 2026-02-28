"use strict";
/**
 * @file 모니터링에서 사용될 테스트 경보 발생 정의
 * @version 0.0.1
 * @description 모니터링에서 사용될 테스트 경보 발생 정의 하는 파일
 * @author zaid
 */

const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const EXAMPLE = {
    'RUN': function(measurementCode = [], type = 'red', redInfo = {type: `AsyStole`, level: 1}) {
        for (let i = 0; i < measurementCode.length; i++) {
            if ($(`#div${measurementCode[i]}`).length > 0) {
                setTimeout(async function() {
                    const outOfRangeInfo = {
                        ews: {
                            value: 3,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        resp: {
                            value: 3,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        temp: {
                            value: 34.8,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        spo2: {
                            value: 88,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        hr: {
                            value: 180,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        pvc: {
                            value: 3,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        ca: {
                            value: 2,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        st: {
                            value: -1,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        nbp: {
                            dia: {
                                value: 70,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            },
                            sys: {
                                value: 190,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            },
                            pulse: {
                                value: 190,
                                type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                            }
                        },
                        measurementCode: measurementCode[i],
                        type: "simple"
                    }
                    const outOfRangeInfoForOff = {
                        ews: 2,
                        resp: {
                            value: 16,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        temp: {
                            value: 38,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        spo2: {
                            value: 99,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        hr: {
                            value: 94,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        pvc: {
                            value: 1,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        ca: {
                            value: 2,
                            type: BIO_SIGNAL_CONST.SAVE_DATA_TYPE.PATCH
                        },
                        st: {
                            value: 1,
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
                        measurementCode: measurementCode[i],
                        type: "simple"
                    }
                    const arrhythmiaInfo = {
                        arrhythmiaCount: 1,
                        arrhythmiaType: redInfo.type,
                        arrhythmiaStatus: 0,
                        arrhythmiaLevel: redInfo.level,
                        arrhythmiaDateTime: new Date().toString('yyyy-MM-dd HH:mm:ss'),
                    }
                    if (type === `red`) {
                        Seers.Loader.moduleLoad("emergency", "index", {measurementCode: measurementCode[i], type: "red", arrhythmiaCount: arrhythmiaInfo.arrhythmiaCount, arrhythmiaType: arrhythmiaInfo.arrhythmiaType, arrhythmiaStatus: arrhythmiaInfo.arrhythmiaStatus, arrhythmiaLevel: arrhythmiaInfo.arrhythmiaLevel, arrhythmiaDateTime: arrhythmiaInfo.arrhythmiaDateTime});
                    }
                    if (type === `yellow`) {
                        Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
                    }
                    if (type === `yellow-off`) {
                        Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfoForOff.type, data: outOfRangeInfoForOff});
                    }
                    if (type === `low-battery`) {
                        const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
                        const message = {
                            deviceType: CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE,
                            batteryValue: 2,
                            measurementCode: measurementCode[i],
                            bioSignalData: {
                                ecgDataList: []
                            }
                        };
                        SOCKET_CONST.UTIL._checkBattery(message);
                        message.deviceType = CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE;
                        SOCKET_CONST.UTIL._checkBattery(message);
                    }
                    if (type === `lead-off`) {
                        // Seers.Loader.moduleLoad(`emergency`, `index`, {measurementCode: measurementCode[i], type: `blue`, status: CUSTOM.DEVICE.STATUS.CODE.LEAD_OFF, deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG});
                        // NONE: 0,
                        // RECODING_START: 1,
                        // BLE_CONNECTED: 2,
                        // LEAD_ON: 3,
                        // LEAD_OFF: 4,
                        // BLE_DISCONNECTED: 5,
                        // RECORDING_STOP: 6,
                        // RECORDING_FORCE_STOP: 7,
                        // DEFAULT: 99
                        // {
                        //     "deviceType":1,
                        //     "serialNumber":"A027890",
                        //     "macAddress":"08:D5:C0:50:6C:F2",
                        //     "measurementCode": measurementCode[i],
                        //     "bioSignalData":null,
                        //     "batteryValue":100,
                        //     "milliVolt":0,
                        //     "deviceStatusInfo":{
                        //         "deviceStatusInfoId":0,
                        //             "measurementCode": measurementCode[i],
                        //             "deviceType":1,
                        //             "serialNumber":"A027890",
                        //             "macAddress":"08:D5:C0:50:6C:F2",
                        //             "status":4,
                        //             "batteryValue":100,
                        //             "message":null,
                        //             "deviceKind":11,
                        //             "dateTime":"2024-06-24 09:41:28"
                        //     },
                        //     "dateTime":"2024-06-24 09:41:28"
                        // }

                        const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
                        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode[i]}`);
                        _m.deviceInfoList = [
                            {
                                "deviceInfoId": 1627,
                                "measurementCode": measurementCode[i],
                                "deviceType": 1,
                                "deviceCode": "",
                                "serialNumber": "A001147",
                                "macAddress": "08:D5:C0:50:04:78",
                                "dateTime": "2024-10-25 14:20:58",
                                "lead": 2,
                                "status": 4
                            }
                        ];
                        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode[i]}`, _m, true);
                        DEVICE_CONNECT_UTIL.RUN_CHANGE(
                            {
                                deviceType: CUSTOM.DEVICE.TYPE.STR.ECG,
                                measurementCode: measurementCode[i]
                            }
                        )
                    }
                    if (type === `lead-on`) {
                        const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);

                    }
                    if (type === `disconnect`) {
                        Seers.Loader.moduleLoad(`emergency`, `index`, {measurementCode: measurementCode[i], type: `blue`, status: CUSTOM.DEVICE.STATUS.CODE.BLE_DISCONNECTED, deviceType: CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE});
                    }
                }, i * 100);
            }

        }
    }
}