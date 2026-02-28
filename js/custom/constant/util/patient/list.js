`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */



const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
const html = await import(`/template/${GBL.DESIGN.THEME}/content/patient.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SICK_BED_LIST: function() {
        let sickroomList = WARD_UTIL.SYNC_GET_ROOM_LIST($("#wardSelectBoxButton").children(".check").val() , true , `list` ,false);
        for (let j = 0; j < sickroomList.length; j++) {
            let _m = sickroomList[j].sickBedList;
            if (_m !== null) {
                for (let i = 0; i < _m.length; i++) {
                    _m[i].measurement = null;
                    if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                        _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                    }
                }
            }
        }
        let passingParam = {
            "sickroomList" : sickroomList,
        }
        $(".patient-cont .ward-cont .sick-room").html(``);
        etc.setHtmlParsing($(".patient-cont .ward-cont .sick-room"), html.wardCardView, passingParam);
    },
    SET_GLOBAL_PATIENT_INFO: async function(wardCode = null) {
        // 측정에서 사용하는 interval을 전역으로 저장하는 key 설정
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.INTERVAL`, [], true);

        // 측정정보 로딩
        const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
        const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
        const {CONST: NBP_CONST} = await import(`/js/custom/constant/monitoring/nbp.js${ver_string}`);
        let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT(wardCode);
        if (_r.result === true) {
            // 기본 데이타 설정
            if (_r.measurementInfoSimpleList !== null) {
                for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
                    if (_r.measurementInfoSimpleList[j].lastBloodPressure !== null) {
                        _r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureTypeForParsing = NBP_CONST.BLOOD_PRESSURE_TYPE.STRING[_r.measurementInfoSimpleList[j].lastBloodPressure.bloodPressureType];
                    }
                    await SOCKET_MEASUREMENT_UTIL.SET_INIT_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j]);
                }
            }
        }

        const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
        const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
        const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
        SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
        GBL.CONSTANTS.set(`GLOBAL.SOCKET_CONST`, SOCKET_CONST, true);
        // GBL.CONSTANTS.allData();

        // 소켓 연결을 한다.
        if(typeof CUSTOM.MODULE['socket'] === "undefined" || CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
            GBL.MODULE.IS_LOADING['socket'] = await Seers.Loader.moduleLoad("socket", "index");
            // 소켓 연결을 최종적으로 연결됐는지 확인(async/await로 파악 불가, 라이브러리 마지막에서 callback 함수로 처리를 했음)
            const socketConnectedCheck = function() {
                if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null || (CUSTOM.MODULE['socket'].STOMP.CLIENT !== null && CUSTOM.MODULE['socket'].STOMP.CLIENT['DATA_01'].isConnected === false)) {
                    setTimeout(function() {
                        socketConnectedCheck();
                    }, 100);
                }
                else {
                    showSiteLoadingLog(`소켓연결`, `#111111`, `#a5a3a4`);
                }
            }
            socketConnectedCheck();
        }
    }
}