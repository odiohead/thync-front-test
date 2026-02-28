"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/bio-chart/constant/device.js${ver_string}`);
const {UTIL: BIO_CHART_REAL_TIME_BASE_UTIL} = await import(`/js/custom/bio-chart/real-time.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} MEASUREMENT 현재 선택된 측정 정보(챠트 내에서 사용을 위해)
 * @property {object} UTIL 트렌드 챠트에서 사용되는 함수
 * @property {object} MOUSE 트렌드 챠트내에서의 사용되는 마우스 액션 관련 정의
 * @property {object} COMMON 트렌드 챠트 생성에 필요한 공통 정보 정의
 * @property {object} TREND 트렌드 챠트에서 사용되는 챠트별 정보 정의
 * @property {object} ARRHYTHMIA 부정맥 챠트에서 사용되는 챠트별 정보 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const UTIL = {
    '_RECEIVE': async function (type, streamPacket) { // ten/ middle/ recoding/ real-time ....
        const {UTIL: MONITORING_LEAD_UTIL} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);

        /**
         * 해당 측정 종류의 데이타가 있으면 처리
         */
        if(streamPacket.bioSignalData[CHART_BASE_CONST.CONFIG[type]['receiveVariable']].length > 0) {
            // 마지막 값은 emergency 모듈에서 처리를 한다.
            // 여기서는 챠트와 관련된 처리만 한다.
            if(type === DEVICE_CONST.TYPE.STR.ECG || type === DEVICE_CONST.TYPE.STR.SPO2_PPG) {
                // 챠트 초기화(테스트)
                // 산소포화도기에서는 아직 처리가 안된 부분이라, 임시로 추가한다.
                if (streamPacket.hasOwnProperty(`parentMeasurementCode`) === true && type === DEVICE_CONST.TYPE.STR.SPO2_PPG) {
                    streamPacket.parentMeasurementCode = streamPacket.measurementCode;
                }
                BIO_CHART_REAL_TIME_BASE_UTIL.CHART.INIT(streamPacket.parentMeasurementCode, type, false, null);

                // 멀티 채널 적용을 하면서, GLOBAL.MEASUREMENT.${streamPacket.measurementCode} 이 값이 없다면, 추가 리드에서 구독을 하는것으로 간주
                // 그래서 부모 측정 정보로 처리
                const parsingMeasurement = MONITORING_LEAD_UTIL.GET_PARENT_MEASUREMENT(streamPacket.measurementCode, streamPacket.parentMeasurementCode);
                let scale = null
                if(type === DEVICE_CONST.TYPE.STR.ECG) {
                    // scale = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${streamPacket.measurementCode}`).measurementAlarmSetting.scale;
                    scale = parsingMeasurement.measurementAlarmSetting.scale;
                }
                // worker쪽으로 데이타 전달
                // if (type ===  DEVICE_CONST.TYPE.STR.SPO2_PPG) {
                //     console.log("params:::", {
                //         // action: SOCKET_D3.CHART.getAction(),
                //         // measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${streamPacket.measurementCode}`),
                //         measurement: parsingMeasurement,
                //         columnInfo: CHART_BASE_CONST.USE_COLUMN,
                //         scale: scale,
                //         timeSeconds: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-time-seconds`)),
                //         volt: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-volt`) === undefined ? 0 : $(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-volt`)),
                //         intervalTerm: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-interval-term`))
                //     });
                // }
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), UTIL._INTERVAL_RECEIVE, {processType: `receive`, type: type, streamPacket: streamPacket, etc: {
                        params: {
                            // action: SOCKET_D3.CHART.getAction(),
                            // measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${streamPacket.measurementCode}`),
                            measurement: parsingMeasurement,
                            columnInfo: CHART_BASE_CONST.USE_COLUMN,
                            scale: scale,
                            timeSeconds: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-time-seconds`) === undefined ? 4 : $(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-time-seconds`)),
                            volt: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-volt`) === undefined ? 0 : $(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-volt`)),
                            intervalTerm: Number($(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-interval-term`) === undefined ? 50 : $(`#div${streamPacket.parentMeasurementCode} #chart-${type.toLowerCase()}`).attr(`data-interval-term`))
                        }
                    }
                });
            }
        }
    },
    '_INTERVAL_RECEIVE': async function(params) {
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);

        // worker에서 받은 데이타를 명시적으로 나눈다.
        let type = params.type;
        // let measurementCode = params.measurementCode;
        // let parentMeasurementCode = params.parentMeasurementCode;
        let measurementCode = params.parentMeasurementCode;
        let chartData = params.chartData;
        let chartDataStack = params.chartDataStack;
        let minMax = params.minMax;
        let first = params.first;
        let proceedTime = params.proceedTime;
        let action = params.action;
        let baseline = params.baseline;
        let valueId = null;
        let clone = params.clone;
        let scale = params.scale.scale;
        let unit = params.scale.unit;

        let checkChartId = `div${measurementCode} #chart-${type.toLowerCase()}`;
        let chartObjectName = `chartObject`;
        if(clone === true) {
            checkChartId = `vital #chart-${type.toLowerCase()}`;
            chartObjectName = `chartObjectForFocus`;
        }
        // 미리 생성을 해뒀기에 무조건 있다.(상세보기일 경우 하단의 svg는 없다)

        if ($(`#${checkChartId} > svg`).length > 0) {
            // d3 객체가 있을 경우 처리하자
            if (CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode] !== undefined) {
                // if(type === "ECG") {
                //     SOCKET_D3.CHART.drawRealTimeChartUnitLine(CHART_BASE_CONST.CONFIG[type][chartObjectName][measurementCode], measurementCode, scale, unit);
                // }
                const receiveOption = {
                    first: params.first,
                    minMax: params.minMax,
                    baseline: params.baseline
                }
                if (SOCKET_MEASUREMENT_UTIL.IS_STAND_BY(measurementCode, SOCKET_MEASUREMENT_CONST) === false) {
                    // _drawGraph(chartData, chartObjectName);
                    BIO_CHART_REAL_TIME_BASE_UTIL.CHART.RUN(type, chartData, measurementCode, chartObjectName, receiveOption, unit, clone);
                }
            }
        }
        else if ($(`#${checkChartId}`).length > 0) {
            BIO_CHART_REAL_TIME_BASE_UTIL.CHART.INIT(measurementCode, type, clone, null);
        }
    },
    '_CHANGE_SPO2_VALUE': async function(message, outOfRangeInfo) {
        // 3개가 모두 범위 이탈을 했을경우에만 경고 처리, 2개 이하일 경우에는 최고값으로 처리
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
        if (outOfRangeInfo.spo2.value !== -9) {
            const spo2 = message.bioSignalData.spO2DataList;
            const spo2Min = _m.measurementAlarmSetting.spo2Min;
            let isMin = true;
            for (let i = 0; i < spo2.length; i++) {
                if (spo2[i].value > spo2Min) {
                    isMin = false;
                    break;
                }
            }
            if (isMin === false) {
                outOfRangeInfo.spo2.value = Number.max(spo2, `value`);
            }
        }
        return outOfRangeInfo;
    },
    '_DELETE_YELLOW_ALARM': async function(message) {
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        const classesToCheckSpo2 = [DEVICE_CONST.DESIGN_STATUS['SPO2']['off'], DEVICE_CONST.DESIGN_STATUS['SPO2']['lead-off'], DEVICE_CONST.DESIGN_STATUS['SPO2']['disconnect']];
        const classesToCheckHr = [DEVICE_CONST.DESIGN_STATUS['ECG']['off'], DEVICE_CONST.DESIGN_STATUS['ECG']['lead-off'], DEVICE_CONST.DESIGN_STATUS['ECG']['disconnect']];
        const classesToCheckTemp = [DEVICE_CONST.DESIGN_STATUS['TEMP']['off'], DEVICE_CONST.DESIGN_STATUS['TEMP']['lead-off'], DEVICE_CONST.DESIGN_STATUS['TEMP']['disconnect']];
        let hasAnyClassSpo2 = classesToCheckSpo2.some(cls => $(`#div${message.measurementCode} ${DEVICE_CONST.DESIGN_STATUS['SPO2'].selector}`).hasClass(cls));
        let hasAnyClassHr = classesToCheckHr.some(cls => $(`#div${message.measurementCode} ${DEVICE_CONST.DESIGN_STATUS['ECG'].selector}`).hasClass(cls));
        let hasAnyClassTemp = classesToCheckTemp.some(cls => $(`#div${message.measurementCode} ${DEVICE_CONST.DESIGN_STATUS['TEMP'].selector}`).hasClass(cls));
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) === -1) {
            hasAnyClassSpo2 = classesToCheckSpo2.some(cls => $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${message.measurementCode}"] ${DEVICE_CONST.DESIGN_STATUS['SPO2'].selector}`).hasClass(cls));
            hasAnyClassHr = classesToCheckHr.some(cls => $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${message.measurementCode}"] ${DEVICE_CONST.DESIGN_STATUS['ECG'].selector}`).hasClass(cls));
            hasAnyClassTemp = classesToCheckTemp.some(cls => $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.MONITORING_VIEW_HEADER} .thync-measurement-info[data-unique-id="${message.measurementCode}"] ${DEVICE_CONST.DESIGN_STATUS['TEMP'].selector}`).hasClass(cls));
        }

        const _CLASS = function() {
            if (hasAnyClassSpo2 === true) {
                $(`#div${message.measurementCode} .sp02-cont.warning-spo2`).removeClass(`warning`);
                $(`#div${message.measurementCode} .sp02-cont.warning-spo2`).css(`cursor`, `default`).off(`click`);

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-spo2`).removeClass(`warning`);
                }
            }
            if (hasAnyClassTemp === true) {
                $(`#div${message.measurementCode} .sp02-cont.warning-temp`).removeClass(`warning`);
                $(`#div${message.measurementCode} .temp-cont.warning-temp`).css(`cursor`, `default`).off(`click`);

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-temp`).removeClass(`warning`);
                }
            }
            if (hasAnyClassHr === true) {
                $(`#div${message.measurementCode} .hr-cont.warning-hr`).removeClass(`warning`);
                $(`#div${message.measurementCode} .hr-cont.warning-hr`).css(`cursor`, `default`).off(`click`);
                $(`#div${message.measurementCode} .resp-cont.warning-resp`).removeClass(`warning`);
                $(`#div${message.measurementCode} .resp-cont.warning-resp`).css(`cursor`, `default`).off(`click`);
                $(`#div${message.measurementCode} .ews-cont.warning-ews`).removeClass(`warning`);
                $(`#div${message.measurementCode} .ews-cont.warning-ews`).css(`cursor`, `default`).off(`click`);

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-hr`).removeClass(`warning`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-resp`).removeClass(`warning`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .warning-ews`).removeClass(`warning`);
                }
            }
        }
        const _LAST_VALUE = function(outOfRangeInfo) {
            if (hasAnyClassSpo2 === true) {
                $(`#div${message.measurementCode} #value-spo2`).text(`-`);
                outOfRangeInfo.spo2.value = -9;

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-spo2`).text(`-`);
                }
            }
            if (hasAnyClassHr === true) {
                $(`#div${message.measurementCode} #value-hr`).text(`-`);
                $(`#div${message.measurementCode} #value-pvc`).text(`-`);
                $(`#div${message.measurementCode} #value-resp`).text(`-`);
                $(`#div${message.measurementCode} #value-ews`).text(`-`);
                outOfRangeInfo.hr.value = -9;
                outOfRangeInfo.pvc.value = -9;
                outOfRangeInfo.resp.value = -9;
                outOfRangeInfo.ews.value = -9;

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-hr`).text(`-`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-pvc`).text(`-`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-resp`).text(`-`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-ews`).text(`-`);
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-st`).text(`-`);
                }
            }
            if (hasAnyClassTemp === true) {
                $(`#div${message.measurementCode} #value-temp`).text(`-`);
                outOfRangeInfo.temp.value = -9;

                // 대시보드 상세보기
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
                    $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} #value-temp`).text(`-`);
                }
            }
            return outOfRangeInfo;
        }

        return {
            'CLASS': _CLASS,
            'LAST_VALUE': _LAST_VALUE
        }
    }
}