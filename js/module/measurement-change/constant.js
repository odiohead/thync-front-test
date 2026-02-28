"use strict";
export const CONST = {
    VERSION: "0.1.0",
    DESIGN: {
        THEME: "default"
    },


    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // 사이트별 모듈에서 상이하게 처리해야 할 부분은 init 에 추가를 하던가? 아니면 새로운 함수를 추가하여 활용한다.
    // 이 모듈은 socket에서 측정에 대한 이벤트 처리시 사용하는 모듈이다.
    // 측정 이벤트 처리시 꼭 필요한다.
    // INIT : config 값 변경시 사용
    // POST_PROCESS: 해당 모듈의 액션 처리 후 진행해야 할 부분이 있다면 추가
    // 예시 - init)
    // // 버전은 기본 버전 뒤에 .0부터 올린다.
    // CONST.VERSION = `${CONST.VERSION}.0`;
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    INIT: function() {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // 버전은 기본 버전 뒤에 .0부터 올린다.
        CONST.VERSION = `${CONST.VERSION}.0`;
        CONST.DESIGN.THEME = "console";
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    UTIL: {
        SET_PARSING_VALUE: function(type = "delete", param = null) { // delete/add
            let result = param;
            // 아래 영역에 코드 작성
            // 주석은 예시로 hconnect라는 프로젝트에서 사용한 것으로, 주석을 풀서 수정해서 사용해도 된다.
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            if(type === "delete") {
                let wardInfo = null;
                if(GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC") {
                    let tempWardInfo = "R";
                    let tempBedInfo = Number(param['measurement']['sickBed']);
                    if(param['measurement']['sickRoom'].indexOf("소생") !== -1) {
                        tempWardInfo = "CPR";
                    }
                    wardInfo = `${tempWardInfo}${tempBedInfo}`;
                }
                else {
                    wardInfo = `(${param['measurement']['ward']}/ ${param['measurement']['sickRoom']}/ ${param['measurement']['sickBed']})`;
                }
                result = {
                    baseBedInfo: param['measurement'],
                    wardInfo: wardInfo
                }
            }
            else if(type === "add") {
                if(GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC") {
                    let tempWardInfo = "R";
                    let tempBedInfo = Number(param['measurement']['sickBed']);
                    if(param['measurement']['sickRoom'].indexOf("소생") !== -1) {
                        tempWardInfo = "CPR";
                    }
                    else if(param['measurement']['sickRoom'].indexOf("중증") === -1) {
                        tempWardInfo = `${param['measurement']['sickRoom']}`;
                    }
                    param['measurement'].wardInfo = `${tempWardInfo}${tempBedInfo}`;
                }
                else {
                    param['measurement'].wardInfo = `(${param['measurement']['ward']}/ ${param['measurement']['sickRoom']}/ ${param['measurement']['sickBed']})`;
                }
                result = param['measurement'];
                result['MEASUREMENT_RESPONSE_CODE'] = CUSTOM.MEASUREMENT.RESPONSE.CODE;
                result['ARRHYTHMIA_WARNING_TYPE'] = CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE;
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            return result;
        },
        // controller, action을 가지고 판단.
        // 3가지 - index, select
        GET_NOW_PROCESS: function() {
            let result = url.getNowAction();

            // 아래 영역에 코드 작성
            // 주석은 예시로 hconnect라는 프로젝트에서 사용한 것으로, 주석을 풀서 수정해서 사용해도 된다.
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // index인 경우를 찾기
            if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER() === "monitoring") && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "index") {
                result = "index";
            }

            // select인 경우를 찾기
            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1 && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "select") {
                result = "select";
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            return result;
        }
    },
    POST_PROCESS: {
        // 사용안함
        // index: async function(param = null) {
        //     // 아래 영역에 코드 작성
        //     // 주석은 예시로 hconnect라는 프로젝트에서 사용한 것으로, 주석을 풀서 수정해서 사용해도 된다.
        //     ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        //     const {CONST: FULL_MONITORING_CONST} = await import(`/js/custom/constant/full-monitoring.js${ver_string}`);
        //     if(param['type'] === "delete") {
        //         // 측정 완료 이벤트 삭제
        //         // $(".buttonForMeasurementEnd").off("click");
        //         // 측정 등록 이벤트 등록
        //         if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "index") {
        //             CUSTOM.EVENT.HTML.push(".measurementNoData");
        //             $(".measurementNoData").off("click").click(function (e) {
        //                 e.preventDefault();
        //                 MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ADD(this, monitorHtml.modalProcessForMeasurement);
        //             });
        //         }
        //
        //         // 공통 정보 삭제
        //         let isDeleteBaseInfo = true;
        //         if(param.hasOwnProperty("isDeleteBaseInfo") === true) {
        //             isDeleteBaseInfo = param.isDeleteBaseInfo;
        //         }
        //         if(isDeleteBaseInfo === true) {
        //             delete CUSTOM.MEASUREMENT_INFO.list[param['measurement'].measurementCode];
        //         }
        //
        //         // 구독 삭제
        //         console.log(":::::구독 삭제:::::");
        //         const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
        //         _s.runUnsubscribe(param['measurement'].measurementCode, {measurementCode: param['measurement'].measurementCode});
        //         GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
        //         // SOCKET_D3.CHART.setDataUnsubscribeForUnit(param['measurement'].measurementCode);
        //
        //         // // refresh interval 초기화
        //         // if(CUSTOM.REFRESH.ECG.IS_USE === true) {
        //         //     if(CUSTOM.REFRESH.ECG.INTERVAL.OBJ.hasOwnProperty(param['measurement'].measurementCode) === true) {
        //         //         etc.intervalUseWorker.end(CUSTOM.REFRESH.ECG.INTERVAL.OBJ[param['measurement'].measurementCode]);
        //         //         CUSTOM.REFRESH.ECG.INTERVAL.OBJ[param['measurement'].measurementCode] = null;
        //         //     }
        //         // }
        //
        //         if(GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
        //             let divNameForBed = `#div_${param['measurement'].wardCode}_${param['measurement'].sickRoomCode}_${param['measurement'].sickBedCode}`;
        //             $(`${divNameForBed}`).find('.contentsByEws').show()
        //         }
        //
        //         // lead off 배경색 삭제
        //         $(`#div_${param['measurement'].wardCode}_${param['measurement'].sickRoomCode}_${param['measurement'].sickBedCode}`).removeClass("leadOff");
        //         SOCKET_D3.DEVICE.changeLead(param['measurement'].measurementCode, 10);
        //     }
        //     else if(param['type'] === "add") {
        //         // 측정 등록 이벤트 삭제
        //         // $(".measurementNoData").off("click");
        //         // 완료 이벤트 등록
        //         if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "index") {
        //             let succesFunction = function() {};
        //             CUSTOM.EVENT.HTML.push(".buttonForMeasurementEnd");
        //             $(".buttonForMeasurementEnd").off("click").click(function (e) {
        //                 etc.stopBubbling(e);
        //                 MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_END(this, succesFunction);
        //             });
        //         }
        //
        //         // 경보관련 추가
        //         let selectorName = {
        //             parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT,
        //             child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
        //         }
        //         CUSTOM.EVENT.HTML.push(`${selectorName.parent}`);
        //         $(`${selectorName.parent}`).off("change").change(function (e) {
        //         // let divName = `#div${param['measurement'].measurementCode}`;
        //         // CUSTOM.EVENT.HTML.push(`${divName}`);
        //         // $(`${divName}`).off("change").change(function (e) {
        //             etc.stopBubbling(e);
        //             let choiceObj = $(this);
        //             EMERGENCY_CONST.EVENT.SET_COMMON(choiceObj, selectorName);
        //             EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
        //         });
        //
        //         // 상세보기 일경우 액션 추가
        //         if(CONST.UTIL.GET_NOW_PROCESS() === "select") {
        //             $(`#div${param['measurement'].measurementCode}`).addClass("measurementIng");
        //             // const html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring.js${ver_string}`);
        //             // const {CONST: FULL_MONITORING_CONST} = await import(`/js/custom/constant/full-monitoring.js${ver_string}`);
        //             // CUSTOM.EVENT.HTML.push(".measurementIng");
        //             // $('.measurementIng').off("click").on('click', function(e){
        //             //     etc.stopBubbling(e);
        //             //     FULL_MONITORING_CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS();
        //             //     // let setAddEvent = function(choiceMeasurement) {
        //             //     //     FULL_MONITORING_CONST.UTIL.SET_ADD_EVENT(choiceMeasurement);
        //             //     //     FULL_MONITORING_CONST.EVENT.FOR_EMERGENCY({parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, "detail", choiceMeasurement);
        //             //     //     FULL_MONITORING_CONST.EVENT.INIT_EMERGENCY(choiceMeasurement);
        //             //     //     FULL_MONITORING_CONST.EVENT.EMERGENCY_PROCESS(choiceMeasurement);
        //             //     // }
        //             //     // let selectObj = $(this);
        //             //     // let measurementCode = param['measurement'].measurementCode;
        //             //     // // let choiceMeasurement = param['measurement'];
        //             //     // let choiceMeasurement = CUSTOM.MEASUREMENT_INFO.list[$(this).attr(`data-measurement-code`)];
        //             //     // let templateValue = {
        //             //     //     id: "modalProcessForDashboardDetail",
        //             //     //     mainContents: "modalMainContents",
        //             //     //     measurement: choiceMeasurement,
        //             //     //     closeCallBackFunction: FULL_MONITORING_CONST.UTIL.DETAIL_POPUP_MODAL_CLOSE,
        //             //     //     closeCallBackFunctionParams: [choiceMeasurement]
        //             //     // }
        //             //     // let m = new modal(templateValue);
        //             //     // m.open(html.modalProcessForMeasurementDetail, templateValue, [
        //             //     //     {
        //             //     //         name: setAddEvent,
        //             //     //         params: [choiceMeasurement]
        //             //     //     }
        //             //     // ]);
        //             // });
        //         }
        //
        //         // 구독 시작
        //         let runSubscribe = function(measurementCode) {
        //             if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
        //                 if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
        //                     SOCKET_D3.CHART.setDataInit(measurementCode);
        //                     if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) == "select") {
        //                         SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
        //
        //                         // // ecg 챠트 5분마다 초기화
        //                         // if(CUSTOM.REFRESH.ECG.IS_USE === true) {
        //                         //     CUSTOM.REFRESH.ECG.INTERVAL.OBJ[measurementCode] = new Worker( `/js/module/window-worker/worker-interval.js` );
        //                         //     etc.intervalUseWorker.start(CUSTOM.REFRESH.ECG.INTERVAL.OBJ[measurementCode], true, function() {
        //                         //         SOCKET_D3.CHART.setEcgChartDataInit(measurementCode);
        //                         //     }, CUSTOM.REFRESH.ECG.INTERVAL.TERM);
        //                         // }
        //                     }
        //                     else {
        //                         SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.SIMPLE, measurementCode);
        //                     }
        //                 }
        //                 else {
        //                     setTimeout(function() {
        //                         runSubscribe(measurementCode)
        //                     }, 100);
        //                 }
        //             }
        //             else {
        //                 setTimeout(function() {
        //                     runSubscribe(measurementCode)
        //                 }, 100);
        //             }
        //         }
        //         runSubscribe(param['measurement'].measurementCode);
        //
        //         if(GBL.ACCOUNT.INFO.organizationCode === "SEERS") {
        //             let divName = `#div${param['measurement'].measurementCode}`;
        //             $(`${divName}`).find('.contentsByEws').show()
        //         }
        //     }
        //
        //     // 이벤트 다시 등록
        //     // CUSTOM.EVENT.HTML.push(".measurementIng");
        //     // $('.measurementIng').off("click").on('click', function(e){
        //     //     etc.stopBubbling(e);
        //     //
        //     //     // FULL_MONITORING_CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS();
        //     //
        //     //     let selectObj = $(this);
        //     //     let measurementCode = selectObj.attr("data-measurement-code");
        //     //     FULL_MONITORING_CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
        //     //     FULL_MONITORING_CONST.EVENT.CHANGE_CHOICE_DETAIL();
        //     //
        //     // });
        //     // 측정중인 div 클릭
        //     // 대시보드에서 클릭
        //     if(location.hostname.indexOf("ward") === -1 && location.search.indexOf("wardCode") === -1) {
        //         CUSTOM.EVENT.HTML.push(".measurementIng");
        //         $('.measurementIng').off("click").on('click', function(e){
        //             etc.stopBubbling(e);
        //             let selectObj = $(this);
        //             let measurementCode = selectObj.attr("data-measurement-code");
        //             FULL_MONITORING_CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
        //             FULL_MONITORING_CONST.EVENT.CHANGE_CHOICE_DETAIL();
        //         });
        //     }
        //     // 병실별 보기에서 클릭
        //     else {
        //         CUSTOM.EVENT.HTML.push(".measurementPatientInfo");
        //         $('.measurementPatientInfo').off("click").on('click', function(e){
        //             // etc.stopBubbling(e);
        //             let selectObj = $(this);
        //             selectObj.closest(`.sys_vital`).find(`.patientStatusForSetting`).show();
        //         });
        //
        //         CUSTOM.EVENT.HTML.push(".patientStatusForRadio");
        //         $('.patientStatusForRadio').unbind().mouseup(function(e) {
        //             etc.stopBubbling(e, "all");
        //             let selectObj = $(this);
        //             let patientStatusForSetting = selectObj.closest(`.patientStatusForSetting`);
        //             let measurementCode = selectObj.closest(`.sys_vital`).find(`.patient_info`).attr(`data-unique-id`);
        //             if(selectObj.attr("data-value") !== undefined) {
        //                 patientStatusForSetting.find(".ward_label").text(custom.etc.measurementResponse(selectObj.attr("data-value")));
        //                 FULL_MONITORING_CONST.UTIL.RUN_UPDATE_RESPONSE(selectObj.attr("data-value"), CUSTOM.MEASUREMENT_INFO.list[measurementCode]);
        //             }
        //             patientStatusForSetting.hide();
        //         });
        //     }
        //     ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        // }

        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();