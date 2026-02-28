"use strict";

const promise = async () => {

    const {CONST: CONST} = await import(`/js/module/socket-for-blood-pressure/constant.js${ver_string}`);
    const {CONST: FULL_MONITORING_CONST} = await import(`/js/custom/constant/full-monitoring.js${ver_string}`);
    const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: NBP_CONST} = await import(`/js/custom/constant/monitoring/nbp.js${ver_string}`);
    const ignoreAuthAction = [];

    const _setBloodPressure = async function(measurementCode, bloodPressureInfo) {
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
        let checkUrl = document.location.origin;
        let checkSearch = document.location.search;
        if (bloodPressureInfo !== null && bloodPressureInfo.systolic !== null && bloodPressureInfo.systolic !== "-" && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
            // if (GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "select") {
            //     if (checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
            //         // $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic} (${bloodPressureInfo.pulse})`);
            //         // $(`#div${measurementCode}`).find(`#value-nbp2`).html(bloodPressureInfo.pulse);
            //         // $(`#div${measurementCode}`).find(`#value-nbp3`).html(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
            //         // $(`#div${measurementCode}`).find(`#value-nbp4`).html(new Date(bloodPressureInfo.recordDateTime).toString("HH:mm"));
            //         $(`#div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
            //         $(`#div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
            //         $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
            //     }
            //     else {
            //         $(`#div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
            //         $(`#div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
            //         $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
            //         // $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic}`);
            //         // $(`#div${measurementCode}`).find(`#value-nbp2`).html(bloodPressureInfo.pulse);
            //         // $(`#div${measurementCode}`).find(`#value-nbp3`).html(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
            //         // $(`#div${measurementCode}`).find(`#value-nbp4`).html(new Date(bloodPressureInfo.recordDateTime).toString("HH:mm"));
            //     }
            //     // 집중보기
            //     if (String.isNullOrWhitespace(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE) === false) {
            //         if (CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === measurementCode) {
            //             $(`#contentsByDetailParent`).find(`#value-nbp`).text(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic}`);
            //             $(`#contentsByDetailParent`).find(`#value-nbp2`).text(bloodPressureInfo.pulse);
            //             $(`#contentsByDetailParent`).find(`#value-nbp3`).text(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
            //         }
            //     }
            // }
            // else if (GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "view") {
            //     $(`#div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
            //     $(`#div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
            //     $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
            // }
            // else if (GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "index") {
            //     $(`#div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
            //     $(`#div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
            //     $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
            // }
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1 || MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                $(`#div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
                $(`#div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
                $(`#div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
                $(`#div${measurementCode}`).find(`#value-nbpRecordDateTime`).html(`${bloodPressureInfo.recordDateTime}`);
                if (bloodPressureInfo.hasOwnProperty(`bloodPressureTypeForParsing`) === true) {
                    $(`#div${measurementCode}`).find(`#value-nbpBloodPressureType`).html(`${bloodPressureInfo.bloodPressureTypeForParsing}`);
                }

                // 모니터링 > 목록 > 상단 > 범위 이탈이 표현시
                $(`#yellow-emergency-div${measurementCode}`).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
                $(`#yellow-emergency-div${measurementCode}`).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
                $(`#yellow-emergency-div${measurementCode}`).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
            }
            // 집중보기가 있는 경우
            if ($(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
                $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS).find(`#value-nbpPulse`).html(`${bloodPressureInfo.pulse}`);
                $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS).find(`#value-nbpSystolic`).html(`${bloodPressureInfo.systolic}`);
                $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS).find(`#value-nbpDiastolic`).html(`${bloodPressureInfo.diastolic}`);
                $(SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS).find(`#value-nbpBloodPressureType`).html(`${bloodPressureInfo.bloodPressureTypeForParsing}`);
            }

            // 알람 추가 처리... emergency 에서 처리를 해야 되는데, 혈압은 여기서 숫자를 처리해서 관리가 어렵지만 일단 진행
            // 여기서 emergency 모듈 호출
            let subscribeType = `default`;
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                subscribeType = `simple`;
            }
            if ((bloodPressureInfo.diastolic > 0 && bloodPressureInfo.systolic > 0 && bloodPressureInfo.pulse > 0) && SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === false && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`).measurementAlarmSetting.bpAlertAlarm === 1) {
                const outOfRangeInfo = {
                    ews: {
                        value: -9,
                        type: 1
                    },
                    ca: {
                        value: -9,
                        type: 1
                    },
                    resp: {
                        value: -9,
                        type: 1
                    },
                    temp: {
                        value: -9,
                        type: 1
                    },
                    spo2: {
                        value: -9,
                        type: 1
                    },
                    hr: {
                        value: -9,
                        type: 1
                    },
                    pvc: {
                        value: -9,
                        type: 1
                    },
                    st: {
                        value: -9,
                        type: 1
                    },
                    nbp: {
                        dia: {
                            value: bloodPressureInfo.diastolic,
                            type: 1
                        },
                        sys: {
                            value: bloodPressureInfo.systolic,
                            type: 1
                        },
                        pulse: {
                            value: bloodPressureInfo.pulse,
                            type: 1
                        }
                    },
                    measurementCode: measurementCode,
                    type: subscribeType
                }
                Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
            }

            let measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
            measurement.measurementAlarmSetting.nowValue.nbpPulse = bloodPressureInfo.pulse;
            measurement.measurementAlarmSetting.nowValue.nbpSystolic = bloodPressureInfo.systolic;
            measurement.measurementAlarmSetting.nowValue.nbpDiastolic = bloodPressureInfo.diastolic;
            measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime = bloodPressureInfo.recordDateTime;
            measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing = bloodPressureInfo.bloodPressureTypeForParsing;
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`, measurement, true);
            // 병상 코드로 직접찾기 위해
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`, measurement.measurementCode, true);
        }
    }

    const index = function(setting = null) {
        let bloodPressureInfo = null;
        if(setting.measurementCode != null && setting.hasOwnProperty("bioSignalData") === true && setting.bioSignalData.hasOwnProperty("bloodPressureSimple") === true && setting.bioSignalData.bloodPressureSimple !== null) {
            bloodPressureInfo = setting.bioSignalData.bloodPressureSimple;
            bloodPressureInfo.recordDateTime = setting.bioSignalData.bloodPressureSimple.dateTime;
            bloodPressureInfo.bloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[setting.bioSignalData.bloodPressureSimple.bloodPressureType];
        }
        if(setting.measurementCode != null && setting.hasOwnProperty("bioSignalSimpleData") === true && setting.bioSignalSimpleData.hasOwnProperty("systolic") === true && setting.bioSignalSimpleData.systolic !== null) {
            bloodPressureInfo = setting.bioSignalSimpleData;
            if (bloodPressureInfo.hasOwnProperty(`recordDateTime`) === false || bloodPressureInfo.recordDateTime === null) {
                bloodPressureInfo.recordDateTime = setting.dateTime;
            }
            if (setting.bioSignalSimpleData.hasOwnProperty(`bloodPressureType`) === true) {
                bloodPressureInfo.bloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[setting.bioSignalSimpleData.bloodPressureType];
            }
        }
        _setBloodPressure(setting.measurementCode, bloodPressureInfo);
    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    };
};

export { promise }
