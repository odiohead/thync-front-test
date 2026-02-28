
const {CONST: EMERGENCY_CONST} = await import(`/js/module/emergency/constant.js${ver_string}`);
const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/socket-subscribe/util/bio-signal.js${ver_string}`);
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
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/vital.js${ver_string}`);
                let subControllerVital = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboard";
                }
                subControllerVital.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.ONE, designName);
            },
            VITAL_FOR_DASHBOARD_DETAIL: async function(cM) {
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
                    });
                }
                const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
                const htmlForVital = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vital-pvc.js${ver_string}`);
                let html = null;
                let checkUrl = document.location.origin;
                let checkSearch = document.location.search;
                if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                    html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc-for-ward.js${ver_string}`);
                }
                else {
                    html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc.js${ver_string}`);
                }
                $(`#tab-1`).html(``);
                let parsingValue = Array.deepCopy(cM);
                parsingValue.ARRHYTHMIA_WARNING_TYPE = CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE;
                parsingValue.CUSTOM_DEVICE = CUSTOM.DEVICE;

                etc.setHtmlParsing($(`#tab-1`), html.dataTableForVital, parsingValue);
                $(`#contentsByChoiceMeasurementInfo`).attr(`data-use-device`, cM.useDeviceList);

                // 경보해제 버튼 클릭 이벤트 등록
                CONST.EVENT.EMERGENCY_PROCESS_FOR_DETAIL();

                let choiceObject = $(`.monitoring_patient.patient_monitor`);
                choiceObject.removeClass("active");
                choiceObject.removeClass("yellow");
                choiceObject.removeClass("blue");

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

                CONST.UTIL.FOCUS_DESING_SHOW_CHANGE("show");
                __setBaseEvent();
                CONST.UTIL.SET_USE_DEVICE();
                // SOCKET_D3.DEVICE.deviceConnect($(`#contentsByChoiceMeasurementInfo`).closest(".monitoring_patient"), $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device"));

                CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD();
                // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "startChartForFocus", measurementCode: CONST.DATA.CHOICE.MEASUREMENT.measurementCode, timeSecondsForEcg: $(`#contentsByDetailParent #chart-ecg`).attr(`data-time-seconds`), timeSecondsForSpo2: $(`#contentsByDetailParent #chart-spo2`).attr(`data-time-seconds`)});
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "startChartForFocus", measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), timeSecondsForEcg: $(`#vital #chart-ecg`).attr(`data-time-seconds`), timeSecondsForSpo2: $(`#vital #chart-spo2_ppg`).attr(`data-time-seconds`)});





            },
            TABULAR: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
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
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/graphical.js${ver_string}`);
                let subControllerGraphical = await temp.promise();
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1 && designName === null) {
                    designName = "indexForDashboardClone";
                }
                subControllerGraphical.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.THREE, designName);
            },
            EVENT: async function(choiceMeasurement) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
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
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/event2.js${ver_string}`);
                let subControllerEvent = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.FIVE, designName);
            },
            EVENT_FOR_DASHBOARD_DETAIL: async function(cM) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
                const htmlForVital = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vital-pvc.js${ver_string}`);
                let html = null;
                let checkUrl = document.location.origin;
                let checkSearch = document.location.search;
                if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                    html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc-for-ward.js${ver_string}`);
                }
                else {
                    html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc.js${ver_string}`);
                }
                $(`#tab-5`).html(``);
                etc.setHtmlParsing($(`#tab-5`), html.dataTableForEvent, {});
            },
            REPORT: async function(choiceMeasurement) {
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/report.js${ver_string}`);
                let subControllerEvent = await temp.promise();
                let designName = "index";
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    designName = "indexForDashboardClone";
                }
                subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.SIX, designName);
            },
            GRAPHICAL_FOR_THYNC: async function(choiceMeasurement, designName = null) {
                CONST.UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
                const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
                const temp = await import(`/js/controller/monitoring/graphical-for-thync.js${ver_string}`);
                let subControllerGraphical = await temp.promise();
                subControllerGraphical.index(choiceMeasurement, `#tab-7`, designName);
            },
        },
        SET_ADD_MENU_EVENT: function(choiceMeasurement) {
            const __initMenuDesign = function() {
                $(`#tab-1`).show();
                $(".tab-link").each(function(index, item){
                    let choiceObj = $(item);
                    choiceObj.removeClass("current");
                    if(choiceObj.data("tab") === "tab-1") {
                        choiceObj.addClass("current");
                    }
                });
                $(".tab-content").each(function(index, item) {
                    let choiceObj = $(item);
                    choiceObj.removeClass("current");
                    choiceObj.html(``);
                    if(choiceObj.attr("id") === "tab-1") {
                        choiceObj.addClass("current");
                    }
                });
            }
            let choiceTab = "tab-1";
            __initMenuDesign();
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
                        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartForFocus"});
                    }
                    else if(buttonObj.data("tab") === "tab-1") {
                        $(`#tab-1`).show();
                    }
                }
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

                $(".tab-link").each(function(index, item){
                    let choiceObj = $(item);
                    choiceObj.removeClass("current");
                    if(choiceObj.data("tab") === buttonObj.data("tab")) {
                        choiceTab = buttonObj.data("tab");
                        choiceObj.addClass("current");
                        if(buttonObj.data("tab") === "tab-1") {
                            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                CONST.UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD_DETAIL(choiceMeasurement);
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
                            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                designName = "indexForDashboardClone";
                            }
                            CONST.UTIL.SUB_PROCESS.GRAPHICAL(choiceMeasurement, designName);
                        }
                        else if(buttonObj.data("tab") === "tab-4") {
                            CONST.UTIL.SUB_PROCESS.EVENT(choiceMeasurement);
                        }
                        else if(buttonObj.data("tab") === "tab-5") {
                            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                                CONST.UTIL.SUB_PROCESS.EVENT2(choiceMeasurement);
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
                        else if(buttonObj.data("tab") === "tab-7") {
                            let designName = "index";
                            CONST.UTIL.SUB_PROCESS.GRAPHICAL_FOR_THYNC(choiceMeasurement, designName);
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
        SET_BLOOD_PRESSURE: function(measurementCode, bloodPressureInfo) {
            let checkUrl = document.location.origin;
            let checkSearch = document.location.search;
            if(bloodPressureInfo.systolic !== null && bloodPressureInfo.systolic !== "-") {
                if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "select") {
                    if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                        $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic} (${bloodPressureInfo.pulse})`);
                        $(`#div${measurementCode}`).find(`#value-nbp2`).html(bloodPressureInfo.pulse);
                        $(`#div${measurementCode}`).find(`#value-nbp3`).html(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                        $(`#div${measurementCode}`).find(`#value-nbp4`).html(new Date(bloodPressureInfo.recordDateTime).toString("HH:mm"));
                    }
                    else {
                        $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic}`);
                        $(`#div${measurementCode}`).find(`#value-nbp2`).html(bloodPressureInfo.pulse);
                        $(`#div${measurementCode}`).find(`#value-nbp3`).html(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                        $(`#div${measurementCode}`).find(`#value-nbp4`).html(new Date(bloodPressureInfo.recordDateTime).toString("HH:mm"));
                    }
                    // 집중보기
                    if (String.isNullOrWhitespace(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE) === false) {
                        if (CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === measurementCode) {
                            $(`#contentsByDetailParent`).find(`#value-nbp`).text(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic}`);
                            $(`#contentsByDetailParent`).find(`#value-nbp2`).text(bloodPressureInfo.pulse);
                            $(`#contentsByDetailParent`).find(`#value-nbp3`).text(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                        }
                    }
                }
                else if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "view") {
                    $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}/${bloodPressureInfo.diastolic} (${bloodPressureInfo.pulse})`);
                    $(`#div${measurementCode}`).find(`#value-nbp3`).html(new Date(bloodPressureInfo.recordDateTime).toString("yy.MM.dd HH:mm:ss"));
                }
                else if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() === "index") {
                    $(`#div${measurementCode}`).find(`#value-nbp`).html(`${bloodPressureInfo.systolic}<p style="font-size: 20px; margin-top: -8px;">/${bloodPressureInfo.diastolic}</p>`);
                    $(`#div${measurementCode}`).find(`#value-nbp`).css({"font-size": "20px", "margin-top": "-3px"});
                }
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpPulse = bloodPressureInfo.pulse;
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpSystolic = bloodPressureInfo.systolic;
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpDiastolic = bloodPressureInfo.diastolic;
                CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpRecordDateTime = bloodPressureInfo.recordDateTime;
            }
        },
        /**
         * 측정에 사용한 장치 사용 표시
         * @description 측정에 사용한 장치 사용 여부를 표시하고, 산소포화도/체온의 마지막 값을 조회하여 표시한다.
         *              측정에 마지막 값을 조회하게 되면, 특정 장치에 대한 조회 추가는 삭제한다.
         *              특정 장치에 대한 조회를 없애게 되면, async 부분을 지운다.
         * @returns
         */
        SET_USE_DEVICE: async function() {
            // 각 사용되고 있는 디바이스에 따른 종류 색상 원래로 변경, 각 측정에 마지막 nbp값 처리
            const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/arteriotony.js${ver_string}`);
            $(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).each(function(index, item){
                let measurementCode = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-unique-id");
                if(measurementCode !== undefined && measurementCode !== null && measurementCode !== "") {
                    // 혈압은 디자인이 들어가는 부분이라, 여기서 처리하게 함
                    let bloodPressure = {
                        pulse: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpPulse,
                        systolic: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpSystolic,
                        diastolic: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpDiastolic,
                        recordDateTime: CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.nbpRecordDateTime
                    }
                    CONST.UTIL.SET_BLOOD_PRESSURE(measurementCode, bloodPressure);

                    // let restult = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurementCode);
                    // let restultSP02 = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_SP02(measurementCode);
                    // let restultTEMP = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_TEMP(measurementCode);
                   //  /*
                   //    * 산소 포화도 최신 정보 조회
                   //    * */
                   //  if (restultSP02.value !== "-") {
                   //      let useDevice = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device");
                   //      if (useDevice.indexOf("SPO2") === -1) {
                   //          useDevice += `,SPO2`;
                   //      }
                   //      $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device",useDevice);
                   //      $(`#div${measurementCode}`).find(`#value-spo2`).html(`${restultSP02.value}`);
                   //      if (String.isNullOrWhitespace(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE) === false) {
                   //          if (CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === measurementCode) {
                   //              $(`#contentsByDetailParent`).find(`#value-spo2`).text(restultSP02.value);
                   //          }
                   //      }
                   //      CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.spo2Val = restultSP02.value;
                   //  }
                   //  /*
                   // * 체온 최신 정보 조회measurementAlarmSetting.nowValue.tempVal
                   // * */
                   //  if(restultTEMP.value !== "-") {
                   //      let useDevice = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device");
                   //      if (useDevice.indexOf("TEMP") === -1) {
                   //          useDevice += `,TEMP`;
                   //      }
                   //      $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device",useDevice);
                   //      $(`#div${measurementCode}`).find(`#value-temp`).text(restultTEMP.value.toFixed(1));
                   //      if (String.isNullOrWhitespace(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE) === false) {
                   //          if (CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === measurementCode) {
                   //              $(`#contentsByDetailParent`).find(`#value-temp`).text(restultTEMP.value.toFixed(1));
                   //          }
                   //      }
                   //      CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue.tempVal = restultTEMP.value;
                   //  }
                   // CONST.UTIL.SET_BLOOD_PRESSURE(measurementCode, restult);
                }
                if($(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== null && $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== undefined) {
                    SOCKET_D3.DEVICE.deviceConnect($(item), $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device"));
                }
            });
        },
        SET_CHART_DIV_INIT_FOR_DASHBOARD: function(mode = "create") {
            for (let type in CUSTOM.CHART.CONFIG) {
                if(type === CUSTOM.DEVICE.TYPE.STR.ECG || type === CUSTOM.DEVICE.TYPE.STR.SPO2) {
                    if (mode === "close") {
                        if (CUSTOM.CHART.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
                            if (CUSTOM.CHART.CONFIG[type].cloneDetailChartObject.hasOwnProperty(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) === true) {
                                CUSTOM.CHART.CONFIG[type].cloneDetailChartObject = {};
                                $(`#contentsByDetailParent chart-${type.toLowerCase()} > svg`).remove();
                            }
                        }
                    }
                    else {
                        SOCKET_D3.CHART.setInitD3ChartForNew(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode, type, "line", true);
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
        },
        FOCUS_DESING_SHOW_CHANGE: function(mode = `show`, runDetail = true) {
            $(`#contentsByDetailParent #chart-ecg`).show();
            $(`#contentsByDetailParent #chart-spo2`).show();
            if(runDetail === true) {
                $(`#contentsByDetail`).show();
            }
            if(mode === "hide") {
                $(`#contentsByDetailParent #chart-ecg`).hide();
                $(`#contentsByDetailParent #chart-spo2`).hide();
                if(runDetail === true) {
                    $(`#contentsByDetail`).hide();
                }
            }
        }
    },
    EVENT : {
        FOR_EMERGENCY: function(selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramAction = null, choiceMeasurement = null) {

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
                    EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
                }

                choiceObj = null;
                measurementCode = null;
                action = null;
            });
        },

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

        CHANGE_CHOICE_DETAIL: async function() { //

            let html = null;
            let checkUrl = document.location.origin;
            let checkSearch = document.location.search;
            if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
                html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc-for-ward.js${ver_string}`);
            }
            else {
                html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring-pvc.js${ver_string}`);
            }
            const __setAddEventForCloseButton = function() {
                CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
                $('.buttonForChangeOriginal').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD("close");
                    CONST.DATA.CHOICE.MEASUREMENT = null;
                    CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = null;
                    $(`#contentsByDetail`).hide();
                    $(`#tab-1`).hide();
                    $(`#contentsByDetail`).html(``);
                    custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "endChartForFocus"});
                    __runChangeForDashboardDataDesign();
                });
            }
            const __setBaseInfo = function() {
                let cM = CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE;
                $(`#contentsByChoiceMeasurementInfo`).text(`${cM.name}.${cM.patientCode}(${cM.sickRoom}/ ${cM.sickBed})`);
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
            const __getFocusDeviceValue = function(measurementCode, type = `hr`, defaultValue = "-") {
                if($(`#div${measurementCode}`).find(`#value-${type}`).text() === ``) {
                    return defaultValue
                }
                return $(`#div${measurementCode}`).find(`#value-${type}`).text();
            }
            const __runChoiceDashboardData = function(reset = false) {
                CONST.UTIL.FOCUS_DESING_SHOW_CHANGE();
                let isChoice = false;
                $(`.dashboardForChoice`).each(function(index, item) {
                    if($(item).attr(`data-unique-id`) === CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) {
                        $(item).show();
                        isChoice = true;
                    }
                    else {
                        $(item).hide();
                    }
                });
                if(isChoice === true) {
                    __setBaseInfo();

                    // vital 탭 처리
                    CONST.UTIL.SET_ADD_MENU_EVENT(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE);
                    CONST.UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD_DETAIL(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE);
                }
            }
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
                                obj = Array.deepCopy(CUSTOM.MEASUREMENT_INFO.list[key]);
                                break;
                            }
                        }
                        obj.baseBedInfo = Array.deepCopy(CONST.DATA.SICK_BED_DATAS[i]);
                        response.measurementInfoSimpleList.push(obj);
                    }
                }
                let htmlObj = html.dataTableForSmall;
                $(`#wrap_content`).attr(`data-mode`, "small");
                if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE === null) {
                    htmlObj = html.dataTable;
                    $(`#wrap_content`).attr(`data-mode`, "big");
                    $(`#wrap_content`).css(`min-height`, "calc(100vh)");
                }
                else {
                    $(`#wrap_content`).css(`min-height`, "calc(100vh - 435px)");
                }
                $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).html(``);
                etc.setHtmlParsing($(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`), htmlObj, response);
                // CUSTOM.CHART.CONFIG.INIT = false;
                for(let key in CUSTOM.MEASUREMENT_INFO.list) {
                    for (let type in CUSTOM.CHART.CONFIG) {
                        if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
                            if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(key) === true) {
                                let minMax = CUSTOM.CHART.CONFIG[type].chartObject[key].d3.getMinMax();
                                SOCKET_D3.CHART.setInitD3ChartForNew(key, type, "line", null, minMax);
                            }
                        }
                    }
                }
                CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS();
            }
            const __runChangeForDashboardLayoutDesign = function() {
                $(`#contentsByDetail`).html(``);
                etc.setHtmlParsing($(`#contentsByDetail`), html.dataTableForDetailOnSmall, {});
                $(`#contentsByDetail`).show();
                CONST.UTIL.SET_ADD_MENU_EVENT(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE);
                __setAddEventForCloseButton();
            }

            // 같은 데이타 선택시 아무처리도 안하고 리턴
            if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null) {
                if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === CONST.DATA.CHOICE.MEASUREMENT.measurementCode) {
                    return void(0);
                }
                CONST.UTIL.FOCUS_DESING_SHOW_CHANGE("hide", false);
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartForFocus"});
                CONST.UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD("close");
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

        RUN_SET_ADD_EVENT_FOR_DATAS: function() {
            let selectObj = null;
            let measurementCode = null;
            // $('body').css({'overflow-x': 'hidden', 'overflow-y': 'hidden'});

            CONST.UTIL.SET_USE_DEVICE();

            // 측정중인 div 클릭
            // 대시보드에서 클릭
            if(location.hostname.indexOf("ward") === -1 && location.search.indexOf("wardCode") === -1) {
                CUSTOM.EVENT.HTML.push(".measurementIng");
                $('.measurementIng').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    selectObj = $(this);
                    measurementCode = selectObj.attr("data-measurement-code");
                    CONST.DATA.CHOICE.MEASUREMENT = CUSTOM.MEASUREMENT_INFO.list[measurementCode];
                    CONST.EVENT.CHANGE_CHOICE_DETAIL();
                });
            }
            // 병실별 보기에서 클릭(스탠바이 공통 처리)
            CUSTOM.EVENT.HTML.push(".measurementPatientInfo");
            $(`.measurementPatientInfo`).off("click").on('click', function(e){
                etc.stopBubbling(e);
                selectObj = $(this);
                selectObj.closest(`.sys_vital`).find(`.patientStatusForSetting`).show();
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
                    // CONST.DATA.TEST_ARRHYTHMIA = true;
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2301121114_A3C4", type: "red", redProcess: "", redType: "Non-sustain VT"});
                    //
                    // setTimeout(function() {
                    //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2210251044_7ATM", type: "red", redProcess: "", redType: "Non-sustain VT"});
                    // }, 4000);

                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "KR_HUMC_2209290830_321B", type: "red", redProcess: "", redType: "Non-sustain VT"});

                    // $(`#spo2Val_SEERS_2301121114_A3C4`).text(92);
                    // $(`#respVal_SEERS_2301121114_A3C4`).text(16);
                    // $(`#tempVal_SEERS_2301121114_A3C4`).text(36.5);
                    // let tempData = {
                    //     ews:  3,
                    //     resp: 14,
                    //     temp: 30,
                    //     spo2: 88,
                    //     hr: 10,
                    //     measurementCode: "SEERS_2301121114_A3C4"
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
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2301121114_A3C4", type: "blue_hr"});
                    // Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2301121114_A3C4", type: "blue_resp"});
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