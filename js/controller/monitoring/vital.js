`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {

    const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/vital.js${ver_string}${String.generateRandom(6)}`);
    const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
    const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: ARTERIOTONY_UTIL} = await import(`/js/custom/constant/util/arteriotony.js${ver_string}`);
    const {UTIL: D3_TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/d3-trend.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {UTIL: SEGMENT_UTIL} = await import (`/js/custom/constant/util/monitoring/segment.js${ver_string}`)
    const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
    const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
    const {EVENT: MONITORING_ALARM_EVENT} = await import(`/js/custom/constant/event/monitoring/alarm.js${ver_string}`);
    const {EVENT: MONITORING_RECORD_EVENT} = await import(`/js/custom/constant/event/monitoring/record.js${ver_string}`);
    const {EVENT: MONITORING_PAUSE_EVENT} = await import(`/js/custom/constant/event/monitoring/pause.js${ver_string}`);
    const {EVENT: MONITORING_LEAD_EVENT} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
    const {EVENT: ALARM_INSERT_EVENT} = await import(`/js/custom/constant/event/monitoring/alarm-insert.js${ver_string}`);
    const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);
    const {EXAMPLE: FALL_BED_ACTION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-action.js${ver_string}`);
    const {DATA: MONITORING_TREND_INIT_DATA, UTIL: MONITORING_TREND_INIT_UTIL, EVENT: MONITORING_TREND_INIT_EVENT} = await import(`/js/custom/constant/event/monitoring/trend-init.js${ver_string}`);
    const htmlForVital = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vital.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MANNUAL_INPUT': LANGUAGE}, true);

    const setAddEvent = function(content = `index`) {
        if (content === `index`) {
            MONITORING_TREND_INIT_UTIL._SET_INIT(`MONITORING_VITAL`, TREND_UTIL.ASYNC_GET_TREND_DATA);
            MONITORING_TREND_INIT_EVENT.BUTTON_INIT();
            MONITORING_ALARM_EVENT.DEVICE_MUTE();
            MONITORING_ALARM_EVENT.SCALE_AUTO();
            MONITORING_RECORD_EVENT.RECORD();
            MONITORING_PAUSE_EVENT.PAUSE();
            TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
            // TREND_UTIL.GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
            MONITORING_LEAD_EVENT.INIT(`.thync-measurement-info`, `.contents-choice-lead`, `radio-box-lead`);
        }
        ALARM_INSERT_EVENT.setVitalAlarmInsert();
    }

    /**
     * 액션안에서의 랜더링 처리 함수
     * @description 액션안에서의 랜더링 처리 함수
     *              가끔 소켓 연결이 지연되는 경우가 있어, 최종 연결이 될때까지 기다림
     * @returns {void}
     */
    const _runDataRendering = async function() {
        $(`.vital-monitoring-cont`).html(``);
        etc.setHtmlParsing($(`.vital-monitoring-cont`), htmlForVital.dataTableForContent, {
            measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`),
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
            TREND_VIEW_MODE: MONITORING_TREND_INIT_DATA._VIEW_MODE
        });
        setAddEvent();

        // 수동입력정보 조회 클릭
        CUSTOM.EVENT.HTML.push(".btn-manual-lookup");
        $(".btn-manual-lookup").css(`cursor`, `pointer`);
        $(".btn-manual-lookup").off("click").click(function (e) {
            e.preventDefault();
            etc.move(`/monitoring/alarm-insert?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        });

        // ST segment 알람 on/off 반영
        SEGMENT_UTIL.CHECK_ALARM({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}]})

        // ST segment 팝업
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).ST_SEGMENT === true) {
            SEGMENT_UTIL.ON_CLICK(`#chart-ecg`, `.alarm-tit`);
        }

        // 낙상 사용시 처리
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            // if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {}
            await Seers.Loader.moduleLoad("fall-bed", "index", {type: `init`, selector: `.thync-measurement-monitor`});
            if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                FALL_BED_UTIL.WARNING_RUN(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
            }
        }

        await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}]});
        MONITORING_MEASUREMENT_UTIL.CHECK_ALARM({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}]});
        MONITORING_MEASUREMENT_UTIL.CHECK_SCALE_AUTO({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}]});
        // DEVICE_CONNECT_UTIL.RUN(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));

        if (SOCKET_MEASUREMENT_UTIL.IS_PAUSE(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) === true) {
            SOCKET_MEASUREMENT_UTIL.PAUSE_START(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
        }
        // setTimeout(function() {
        //     FALL_BED_ACTION_EXAMPLE.RUN(`SAMSUNGSEOUL_2505131810_W6XA`, `dangerous`); // , THYNC_2410171406_9873
        //     // custom.etc._arrhythmiaCreate(`THYNC_2411011531_2U79`, 2000, {type: `Pause`, level: 1});
        //     // custom.etc._arrhythmiaCreate(`THYNC_2410171406_9873`, 5000, {type: `Pause`, level: 1});
        //     // setTimeout(function() {
        //     //     FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2410171406_9873`, `dangerous`); // , THYNC_2410171406_9873
        //     // }, 7000);
        // }, 2000);
        // setTimeout(function() {
        //     EMERGENCY_EXAMPLE.RUN([`THYNC_2406200823_G692`], `red`, {type: `Afib`, level: 1});
        //     // setTimeout(function() {
        //     //     // EMERGENCY_EXAMPLE.RUN([`SEERS_2302241347_AYJX`], `yellow`);
        //     //     setTimeout(function() {
        //     //         // EMERGENCY_EXAMPLE.RUN([`SEERS_2302241420_NQU4`], `yellow-off`);
        //     //         EMERGENCY_EXAMPLE.RUN([`SEERS_2302241347_AYJX`], `lead-off`);
        //     //         EMERGENCY_EXAMPLE.RUN([`SEERS_2302241347_AYJX`], `low-battery`);
        //     //     }, 800);
        //     // }, 200);
        // }, 3000);
        // setInterval(function() {
        //     EMERGENCY_EXAMPLE.RUN([`SEERS_2305181301_78A4`], `red`, {type: `SVT`, level: 1}); //SEERS_2305031019_922P, SEERS_2305031019_724Q
        // }, 3000);
        // setInterval(function() {
        //     const outOfRangeInfo = {
        //         ews: {
        //             value: [0, 1, 2, 3].random(`val`),
        //             type: 1
        //         },
        //         ca: {
        //             value: [1, 2, 3, 4, 5].random(`val`),
        //             type: 1
        //         },
        //         resp: {
        //             value: 23,
        //             type: 1
        //         },
        //         temp: {
        //             value: 36.8,
        //             type: 1
        //         },
        //         spo2: {
        //             value: 98,
        //             type: 1
        //         },
        //         hr: {
        //             value: 87,
        //             type: 1
        //         },
        //         pvc: {
        //             value: 2,
        //             type: 1
        //         },
        //         measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //         type: "simple"
        //     }
        //     Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        // }, 1000);
        // // ews 테스트
        // setTimeout(function() {
        //     const outOfRangeInfo = {
        //         ews: 2,
        //         resp: 23,
        //         temp: 36.8,
        //         spo2: 98,
        //         hr: 87,
        //         pvc: 2,
        //         measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //         type: "simple"
        //     }
        //     Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //     setTimeout(function() {
        //         const outOfRangeInfo = {
        //             ews: 3,
        //             resp: 23,
        //             temp: 36.8,
        //             spo2: 98,
        //             hr: 87,
        //             pvc: 2,
        //             measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //             type: "simple"
        //         }
        //         Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //         setTimeout(function() {
        //             const outOfRangeInfo = {
        //                 ews: 1,
        //                 resp: 23,
        //                 temp: 36.8,
        //                 spo2: 98,
        //                 hr: 87,
        //                 pvc: 2,
        //                 measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //                 type: "simple"
        //             }
        //             Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //             setTimeout(function() {
        //                 const outOfRangeInfo = {
        //                     ews: 0,
        //                     resp: 23,
        //                     temp: 36.8,
        //                     spo2: 98,
        //                     hr: 87,
        //                     pvc: 2,
        //                     measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //                     type: "simple"
        //                 }
        //                 Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //                 setTimeout(function() {
        //                     const outOfRangeInfo = {
        //                         ews: 0,
        //                         resp: 23,
        //                         temp: 36.8,
        //                         spo2: 98,
        //                         hr: 87,
        //                         pvc: 2,
        //                         measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //                         type: "simple"
        //                     }
        //                     Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //                     setTimeout(function() {
        //                         const outOfRangeInfo = {
        //                             ews: 2,
        //                             resp: 23,
        //                             temp: 36.8,
        //                             spo2: 98,
        //                             hr: 87,
        //                             pvc: 2,
        //                             measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //                             type: "simple"
        //                         }
        //                         Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //                         setTimeout(function() {
        //                             const outOfRangeInfo = {
        //                                 ews: 1,
        //                                 resp: 23,
        //                                 temp: 36.8,
        //                                 spo2: 98,
        //                                 hr: 87,
        //                                 pvc: 2,
        //                                 measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
        //                                 type: "simple"
        //                             }
        //                             Seers.Loader.moduleLoad("emergency", "warning", {type: outOfRangeInfo.type, data: outOfRangeInfo});
        //                         }, 2200);
        //                     }, 2200);
        //                 }, 2200);
        //             }, 2200);
        //         }, 2200);
        //     }, 2200);
        // }, 2200);

        // Array.prototype.random = function() {
        //     return this[Math.floor(Math.random() * this.length)];
        // };
        // setInterval(function() {
        //     Seers.Loader.moduleLoad("socket-for-blood-pressure", "index", {
        //         measurementCode: `charmcare_2511102231_BLUP`,
        //         bioSignalData: {
        //             bloodPressureSimple: {
        //                 dateTime: new Date().toString('yyyy.MM.dd HH:mm:ss'),
        //                 bloodPressureType: 1,
        //                 pulse: [130, 80, 150, 90].random(),
        //                 systolic: [180, 81, 170, 91].random(),
        //                 diastolic: [110, 61, 120, 81].random(),
        //             }
        //         },
        //     });
        // }, 3000);
        custom.etc.removeLoading();
    }


    const index = function(params = null) {
        // if (String.isNullOrWhitespace(params) === true && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === null) {
        //     etc.move(`/monitoring/index`);
        // }
        // else if (String.isNullOrWhitespace(params) === false) {
        //     GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE`, params.measurementCode, true);
        // }
        // 처리 순서
        // 모든 구독제거 > 기본 로딩중 이미지 출력 > 기본데이타 처리(트렌드 정보도 조회) > 메뉴 헤더의 환자정보 표시  > 페이지 기본 정보 처리(하면서 구독 시작)
        // > 트렌드 그래프 시작 > 이후 구독에 따라 챠트는 개별적으로 생성
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), htmlForVital.index);
        setTimeout(function() {
            // 소켓 연결 확인후 처리 시작
            SOCKET_MEASUREMENT_UTIL.RUN_CONNECT_STREAM(_runDataRendering, [null]);
        }, 50);
    }

    return {
        index: index,
    };
};

export { promise }