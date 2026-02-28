"use strict";

const promise = async() => {

    const {CONST: WARD_CONST} = await import(`/js/custom/constant/ward.js${ver_string}`);
    const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
    const {CONST: DASHBOARD_CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/full-monitoring.js${ver_string}`);
    const {CONST: EMERGENCY_CONST} = await import(`/js/module/emergency/constant.js${ver_string}`);
    const model = await import(`/js/model/monitoring.js${ver_string}`);
    let tempTheme = custom.etc.getDashboardDesignTheme();
    let html = null;
    let checkUrl = document.location.origin;
    let checkSearch = document.location.search;
    if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkSearch.indexOf("wardCode") !== -1) {
        html = await import(`/template/${tempTheme}/content/full-monitoring-pvc-for-ward.js${ver_string}`);
    }
    else {
        html = await import(`/template/${tempTheme}/content/full-monitoring-pvc.js${ver_string}`);
    }
    const common_html = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const sub_html = await import(`/template/${GBL.DESIGN.THEME}/content/sub-manager.js${ver_string}`);
    const ignoreAuthAction = [];
    const etcInfo = {
        isHUMC: GBL.ACCOUNT.INFO.organizationCode === "KR_HUMC" ? true: false,
        bedFor4RoomCode: "11302",
        bedFor1LeftRoomCode: "11303",
        bedFor1RightRoomCode: "11304",
        sickBedDatas: null
    }
    let choiceDisplayCode = null;
    let choiceDashboardInfo = null;
    let choiceWardCode = null;
    let choiceSickRoom = null;
    let sickRoomList = [];
    let displayCount = 0;
    let measurements = {};
    // let choiceMeasurement = null;

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                if(typeof CUSTOM.MODULE['socket'] === "undefined" || CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                    GBL.MODULE.IS_LOADING['socket'] = Seers.Loader.moduleLoad("socket", "index");
                    GBL.MODULE.IS_LOADING['socket'].then(resolve(true));
                }
                else {
                    resolve(true);
                }
            }
            let options = {
                files: [
                    // `/js/util/d3/library/d3-6.7.0.js`,
                    `/js/util/d3/library/d3-5.1.16.js`,
                    `/js/util/d3/library/d3.selection-1.0.0.js`,
                    `/js/util/d3/custom/d3.js${ver_string}`,
                    `/js/util/socketD3/socketD3.js${ver_string}`,
                    // `https://cdnjs.cloudflare.com/ajax/libs/Chart.js/2.2.1/Chart.min.js`,
                    `/js/util/chartjs/custom/chartjs.js${ver_string}`,
                    `/js/util/fili/fili-2.0.3.js${ver_string}`,
                    // `/assets/css/theme/${tempTheme}/nurse.css${ver_string}`,
                    // `/assets/css/theme/${tempTheme}/dashboard.css${ver_string}`,
                    // `/assets/css/theme/${tempTheme}/dashboard_add.css${ver_string}`,
                    // `/js/custom/fakeTest/fake_unsubscribe2.js${ver_string}`,
                    // `/js/custom/fakeTest/fake_emergency.js${ver_string}`,

                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            if(tempTheme !== "khospital") {
                options.files.push(`/assets/css/theme/${tempTheme}/nurse.css${ver_string}`);
                options.files.push(`/assets/css/theme/${tempTheme}/dashboard.css${ver_string}`);
                options.files.push(`/assets/css/theme/${tempTheme}/dashboard_add.css${ver_string}`);
            }
            else {
                if(checkUrl.indexOf("ward") !== -1 || document.location.search.indexOf("wardCode") !== -1) {
                    options.files.push(`/assets/css/theme/console/nurse.css${ver_string}`);
                    options.files.push(`/assets/css/theme/console/dashboard.css${ver_string}`);
                    options.files.push(`/assets/css/theme/console/dashboard_add.css${ver_string}`);
                }
                else {
                    options.files.push(`/assets/css/theme/${tempTheme}/reset.css${ver_string}`);
                    options.files.push(`/assets/css/theme/${tempTheme}/style.css${ver_string}`);
                }
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
            loadingEnd = null;
            options = null;
            fileLoading = null;
        });
    }

    // const initEmergency = (function() {
    //     return () => {
    //         // 경보 초기값 설정
    //         let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
    //         // if(choiceMeasurement.measurementCode === "SK_2206181405_85D3") {
    //         //     console.log("measurementEmergency.red:::::::::::", measurementEmergency.red);
    //         //     console.log("$(`.patient_monitor_detail`).find(`.patient_info`)::::::::::", $(`.patient_monitor_detail`).find(`.patient_info`));
    //         //     console.log("choiceObj.find(`${selectorName.child}`).attr(\"data-emergency-red\")::::::::::", $(`.patient_monitor_detail`).find(`.patient_info`).attr("data-emergency-red"));
    //         // }
    //         if(measurementEmergency.red === true) {
    //             CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
    //             if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode] !== "undefined") {
    //                 CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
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
    //                     경보해제
    //                 `);
    //             }
    //             if(measurementEmergency.redProcess === "ing") {
    //                 $('.ecg_graph').addClass("active");
    //                 $('.emergencyProcess').addClass("btn_situ");
    //                 $('.emergencyProcess').html(`
    //                     상황해제
    //                 `);
    //             }
    //         }
    //         else {
    //             if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty("choiceMeasurement.measurementCode") === true) {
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
    //         choiceObj.removeClass("active");
    //         choiceObj.removeClass("yellow");
    //         choiceObj.removeClass("blue");
    //         if(measurementEmergency.red === true) {
    //             choiceObj.addClass("active");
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
    // })();

    // const setAddEventForEmergency = (function(selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramAction = null) {
    //     return (selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramAction = null) => {
    //         let choiceObj = null;
    //         let measurementCode = null;
    //         let action = null;
    //         CUSTOM.EVENT.HTML.push(`${selectorName.parent}`);
    //         $(`${selectorName.parent}`).off("change").change(function (e) {
    //             etc.stopBubbling(e);
    //             choiceObj = $(this);
    //             measurementCode = choiceObj.find(`${selectorName.child}`).attr("data-unique-id");
    //             action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION();
    //             if(paramAction !== null) {
    //                 action = "detail"
    //             }
    //             EMERGENCY_CONST.EVENT.SET_COMMON(choiceObj, selectorName);
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.red = true;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") !== "") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = false;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") !== "") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = true;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") !== "") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = true;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") !== "") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = true;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") !== "") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = true;
    //             // }
    //             // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue") === "yes") {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blue = true;
    //             // }
    //             // else {
    //             //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blue = true;
    //             // }
    //             if(action === "select") {
    //                 EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
    //                 // choiceObj.removeClass("active");
    //                 // choiceObj.removeClass("yellow");
    //                 // choiceObj.removeClass("blue");
    //                 // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
    //                 //     choiceObj.addClass("active");
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-redProcess") === "ing") {
    //                 //         choiceObj.find(`.counteract`).show();
    //                 //     }
    //                 // }
    //                 // else {
    //                 //     choiceObj.find(`.counteract`).hide();
    //                 // }
    //                 // choiceObj.find(".warning-hr").removeClass("sub_active");
    //                 // choiceObj.find(".warning-ews").removeClass("sub_active");
    //                 // choiceObj.find(".warning-temp").removeClass("sub_active");
    //                 // choiceObj.find(".warning-resp").removeClass("sub_active");
    //                 // choiceObj.find(".warning-spo2").removeClass("sub_active");
    //                 // choiceObj.find(".warning-hr").removeClass("sub_active_blue");
    //                 // choiceObj.find(".warning-ews").removeClass("sub_active_blue");
    //                 // choiceObj.find(".warning-temp").removeClass("sub_active_blue");
    //                 // choiceObj.find(".warning-resp").removeClass("sub_active_blue");
    //                 // choiceObj.find(".warning-spo2").removeClass("sub_active_blue");
    //                 // if(EMERGENCY_CONST.UTIL.IS_YELLOW(choiceObj, selectorName) === true) {
    //                 //     choiceObj.addClass("yellow");
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") === "yes") {
    //                 //         choiceObj.find(".warning-hr").addClass("sub_active");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") === "yes") {
    //                 //         choiceObj.find(".warning-resp").addClass("sub_active");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") === "yes") {
    //                 //         choiceObj.find(".warning-ews").addClass("sub_active");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") === "yes") {
    //                 //         choiceObj.find(".warning-temp").addClass("sub_active");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") === "yes") {
    //                 //         choiceObj.find(".warning-spo2").addClass("sub_active");
    //                 //     }
    //                 // }
    //                 // if(EMERGENCY_CONST.UTIL.IS_BLUE(choiceObj, selectorName) === true) {
    //                 //     choiceObj.addClass("blue");
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-hr") === "yes") {
    //                 //         choiceObj.find(".warning-hr").addClass("sub_active_blue");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-ews") === "yes") {
    //                 //         choiceObj.find(".warning-ews").addClass("sub_active_blue");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-resp") === "yes") {
    //                 //         choiceObj.find(".warning-resp").addClass("sub_active_blue");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-temp") === "yes") {
    //                 //         choiceObj.find(".warning-temp").addClass("sub_active_blue");
    //                 //     }
    //                 //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue-spo2") === "yes") {
    //                 //         choiceObj.find(".warning-spo2").addClass("sub_active_blue");
    //                 //     }
    //                 // }
    //             }
    //             else {
    //                 initEmergency();
    //             }
    //
    //             choiceObj = null;
    //             measurementCode = null;
    //             action = null;
    //         });
    //     }
    // })();

    // const _setUseDevice = async function() {
    //     // 각 사용되고 있는 디바이스에 따른 종류 색상 원래로 변경, 각 측정에 마지막 nbp값 처리
    //     const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/arteriotony.js${ver_string}`);
    //     $(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).each(function(index, item){
    //         if($(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== null && $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== undefined) {
    //             SOCKET_D3.DEVICE.deviceConnect($(item), $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device"));
    //         }
    //         let measurementCode = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-unique-id");
    //         if(measurementCode !== undefined && measurementCode !== null && measurementCode !== "") {
    //             let restult = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurementCode);
    //             if(restult.recordDateTime !== null) {
    //                 $(`#nbpVal_${measurementCode}`).html(`${restult.systolic}/${restult.diastolic}`);
    //             }
    //         }
    //     });
    // }
    // const _changeChoiceDetail = function(mode = "action") { //action, set_event
    //     const __setBaseInfo = function() {
    //         let cM = CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE;
    //         $(`#contentsByChoiceMeasurementInfo`).text(`${cM.name}.${cM.patientCode}(${cM.sickRoom}/ ${cM.sickBed})`);
    //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-unique-id`, cM.measurementCode);
    //         if(cM.emergencyInfo.red === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-red`, "yes");
    //         }
    //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-redProcess`, cM.emergencyInfo.redProcess);
    //         if(cM.emergencyInfo.yellowHr === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-hr`, "yes");
    //         }
    //         if(cM.emergencyInfo.yellowEws === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-ews`, "yes");
    //         }
    //         if(cM.emergencyInfo.yellowResp === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-resp`, "yes");
    //         }
    //         if(cM.emergencyInfo.yellowSpo2 === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-spo2`, "yes");
    //         }
    //         if(cM.emergencyInfo.yellowTemp === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-temp`, "yes");
    //         }
    //
    //         if(cM.emergencyInfo.blueHr === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-hr`, "yes");
    //         }
    //         if(cM.emergencyInfo.blueEws === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-ews`, "yes");
    //         }
    //         if(cM.emergencyInfo.blueResp === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-resp`, "yes");
    //         }
    //         if(cM.emergencyInfo.blueSpo2 === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-spo2`, "yes");
    //         }
    //         if(cM.emergencyInfo.blueTemp === true) {
    //             $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-temp`, "yes");
    //         }
    //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-use-device`, cM.useDeviceList);
    //
    //         $(`#hrMax_detail`).text(cM.measurementAlarmSetting.heartRateMax);
    //         $(`#hrMin_detail`).text(cM.measurementAlarmSetting.heartRateMin);
    //         $(`#hrVal_detail`).text(cM.measurementAlarmSetting.nowValue.hrVal);
    //
    //         $(`#spo2Min_detail`).text(cM.measurementAlarmSetting.spo2Min);
    //         $(`#spo2Val_detail`).text(cM.measurementAlarmSetting.nowValue.spo2Val);
    //
    //         $(`#respMax_detail`).text(cM.measurementAlarmSetting.respMax);
    //         $(`#respMin_detail`).text(cM.measurementAlarmSetting.respMin);
    //         $(`#respVal_detail`).text(cM.measurementAlarmSetting.nowValue.respVal);
    //
    //         $(`#tempMax_detail`).text(cM.measurementAlarmSetting.tempMax);
    //         $(`#tempMin_detail`).text(cM.measurementAlarmSetting.tempMin);
    //         $(`#tempVal_detail`).text(cM.measurementAlarmSetting.nowValue.tempVal);
    //     }
    //     const __runChangeForDashboardData = function() {
    //         // 현재 선택된 내용 표시
    //         $(`#contentsByDetail`).html(``);
    //         etc.setHtmlParsing($(`#contentsByDetail`), html.dataTableForDetailOnSmall, {});
    //         CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
    //         $('.buttonForChangeOriginal').off("click").on('click', function(e){
    //             etc.stopBubbling(e);
    //             __setInit();
    //             CONST.DATA.CHOICE.MEASUREMENT = null;
    //             CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = null;
    //             $(`#ECG_chart_view_detail`).hide();
    //             __runChangeForDashboardDataDesign();
    //         });
    //
    //
    //         _setUseDevice();
    //         if(choiceMeasurement !== null) {
    //             $(`#ECG_chart_view_detail`).show();
    //             $(`#contentsByDetail`).show();
    //             $(`.dashboardForChoice`).each(function(index, item) {
    //                 if($(item).attr(`data-unique-id`) === CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) {
    //                     $(item).show();
    //                     __setBaseInfo();
    //                     custom.etc.workerChart.run(CUSTOM.CHART.WORKER, SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "startChartForFocus", measurementCode: choiceMeasurement.measurementCode});
    //                 }
    //                 else {
    //                     $(item).hide();
    //                 }
    //             });
    //         }
    //         else {
    //             custom.etc.workerChart.run(CUSTOM.CHART.WORKER, SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartForFocus"});
    //             // web worker 에서 interval 데이타가 먼저 수신을 하기에,
    //             // 상세보기 숨김시에는 즉시 영역을 숨기고 처리한다.
    //             // 그래프 그릴때 영역이 있을 경우에만 처리되게 예외처리를 추가했다.
    //             $(`#contentsByDetail`).hide();
    //         }
    //         // 상세내용 관련 처리
    //     }
    //     const __runChangeForDashboardDataDesign = function() {
    //
    //         let response = {
    //             measurementInfoSimpleList: [],
    //             ward: null,
    //             sickRoom: null,
    //             sickBed: null,
    //             choiceDashboardInfo: choiceDashboardInfo,
    //             choiceDisplayCode: choiceDisplayCode,
    //             choiceSickRoom: choiceSickRoom,
    //             sickRoomList: sickRoomList
    //         };
    //         if(etcInfo.sickBedDatas !== null) {
    //             for(let i = 0; i < etcInfo.sickBedDatas.length; i++) {
    //                 let obj = {};
    //                 for(let key in CUSTOM.MEASUREMENT_INFO.list) {
    //                     if(etcInfo.sickBedDatas[i].sickBedCode == CUSTOM.MEASUREMENT_INFO.list[key].sickBedCode) {
    //                         CUSTOM.MEASUREMENT_INFO.list[key].measurementAlarmSetting.nowValue = {
    //                             hrVal: $(`#hrVal_${key}`).text(),
    //                             respVal: $(`#respVal_${key}`).text(),
    //                             tempVal: $(`#tempVal_${key}`).text(),
    //                             spo2Val: $(`#spo2Val_${key}`).text()
    //                         };
    //
    //                         obj = Array.deepCopy(CUSTOM.MEASUREMENT_INFO.list[key]);
    //                         // console.log("obj::::::::::::", obj);
    //                         break;
    //                     }
    //                 }
    //                 obj.baseBedInfo = Array.deepCopy(etcInfo.sickBedDatas[i]);
    //                 response.measurementInfoSimpleList.push(obj);
    //             }
    //         }
    //         let htmlObj = html.dataTableForSmall;
    //         $(`#wrap_content`).attr(`data-mode`, "small");
    //         if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE === null) {
    //             htmlObj = html.dataTable;
    //             $(`#wrap_content`).attr(`data-mode`, "big");
    //             $(`#wrap_content`).css(`min-height`, "min-height: calc(100vh)");
    //         }
    //         else {
    //             $(`#wrap_content`).css(`min-height`, "min-height: calc(100vh - 500px)");
    //         }
    //         $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).html(``);
    //         etc.setHtmlParsing($(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`), htmlObj, response);
    //         CUSTOM.CHART.CONFIG.INIT = false;
    //         for(let key in CUSTOM.MEASUREMENT_INFO.list) {
    //             for (let type in CUSTOM.CHART.CONFIG) {
    //                 if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
    //                     if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(key) === true) {
    //                         let minMax = CUSTOM.CHART.CONFIG[type].chartObject[key].d3.getMinMax();
    //                         SOCKET_D3.CHART.setInitD3Chart(key, type, "line", null, minMax);
    //                     }
    //                 }
    //             }
    //         }
    //         _runSetAddEventForDatas();
    //         __runChangeForDashboardData();
    //     }
    //     const __setInit = function() {
    //         for (let type in CUSTOM.CHART.CONFIG) {
    //             if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
    //                 if(CUSTOM.CHART.CONFIG[type].cloneDetailChartObject.hasOwnProperty(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode) === true) {
    //                     CUSTOM.CHART.CONFIG[type].cloneDetailChartObject = {};
    //                     $(`#${type}-Strip-Chart-Clone-Detail-${CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode}`).remove();
    //                 }
    //             }
    //         }
    //     }
    //
    //     if(mode === "action") {
    //         if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE !== null) {
    //             if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE.measurementCode === choiceMeasurement.measurementCode) {
    //                 return false;
    //             }
    //             $(`#ECG_chart_view_detail`).hide();
    //             custom.etc.workerChart.run(CUSTOM.CHART.WORKER, SOCKET_D3.CHART.getChartDataByIntervalD3, {processType: "endChartForFocus"});
    //             __setInit();
    //         }
    //         CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = choiceMeasurement;
    //
    //         if($(`#wrap_content`).attr(`data-mode`) === "big") {
    //             __runChangeForDashboardDataDesign();
    //         }
    //         else {
    //             __runChangeForDashboardData();
    //         }
    //     }
    //     // else if(mode === "set_event") {
    //     //     CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
    //     //     $('.buttonForChangeOriginal').off("click").on('click', function(e){
    //     //         etc.stopBubbling(e);
    //     //         __setInit();
    //     //         choiceMeasurement = null;
    //     //         CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = null;
    //     //         $(`#ECG_chart_view_detail`).hide();
    //     //         __runChangeForDashboardDataDesign();
    //     //     });
    //     // }
    // }

    // const _runSetAddEventForDatas = function() {
    //     let selectObj = null;
    //     let measurementCode = null;
    //     $('body').css({'overflow-x': 'hidden', 'overflow-y': 'hidden'});
    //
    //     // CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
    //     // $('.buttonForChangeOriginal').off("click").on('click', function(e){
    //     //     etc.stopBubbling(e);
    //     //     for(let key in CUSTOM.MEASUREMENT_INFO.list) {
    //     //         for (let type in CUSTOM.CHART.CONFIG) {
    //     //             if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
    //     //                 if(CUSTOM.CHART.CONFIG[type].cloneDetailChartObject.hasOwnProperty(choiceMeasurement.measurementCode) === true) {
    //     //                     CUSTOM.CHART.CONFIG[type].cloneDetailChartObject = {};
    //     //                     $(`#${type}-Strip-Chart-Clone-Detail-${choiceMeasurement.measurementCode}`).remove();
    //     //                 }
    //     //             }
    //     //         }
    //     //     }
    //     //     choiceMeasurement = null;
    //     //     CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE = null;
    //     //     $(`#ECG_chart_view_detail`).hide();
    //     //     _runChangeForDashboardDataDesign();
    //     // });
    //
    //     _setUseDevice();
    //     // // 각 사용되고 있는 디바이스에 따른 종류 색상 원래로 변경, 각 측정에 마지막 nbp값 처리
    //     // const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/arteriotony.js${ver_string}`);
    //     // $(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).each(function(index, item){
    //     //     if($(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== null && $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device") !== undefined) {
    //     //         SOCKET_D3.DEVICE.deviceConnect($(item), $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-use-device"));
    //     //     }
    //     //     let measurementCode = $(item).find(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD).attr("data-unique-id");
    //     //     if(measurementCode !== undefined && measurementCode !== null) {
    //     //         let restult = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurementCode);
    //     //         if(restult.recordDateTime !== null) {
    //     //             $(`#nbpVal_${measurementCode}`).html(`${restult.systolic}/${restult.diastolic}`);
    //     //         }
    //     //     }
    //     // });
    //
    //     // 병실 셀렉트 박스 클릭
    //     CUSTOM.EVENT.HTML.push("#buttonForSelectWardOnMonitoringRoom");
    //     $('#buttonForSelectWardOnMonitoringRoom').off("click").on('click', function(e){
    //         etc.stopBubbling(e);
    //         $(`#contentsForSelectWardOptionOnMonitoringRoom`).toggle();
    //         $(`.monitoring_select_box`).toggleClass("active");
    //     });
    //     CUSTOM.EVENT.HTML.push("#contentsForSelectWardOptionOnMonitoringRoom .optionItem");
    //     $('#contentsForSelectWardOptionOnMonitoringRoom .optionItem').off("click").on('click', function(e){
    //         etc.stopBubbling(e);
    //         let choiceObj = $(this);
    //         choiceSickRoom = sickRoomList[Number(choiceObj.attr("data-index"))];
    //         CONST.DATA.CHOICE.SICK_ROOM = choiceSickRoom;
    //         SelectMeasurementInfoList();
    //         $(`#contentsForSelectWardOptionOnMonitoringRoom`).toggle();
    //         $(`.monitoring_select_box`).toggleClass("active");
    //     });
    //
    //     // 측정중인 div 클릭
    //     CUSTOM.EVENT.HTML.push(".measurementIng");
    //     $('.measurementIng').off("click").on('click', function(e){
    //         etc.stopBubbling(e)
    //         selectObj = $(this);
    //         measurementCode = selectObj.attr("data-measurement-code");
    //         choiceMeasurement = measurements[measurementCode];
    //         _changeChoiceDetail();
    //
    //         // let modalId = "modalProcessForDashboardDetail";
    //         // let templateValue = {
    //         //     id: modalId,
    //         //     mainContents: "modalMainContents",
    //         //     measurement: choiceMeasurement,
    //         //     closeCallBackFunction: CONST.UTIL.DETAIL_POPUP_MODAL_CLOSE,
    //         //     closeCallBackFunctionParams: [choiceMeasurement]
    //         // }
    //         // let m = new modal(templateValue);
    //         // m.open(html.modalProcessForMeasurementDetail, templateValue, [
    //         //     {
    //         //         name: setAddEvent,
    //         //         params: ["detail"]
    //         //     }
    //         // ]);
    //         // templateValue = null;
    //     });
    //     // 측정중인 div 클릭
    //     // CUSTOM.EVENT.HTML.push(".select_room");
    //     // $('.select_room').off("change").on('change', function(e){
    //     //     console.log($(this).val());
    //     //     SelectRoomMeasurementInfoList($(this).val());
    //     // });
    //     // setAddEventForEmergency();
    //     CONST.EVENT.FOR_EMERGENCY();
    //
    //     // // 테스트 부정맥 발생
    //     // setTimeout(function() {
    //     //     $(`[data-unique-id="SEERS_2205131616_2D5A"]`).attr("data-emergency-red", "yes");
    //     //     $(`[data-unique-id="SEERS_2205131616_2D5A"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
    //     //     $(`[data-unique-id="SEERS_2205131616_2D5A"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD).trigger("change");
    //     // }, 1000);
    //
    //     // setTimeout(function() {
    //     //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "KR_HUMC_2209211035_L4LB", type: "red", redProcess: "", redType: "Non-sustain VT"});
    //     // }, 3000);
    //     // //
    //     // setTimeout(function() {
    //     //     let tempData = {
    //     //         ews:  3,
    //     //         resp: 9,
    //     //         temp: 44,
    //     //         spo2: 32,
    //     //         hr: 70,
    //     //         measurementCode: "KR_HUMC_2209210944_0R06"
    //     //     }
    //     //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
    //     //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
    //     //     }
    //     // }, 3000);
    //     //
    //     // setTimeout(function() {
    //     //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_hr"});
    //     // }, 7000);
    //     //
    //     // setTimeout(function() {
    //     //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_off_hr"});
    //     // }, 9000);
    //     //
    //     // setTimeout(function() {
    //     //     let tempData = {
    //     //         ews:  2,
    //     //         resp: 23,
    //     //         temp: 36.5,
    //     //         spo2: 96,
    //     //         hr: 99,
    //     //         measurementCode: "SEERS_2208251102_0236"
    //     //     }
    //     //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
    //     //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
    //     //     }
    //     // }, 11000);
    // }


    const setAddEvent = async function(contentName = null, response = null) {
        let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION();
        let selectObj = null;
        let measurementCode = null;
        if(action === "select" || action === undefined) {
            if(contentName === null) {

            }

            else if(contentName === "datas") {
                // _runSetAddEventForDatas();

                // 병실 셀렉트 박스 클릭
                CUSTOM.EVENT.HTML.push("#buttonForSelectWardOnMonitoringRoom");
                $('#buttonForSelectWardOnMonitoringRoom').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    $(`#contentsForSelectWardOptionOnMonitoringRoom`).toggle();
                    $(`.monitoring_select_box`).toggleClass("active");
                });
                CUSTOM.EVENT.HTML.push("#contentsForSelectWardOptionOnMonitoringRoom .optionItem");
                $('#contentsForSelectWardOptionOnMonitoringRoom .optionItem').off("click").on('click', function(e){
                    etc.stopBubbling(e);
                    let choiceObj = $(this);
                    choiceSickRoom = sickRoomList[Number(choiceObj.attr("data-index"))];
                    CONST.DATA.CHOICE.SICK_ROOM = choiceSickRoom;
                    SelectMeasurementInfoList();
                    $(`#contentsForSelectWardOptionOnMonitoringRoom`).toggle();
                    $(`.monitoring_select_box`).toggleClass("active");
                });

                CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS(tempTheme);

                // 병실 순서 변경
                $(`#contentsByMeasurementList`).sortable({
                    items: "> div:not(.ui-state-disabled)",
                    cancel: ".ui-state-disabled",
                });
                $(`#contentsByMeasurementList`).disableSelection();
            }

            // else if(contentName === "detail") {
            //     CONST.UTIL.SET_ADD_EVENT(choiceMeasurement);
            //     // setAddEventForEmergency({parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, "detail");
            //     CONST.EVENT.FOR_EMERGENCY({parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT_FOR_DASHBOARD, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, "detail", choiceMeasurement);
            //     // initEmergency();
            //     setTimeout(function() {
            //         CONST.EVENT.INIT_EMERGENCY(choiceMeasurement);
            //     }, 500);
            //
            //     // 경보해제 관련 설정
            //     CONST.EVENT.EMERGENCY_PROCESS(choiceMeasurement);
            //     // CUSTOM.EVENT.HTML.push(".emergencyProcess");
            //     // $(`.emergencyProcess`).css("cursor","pointer");
            //     // $(`.emergencyProcess`).off("click").click(function (e) {
            //     //     etc.stopBubbling(e);
            //     //     let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
            //     //     if(measurementEmergency.red === true) {
            //     //         $('.emergencyProcess').removeClass("btn_clear");
            //     //         $('.emergencyProcess').removeClass("btn_situ");
            //     //         $('.emergencyProcess').removeClass("btn_response");
            //     //         $('.ecg_graph').removeClass("active");
            //     //         if(measurementEmergency.redProcess === null || measurementEmergency.redProcess === "") {
            //     //             $('.ecg_graph').addClass("active");
            //     //             $('.emergencyProcess').addClass("btn_clear");
            //     //             $('.emergencyProcess').html(`
            //     //                 경보해제
            //     //             `);
            //     //             let header = {
            //     //                 "Content-Type": "application/json;charset=UTF-8",
            //     //                 'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            //     //                 'SX-Client-IP': null,
            //     //                 'SX-API-ROUTE': choiceMeasurement.apiRoute,
            //     //             }
            //     //             let passingParams = {
            //     //                 measurementCode: choiceMeasurement.measurementCode,
            //     //                 respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING,
            //     //                 dateTime: Date.getNow()
            //     //             }
            //     //             let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
            //     //
            //     //             // delete passingParams['respondingStatus'];
            //     //             // passingParams = {
            //     //             //     measurementCode: choiceMeasurement.measurementCode,
            //     //             //     alarmStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.NONE,
            //     //             //     dateTime: Date.getNow()
            //     //             // }
            //     //             // let response1 = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM_STATUS, passingParams, null, null, header);
            //     //             if(response.result === true) {
            //     //                 modal.globalClose("modalProcess");
            //     //                 $(`#div${choiceMeasurement.measurementCode}`).find(`.counteract`).show();
            //     //                 measurementEmergency.red = true;
            //     //                 measurementEmergency.redProcess = "ing";
            //     //             }
            //     //         }
            //     //         else if(measurementEmergency.redProcess === "ing") {
            //     //             $('.ecg_graph').addClass("active");
            //     //             $('.emergencyProcess').addClass("btn_situ");
            //     //             $('.emergencyProcess').html(`
            //     //                 상황해제
            //     //             `);
            //     //             let header = {
            //     //                 "Content-Type": "application/json;charset=UTF-8",
            //     //                 'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            //     //                 'SX-Client-IP': null,
            //     //                 'SX-API-ROUTE': choiceMeasurement.apiRoute,
            //     //             }
            //     //             let passingParams = {
            //     //                 measurementCode: choiceMeasurement.measurementCode,
            //     //                 respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.END
            //     //             }
            //     //             let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);
            //     //             // passingParams = {
            //     //             //     measurementCode: choiceMeasurement.measurementCode,
            //     //             //     alarmStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING,
            //     //             //     dateTime: Date.getNow()
            //     //             // }
            //     //             // let response1 = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_ALARM_STATUS, passingParams, null, null, header);
            //     //             if(response.result === true) {
            //     //                 measurementEmergency.redProcess = "";
            //     //                 measurementEmergency.red = false;
            //     //                 modal.globalClose("modalProcess");
            //     //                 $(`#div${choiceMeasurement.measurementCode}`).find(`.counteract`).hide();
            //     //                 $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).attr("data-emergency-red", "off");
            //     //                 $(`[data-unique-id="${choiceMeasurement.measurementCode}"]`).closest(CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT).trigger("change");
            //     //             }
            //     //         }
            //     //     }
            //     //     measurementEmergency = null;
            //     // });
            //
            //
            //
            //     // // 최초 메뉴
            //     // subProcessVital();
            //     //
            //     // CUSTOM.EVENT.HTML.push(".tab-link");
            //     // $(".tab-link").off("click").click(function (e) {
            //     //     e.preventDefault();
            //     //     let buttonObj = $(this);
            //     //
            //     //     $(".tab-link").each(function(index, item){
            //     //         let choiceObj = $(item);
            //     //         choiceObj.removeClass("current");
            //     //         if(choiceObj.data("tab") === buttonObj.data("tab")) {
            //     //             choiceObj.addClass("current");
            //     //             if(buttonObj.data("tab") === "tab-1") {
            //     //                 subProcessVital();
            //     //             }
            //     //             else if(buttonObj.data("tab") === "tab-2") {
            //     //                 subProcessTabular();
            //     //             }
            //     //             else if(buttonObj.data("tab") === "tab-3") {
            //     //                 subProcessGraphical();
            //     //             }
            //     //             else if(buttonObj.data("tab") === "tab-4") {
            //     //                 subProcessEvent();
            //     //             }
            //     //         }
            //     //     });
            //     //
            //     //     $(".tab-content").each(function(index, item){
            //     //         let choiceObj = $(item);
            //     //         choiceObj.removeClass("current");
            //     //         if(choiceObj.attr("id") === buttonObj.data("tab")) {
            //     //             choiceObj.addClass("current");
            //     //             if(choiceObj.html() === "") {
            //     //
            //     //             }
            //     //         }
            //     //     });
            //     // });
            // }
        }
        action = null;
        selectObj = null;
        measurementCode = null;
    };
    // const subProcessVital = async function() {
    //     const temp = await import(`/js/controller/monitoring/vital.js${ver_string}`);
    //     let subControllerVital = await temp.promise();
    //     subControllerVital.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.ONE, "indexForDashboard");
    // }
    // const subProcessTabular = async function() {
    //     const temp = await import(`/js/controller/monitoring/tabular.js${ver_string}`);
    //     let subControllerTabular = await temp.promise();
    //     subControllerTabular.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.TWO);
    // }
    // const subProcessGraphical = async function() {
    //     const temp = await import(`/js/controller/monitoring/graphical.js${ver_string}`);
    //     let subControllerGraphical = await temp.promise();
    //     subControllerGraphical.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.THREE);
    // }
    // const subProcessEvent = async function() {
    //     const temp = await import(`/js/controller/monitoring/event.js${ver_string}`);
    //     let subControllerEvent = await temp.promise();
    //     subControllerEvent.index(choiceMeasurement, MONITORING_CONST.TAB_NAME.FOUR);
    // }
    // const detailPopupModalClose = function() {
    //     let type = "ECG";
    //     if(typeof CUSTOM.CHART.CONFIG[type].cloneChartObject[choiceMeasurement.measurementCode] !== "undefined") {
    //         delete CUSTOM.CHART.CONFIG[type].cloneChartObject[choiceMeasurement.measurementCode];
    //     }
    // }

    const select = function(params = null) {
        // const _refresh = function() {
        //     const checkTime = Date.getNow("mm:ss");
        //     if(checkTime.indexOf("00:00") !== -1) {
        //         location.reload();
        //     }
        //     setTimeout(_refresh, 1000);
        // }
        // setTimeout(_refresh, 1000);
        // let outer = (function (){
        //     let a = 1;
        //     let inner = function(){
        //         return ++a;
        //     }
        //     return inner;
        // })();
        // console.log(outer())
        // console.log(outer())
        // outer = null;
        if(params.hasOwnProperty("displayCode") === true) {
            choiceDisplayCode = params.displayCode;
            displayCount = params.displayCount;
            CONST.DATA.CHOICE.DISPLAY_CODE = params.displayCode;
        }
        else if(params.hasOwnProperty("wardCode") === true) {
            choiceWardCode = params.wardCode;
        }
        let runConnectStream = function() {
            if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                setTimeout(function() {
                    runConnectStream()
                }, 100);
            }
            else {
                runProcess();
            }
        }

        let runProcess = function() {
            custom.preprocess.parentClassChange(CONST.PARENT_CLASS["index".toUpperCase()]);
            let parsingValue = {
                'dataInfo': JSON.stringify(CONST.DATA.INFO.index),
                'dataContentName': CONST.DATA.CONTENT_NAME.index,
                'CONST': CONST,
                'CUSTOM_DEVICE': CUSTOM.DEVICE,
                'DEVICE_TYPE': CUSTOM.DEVICE.TYPE.CODE,
                'ARRHYTHMIA_WARNING_TYPE': CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE,
                'subMenu': etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), sub_html.subMenu, {}, false),
            };
            $(`${GBL.DESIGN.MAIN_DIV_NAME}`).html('');
            etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.select, parsingValue);
            GBL.DESIGN.SELECT_MENU("measurement", {selector: "#subMenu > div"});
            setAddEvent();
            SelectMeasurementInfoList(CONST.DATA.INFO.index);
            parsingValue = null;
        }
        runConnectStream();

        // if(GBL.SESSION_RENEW.IS_USE === true) {
        //     if(GBL.SESSION_RENEW.INTERVAL.START === false) {
        //         setTimeout(custom.sessionRenew, GBL.SESSION_RENEW.INTERVAL.TERM);
        //     }
        // }
    }

    const SelectMeasurementInfoList = async function(data = CONST.DATA.INFO.index, index) {

        // 연결된 구독 해제
        for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
            if(key !== "event") {
                SOCKET_D3.CHART.setDataUnsubscribeForUnit(key);
            }
        }

        // let choiceDashboardInfo = null;
        let choiceWardRoomInfo = null;
        let searchSickBedList = [];
        let sickBedDatas = null;
        // 대시보드 정보 조회
        // if(choiceDisplayCode == "SK_DISPLAY_61D5"){
        //     choiceDashboardInfo = await DASHBOARD_CONST.UTIL.TEST_SYNC_GET_DISPLAY_INFO(choiceDisplayCode, true);
        //
        // }else{
        //     choiceDashboardInfo = await DASHBOARD_CONST.UTIL.SYNC_GET_DISPLAY_INFO(choiceDisplayCode, true);
        //     choiceDashboardInfo['displayCount'] = displayCount;
        // }
        if(choiceDisplayCode !== null) {
            choiceDashboardInfo = await DASHBOARD_CONST.UTIL.SYNC_GET_DISPLAY_INFO(choiceDisplayCode, true, 1);
            choiceDashboardInfo['displayCount'] = displayCount;
            sickBedDatas = choiceDashboardInfo.sickBedDatas;
            if(tempTheme !== GBL.DESIGN.THEME) {
                sickBedDatas = [];
                for(let i = 0; i < 10; i++) {
                    if(choiceDashboardInfo.sickBedDatas[i] !== undefined) {
                        sickBedDatas.push(choiceDashboardInfo.sickBedDatas[i]);
                    }
                }
            }
            CONST.DATA.SICK_BED_DATAS = sickBedDatas;
            CONST.DATA.CHOICE.DASH_BOARD_INFO = choiceDashboardInfo;
        }
        else if(choiceWardCode !== null) {
            if(choiceSickRoom === null) {
                sickRoomList = WARD_CONST.UTIL.SYNC_GET_ROOM_LIST(choiceWardCode, false, "list");
                choiceSickRoom = sickRoomList[0];
                CONST.DATA.CHOICE.SICK_ROOM = choiceSickRoom;
            }
            sickBedDatas = WARD_CONST.UTIL.SYNC_GET_BED_LIST(choiceSickRoom.sickRoomCode, "list", false);
            if(etcInfo.isHUMC === true) {
                // 병원에서 원하는 배치 순서로 처리
                if(sickBedDatas.length === 6) {
                    let _t = Array.deepCopy(sickBedDatas);
                    sickBedDatas = [_t[2], _t[3], _t[1], _t[4], _t[0], _t[5]];
                }
                else if(sickBedDatas.length === 4) {
                    if(choiceSickRoom.sickRoomCode === etcInfo.bedFor4RoomCode) {
                        let leftSickBedDatas = WARD_CONST.UTIL.SYNC_GET_BED_LIST(etcInfo.bedFor1LeftRoomCode, "list", false);
                        let rightSickBedDatas = WARD_CONST.UTIL.SYNC_GET_BED_LIST(etcInfo.bedFor1RightRoomCode, "list", false);
                        let _t = Array.deepCopy(sickBedDatas);
                        sickBedDatas = [_t[1], _t[2], _t[0], _t[3], leftSickBedDatas[0], rightSickBedDatas[0]];
                    }
                }
            }
        }
        if(sickBedDatas !== null) {
            for(let key in sickBedDatas) {
                searchSickBedList.push(sickBedDatas[key].sickBedCode);
            }
        }

        // 호출 데이타 조회
        etcInfo.sickBedDatas = sickBedDatas;
        let passingAddParams = {
            html: html[data.template],
            searching: common_html.searching,
            not_found_html: common_html.not_found,
            divDataContentName: data.contentName,
            constant: null,
            baseParameter: data,
            endCallback: setAddEvent,
            pagingCallback: SelectMeasurementInfoList,
            choiceDashboardInfo: choiceDashboardInfo,
            choiceDisplayCode: choiceDisplayCode,
            choiceSickRoom: choiceSickRoom,
            measurements: measurements,
            sickBedDatas: sickBedDatas,
            sickRoomList: sickRoomList
        };
        let delayTime = 0;
        if(data !== null) {
            if(data.callback.delay != "") {
                delayTime = data.callback.delay;
            }
        }

        // 파라미터 검사
        let formData = etc.formParser("searchForm");
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            search: formData.search,
            wardCode: formData.wardCode,
            sickRoomCode: formData.sickRoomCode,
            measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            patientStatusList: null,
            sickBedCodeList: searchSickBedList,
            includeAlarmSetting: true,
            includeDeviceStatus: true,
            measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
            includeLastBioData: true
        }

        setTimeout(function() {
            custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_LIST, passingParams, model.successSelectMeasurementInfoListForDisplay, passingAddParams);
        }, delayTime);

        searchSickBedList = null;
    }

    // const SelectRoomMeasurementInfoList = async function( roomId = null , data = CONST.DATA.INFO.index) {
    //
    //     // 연결된 구독 해제
    //     for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
    //         if(key !== "event") {
    //             SOCKET_D3.CHART.setDataUnsubscribeForUnit(key);
    //         }
    //     }
    //
    //     // 대시보드 정보 조회
    //     if(roomId != null){
    //         // 호출 데이타 조회
    //         let passingAddParams = {
    //             html: html[data.template],
    //             searching: common_html.searching,
    //             not_found_html: common_html.not_found,
    //             divDataContentName: data.contentName,
    //             constant: null,
    //             baseParameter: data,
    //             endCallback: setAddEvent,
    //             pagingCallback: SelectMeasurementInfoList,
    //             choiceDashboardInfo: null,
    //             measurements: measurements,
    //             roomId: roomId
    //         };
    //         let delayTime = 0;
    //         if(data !== null) {
    //             if(data.callback.delay != "") {
    //                 delayTime = data.callback.delay;
    //             }
    //         }
    //
    //         let passingParams = {
    //             requester: GBL.ACCOUNT.INFO.userCode,
    //             measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
    //             patientStatusList: null,
    //             includeAlarmSetting: true,
    //             measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
    //             sickRoomCode : roomId
    //         }
    //         setTimeout(function() {
    //             custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_LIST, passingParams, model.successSelectRoomMeasurementInfoListForDisplay, passingAddParams);
    //         }, delayTime);
    //     }
    //
    //
    // }

    return {
        ignoreAuthAction: ignoreAuthAction,
        SelectMeasurementInfoList: SelectMeasurementInfoList,
        select: select,
        pre: pre
    };
};

export { promise }