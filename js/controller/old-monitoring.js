"use strict";

const promise = async() => {

    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/old-measurement.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/old-monitoring.js${ver_string}`);
    const {CONST: FULL_MONITORING_CONST} = await import(`/js/custom/constant/old-full-monitoring.js${ver_string}`);
    const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
    const {CONST: EMERGENCY_CONST} = await import(`/js/module/emergency/constant.js${ver_string}`);
    const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
    const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
    SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
    const model = await import(`/js/model/monitoring.js${ver_string}`);
    // let html = null;
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring-pvc.js${ver_string}`);
    const vital_html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/vital-pvc.js${ver_string}`);
    const common_html = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const sub_html = await import(`/template/${GBL.DESIGN.THEME}/content/sub-manager.js${ver_string}`);
    const ignoreAuthAction = [];
    let measurementInfo = null;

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
                    `/assets/css/theme/${GBL.DESIGN.THEME}/nurse.css${ver_string}`,

                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                    // `/js/custom/fakeTest/fake_emergency.js${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }


    const emergencyButtonToggle = function(type = "none") {
        if(type === "none") {
            $('.emergencyProcess').hide();
            $(`#isMeasurementDetailLoading`).css("height", "100%");
        }
        else if(type === "show") {
            $('.emergencyProcess').show();
            $(`#isMeasurementDetailLoading`).css("height", "630px");
        }
    }
    const initEmergency = function() {
        // 경보 초기값 설정
        let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[measurementInfo.measurementCode].emergencyInfo;
        $('.emergencyProcess').removeClass("btn_alarm_red");
        $('.emergencyProcess').removeClass("btn_alarm");
        $('.emergencyProcess').removeClass("circum");
        $('.ecg-chart-parent').find(".ecg").removeClass("active");
        if(measurementEmergency.red === true) {
            if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty(measurementInfo.measurementCode) === true) {
                // CUSTOM.CHART.CONFIG['ECG'].chartObject[measurementInfo.measurementCode].stroke_color = "#ffffff";
                // if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[measurementInfo.measurementCode] !== "undefined") {
                //     CUSTOM.CHART.CONFIG['ECG'].cloneChartObject[measurementInfo.measurementCode].stroke_color = "#ffffff";
                // }
                custom.etc.setChangeEcgChartColor(measurementInfo);
            }

            if(measurementEmergency.redProcess === null || measurementEmergency.redProcess === "") {
                $('.ecg-chart-parent').find(".ecg").addClass("active");
                $('.emergencyProcess').addClass("btn_alarm_red");
                $('.emergencyProcess').html(`
                    경보해제
                `);
            }
            if(measurementEmergency.redProcess === "ing") {
                $('.ecg-chart-parent').find(".ecg").addClass("active");
                $('.emergencyProcess').addClass("circum");
                $('.emergencyProcess').html(`
                    상황해제<br>
                    <span>환자 대응을 마치고 상황을 종료합니다.</span>
                `);
            }
            // $('.emergencyProcess').show();
            // $(`#isMeasurementDetailLoading`).css("height", "630px");
            emergencyButtonToggle("show");

            $(`#div${measurementInfo.measurementCode}`).find(`emergency_red_info`).find(`p`);
            $(`#div${measurementInfo.measurementCode}`).find(`.emergency_red_info`).find("p").html(CUSTOM.MEASUREMENT_INFO.list[measurementInfo.measurementCode].emergencyInfo.redType);
            $(`#div${measurementInfo.measurementCode}`).find(`.emergency_red_info`).show();
        }
        else {
            // $('.emergencyProcess').hide();
            // $(`#isMeasurementDetailLoading`).css("height", "100%");
            // if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty(measurementInfo.measurementCode) === true) {
            //     CUSTOM.CHART.CONFIG['ECG'].chartObject[measurementInfo.measurementCode].stroke_color = "#74DF00";
            //     if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurementInfo.measurementCode] !== "undefined") {
            //         CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[measurementInfo.measurementCode].stroke_color = "#74DF00";
            //     }
            // }
            emergencyButtonToggle("none");
        }
        let selectorName = {
            parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT,
            child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
        }
        let choiceObj = $(`${selectorName.parent}`);
        EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);


        // choiceObj.removeClass("active");
        // choiceObj.removeClass("yellow");
        // choiceObj.removeClass("blue");
        // if(measurementEmergency.red === true) {
        //     choiceObj.addClass("active");
        //     choiceObj.find(`.emergency_red_info`).find("p").html(measurementEmergency.redType);
        //     choiceObj.find('.emergency_red_info').show();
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
        // if(EMERGENCY_CONST.UTIL.IS_BLUE(choiceObj, selectorName) === true) {
        //     if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") !== "yes" && EMERGENCY_CONST.UTIL.IS_YELLOW(choiceObj, selectorName) !== true) {
        //         choiceObj.addClass("active");
        //         choiceObj.addClass("yellow");
        //         choiceObj.addClass("blue");
        //     }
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
        // $('.emergencyProcess').show();
    }
    const setAddEventForEmergency = function(selectorName = {parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT, child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD}, paramsAction = null) {
        CUSTOM.EVENT.HTML.push(`${selectorName.parent}`);
        $(`${selectorName.parent}`).off("change").change(function (e) {
            e.preventDefault();
            e.stopPropagation();
            let choiceObj = $(this);
            // let measurementCode = choiceObj.find(`${selectorName.child}`).attr("data-unique-id");
            let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION();
            if(paramsAction !== null) {
                action = paramsAction;
            }
            EMERGENCY_CONST.EVENT.SET_COMMON(choiceObj, selectorName);
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-red") === "yes") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.red = true;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-hr") !== "") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowHr = false;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-ews") !== "") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowEws = true;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-resp") !== "") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowResp = true;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-temp") !== "") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowTemp = true;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-yellow-spo2") !== "") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.yellowSpo2 = true;
            // }
            // if(choiceObj.find(`${selectorName.child}`).attr("data-emergency-blue") === "yes") {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blue = true;
            // }
            // else {
            //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo.blue = true;
            // }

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
    }
    const setAddEvent = async function(contentName = null, response = null) {
        let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION();
        if(action === "index" || action === undefined) {
            if(contentName === null) {

            }

            else if(contentName === "datas") {
                FULL_MONITORING_CONST.UTIL.SET_USE_DEVICE();

                // 틍록 버튼 클릭
                CUSTOM.EVENT.HTML.push(".measurementNoData");
                $(".measurementNoData").off("click").click(function (e) {
                    e.preventDefault();
                    MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ADD(this, html.modalProcessForMeasurement)
                });

                // 완료 버튼 클릭
                CUSTOM.EVENT.HTML.push(".buttonForMeasurementEnd");
                $(".buttonForMeasurementEnd").off("click").click(function (e) {
                    e.preventDefault();
                    MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_END(this, model.successProcess);
                });

                // 경보설정을 위해
                setAddEventForEmergency();
            }
        }
        else if(action === "view") {
            // 하위 vital에서 한번 더 호출 한다.(여기서는 표시할게 없어, 주석처리를 해도 된다.)
            FULL_MONITORING_CONST.UTIL.SET_USE_DEVICE();

            // 경보설정을 위해
            setAddEventForEmergency();

            // 경보해제 관련 설정
            CUSTOM.EVENT.HTML.push(".emergencyProcess");
            $(`.emergencyProcess`).off("click").click(function (e) {
                e.preventDefault();
                e.stopPropagation();
                let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[measurementInfo.measurementCode].emergencyInfo;
                if(measurementEmergency.red === true) {
                    $('.emergencyProcess').removeClass("btn_alarm_red");
                    $('.emergencyProcess').removeClass("btn_alarm");
                    $('.emergencyProcess').removeClass("circum");
                    $('.ecg-chart-parent').find(".ecg").removeClass("active");
                    if(measurementEmergency.redProcess === null || measurementEmergency.redProcess === "") {
                        let header = {
                            "Content-Type": "application/json;charset=UTF-8",
                            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                            'SX-Client-IP': null,
                            'SX-API-ROUTE': measurementInfo.apiRoute,
                        }
                        let passingParams = {
                            measurementCode: measurementInfo.measurementCode,
                            respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.ING,
                            dateTime: Date.getNow()
                        }
                        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);

                        if(response.result === true) {
                            $('.ecg-chart-parent').find(".ecg").addClass("active");
                            $('.emergencyProcess').addClass("circum");
                            $('.emergencyProcess').html(`
                                상황해제<br>
                                <span>환자 대응을 마치고 상황을 종료합니다.</span>
                            `);
                            measurementEmergency.redProcess = "ing";
                        }
                    }
                    else if(measurementEmergency.redProcess === "ing") {
                        let header = {
                            "Content-Type": "application/json;charset=UTF-8",
                            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                            'SX-Client-IP': null,
                            'SX-API-ROUTE': measurementInfo.apiRoute,
                        }
                        let passingParams = {
                            measurementCode: measurementInfo.measurementCode,
                            respondingStatus: CUSTOM.MEASUREMENT.RESPOND.CODE.END,
                            dateTime: Date.getNow()
                        }
                        let response = custom.request.api(GBL.API.URL.MEASUREMENT.UPDATE_MEASUREMENT_RESPOND, passingParams, null, null, header);

                        if(response.result === true) {
                            $('.emergencyProcess').addClass("btn_alarm");
                            $('.emergencyProcess').html(`
                                경보해제
                            `);
                            measurementEmergency.redProcess = "";
                            $(`[data-unique-id="${measurementInfo.measurementCode}"]`).attr("data-emergency-red", "");
                            emergencyButtonToggle("none");
                        }
                    }
                }
            });

            FULL_MONITORING_CONST.UTIL.SET_ADD_EVENT(measurementInfo);

            // 글로벌 설정
            CUSTOM.EVENT.HTML.push(".btn.bl.btn_set");
            $(`.btn.bl.btn_set`).off("click").click(function (e) {
                e.preventDefault();
                let selectObj = $(this);
                if(selectObj.data("type") !== "") {
                    MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD(selectObj, vital_html.modalProcessForMeasurementAlarm, measurementInfo);
                }
            });

            // 이벤트 등록
            CUSTOM.EVENT.HTML.push(".btn.bl.btn_re");
            $(`.btn.bl.btn_re`).off("click").click(function (e) {
                e.preventDefault();
                let type = "ECG";
                if(CUSTOM.CHART.CONFIG[type].data.receiveOrigin.hasOwnProperty(measurementInfo.measurementCode) === true) {
                    if(CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementInfo.measurementCode].length > 0) {
                        let passingParams = {
                            requestUserCode: GBL.ACCOUNT.INFO.userCode,
                            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                            measurementCode: measurementInfo.measurementCode,
                            eventType: CUSTOM.BIO_SIGNAL.EVENT_TYPE.MANUAL,
                            minValue: measurementInfo.measurementAlarmSetting.heartRateMin,
                            maxValue: measurementInfo.measurementAlarmSetting.heartRateMax,
                            value: Number($(`#hrVal_${measurementInfo.measurementCode}`).text()),
                            priority: 0,
                            eventDateTime: Date.getNow(),
                            ecgJsonInclude: 1,
                            ecgJson: CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementInfo.measurementCode]
                        }
                        let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.INSERT_EVENT_INFO, passingParams);
                        if(response.result === true) {
                            alert("정상적으로 저장 됐습니다!");
                        }
                    }
                }
            });
        }
    }

    const preProcess = async function(measurementCode = null, type = null) {
        // 연결된 구독 해제
        for(let key in CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE) {
            if(key !== "event") {
                SOCKET_D3.CHART.setDataUnsubscribeForUnit(key);
            }
        }

        let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION();
        custom.preprocess.headerInfoChange(CONST.DATA.HEADER.MESSAGE.TITLE, CONST.DATA.HEADER.MESSAGE.INFO);
        custom.preprocess.parentClassChange(CONST.PARENT_CLASS[action.toUpperCase()]);

        if(action === "view") {
            // 해당 측정 상세정보 로딩을 했는지 확인
            let isLoading = $('#isMeasurementDetailLoading').data('isLoading');
            if(typeof isLoading === "undefined" || isLoading === false) {
                if(measurementCode !== null) {
                    const {CONST: ARTERIOTONY_CONST} = await import(`/js/custom/constant/arteriotony.js${ver_string}`);
                    let temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT(measurementCode);
                    if (temp.result === true) {
                        if (temp.measurementInfo !== null) {
                            measurementInfo = temp.measurementInfo;
                            measurementInfo.lastBloodPressure = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_ARTERIOTONY(measurementCode);
                            measurementInfo.lastSpo2 = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_SP02(measurementCode);
                            measurementInfo.lastTemperature = ARTERIOTONY_CONST.UTIL.SYNC_LATEST_TEMP(measurementCode);
                            let resultGlobal = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurementCode);
                            measurementInfo = MEASUREMENT_CONST.UTIL.GET_DEFAULT_MEASUREMENT_INFO(measurementInfo);
                            temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurementCode);
                            measurementInfo.global = resultGlobal.globalVariableSetting;
                            CUSTOM.MEASUREMENT_INFO.list[measurementInfo.measurementCode] = measurementInfo;
                        }
                    }
                    if(measurementInfo === null) {
                        return;
                    }
                    // let temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT(measurementCode);
                    // temp.measurementInfo.useDeviceList = MEASUREMENT_CONST.UTIL.GET_USE_DEVICE(temp.measurementInfo.deviceInfoList);
                    // measurementInfo = temp.measurementInfo;
                    // measurementInfo.genderForParsing = MEASUREMENT_CONST.GENDER.STRING[measurementInfo.gender];
                    // // temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_ALARM(measurementCode);
                    // // measurementInfo.alarm = temp.measurementAlarmSetting;
                    // temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_GLOBAL(measurementCode);
                    // measurementInfo.global = temp.globalVariableSetting;
                    // if(CUSTOM.MEASUREMENT_INFO.list.hasOwnProperty(measurementCode) === false) {
                    //     CUSTOM.MEASUREMENT_INFO.list[measurementCode] = Array.deepCopy(measurementInfo);
                    //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].emergencyInfo = {
                    //         red: measurementInfo.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? true : false,
                    //         yellow: false,
                    //         yellowHr: false,
                    //         yellowEws: false,
                    //         yellowTemp: false,
                    //         yellowSpo2: false,
                    //         yellowResp: false,
                    //         blue: false,
                    //         redProcess: measurementInfo.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? "ing" : null, // "null(경보발생) / ing(대응중) / end(해제)"
                    //         redType: null
                    //     }
                    //     CUSTOM.MEASUREMENT_INFO.list[measurementCode].measurementAlarmSetting.nowValue = {
                    //         hrVal: `-`,
                    //         respVal: `-`,
                    //         tempVal: `-`,
                    //         spo2Val: `-`,
                    //         ewsVal: `-`,
                    //         pvcVal: `-`,
                    //         nbpVal: `&nbsp;&nbsp;-&nbsp;&nbsp;/&nbsp;&nbsp;-&nbsp;&nbsp;`,
                    //         nbp2Val: ``,
                    //         nbp3Val: ``,
                    //         nbp4Val: ``
                    //     };
                    // }

                    // 웹소켓 연결
                    let runSubscribe = function(measurementCode) {
                        if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
                            if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
                                SOCKET_D3.CHART.setDataInit(measurementCode);
                                SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
                            }
                            else {
                                setTimeout(function() {
                                    runSubscribe(measurementCode)
                                }, 100);
                            }
                        }
                        else {
                            setTimeout(function() {
                                runSubscribe(measurementCode)
                            }, 100);
                        }
                    }
                    setTimeout(function() {
                        runSubscribe(measurementInfo.measurementCode)
                    }, 100);
                }
            }

            // 레이아웃 처리
            let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[measurementInfo.measurementCode].emergencyInfo;
            let parsingValue = {
                CONST: CONST,
                DEVICE_TYPE: CUSTOM.DEVICE.TYPE.CODE,
                measurementInfo: measurementInfo,
                measurementEmergency: measurementEmergency
                // subMenu: etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), sub_html.subMenu, {}, false),
            };
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html('');
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.view, parsingValue);

            // // 경보 초기값 설정
            // if(measurementEmergency.red === true) {
            //     $('.emergencyProcess').removeClass("btn_alarm_red");
            //     $('.emergencyProcess').removeClass("btn_alarm");
            //     $('.emergencyProcess').removeClass("circum");
            //     $('.ecg-chart-parent').find(".ecg").removeClass("active");
            //     if(measurementEmergency.redProcess === null) {
            //         $('.ecg-chart-parent').find(".ecg").addClass("active");
            //         $('.emergencyProcess').addClass("btn_alarm_red");
            //         $('.emergencyProcess').html(`
            //             경보해제
            //         `);
            //     }
            //     if(measurementEmergency.redProcess === "ing") {
            //         $('.ecg-chart-parent').closest(".graph").addClass("active");
            //         $('.emergencyProcess').addClass("circum");
            //         $('.emergencyProcess').html(`
            //             상황해제<br>
            //             <span>환자 대응을 마치고 상황을 종료합니다.</span>
            //         `);
            //     }
            // }
            // $('.emergencyProcess').show();
            initEmergency();
            setAddEvent();
        }
    }

    const index = function() {
        // 아래 사용되는 sessionStorage 변수는 event 탭에서 사용되는데, 파괴가 안됐을경우 초기화를 위해 처리한다.
        sessionStorage.removeItem('ecgChoiceDatetime');
        sessionStorage.removeItem('range');

        let runConnectStream = function() {
            if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                setTimeout(function() {
                    runConnectStream()
                }, 100);
            }
            else {
                // console.log("CUSTOM.MODULE['socket'].STOMP.CLIENT:::::::::", CUSTOM.MODULE['socket'].STOMP.CLIENT);
                runProcess();
            }
        }

        let runProcess = function() {
            // custom.preprocess.headerInfoChange(CONST.DATA.HEADER.MESSAGE.TITLE, CONST.DATA.HEADER.MESSAGE.INFO);
            // custom.preprocess.parentClassChange(CONST.PARENT_CLASS["index".toUpperCase()]);
            preProcess();
            // let firstWard = "전체";
            // let firstWardCode = "";
            // let firstSickRoom = "전체";
            // let firstSickRoomCode = "";
            // let firstSickRoomForDataForm = "병실선택";
            // let firstSickRoomCodeForDataForm = "";
            // let firstSickBedForDataForm = "병상선택";
            // let firstSickBedCodeForDataForm = "";
            // const wardDatas = WARD_CONST.UTIL.SYNC_GET_LIST(true, "parsing", "전체");
            // const wardDatasForDataForm = Array.deepCopy(wardDatas);
            // let sickRoomDatas = [];
            // wardDatasForDataForm[""] = "병동선택";
            // // [firstWardCode, firstWard] = WARD_CONST.UTIL.GET_LIST_FIRST(wardDatas);
            // // if(firstWardCode !== null && firstWardCode !== "") {
            // //     sickRoomDatas = WARD_CONST.UTIL.SYNC_GET_ROOM_LIST(firstWardCode, true, "parsing", "전체");
            // //     [firstSickRoomCode, firstSickRoom] = WARD_CONST.UTIL.GET_LIST_FIRST(sickRoomDatas);
            // // }
            //
            let parsingValue = {
                'dataInfo': JSON.stringify(CONST.DATA.INFO.index),
                'dataContentName': CONST.DATA.CONTENT_NAME.index,
                'CONST': CONST,
                'CUSTOM_DEVICE': CUSTOM.DEVICE,
                'DEVICE_TYPE': CUSTOM.DEVICE.TYPE.CODE,
                'subMenu': etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), sub_html.subMenu, {}, false),
            };
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html('');
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, parsingValue);
            GBL.DESIGN.SELECT_MENU("measurement", {selector: "#subMenu > div"});
            setAddEvent();
            SelectMeasurementInfoList();
        }
        runConnectStream();

        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "red", redProcess: "", redType: "Non-sustain VT"});
        // }, 5000);
        //
        // setTimeout(function() {
        //     let tempData = {
        //         ews:  3,
        //         resp: 9,
        //         temp: 44,
        //         spo2: 32,
        //         hr: 99,
        //         measurementCode: "SEERS_2208251102_0236"
        //     }
        //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
        //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
        //     }
        // }, 3000);
        //
        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_hr"});
        // }, 7000);
        //
        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_off_hr"});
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

    const SelectMeasurementInfoList = function(data = CONST.DATA.INFO.index) {
        // 호출 데이타 조회
        let passingAddParams = {
            html: html[data.template],
            searching: common_html.searching,
            not_found_html: common_html.not_found,
            divDataContentName: data.contentName,
            constant: null,
            baseParameter: data,
            endCallback: setAddEvent,
            pagingCallback: SelectMeasurementInfoList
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
            includeAlarmSetting: true,
            includeDeviceStatus: true,
            measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
            includeLastBioData: true
        }
        if(custom.etc.isNurse() === true) {
            passingParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }

        setTimeout(function() {
            custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_LIST, passingParams, model.successSelectMeasurementInfoList, passingAddParams);
        }, delayTime);
    }

    // const subProcessVital = async function() {
    //     const temp = await import(`/js/controller/monitoring/vital.js${ver_string}`);
    //     let subControllerVital = await temp.promise();
    //     subControllerVital.index(measurementInfo, CONST.TAB_NAME.ONE);
    // }
    // const subProcessTabular = async function() {
    //     const temp = await import(`/js/controller/monitoring/tabular.js${ver_string}`);
    //     let subControllerTabular = await temp.promise();
    //     subControllerTabular.index(measurementInfo, CONST.TAB_NAME.TWO);
    // }
    // const subProcessGraphical = async function() {
    //     const temp = await import(`/js/controller/monitoring/graphical.js${ver_string}`);
    //     let subControllerGraphical = await temp.promise();
    //     subControllerGraphical.index(measurementInfo, CONST.TAB_NAME.THREE);
    // }
    // const subProcessEvent = async function() {
    //     const temp = await import(`/js/controller/monitoring/event.js${ver_string}`);
    //     let subControllerEvent = await temp.promise();
    //     subControllerEvent.index(measurementInfo, CONST.TAB_NAME.FOUR);
    // }

    const view = function(params = null) {
        // CUSTOM.MEASUREMENT_INFO.list['SEERS_2205131616_2D5A'] = {
        //     emergencyInfo: {
        //         red: true,
        //         yellow: false,
        //         blue: false,
        //         redProcess: null // "null(경보발생) / ing(대응중) / end(해제)"
        //     }
        // };

        preProcess(params.measurementCode);

        let runConnectStream = function() {
            if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                setTimeout(function() {
                    runConnectStream()
                }, 100);
            }
            else {
                // console.log("CUSTOM.MODULE['socket'].STOMP.CLIENT:::::::::", CUSTOM.MODULE['socket'].STOMP.CLIENT);
                // runProcess();
            }
        }

        // let runProcess = function() {
        //     subProcessVital();
        // }
        runConnectStream();

        // // 마지막 연결 상태값을 확인해서 leadoff 처리해준다.
        // setTimeout(function() {
        //     SOCKET_D3.DEVICE.changeLead(params.measurementCode, 0, true);
        // }, 1000)

        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "red", redProcess: "", redType: "Non-sustain VT"});
        // }, 5000);
        //
        // setTimeout(function() {
        //     let tempData = {
        //         ews:  3,
        //         resp: 9,
        //         temp: 44,
        //         spo2: 32,
        //         hr: 99,
        //         measurementCode: "SEERS_2208251102_0236"
        //     }
        //     if(tempData.ews !== -9 || tempData.resp !== -9 || tempData.temp !== -9 || tempData.spo2 !== -9 || tempData.hr !== -9) {
        //         Seers.Loader.moduleLoad("emergency", "warning", {type: "default", data: tempData});
        //     }
        // }, 3000);
        //
        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_hr"});
        // }, 7000);
        //
        // setTimeout(function() {
        //     Seers.Loader.moduleLoad("emergency", "index", {measurementCode: "SEERS_2208251102_0236", type: "blue_off_hr"});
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

    return {
        ignoreAuthAction: ignoreAuthAction,
        SelectMeasurementInfoList: SelectMeasurementInfoList,
        index: index,
        view: view,
        pre: pre
    };
};

export { promise }