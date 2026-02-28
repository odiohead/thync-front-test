
const {CONST: EMERGENCY_CONST} = await import(`/js/module/emergency/constant.js${ver_string}`);
export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse patient_vital"
    },
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    DATA: {
        CONTENT_NAME: {
            index: "datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "fullMonitoring",
                    "name": "SelectMeasurementInfoList",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        },
        SICK_BED_DATAS: null,
        CHOICE: {
            DASH_BOARD_INFO: null,
            DISPLAY_CODE: null,
            SICK_ROOM: null,
            MEASUREMENT: null
        },
        TEST_ARRHYTHMIA: false // 테스트를 위한 임시 변수
    },
    UTIL: {
        // DETAIL_POPUP_MODAL_CLOSE: function(choiceMeasurement) {
        //     let type = "ECG";
        //     if(typeof CUSTOM.CHART.CONFIG[type].cloneChartObject[choiceMeasurement.measurementCode] !== "undefined") {
        //         delete CUSTOM.CHART.CONFIG[type].cloneChartObject[choiceMeasurement.measurementCode];
        //     }
        // },
        SUB_PROCESS: {
            CHANGE_BACKGROUND: function(color = "#000000") {
                if($(`#contentsByDetailParent`).length > 0) {
                    $(`#contentsByDetailParent`).css("background-color", color);
                }
            },
            VITAL: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/vital.js${ver_string}`);
                let subControllerVital = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboard";
                }
                subControllerVital.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.ONE, designName);
            },
            VITAL_FOR_DASHBOARD_DETAIL: async function(cM, themeName) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const __setBaseEvent = function() {
                    let alarmUpdating = false;
                    CUSTOM.EVENT.HTML.push(`.device_mute_label`);
                    $(`.device_mute_label`).off("click").click(function (e) {
                        $(this).prev(`.device_mute`).trigger("click");
                        etc.stopBubbling(e);
                    });
                    CUSTOM.EVENT.HTML.push(`.device_mute`);
                    $(`.device_mute`).off("click").click(function (e) {
                        etc.stopBubbling(e);
                    });
                    CUSTOM.EVENT.HTML.push(`.device_mute`);
                    $(`.device_mute`).off("change").change(function (e) {
                        etc.stopBubbling(e);
                        let buttonObj = $(this);
                        if(alarmUpdating === false) {
                            MEASUREMENT_CONST.DATA.FLAG.ALARM_UPDATE_ING = true;
                            let column = buttonObj.data("column");
                            let params = {
                                buttonObj: buttonObj
                            };
                            params[column] = buttonObj.is(':checked') === true ? 0 : 1;
                            MEASUREMENT_CONST.UTIL.SYNC_MEASUREMENT_ALARM_UPDATE(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, params);
                        }
                        else {
                            buttonObj.prop('checked', !buttonObj.is(':checked'));
                            alert("처리중입니다. 기다려주세요!")
                        }
                    });

                    // 장치별 설정
                    CUSTOM.EVENT.HTML.push(`.bell`);
                    $(`.bell`).off("click").click(function (e) {
                        etc.stopBubbling(e);
                        if($(this).find(".bell_num").data("type") !== "" && $(this).find(".bell_num").data("type") !== "PVC") {
                            let etcStyleParams = {
                                ".layer_popup_container": {
                                    transform: "translate(-50%, 25%)"
                                },
                                ".layer_popup": {
                                    background: "rgba(0, 0, 0, 0.0)"
                                }
                            }
                            MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD($(this).find(".bell_num"), htmlForVital.modalProcessForMeasurementAlarm, CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, etcStyleParams);
                        }
                        // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("fullMonitoring") === -1) {
                        //     let selectObj = $(this).find(".bell_num");
                        //     console.log("selectObj.data(\"type\")::::::::::", selectObj.data("type"));
                        //     if(selectObj.data("type") !== "") {
                        //         MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD(selectObj, html.modalProcessForMeasurementAlarm, measurementInfo);
                        //     }
                        // }
                    });
                    // CUSTOM.EVENT.HTML.push(`.temp`);
                    // $(`.temp`).off("click").click(function (e) {
                    //     etc.stopBubbling(e);
                    //     _alarmRangeUpdate($(this).find(".bell_num"));
                    //     // if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true).indexOf("fullMonitoring") === -1) {
                    //     //     let selectObj = $(this).find(".bell_num");
                    //     //     console.log("selectObj.data(\"type\")::::::::::", selectObj.data("type"));
                    //     //     if(selectObj.data("type") !== "") {
                    //     //         MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD(selectObj, html.modalProcessForMeasurementAlarm, measurementInfo);
                    //     //     }
                    //     // }
                    // });
                }
                const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/measurement_constant.js${ver_string}`);
                const htmlForVital = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vitalPvc.js${ver_string}`);
                let html = null;
                let checkUrl = document.location.origin;
                let checkSearch = document.location.search;
                if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                    html = await import(`/template/${themeName}/content/fullMonitoringPvcForWard.js${ver_string}`);
                }
                else {
                    html = await import(`/template/${themeName}/content/fullMonitoringPvc.js${ver_string}`);
                }
                $(`#tab-1`).html(``);
                let parsingValue = Array.deepCopy(cM);
                parsingValue.ARRHYTHMIA_WARNING_TYPE = CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE;
                parsingValue.CUSTOM_DEVICE = CUSTOM.DEVICE;
                etc.setHtmlParsing($(`#tab-1`), html.dataTableForVital, parsingValue);
                CONST.EVENT.EMERGENCY_PROCESS_FOR_DETAIL();
                let choiceObject = $(`.patient_focus.patient_monitor`);
                if(themeName === GBL.DESIGN.THEME) {
                    choiceObject = $(`.monitoring_patient.patient_monitor`);
                }
                choiceObject.removeClass("active");
                choiceObject.removeClass("yellow");
                choiceObject.removeClass("blue");
                // getEmergency 에서 챠트 색상을 변경한다.
                // 대시보드의 상세보기에서는 노출과 동시에 설정이 필요하기에
                if(custom.etc.getEmergency(cM, "red") === "active") {
                    choiceObject.addClass("active");
                }
                if(custom.etc.getEmergency(cM, "yellow") === "yellow") {
                    choiceObject.addClass("yellow");
                }
                if(custom.etc.getEmergency(cM, "blue") === "blue") {
                    choiceObject.addClass("blue");
                }

                CONST.UTIL.SET_USE_DEVICE(themeName);
                $(`#hrMax_detail`).text(cM.measurementAlarmSetting.heartRateMax);
                $(`#hrMin_detail`).text(cM.measurementAlarmSetting.heartRateMin);
                $(`#hrVal_detail`).text(cM.measurementAlarmSetting.nowValue.hrVal);
                $(`#HEART_MUTE_detail`).prop("checked", true);
                if(cM.measurementAlarmSetting.hrAlertAlarm == true) {
                    $(`#HEART_MUTE_detail`).prop("checked", false);
                }

                $(`#ewsVal_detail`).text(cM.measurementAlarmSetting.nowValue.ewsVal);
                $(`#EWS_MUTE_detail`).prop("checked", true);
                if(cM.measurementAlarmSetting.ewsAlertAlarm == true) {
                    $(`#EWS_MUTE_detail`).prop("checked", false);
                }

                $(`#spo2Min_detail`).text(cM.measurementAlarmSetting.spo2Min);
                $(`#spo2Val_detail`).text(cM.measurementAlarmSetting.nowValue.spo2Val);
                $(`#SPO2_MUTE_detail`).prop("checked", true);
                if(cM.measurementAlarmSetting.spo2AlertAlarm == true) {
                    $(`#SPO2_MUTE_detail`).prop("checked", false);
                }

                $(`#respMax_detail`).text(cM.measurementAlarmSetting.respMax);
                $(`#respMin_detail`).text(cM.measurementAlarmSetting.respMin);
                $(`#respVal_detail`).text(cM.measurementAlarmSetting.nowValue.respVal);



                $(`#RESP_MUTE_detail`).prop("checked", true);
                if(cM.measurementAlarmSetting.respAlertAlarm == true) {
                    $(`#RESP_MUTE_detail`).prop("checked", false);
                }

                $(`#tempMax_detail`).text(cM.measurementAlarmSetting.tempMax);
                $(`#tempMin_detail`).text(cM.measurementAlarmSetting.tempMin);
                $(`#tempVal_detail`).text(cM.measurementAlarmSetting.nowValue.tempVal);




                $(`#TEMP_MUTE_detail`).prop("checked", true);
                if(cM.measurementAlarmSetting.tempAlertAlarm == true) {
                    $(`#TEMP_MUTE_detail`).prop("checked", false);
                }

                $(`#nbpVal_detail`).text(cM.measurementAlarmSetting.nowValue.nbpVal);
                $(`#nbpVal2_detail`).text(cM.measurementAlarmSetting.nowValue.nbpVal2);
                $(`#nbpVal3_detail`).text(cM.measurementAlarmSetting.nowValue.nbpVal3);

                if(cM.measurementAlarmSetting.nowValue.tempVal !== "-"){
                    // $(`.warning-temp`).css("color","#00FFFF");
                    let useData = $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device");
                    useData = useData + ",TEMP";
                    console.log(useData);
                    $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device",useData);

                }
                if(cM.measurementAlarmSetting.nowValue.spo2Val !== "-"){
                    // $(`.warning-spo2`).css("color","#00FFFF");
                    let useData = $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device");
                    useData = useData + ",SPO2";
                    console.log(useData);
                    $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device",useData);
                }

                $(`#ECG_chart_view_detail`).show();
                $(`#SPO2_chart_view_detail`).show();
                $(`#contentsByDetail`).show();
                __setBaseEvent();
                SOCKET_D3.DEVICE.deviceConnect($(`#contentsByChoiceMeasurementInfo`).closest(".patient_focus"), $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device"), themeName);
                // let selectorName = {
                //     parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT,
                //     child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
                // }
                // let choiceObj = $(`.patient_focus.patient_monitor`);
                // EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "startChartFor10", measurementCode: CONST.DATA.CHOICE.MEASUREMENT.measurementCode});





            },
            TABULAR: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/tabular.js${ver_string}`);
                let subControllerTabular = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerTabular.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.TWO, designName);
            },
            GRAPHICAL: async function(choiceMeasurement, designName = null) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/graphical.js${ver_string}`);
                let subControllerGraphical = await temp.promise();
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1 && designName === null) {
                    designName = "indexForDashboardClone";
                }
                subControllerGraphical.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.THREE, designName);
            },
            EVENT: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/event.js${ver_string}`);
                let subControllerEvent = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.FOUR, designName);
            },
            EVENT2: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND("#EEEEEE");
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/event2.js${ver_string}`);
                let subControllerEvent = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.FIVE, designName);
            },
            EVENT_FOR_DASHBOARD_DETAIL: async function(cM, themeName) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/measurement_constant.js${ver_string}`);
                const htmlForVital = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vitalPvc.js${ver_string}`);
                let html = null;
                let checkUrl = document.location.origin;
                let checkSearch = document.location.search;
                if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                    html = await import(`/template/${themeName}/content/fullMonitoringPvcForWard.js${ver_string}`);
                }
                else {
                    html = await import(`/template/${themeName}/content/fullMonitoringPvc.js${ver_string}`);
                }
                $(`#tab-5`).html(``);
                etc.setHtmlParsing($(`#tab-5`), html.dataTableForEvent, {});
            },
            REPORT: async function(choiceMeasurement) {
                const {CONST: MONITORING_CONST} = await import(`/js/custom/monitoring_constant.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/report.js${ver_string}`);
                let subControllerEvent = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.SIX, designName);
            },
        },
        SET_ADD_MENU_EVENT: function(choiceMeasurement, themeName = GBL.DESIGN.THEME) {
            const __initMenuDesign = function(themeName) {
                $(`#tab-1`).show();
                $(".tab-link").each(function(index, item){
                    let choiceObj = $(item);
                    choiceObj.removeClass("current");
                    if(choiceObj.data("tab") === "tab-1") {
                        choiceObj.addClass("current");
                    }
                });
                if(themeName === GBL.DESIGN.THEME) {
                    $(".tab-content").each(function(index, item) {
                        let choiceObj = $(item);
                        choiceObj.removeClass("current");
                        choiceObj.html(``);
                        if(choiceObj.attr("id") === "tab-1") {
                            choiceObj.addClass("current");
                        }
                    });
                }
                else {
                    $(".tab-content").each(function(index, item) {
                        let choiceObj = $(item);
                        choiceObj.html(``);
                        if(choiceObj.attr("id") === "tab-1") {
                            choiceObj.show();
                        }
                        else {
                            choiceObj.hide();
                        }
                    });
                }
            }
            let choiceTab = "tab-1";
            __initMenuDesign(themeName);
            CUSTOM.EVENT.HTML.push(".tab-link");
            $(".tab-link").off("click").click(function (e) {
                $(`.graph.ecg-chart-parent`).show();
                $(`.btn.bl.btn_re`).show();
                etc.stopBubbling(e);
                let buttonObj = $(this);

                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    if(buttonObj.data("tab") !== "tab-1" && choiceTab === "tab-1") {
                        CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD();
                        $(`#tab-1`).hide();
                        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartFor10"});
                    }
                    else if(buttonObj.data("tab") === "tab-1") {
                        $(`#tab-1`).show();
                    }
                }

                if(themeName === GBL.DESIGN.THEME) {
                    $(".tab-content").each(function(index, item) {
                        let choiceObj = $(item);
                        choiceObj.removeClass("current");
                        choiceObj.html(``);
                        if(choiceObj.attr("id") === buttonObj.data("tab")) {
                            choiceObj.addClass("current");
                            if(choiceObj.html() === "") {

                            }
                        }
                    });
                }
                else {
                    $(".tab-content").each(function(index, item) {
                        let choiceObj = $(item);
                        choiceObj.html(``);
                        if(choiceObj.attr("id") === buttonObj.data("tab")) {
                            choiceObj.show();
                        }
                        else {
                            choiceObj.hide();
                        }
                    });
                }

                $(".tab-link").each(function(index, item){
                    let choiceObj = $(item);
                    choiceObj.removeClass("current");
                    if(choiceObj.data("tab") === buttonObj.data("tab")) {
                        choiceTab = buttonObj.data("tab");
                        choiceObj.addClass("current");
                        if(buttonObj.data("tab") === "tab-1") {
                            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                CONST.UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD_DETAIL(choiceMeasurement, themeName);
                            }
                            else {
                                CONST.UTIL.SUB_PROCESS.VITAL(choiceMeasurement);
                            }
                        }
                        else if(buttonObj.data("tab") === "tab-2") {
                            CONST.UTIL.SUB_PROCESS.TABULAR(choiceMeasurement);
                        }
                        else if(buttonObj.data("tab") === "tab-3") {
                            let designName = "index";
                            if(themeName !== GBL.DESIGN.THEME) {
                                designName = "indexForDashboardCloneKhospital";
                            }
                            else if(themeName === GBL.DESIGN.THEME && GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                designName = "indexForDashboardClone";
                            }
                            console.log("designName", designName);
                            CONST.UTIL.SUB_PROCESS.GRAPHICAL(choiceMeasurement, designName);
                        }
                        else if(buttonObj.data("tab") === "tab-4") {
                            CONST.UTIL.SUB_PROCESS.EVENT(choiceMeasurement);
                        }
                        else if(buttonObj.data("tab") === "tab-5") {
                            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                if(themeName !== GBL.DESIGN.THEME) {
                                    CONST.UTIL.SUB_PROCESS.EVENT_FOR_DASHBOARD_DETAIL(choiceMeasurement, themeName);
                                }
                                else {
                                    CONST.UTIL.SUB_PROCESS.EVENT2(choiceMeasurement);
                                }
                            }
                            else {
                                $(`.graph.ecg-chart-parent`).hide();
                                $(`.btn.bl.btn_re`).hide();
                                CONST.UTIL.SUB_PROCESS.EVENT2(choiceMeasurement);
                            }
                        }
                        else if(buttonObj.data("tab") === "tab-6") {
                            CONST.UTIL.SUB_PROCESS.REPORT(choiceMeasurement);
                        }
                    }
                });
            });
        },
        SET_ADD_EVENT: function(choiceMeasurement) {
            // 최초 메뉴
            CONST.UTIL.SUB_PROCESS.VITAL(choiceMeasurement);

            CONST.UTIL.SET_ADD_MENU_EVENT(choiceMeasurement);
        },

        SET_USE_DEVICE: async function(themeName = GBL.DESIGN.THEME) {
            // 각 사용되고 있는 디바이스에 따른 종류 색상 원래로 변경, 각 측정에 마지막 nbp값 처리
            const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/old-arteriotony.js${ver_string}`);
            $(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).each(function(index, item){
                let measurementCode = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-unique-id");
                if(measurementCode !== undefined && measurementCode !== null && measurementCode !== "") {
                    let restult = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurementCode);
                    let restultSP02 = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_SP02(measurementCode);
                    let restultTEMP = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_TEMP(measurementCode);
                    /*
                      * 산소 포화도 최신 정보 조회
                      * */
                    if(restultSP02.value !== "-") {
                        let useDevice = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device");
                        useDevice += ",SPO2";
                        $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device",useDevice);
                        $(`#spo2Val_${measurementCode}`).html(`${restultSP02.value}`);
                        // $(`#spo2Val_${measurementCode}`).parents(".warning-spo2").css("color","#00FFFF");
                    }
                    /*
                   * 체온 최신 정보 조회
                   * */
                    if(restultTEMP.value !== "-") {
                        let useDevice = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device");
                        useDevice += ",TEMP";
                        $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device",useDevice);
                        $(`#tempVal_${measurementCode}`).html(`${restultTEMP.value}`);
                        // $(`#tempVal_${measurementCode}`).parents(".temp.warning-temp").css("color", "#00FFFF");
                    }
                    if(restult.recordDateTime !== null) {
                        let checkUrl = document.location.origin;
                        let checkSearch = document.location.search;
                        if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                            $(`#nbpVal_${measurementCode}`).text(`${restult.systolic}/${restult.diastolic} [${restult.pulse}]`);
                            $(`#nbpVal3_${measurementCode}`).text(new Date(restult.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                            $(`#nbpVal4_${measurementCode}`).text(new Date(restult.recordDateTime).toString("HH:mm"));
                        }
                        else {
                            if(themeName === GBL.DESIGN.THEME) {
                                $(`#nbpVal_${measurementCode}`).text(`${restult.systolic}/${restult.diastolic}`);
                                $(`#nbpVal2_${measurementCode}`).text(restult.pulse);
                                $(`#nbpVal3_${measurementCode}`).text(new Date(restult.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                                $(`#nbpVal4_${measurementCode}`).text(new Date(restult.recordDateTime).toString("HH:mm"));
                            }
                            else {
                                $(`#nbpVal_${measurementCode}`).text(`${restult.systolic}/${restult.diastolic} [${restult.pulse}]`);
                                $(`#nbpVal2_${measurementCode}`).text(restult.pulse);
                                $(`#nbpVal3_${measurementCode}`).text(new Date(restult.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                                $(`#nbpVal4_${measurementCode}`).text(new Date(restult.recordDateTime).toString("HH:mm"));
                            }
                        }
                    }
                    else {
                        $(`#nbpVal_${measurementCode}`).html(`&nbsp;&nbsp;-&nbsp;&nbsp;/&nbsp;&nbsp;-&nbsp;&nbsp;`);
                        $(`#nbpVal2_${measurementCode}`).text("");
                        $(`#nbpVal3_${measurementCode}`).text("");
                        $(`#nbpVal4_${measurementCode}`).text("");
                    }
                }
                if($(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== null && $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== undefined) {
                    SOCKET_D3.DEVICE.deviceConnect($(item), $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device"));
                }
            });
        },
        SET_CHART_DIV_INIT_FOR_DASHBOARD: function() {
            for (let type in CUSTOM.CHART.CONFIG) {
                if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
                    if(CUSTOM.CHART.CONFIG[type].cloneDetailChartObject.hasOwnProperty(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) === true) {
                        CUSTOM.CHART.CONFIG[type].cloneDetailChartObject = {};
                        $(`#${type}-Strip-Chart-Clone-Detail-${CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode}`).remove();
                    }
                }
            }
        },
        RUN_UPDATE_RESPONSE: function(changeValue, choiceMeasurement) {
            let header = {
                "Content-Type": "application/json;charset=UTF-8",
                'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                'SX-Client-IP': null,
                'SX-API-ROUTE': choiceMeasurement.apiRoute,
            }
            let passingParams = {
                measurementCode: choiceMeasurement.measurementCode,
                respondingStatus: changeValue
            }
            let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
            if(response.result === true) {
                if(Number(changeValue) === CUSTOM.MEASUREMENT.RESPONSE.CODE.STAND_BY) {
                    $(`#div${choiceMeasurement.measurementCode}`).find(`.patientStatusForInfo`).show();
                    $(`#div${choiceMeasurement.measurementCode}`).find(`.patientStatusForInfo`).find(`p`).text(custom.etc.measurementResponse(changeValue));
                }
                else {
                    $(`#div${choiceMeasurement.measurementCode}`).find(`.patientStatusForInfo`).hide();
                }
                CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].respondingStatus = Number(changeValue);
                // measurementEmergency.redProcess = "";
                // measurementEmergency.red = false;
                // modal.globalClose("modalProcessForDashboardDetail");
                // $(`#div${choiceMeasurement.measurementCode}`).find(`.counteract`).hide();
                // $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).attr("data-emergency-red", "off");
                // $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
            }
        }
    },
    EVENT : {
        FOR_EMERGENCY: (function(selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramAction = null, choiceMeasurement = null) {

            return (selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramAction = null, choiceMeasurement = null) => {
                let choiceObj = null;
                let measurementCode = null;
                let action = null;
                CUSTOM.EVENT.HTML.push(`${selectorName.parent}`);
                $(`${selectorName.parent}`).off("change").change(function (e) {
                    etc.stopBubbling(e);
                    choiceObj = $(this);
                    measurementCode = choiceObj.find(`${selectorName.child}`).attr("data-unique-id");
                    action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
                    if(paramAction !== null) {
                        action = "detail"
                    }
                    EMERGENCY_CONST.EVENT.SET_COMMON(choiceObj, selectorName);
                    if(action === "select") {
                        // choiceObj.removeClass("active");
                        // choiceObj.removeClass("yellow");
                        // choiceObj.removeClass("blue");
                        // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
                        //     choiceObj.addClass("active");
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-redProcess") === "ing") {
                        //         choiceObj.find(`.counteract`).show();
                        //     }
                        // }
                        // else {
                        //     choiceObj.find(`.counteract`).hide();
                        // }
                        // choiceObj.find(".warning-hr").removeClass("sub_active");
                        // choiceObj.find(".warning-ews").removeClass("sub_active");
                        // choiceObj.find(".warning-temp").removeClass("sub_active");
                        // choiceObj.find(".warning-resp").removeClass("sub_active");
                        // choiceObj.find(".warning-spo2").removeClass("sub_active");
                        // choiceObj.find(".warning-hr").removeClass("sub_active_blue");
                        // choiceObj.find(".warning-ews").removeClass("sub_active_blue");
                        // choiceObj.find(".warning-temp").removeClass("sub_active_blue");
                        // choiceObj.find(".warning-resp").removeClass("sub_active_blue");
                        // choiceObj.find(".warning-spo2").removeClass("sub_active_blue");
                        // if(EMERGENCY_CONST.UTIL.IS_YELLOW(choiceObj, selectorName) === true) {
                        //     choiceObj.addClass("yellow");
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
                        // if(EMERGENCY_CONST.UTIL.IS_BLUE(choiceObj, selectorName) === true) {
                        //     choiceObj.addClass("blue");
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes") {
                        //         choiceObj.find(".warning-hr").addClass("sub_active_blue");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes") {
                        //         choiceObj.find(".warning-ews").addClass("sub_active_blue");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes") {
                        //         choiceObj.find(".warning-resp").addClass("sub_active_blue");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
                        //         choiceObj.find(".warning-temp").addClass("sub_active_blue");
                        //     }
                        // }
                        // else {
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "off") {
                        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr", "");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "off") {
                        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews", "");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "off") {
                        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp", "");
                        //     }
                        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "off") {
                        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp", "");
                        //     }
                        // }
                        EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
                    }
                    // else {
                    //     CONST.EVENT.INIT_EMERGENCY(choiceMeasurement);
                    // }

                    choiceObj = null;
                    measurementCode = null;
                    action = null;
                });
            }
        })(),

        // INIT_EMERGENCY: (function(choiceMeasurement) {
        //     return (choiceMeasurement) => {
        //         // 경보 초기값 설정
        //         let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
        //         if(measurementEmergency.red === true) {
        //             if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty(choiceMeasurement.measurementCode) === true) {
        //                 CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
        //                 if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode] !== "undefined") {
        //                     CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
        //                 }
        //             }
        //             $('.emergencyProcess').show();
        //             $('.emergencyProcess').removeClass("btn_clear");
        //             $('.emergencyProcess').removeClass("btn_situ");
        //             $('.emergencyProcess').removeClass("btn_response");
        //             $('.ecg_graph').removeClass("active");
        //             if(measurementEmergency.redProcess === null || measurementEmergency.redProcess === "") {
        //                 $('.ecg_graph').addClass("active");
        //                 $('.emergencyProcess').addClass("btn_clear");
        //                 $('.emergencyProcess').html(`
        //                 경보해제
        //             `);
        //             }
        //             if(measurementEmergency.redProcess === "ing") {
        //                 $('.ecg_graph').addClass("active");
        //                 $('.emergencyProcess').addClass("btn_situ");
        //                 $('.emergencyProcess').html(`
        //                 상황해제
        //             `);
        //             }
        //         }
        //         else {
        //             if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty(choiceMeasurement.measurementCode) === true) {
        //                 CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
        //                 if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode] !== "undefined") {
        //                     CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
        //                 }
        //             }
        //         }
        //
        //         let selectorName = {
        //             parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD,
        //             child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
        //         }
        //         let choiceObj = $(`${selectorName.parent}`);
        //
        //         // 상세보기용 값 설정
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2", "");
        //         if(measurementEmergency.yellowHr === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr", "yes");
        //         }
        //         if(measurementEmergency.yellowResp === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp", "yes");
        //         }
        //         if(measurementEmergency.yellowEws === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews", "yes");
        //         }
        //         if(measurementEmergency.yellowTemp === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp", "yes");
        //         }
        //         if(measurementEmergency.yellowSpo2 === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2", "yes");
        //         }
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp", "");
        //         choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2", "");
        //         if(measurementEmergency.blueHr === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr", "yes");
        //         }
        //         if(measurementEmergency.blueResp === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp", "yes");
        //         }
        //         if(measurementEmergency.blueEws === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews", "yes");
        //         }
        //         if(measurementEmergency.blueTemp === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp", "yes");
        //         }
        //         if(measurementEmergency.blueSpo2 === true) {
        //             choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2", "yes");
        //         }
        //
        //         choiceObj.removeClass("active");
        //         choiceObj.removeClass("yellow");
        //         choiceObj.removeClass("blue");
        //         if(measurementEmergency.red === true) {
        //             choiceObj.addClass("active");
        //             choiceObj.find(`.emergency_red_info`).find("p").html(measurementEmergency.redType);
        //             choiceObj.find('.emergency_red_info').show();
        //         }
        //         choiceObj.find(".warning-hr").removeClass("sub_active");
        //         choiceObj.find(".warning-ews").removeClass("sub_active");
        //         choiceObj.find(".warning-temp").removeClass("sub_active");
        //         choiceObj.find(".warning-resp").removeClass("sub_active");
        //         choiceObj.find(".warning-spo2").removeClass("sub_active");
        //         choiceObj.find(".warning-hr").removeClass("sub_active_blue");
        //         choiceObj.find(".warning-ews").removeClass("sub_active_blue");
        //         choiceObj.find(".warning-temp").removeClass("sub_active_blue");
        //         choiceObj.find(".warning-resp").removeClass("sub_active_blue");
        //         choiceObj.find(".warning-spo2").removeClass("sub_active_blue");
        //         if(EMERGENCY_CONST.UTIL.IS_YELLOW(choiceObj, selectorName) === true) {
        //             choiceObj.addClass("active");
        //             choiceObj.addClass("yellow");
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes") {
        //                 choiceObj.find(".warning-hr").addClass("sub_active");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes") {
        //                 choiceObj.find(".warning-resp").addClass("sub_active");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes") {
        //                 choiceObj.find(".warning-ews").addClass("sub_active");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
        //                 choiceObj.find(".warning-temp").addClass("sub_active");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes") {
        //                 choiceObj.find(".warning-spo2").addClass("sub_active");
        //             }
        //         }
        //         if(EMERGENCY_CONST.UTIL.IS_BLUE(choiceObj, selectorName) === true) {
        //             choiceObj.addClass("active");
        //             choiceObj.addClass("yellow");
        //             choiceObj.addClass("blue");
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes") {
        //                 choiceObj.find(".warning-hr").addClass("sub_active_blue");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes") {
        //                 choiceObj.find(".warning-ews").addClass("sub_active_blue");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes") {
        //                 choiceObj.find(".warning-resp").addClass("sub_active_blue");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
        //                 choiceObj.find(".warning-temp").addClass("sub_active_blue");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "yes") {
        //                 choiceObj.find(".warning-spo2").addClass("sub_active");
        //             }
        //         }
        //         else {
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "off") {
        //                 choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr", "");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "off") {
        //                 choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews", "");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "off") {
        //                 choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp", "");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "off") {
        //                 choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp", "");
        //             }
        //             if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "off") {
        //                 choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2", "");
        //             }
        //         }
        //
        //
        //         // 값 세팅
        //         let _setValue = (function() {
        //             return () => {
        //                 $(`#pvcVal_${choiceMeasurement.measurementCode}_ForDashboard`).text($(`#pvcVal_${choiceMeasurement.measurementCode}`).text());
        //                 $(`#hrVal_${choiceMeasurement.measurementCode}_ForDashboard`).text($(`#hrVal_${choiceMeasurement.measurementCode}`).text());
        //                 $(`#respVal_${choiceMeasurement.measurementCode}_ForDashboard`).text($(`#respVal_${choiceMeasurement.measurementCode}`).text());
        //                 $(`#ewsVal_${choiceMeasurement.measurementCode}_ForDashboard`).text($(`#ewsVal_${choiceMeasurement.measurementCode}`).text());
        //                 $(`#tempVal_${choiceMeasurement.measurementCode}_ForDashboard`).text($(`#tempVal_${choiceMeasurement.measurementCode}`).text());
        //                 if($(`#tempVal_${choiceMeasurement.measurementCode}_ForDashboard`).length <= 0) {
        //                     setTimeout(_setValue, 100);
        //                 }
        //             }
        //         })();
        //         _setValue();
        //         // $('.emergencyProcess').show();
        //
        //         measurementEmergency = null;
        //         choiceObj = null;
        //         selectorName = null;
        //     }
        // })(),

        EMERGENCY_PROCESS_FOR_DETAIL: function() {
            // 경보해제 관련 설정
            CUSTOM.EVENT.HTML.push(".emergencyProcess.buttonForAlarm");
            $(`.emergencyProcess.buttonForAlarm`).css("cursor","pointer");
            $(`.emergencyProcess.buttonForAlarm`).off("click").click(function (e) {
                etc.stopBubbling(e);
                let cM = CUSTOM.MEASUREMENT_INFO.list[$(this).attr("data-unique-id")];
                if(cM.emergencyInfo.red === true) {
                    if(cM.emergencyInfo.redProcess === null || cM.emergencyInfo.redProcess === "") {
                        let header = {
                            "Content-Type": "application/json;charset=UTF-8",
                            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                            'SX-Client-IP': null,
                            'SX-API-ROUTE': cM.apiRoute,
                        }
                        let passingParams = {
                            measurementCode: cM.measurementCode,
                            respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.END
                        }
                        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
                        if(response.result === true) {
                            cM.emergencyInfo.redProcess = "";
                            cM.emergencyInfo.red = false;
                            $(`[data-unique-id="${cM.measurementCode}"]`).attr("data-emergency-red", "off");
                            $(`[data-unique-id="${cM.measurementCode}"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
                        }
                    }
                }
            });
        },

        // EMERGENCY_PROCESS: function(choiceMeasurement) {
        //     // 경보해제 관련 설정
        //     CUSTOM.EVENT.HTML.push(".emergencyProcess");
        //     $(`.emergencyProcess`).css("cursor","pointer");
        //     $(`.emergencyProcess`).off("click").click(function (e) {
        //         etc.stopBubbling(e);
        //         let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
        //         if(measurementEmergency.red === true) {
        //             $('.emergencyProcess').removeClass("btn_clear");
        //             $('.emergencyProcess').removeClass("btn_situ");
        //             $('.emergencyProcess').removeClass("btn_response");
        //             $('.ecg_graph').removeClass("active");
        //             if(measurementEmergency.redProcess === null || measurementEmergency.redProcess === "") {
        //                 $('.ecg_graph').addClass("active");
        //                 $('.emergencyProcess').addClass("btn_clear");
        //                 $('.emergencyProcess').html(`
        //                             경보해제
        //                         `);
        //                 let header = {
        //                     "Content-Type": "application/json;charset=UTF-8",
        //                     'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
        //                     'SX-Client-IP': null,
        //                     'SX-API-ROUTE': choiceMeasurement.apiRoute,
        //                 }
        //                 let passingParams = {
        //                     measurementCode: choiceMeasurement.measurementCode,
        //                     respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING,
        //                     dateTime: Date.getNow()
        //                 }
        //                 let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
        //
        //                 if(response.result === true) {
        //                     modal.globalClose("modalProcessForDashboardDetail");
        //                     $(`#div${choiceMeasurement.measurementCode}`).find(`.counteract`).show();
        //                     measurementEmergency.red = true;
        //                     measurementEmergency.redProcess = "ing";
        //                 }
        //             }
        //             else if(measurementEmergency.redProcess === "ing") {
        //                 $('.ecg_graph').addClass("active");
        //                 $('.emergencyProcess').addClass("btn_situ");
        //                 $('.emergencyProcess').html(`
        //                             상황해제
        //                         `);
        //                 let header = {
        //                     "Content-Type": "application/json;charset=UTF-8",
        //                     'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
        //                     'SX-Client-IP': null,
        //                     'SX-API-ROUTE': choiceMeasurement.apiRoute,
        //                 }
        //                 let passingParams = {
        //                     measurementCode: choiceMeasurement.measurementCode,
        //                     respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.END
        //                 }
        //                 let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
        //                 if(response.result === true) {
        //                     measurementEmergency.redProcess = "";
        //                     measurementEmergency.red = false;
        //                     modal.globalClose("modalProcessForDashboardDetail");
        //                     $(`#div${choiceMeasurement.measurementCode}`).find(`.counteract`).hide();
        //                     $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).attr("data-emergency-red", "off");
        //                     $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
        //                 }
        //             }
        //         }
        //         measurementEmergency = null;
        //     });
        // },

        CHANGE_CHOICE_DETAIL: async function(themeName) { //

            let html = null;
            let checkUrl = document.location.origin;
            let checkSearch = document.location.search;
            if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                html = await import(`/template/${themeName}/content/fullMonitoringPvcForWard.js${ver_string}`);
            }
            else {
                html = await import(`/template/${themeName}/content/fullMonitoringPvc.js${ver_string}`);
            }
            const __setAddEventForCloseButton = function() {
                CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
                $('.buttonForChangeOriginal').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD();
                    CONST.DATA.CHOICE.MEASUREMENT = null;
                    CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = null;
                    $(`#contentsByDetail`).hide();
                    $(`#tab-1`).hide();
                    $(`#contentsByDetail`).html(``);
                    custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartFor10"});
                    __runChangeForDashboardDataDesign();
                });
            }
            const __setBaseInfo = function() {
                let cM = CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE;
                if(themeName === GBL.DESIGN.THEME) {
                    $(`#contentsByChoiceMeasurementInfo`).text(`${cM.name}.${cM.patientCode}(${cM.sickRoom}/ ${cM.sickBed})`);
                }
                else {
                    $(`#contentsByChoiceMeasurementInfo`).html(`<p>${cM.patientCode}</p><p class="patient_name">${cM.name}</p><p>(${cM.sickRoom}/ ${cM.sickBed})</p><button type="button" class="btnType01 btn_close buttonForChangeOriginal">닫기</button>`);
                    __setAddEventForCloseButton();
                }
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-unique-id`, cM.measurementCode);
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-red`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-hr`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-ews`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-resp`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-spo2`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-temp`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-hr`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-ews`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-resp`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-spo2`, "");
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-temp`, "");
                if(cM.emergencyInfo.red === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-red`, "yes");
                }
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-redProcess`, cM.emergencyInfo.redProcess);
                if(cM.emergencyInfo.yellowHr === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-hr`, "yes");
                }
                if(cM.emergencyInfo.yellowEws === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-ews`, "yes");
                }
                if(cM.emergencyInfo.yellowResp === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-resp`, "yes");
                }
                if(cM.emergencyInfo.yellowSpo2 === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-spo2`, "yes");
                }
                if(cM.emergencyInfo.yellowTemp === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-temp`, "yes");
                }

                if(cM.emergencyInfo.blueHr === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-hr`, "yes");
                }
                if(cM.emergencyInfo.blueEws === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-ews`, "yes");
                }
                if(cM.emergencyInfo.blueResp === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-resp`, "yes");
                }
                if(cM.emergencyInfo.blueSpo2 === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-spo2`, "yes");
                }
                if(cM.emergencyInfo.blueTemp === true) {
                    $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-temp`, "yes");
                }
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-use-device`, cM.useDeviceList);
            }
            const __setEmergencyInfo = function(choiceMeasurement) {
                let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
                if(measurementEmergency.red === true) {
                    // CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
                    // if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode] !== "undefined") {
                    //     CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
                    // }
                    custom.etc.setChangeEcgChartColor(choiceMeasurement);
                }
                else {
                    if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty("choiceMeasurement.measurementCode") === true) {
                        // CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
                        // if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode] !== "undefined") {
                        //     CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
                        // }
                        custom.etc.setChangeEcgChartColor(choiceMeasurement, "#74DF00");
                    }
                }

                let selectorName = {
                    parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT,
                    child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
                }
                let choiceObj = $(`#div${choiceMeasurement.measurementCode}`);
                EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
            }
            const __runChoiceDashboardData = function(reset = false) {
                $(`#ECG_chart_view_detail`).show();
                $(`#SPO2_chart_view_detail`).show();
                $(`#contentsByDetail`).show();
                if(reset === true) {
                    let key = CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode;
                    CUSTOM.MEASUREMENT_INFO.list[key].measurementAlarmSetting.nowValue = {
                        hrVal: $(`#hrVal_${key}`).text() === "" ? "-" : $(`#hrVal_${key}`).text(),
                        respVal: $(`#respVal_${key}`).text() === "" ? "-" : $(`#respVal_${key}`).text(),
                        tempVal: $(`#tempVal_${key}`).text() === "" ? "-" : $(`#tempVal_${key}`).text(),
                        spo2Val: $(`#spo2Val_${key}`).text() === "" ? "-" : $(`#spo2Val_${key}`).text(),
                        ewsVal: $(`#ewsVal_${key}`).text() === "" ? "-" : $(`#ewsVal_${key}`).text(),
                        pvcVal: $(`#ewsVal_${key}`).text() === "" ? "-" : $(`#pvcVal_${key}`).text(),
                        nbpVal: $(`#nbpVal_${key}`).text() === "" ? "" : $(`#nbpVal_${key}`).text(),
                        nbpVal2: $(`#nbpVal2_${key}`).text() === "" ? "" : $(`#nbpVal2_${key}`).text(),
                        nbpVal3: $(`#nbpVal3_${key}`).text() === "" ? "" : $(`#nbpVal3_${key}`).text(),
                        nbpVal4: $(`#nbpVal4_${key}`).text() === "" ? "" : $(`#nbpVal4_${key}`).text()
                    };
                }
                let isChoice = false;
                if(themeName === GBL.DESIGN.THEME) {
                    $(`.dashboardForChoice`).each(function(index, item) {
                        if($(item).attr(`data-unique-id`) === CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) {
                            $(item).show();
                            isChoice = true;
                        }
                        else {
                            $(item).hide();
                        }
                    });
                }
                else {
                    $(`.measurementIng`).each(function(index, item) {
                        if($(item).find(`.patient_info`).attr(`data-unique-id`) === CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) {
                            $(item).addClass("selected");
                            isChoice = true;
                        }
                        else {
                            $(item).removeClass("selected");
                        }
                    });

                    CUSTOM.EVENT.HTML.push(".measurementPatientInfo");
                    $('.measurementPatientInfo').off("click").on('click', function(e){
                        // etc.stopBubbling(e);
                        etc.stopBubbling(e);
                        let selectObj = $(this);
                        selectObj.closest(`.sys_vital`).find(`.patientStatusForSetting`).show();
                        // measurementCode = selectObj.attr("data-measurement-code");
                        // CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
                        // CONST.EVENT.CHANGE_CHOICE_DETAIL(themeName);
                    });
                }
                if(isChoice === true) {
                    __setBaseInfo();
                    // __setEmergencyInfo(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE);

                    // vital 탭 처리
                    CONST.UTIL.SET_ADD_MENU_EVENT(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, themeName);
                    CONST.UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD_DETAIL(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, themeName);
                }
            }
            // const __runChangeForDashboardData = async function() {
            //
            //     // 현재 선택된 내용 표시
            //     CONST.UTIL.SET_USE_DEVICE();
            //     if(CONST.DATA.CHOICE.MEASUREMENT !== null) {
            //         $(`#ECG_chart_view_detail`).show();
            //         $(`#contentsByDetail`).show();
            //         $(`.dashboardForChoice`).each(function(index, item) {
            //             if($(item).attr(`data-unique-id`) === CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) {
            //                 $(item).show();
            //                 // __setBaseEvent();
            //                 // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "startChartFor10", measurementCode: CONST.DATA.CHOICE.MEASUREMENT.measurementCode});
            //             }
            //             else {
            //                 $(item).hide();
            //             }
            //         });
            //     }
            //     else {
            //         custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartFor10"});
            //         // web worker 에서 interval 데이타가 먼저 수신을 하기에,
            //         // 상세보기 숨김시에는 즉시 영역을 숨기고 처리한다.
            //         // 그래프 그릴때 영역이 있을 경우에만 처리되게 예외처리를 추가했다.
            //         $(`#contentsByDetail`).hide();
            //     }
            //     // 상세내용 관련 처리
            // }
            const __runChangeForDashboardDataDesign = function() {
                let response = {
                    measurementInfoSimpleList: [],
                    ward: null,
                    sickRoom: null,
                    sickBed: null,
                    choiceDashboardInfo: CONST.DATA.CHOICE.DASH_BOARD_INFO,
                    choiceDisplayCode: CONST.DATA.CHOICE.DISPLAY_CODE,
                    choiceSickRoom: CONST.DATA.CHOICE.SICK_ROOM,
                    sickRoomList: CONST.DATA.SICK_BED_DATAS,
                    MEASUREMENT_RESPONSE_CODE: CUSTOM.MEASUREMENT.RESPONSE.CODE,
                    ARRHYTHMIA_WARNING_TYPE: CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE
                };
                if(CONST.DATA.SICK_BED_DATAS !== null) {
                    for(let i = 0; i < CONST.DATA.SICK_BED_DATAS.length; i++) {
                        let obj = {};
                        for(let key in CUSTOM.MEASUREMENT_INFO.list) {
                            if(CONST.DATA.SICK_BED_DATAS[i].sickBedCode == CUSTOM.MEASUREMENT_INFO.list[key].sickBedCode) {
                                CUSTOM.MEASUREMENT_INFO.list[key].measurementAlarmSetting.nowValue = {
                                    hrVal: $(`#hrVal_${key}`).text() === "" ? "-" : $(`#hrVal_${key}`).text(),
                                    respVal: $(`#respVal_${key}`).text() === "" ? "-" : $(`#respVal_${key}`).text(),
                                    tempVal: $(`#tempVal_${key}`).text() === "" ? "-" : $(`#tempVal_${key}`).text(),
                                    spo2Val: $(`#spo2Val_${key}`).text() === "" ? "-" : $(`#spo2Val_${key}`).text(),
                                    ewsVal: $(`#ewsVal_${key}`).text() === "" ? "-" : $(`#ewsVal_${key}`).text(),
                                    pvcVal: $(`#ewsVal_${key}`).text() === "" ? "-" : $(`#pvcVal_${key}`).text(),
                                    nbpVal: $(`#nbpVal_${key}`).text() === "" ? "" : $(`#nbpVal_${key}`).text(),
                                    nbpVal2: $(`#nbpVal2_${key}`).text() === "" ? "" : $(`#nbpVal2_${key}`).text(),
                                    nbpVal3: $(`#nbpVal3_${key}`).text() === "" ? "" : $(`#nbpVal3_${key}`).text()
                                };

                                obj = Array.deepCopy(CUSTOM.MEASUREMENT_INFO.list[key]);
                                // if(key === "SEERS_2209271105_A00F") {
                                //     console.log("obj::::::::::::", Array.deepCopy(obj));
                                // }
                                break;
                            }
                        }
                        obj.baseBedInfo = Array.deepCopy(CONST.DATA.SICK_BED_DATAS[i]);
                        response.measurementInfoSimpleList.push(obj);
                    }
                }
                let htmlObj = html.dataTableForSmall;
                if(themeName !== GBL.DESIGN.THEME) {
                    $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).removeClass("default");
                    $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).removeClass("type01");
                }
                $(`#wrap_content`).attr(`data-mode`, "small");
                if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE === null) {
                    htmlObj = html.dataTable;
                    $(`#wrap_content`).attr(`data-mode`, "big");
                    $(`#wrap_content`).css(`min-height`, "calc(100vh)");

                    if(themeName !== GBL.DESIGN.THEME) {
                        $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).addClass("default");
                    }
                }
                else {
                    $(`#wrap_content`).css(`min-height`, "calc(100vh - 435px)");
                    if(themeName !== GBL.DESIGN.THEME) {
                        $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).addClass("type01");
                    }
                }
                $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).html(``);
                etc.setHtmlParsing($(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`), htmlObj, response);
                // CUSTOM.CHART.CONFIG.INIT = false;
                for(let key in CUSTOM.MEASUREMENT_INFO.list) {
                    for (let type in CUSTOM.CHART.CONFIG) {
                        if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
                            if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(key) === true) {
                                let minMax = CUSTOM.CHART.CONFIG[type].chartObject[key].d3.getMinMax();
                                SOCKET_D3.CHART.setInitD3Chart(key, type, "line", null, minMax);
                            }
                        }
                    }
                }
                CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS(themeName);
            }
            const __runChangeForDashboardLayoutDesign = function() {
                $(`#contentsByDetail`).html(``);
                etc.setHtmlParsing($(`#contentsByDetail`), html.dataTableForDetailOnSmall, {});
                $(`#contentsByDetail`).show();
                CONST.UTIL.SET_ADD_MENU_EVENT(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, themeName);
                __setAddEventForCloseButton();
            }

            // 같은 데이타 선택시 아무처리도 안하고 리턴
            if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null) {
                if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === CONST.DATA.CHOICE.MEASUREMENT.measurementCode) {
                    return void(0);
                }
                $(`#ECG_chart_view_detail`).hide();
                $(`#SPO2_chart_view_detail`).hide();
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartFor10"});
                CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD();
            }
            CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = CONST.DATA.CHOICE.MEASUREMENT;

            // 영역 디자인 처리
            let reset = true;
            if($(`#wrap_content`).attr(`data-mode`) === "big") {
                __runChangeForDashboardLayoutDesign();
                __runChangeForDashboardDataDesign();
                reset = false;
            }

            // 선택된 데이타 처리
            __runChoiceDashboardData(reset);
        },

        RUN_SET_ADD_EVENT_FOR_DATAS: function(themeName = GBL.DESIGN.THEME) {
            let selectObj = null;
            let measurementCode = null;
            // $('body').css({'overflow-x': 'hidden', 'overflow-y': 'hidden'});

            CONST.UTIL.SET_USE_DEVICE(themeName);

            // 측정중인 div 클릭
            // 대시보드에서 클릭
            if(location.hostname.indexOf("ward") === -1 && location.search.indexOf("wardCode") === -1) {
                CUSTOM.EVENT.HTML.push(".measurementIng");
                $('.measurementIng').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    selectObj = $(this);
                    measurementCode = selectObj.attr("data-measurement-code");
                    CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
                    CONST.EVENT.CHANGE_CHOICE_DETAIL(themeName);
                });
            }
            // 병실별 보기에서 클릭(스탠바이 공통 처리)
            // else {
                CUSTOM.EVENT.HTML.push(".measurementPatientInfo");
                $(`.measurementPatientInfo`).off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    selectObj = $(this);
                    selectObj.closest(`.sys_vital`).find(`.patientStatusForSetting`).show();
                    // measurementCode = selectObj.attr("data-measurement-code");
                    // CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
                    // CONST.EVENT.CHANGE_CHOICE_DETAIL(themeName);
                });

                CUSTOM.EVENT.HTML.push(".patientStatusForRadio");
                $('.patientStatusForRadio').off("click").on('click', function(e){
                    // etc.stopBubbling(e);
                    etc.stopBubbling(e);
                    selectObj = $(this);
                    let patientStatusForSetting = selectObj.closest(`.patientStatusForSetting`);
                    let measurementCode = selectObj.closest(`.sys_vital`).find(`.patient_info`).attr(`data-unique-id`);
                    if(selectObj.attr("data-value") !== undefined) {
                        patientStatusForSetting.find(".ward_label").text(custom.etc.measurementResponse(selectObj.attr("data-value")));
                        CONST.UTIL.RUN_UPDATE_RESPONSE(selectObj.attr("data-value"), CUSTOM.MEASUREMENT_INFO.list[measurementCode]);
                    }
                    patientStatusForSetting.hide();
                });
                // $('.patientStatusForRadio').unbind().mouseup(function(e) {
                //     console.log(".patientStatusForRadio");
                //     etc.stopBubbling(e, "all");
                //     selectObj = $(this);
                //     let patientStatusForSetting = selectObj.closest(`.patientStatusForSetting`);
                //     let measurementCode = selectObj.closest(`.sys_vital`).find(`.patient_info`).attr(`data-unique-id`);
                //     if(selectObj.attr("data-value") !== undefined) {
                //         patientStatusForSetting.find(".ward_label").text(custom.etc.measurementResponse(selectObj.attr("data-value")));
                //         CONST.UTIL.RUN_UPDATE_RESPONSE(selectObj.attr("data-value"), CUSTOM.MEASUREMENT_INFO.list[measurementCode]);
                //     }
                //     patientStatusForSetting.hide();
                //     // selectObj.find(`.patientStatus`).show();
                //     // measurementCode = selectObj.attr("data-measurement-code");
                //     // CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
                //     // CONST.EVENT.CHANGE_CHOICE_DETAIL(themeName);
                // });
            // }
            CONST.EVENT.FOR_EMERGENCY();

            // // 테스트 스케일 조정
            // setTimeout(function() {
            //     let type = "ECG";
            //     let measurementCode = "SEERS_2210171155_MU12";
            //     let chartObjectName = "chartObject";
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale = 20;
            //     custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "change", type: type, change: {
            //             params: {
            //                 scale: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale,
            //                 measurementCode: measurementCode
            //             }
            //         }
            //     });
            //     SOCKET_D3.CHART.drawRealTimeChartUnitLine(CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode], measurementCode);
            //
            //     setTimeout(function() {
            //         CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale = 10;
            //         custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "change", type: type, change: {
            //                 params: {
            //                     scale: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale,
            //                     measurementCode: measurementCode
            //                 }
            //             }
            //         });
            //         SOCKET_D3.CHART.drawRealTimeChartUnitLine(CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode], measurementCode);
            //     }, 4000);
            //
            //     setTimeout(function() {
            //         CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale = 5;
            //         custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "change", type: type, change: {
            //                 params: {
            //                     scale: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.scale,
            //                     measurementCode: measurementCode
            //                 }
            //             }
            //         });
            //         SOCKET_D3.CHART.drawRealTimeChartUnitLine(CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode], measurementCode);
            //     }, 8000);
            //
            //
            // }, 12000);



            // // 테스트
            // setTimeout(function() {
            //     // $(`[data-unique-id="SEERS_2209141806_XRG0"]`).attr("data-emergency-red", "yes");
            //     // $(`[data-unique-id="SEERS_2209141806_XRG0"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
            //     // $(`[data-unique-id="SEERS_2209141806_XRG0"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD).trigger("change");
            //     $(`#divSEERS_2211141530_7J19`).find(`.character`).find(`.ecg`).find(`.chargeBattery`).addClass(`blink_battery`);
            //     $(`#divSEERS_2211141530_7J19`).find(`.character`).find(`.ecg`).find(`.chargeBattery`).show();
            //     setTimeout(function() {
            //         $(`#divSEERS_2211141530_7J19`).find(`.character`).find(`.ecg`).find(`.chargeBattery`).removeClass(`blink_battery`);
            //         $(`#divSEERS_2211141530_7J19`).find(`.character`).find(`.ecg`).find(`.chargeBattery`).hide();
            //     }, 3000)
            // }, 2000);

            if(CONST.DATA.TEST_ARRHYTHMIA === false) {
                setTimeout(function() {
                    // // CONST.DATA.TEST_ARRHYTHMIA = true;
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2210251044_7ATM", type: "red", redProcess: "", redType: "Non-sustain VT"});
                    //
                    // setTimeout(function() {
                    //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2210251044_7ATM", type: "red", redProcess: "", redType: "Non-sustain VT"});
                    // }, 4000);

                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "KR_HUMC_2209290830_321B", type: "red", redProcess: "", redType: "Non-sustain VT"});

                    // $(`#spo2Val_SEERS_2211251153_8S03`).text(92);
                    // $(`#respVal_SEERS_2211251153_8S03`).text(16);
                    // $(`#tempVal_SEERS_2211251153_8S03`).text(36.5);
                    // let tempData = {
                    //     ews:  3,
                    //     resp: 14,
                    //     temp: 30,
                    //     spo2: 88,
                    //     hr: 10,
                    //     measurementCode: "SEERS_2211251153_8S03"
                    // }
                    // if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
                    //     Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
                    // }
                    // tempData = {
                    //     ews:  -9,
                    //     resp: -9,
                    //     temp: 30,
                    //     spo2: -9,
                    //     hr: 43,
                    //     measurementCode: "KR_HUMC_2209290830_321B"
                    // }
                    // if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
                    //     Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
                    // }
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "KR_HUMC_2209290830_321B", type: "blue_hr"});
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "KR_HUMC_2209290830_PJ71", type: "blue_resp"});
                }, 4000);
            }
            // // //
            // setTimeout(function() {
            //     let tempData = {
            //         ews:  -9,
            //         resp: -9,
            //         temp: 30,
            //         spo2: -9,
            //         hr: -9,
            //         measurementCode: "KR_HUMC_2209290830_PJ71"
            //     }
            //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
            //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
            //     }
            //     tempData = {
            //         ews:  -9,
            //         resp: -9,
            //         temp: 30,
            //         spo2: -9,
            //         hr: -9,
            //         measurementCode: "KR_HUMC_2209290830_321B"
            //     }
            //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
            //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
            //     }
            // }, 5000);
            //
            // setTimeout(function() {
            //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2209211547_B749", type: "blue_hr"});
            // }, 3000);

            // setTimeout(function() {
            //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2209211547_B749", type: "blue_off_hr"});
            // }, 9000);
            //
            // setTimeout(function() {
            //     let tempData = {
            //         ews:  2,
            //         resp: 23,
            //         temp: 36.5,
            //         spo2: 96,
            //         hr: 99,
            //         measurementCode: "SEERS_2208251102_0236"
            //     }
            //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
            //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
            //     }
            // }, 11000);
        }
    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
    }
}
CONST.INIT();