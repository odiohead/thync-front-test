"use strict";
/**
 * @file 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @version 0.0.1
 * @description 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @author zaid
 */


export const EVENT = {
    /**
     * custom selectbox 액션 이벤츠 처리 함수
     * @description 클릭 처리후 라벨에 표시까지 처리, 선택된 아이템을 콜백함수로 전달
     *              이후 처리부분은 각 컨트롤러에서 처리
     * @returns {void}
     */
    SET_EMERGENCY: function(selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}) {
        CUSTOM.EVENT.HTML.push(`${selectorName.parent}`);
        $(`${selectorName.parent}`).off("change").change(function (e) {
            etc.stopBubbling(e);
            let choiceObj = $(this);

            EMERGENCY_CONST.EVENT.SET_COMMON(choiceObj, selectorName);

            if(action === "index") {
                EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
                // choiceObj.removeClass("active");
                // choiceObj.removeClass("yellow");
                // choiceObj.removeClass("blue");
                // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
                //     choiceObj.addClass("active");
                // }
                // choiceObj.removeClass("yellow");
                // choiceObj.find(".warning-hr").removeClass("sub_active");
                // choiceObj.find(".warning-ews").removeClass("sub_active");
                // choiceObj.find(".warning-temp").removeClass("sub_active");
                // choiceObj.find(".warning-resp").removeClass("sub_active");
                // choiceObj.find(".warning-spo2").removeClass("sub_active");
                // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes" || choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") !== "yes") {
                //         choiceObj.addClass("active");
                //         choiceObj.addClass("yellow");
                //     }
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes") {
                //         choiceObj.find(".warning-hr").addClass("sub_active");
                //     }
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes") {
                //         choiceObj.find(".warning-resp").addClass("sub_active");
                //     }
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes") {
                //         choiceObj.find(".warning-ews").addClass("sub_active");
                //     }
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
                //         choiceObj.find(".warning-temp").addClass("sub_active");
                //     }
                //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes") {
                //         choiceObj.find(".warning-spo2").addClass("sub_active");
                //     }
                // }
                // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue") === "yes") {
                //     choiceObj.addClass("active");
                //     choiceObj.addClass("blue");
                // }
            }
            else {
                initEmergency();
            }
        });
    },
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