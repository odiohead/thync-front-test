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
        SET_EMERGENCY: async function(emergency, mode) {
            const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
            const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
            // 모니터링 > 목록
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                await MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_DIV(emergency, mode);
            }
            // 모니터링 > 상세보기
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                await MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_VIEW(emergency, mode);
            }
            // 대시보드 > 목록
            if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.DASHBOARD.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                await MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_DASHBOARD(emergency, mode);
            }
            // 알람 대시보드
            if (MONITORING_CONST.MENU.NAME.DASHBOARD_ALARM.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                await MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_DASHBOARD_ALARM(emergency, mode);
            }
        },
        IS_YELLOW: function(choiceObj, selectorName, type = "index") {
            if(type === "index") {
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
                    return true;
                }
            }
            return false;
        },
        IS_BLUE: function(choiceObj, selectorName, type = "index") {
            if(type === "index") {
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
                    return true;
                }
            }
            return false;
        }
    },
    EVENT : {
        SET_COMMON: function(choiceObj, selectorName) {
            let measurementCode = choiceObj.find(`${selectorName.child}`).attr("data-unique-id");
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.red = true;
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.redProcess = $(`#div${measurementCode}`).find(`.patient_info`).attr("data-emergency-redProcess");
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.redType = $(`#div${measurementCode}`).find(`.patient_info`).attr("data-emergency-redType");
            }
            else {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.red = false;
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.redProcess = "";
            }
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = false;
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = true;
            }

            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueHr = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueEws = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueResp = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueTemp = false;
            CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueSpo2 = false;
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueHr = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueEws = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueResp = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueTemp = true;
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "yes") {
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blueSpo2 = true;
            }
        },
        SET_INDEX: function(choiceObj, selectorName) {
            let measurementCode = choiceObj.find(`${selectorName.child}`).attr("data-unique-id");
            choiceObj.removeClass("active");
            choiceObj.removeClass("yellow");
            choiceObj.removeClass("blue");
            choiceObj.find(`.emergency_red_info`).hide();
            choiceObj.find(`.emergency_red_info`).find(`p`).text("");
            if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null && CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === choiceObj.find(`${selectorName.child}`).attr("data-unique-id")) {
                $('.chart-parent-detail').find(".ecg").removeClass("active");
                $('.chart-parent-detail').find(".emergency_red_info").hide();
                $('.chart-parent-detail').find(`.emergency_red_info`).find(`p`).text("");
                $('.emergencyProcess.buttonForAlarm').hide();
            }
            if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
                choiceObj.addClass("active");
                choiceObj.find(`.emergency_red_info`).show();
                choiceObj.find(`.emergency_red_info`).find(`p`).text(CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.redType);
                if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null && CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === choiceObj.find(`${selectorName.child}`).attr("data-unique-id")) {
                    $('.chart-parent-detail').find(".ecg").addClass("active");
                    $('.chart-parent-detail').find(".emergency_red_info").show();
                    $('.chart-parent-detail').find(`.emergency_red_info`).find(`p`).text(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.emergencyInfo.redType);
                    $('.emergencyProcess.buttonForAlarm').show();
                }
            }
            choiceObj.find(".warning-hr").removeClass("sub_active");
            choiceObj.find(".warning-ews").removeClass("sub_active");
            choiceObj.find(".warning-temp").removeClass("sub_active");
            choiceObj.find(".warning-resp").removeClass("sub_active");
            choiceObj.find(".warning-spo2").removeClass("sub_active");
            choiceObj.find(".warning-hr").removeClass("sub_active_blue");
            choiceObj.find(".warning-ews").removeClass("sub_active_blue");
            choiceObj.find(".warning-temp").removeClass("sub_active_blue");
            choiceObj.find(".warning-resp").removeClass("sub_active_blue");
            choiceObj.find(".warning-spo2").removeClass("sub_active_blue");
            if(CONST.UTIL.IS_YELLOW(choiceObj, selectorName) === true) {
                // 상세보기에서는 yellow, blue를 중첩해서 class를 적용해서, 모두 적용해줘야 한다.
                if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "select") || (GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "view") || ((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "index") && choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") !== "yes")) {
                    choiceObj.addClass("active");
                    choiceObj.addClass("yellow");
                }
                else if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "fullMonitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "select")) {
                    choiceObj.addClass("yellow");
                    if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null && CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === choiceObj.find(`${selectorName.child}`).attr("data-unique-id")) {
                        $(`.monitoring_patient.patient_monitor`).addClass("active");
                    }
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes") {
                    choiceObj.find(".warning-hr").addClass("sub_active");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes") {
                    choiceObj.find(".warning-resp").addClass("sub_active");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes") {
                    choiceObj.find(".warning-ews").addClass("sub_active");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
                    choiceObj.find(".warning-temp").addClass("sub_active");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes") {
                    choiceObj.find(".warning-spo2").addClass("sub_active");
                }
            }
            if(CONST.UTIL.IS_BLUE(choiceObj, selectorName) === true) {
                if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "select") || (GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "view") || ((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "monitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "index") && (choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") !== "yes"))) {
                    choiceObj.addClass("active");
                    choiceObj.addClass("yellow");
                    choiceObj.addClass("blue");
                }
                else if((GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) === "fullMonitoring" && GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true) === "select")) {
                    choiceObj.addClass("blue");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes") {
                    choiceObj.find(".warning-hr").addClass("sub_active_blue");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes") {
                    choiceObj.find(".warning-ews").addClass("sub_active_blue");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes") {
                    choiceObj.find(".warning-resp").addClass("sub_active_blue");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
                    choiceObj.find(".warning-temp").addClass("sub_active_blue");
                }
                if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "yes") {
                    choiceObj.find(".warning-spo2").addClass("sub_active_blue");
                }
            }
        }
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();