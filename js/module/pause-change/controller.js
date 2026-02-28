"use strict";

const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);

const promise = async () => {

    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const ignoreAuthAction = ["index"];

    const index = function(setting = null) {
        if(setting.measurementCode != null) {
            let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${setting.measurementCode}`);
            // 다른 기관에서 처리된 측정의 낙상 정보 이벤트가 모든 기관에 뿌려진다.
            // 그래서 예외처리가 필요하다.
            if (String.isNullOrWhitespace(_t) === false) {
                _t.emergencyInfo.pause.startDateTime = setting.startDateTime;
                _t.emergencyInfo.pause.endDateTime = setting.endDateTime;
                _t.emergencyInfo.pause.alarmClearStatus = setting.alarmClearStatus;
                if (setting.alarmClearStatus === MEASUREMENT_CONST.CLEAR_STATUS.CODE.PAUSE_START) {
                    GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${setting.measurementCode}`, _t, true);
                    SOCKET_MEASUREMENT_UTIL.PAUSE_START(setting.measurementCode);
                }
                else {
                    _t.emergencyInfo.pause.time = setting.alarmClearDuration * 60;
                    SOCKET_MEASUREMENT_UTIL.PAUSE_END(setting.measurementCode);
                }
            }
        }
    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    };
};

export { promise }
