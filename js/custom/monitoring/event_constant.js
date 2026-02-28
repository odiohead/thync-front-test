export const CONST = {
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    EVENT_TYPE: {
        CODE: {
            NONE: 0,
            ARRHYTHMIA: 1,
            ST: 2,
            HR: 3,
            SPO2: 4,
            RESP: 5,
            TEMP: 6,
            MANUAL: 10,
            MANUAL_ARRHYTHMIA: 20,
        },
        STRING: {}
    },
    REPORT_TYPE: {
        CODE: {
            NONE: 0,
            REPORT: 1,
            PRINT: 2
        }
    },
    CODE: {
        CONFIRM: {
            NONE: 0,
            NURSE: 1,
            DOCTOR: 2
        }
    },



    DATA: {
        CONTENT_NAME: {
            index: "tabular-datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "event",
                    "name": "SelectBioSignalEventSimplePage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        }
    },
    UTIL: {
        SYNC_GET_EVENT_INFO: function(measurementCode = null, bioSignalEventId = null) {
            if(measurementCode !== null || bioSignalEventId !== null) {
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: measurementCode,
                    bioSignalEventId: bioSignalEventId
                }
                let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_EVENT_INFO, passingParams);
                // if(response.bioSignalEvent.ecgJson !== null) {
                //     response.bioSignalEvent.ecgJson = CONST.UTIL.GET_ECG_DATA(response.bioSignalEvent.ecgJson);
                // }
                return response;
            }
            return null;
        },
        GET_ECG_DATA: function(datas, limitAddSeconds = 10) {
            // eventDetail[bioSignalEventId].ecgJson
            let result = [];
            let limitSeconds = datas[0].seconds + limitAddSeconds;
            let _t = Array.deepCopy(datas);
            for(let i = 0; i < _t.length; i++) {
                if(_t[i].seconds <= limitSeconds) {
                    result.push(_t[i]);
                }
            }
            return result;
        },
        ECG_STRIP: function(bioSignalEventId, measurementCode, html, htmlDatatable, htmlDatatableFor10) {

            let templateValue = {
                id: "modalForEcgStrip",
                bioSignalEventId: bioSignalEventId,
                measurementCode: measurementCode,
            }
            let m = new modal(templateValue);
            m.open(html, templateValue, [{
                name: CONST.UTIL.EVENT.ECG_STRIP,
                params: [bioSignalEventId, measurementCode, htmlDatatable, htmlDatatableFor10]
            }]);

        },
        EVENT: {
            ECG_STRIP: async function(bioSignalEventId, measurementCode, htmlDatatable, htmlDatatableFor10) {
                const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
                const {EVENT_STRIP_UTIL: EVENT_STRIP_UTIL} = await import(`/js/custom/monitoring/event_constant_for_util.js${ver_string}`);
                const _runEcgFor10Draw = function(choiceSeconds = null) {
                    info.response.for10 = custom.request.api(GBL.API.URL.ECG.GET_ECG, EVENT_STRIP_UTIL._getEcgFor10Params(), null, null, info.param.header);
                    if(info.response.for10.result === true) {
                        info.echJsonFor10 = info.response.for10.ecgRawDataSimpleList;
                    }
                    EVENT_STRIP_UTIL._runEcgGraph(info.echJsonFor10, "contentsByStripFor10", "ecgStripChartFor10", "for10");
                    _setAddEvent();
                    if(choiceSeconds === null) {
                        choiceSeconds = info.stripChoiceSeconds.forStrip;
                    }
                    EVENT_STRIP_UTIL._nowDateTimeChecked(choiceSeconds);
                }
                const _changeRangeYDrawChart = function(eventValue = 0, rangeY = null) {
                    if(eventValue !== 0) {
                        info.ecgBaseline = parseFloat((info.ecgBaseline + eventValue).toFixed(4));
                    }
                    for(let i = 0; i < info.chartObj.forStrip.length; i++) {
                        let chartObj = info.chartObj.forStrip[i];
                        let [parsingEcgDatas] = EVENT_STRIP_UTIL._getEcgDataForPt(info.ecgJson[0].seconds, i, info.ecgJson, "strip");
                        let originalMinMax = chartObj.d3.getMinMax();
                        let minMax = {
                            x: [originalMinMax.x[0], originalMinMax.x[1]],
                            y: [originalMinMax.y[0] + eventValue, originalMinMax.y[1] + eventValue]
                        };
                        if(rangeY !== null) {
                            minMax.y = rangeY;
                        }
                        EVENT_STRIP_UTIL._changeRange(chartObj, minMax);
                        EVENT_STRIP_UTIL._runEcgGraphForDrawLine(chartObj, parsingEcgDatas, info);
                        // EVENT_STRIP_UTIL._changeStripFor10BaselineText();
                    }

                    let originalMinMax = info.chartObj.for10.d3.getMinMax();
                    let minMax = {
                        x: [originalMinMax.x[0], originalMinMax.x[1]],
                        y: [originalMinMax.y[0] + eventValue, originalMinMax.y[1] + eventValue]
                    };
                    if(rangeY !== null) {
                        minMax.y = rangeY;
                    }
                    EVENT_STRIP_UTIL._changeRange(info.chartObj.for10, minMax);
                    EVENT_STRIP_UTIL._runEcgGraphForDrawLine(info.chartObj.for10, info.echJsonFor10, info);
                    EVENT_STRIP_UTIL._changeStripFor10BaselineText();
                }
                const _stripChangeBy10 = function(type = "order") { //order(이전, 앞으로 클릭), random(임의 시간)
                    let ecgFor10FindDataTerm = EVENT_STRIP_UTIL._getEcgFor10FindDataTerm();

                    // 12분 스트립 범위를 넘어갔는지 확인
                    let min = info.chartObj.forStrip[0].d3.getMinMax();
                    let max = info.chartObj.forStrip[11].d3.getMinMax();
                    if(Math.floor(min.x[0]) > info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2) || Math.floor(max.x[1]) < info.stripChoiceSeconds.for10 - (ecgFor10FindDataTerm / 2)) {
                        let eventValue = "next"
                        let paramsEventValue = 720;
                        if(type === "order") {
                            if(min.x[0] > info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2)) {
                                eventValue = "prev"
                                paramsEventValue = -720;
                            }
                        }
                        else {
                            eventValue = null;
                            paramsEventValue = null;
                            info.response.forStrip = null;
                        }

                        info.stripChoiceSeconds.forStrip = info.stripChoiceSeconds.for10;
                        EVENT_STRIP_UTIL._changeStrip(eventValue, paramsEventValue, false);
                    }
                    // 아니면 현재 10초 영역을 표시
                    else {
                        EVENT_STRIP_UTIL._nowDateTimeChecked(info.stripChoiceSeconds.for10);
                    }
                }
                const _setAddEvent = function() {
                    // datetimepicker 설정
                    let parsingDateTime = new Date(info.event.eventDateTime).toString("yyyy-MM-dd HH:mm:ss");
                    let nowDate = new Date();
                    let pickerOptions = {
                        // hour: addZero(d.getHours()),
                        // minute: addZero(d.getMinutes()),
                        // second: addZero(d.getSeconds()),
                        changeMonth: true,
                        changeYear: true,
                        controlType: 'select',
                        timeFormat: 'HH:mm:ss',
                        dateFormat: 'yy-mm-dd',
                        yearRange: `2021:${nowDate.getFullYear()}`,
                        // dayNames: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
                        dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
                        // monthNamesShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
                        // monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
                        // onSelect: DatetimePicker.onSelect
                    }
                    $(`#dateMove`).val(parsingDateTime);
                    $(`#dateMove`).datetimepicker(pickerOptions);

                    CUSTOM.EVENT.HTML.push(".buttonForControl");
                    $(".buttonForControl").off("click").click(function (e) {
                        etc.stopBubbling(e);
                        let eventType = $(this).attr("data-event-type");
                        let eventValue = $(this).attr("data-event-value");
                        $(this).siblings().removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
                        // caliper 관련 처리한 내용은 모두 초기화
                        EVENT_STRIP_UTIL._ecgInitFor10();
                        if(eventType === "moveForBaseLine") {
                            eventValue = Number($(this).attr("data-event-value"));
                            let parsingEventValue = 0.5;
                            if(EVENT_STRIP_UTIL._getNowMv() === 5) {
                                parsingEventValue = 1;
                            }
                            if(EVENT_STRIP_UTIL._getNowMv() === 20) {
                                parsingEventValue = 0.25;
                            }
                            _changeRangeYDrawChart(parsingEventValue * eventValue);
                        }
                        else if(eventType === "moveForEcg10Move") {
                            // let ecgFor10FindDataTerm = EVENT_STRIP_UTIL._getEcgFor10FindDataTerm();
                            let paramsEventValue = 10;
                            if(eventValue === "prev") {
                                paramsEventValue = -10;
                            }
                            info.stripChoiceSeconds.for10 = info.stripChoiceSeconds.for10 + paramsEventValue;
                            EVENT_STRIP_UTIL._changeStripFor10();

                            _stripChangeBy10("order");
                            // // 12분 스트립 범위를 넘어갔는지 확인
                            // let min = info.chartObj.forStrip[0].d3.getMinMax();
                            // let max = info.chartObj.forStrip[11].d3.getMinMax();
                            // if(Math.floor(min.x[0]) >= info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2) || Math.floor(max.x[1]) <= info.stripChoiceSeconds.for10 - (ecgFor10FindDataTerm / 2)) {
                            //     let eventValue = "next"
                            //     let paramsEventValue = 720;
                            //     if(min.x[0] > info.stripChoiceSeconds.for10 + (ecgFor10FindDataTerm / 2)) {
                            //         eventValue = "prev"
                            //         paramsEventValue = -720;
                            //     }
                            //     info.stripChoiceSeconds.forStrip = info.stripChoiceSeconds.for10;
                            //     EVENT_STRIP_UTIL._changeStrip(eventValue, paramsEventValue, false);
                            // }
                            // // 아니면 현재 10초 영역을 표시
                            // else {
                            //     EVENT_STRIP_UTIL._nowDateTimeChecked(info.stripChoiceSeconds.for10);
                            // }
                        }
                        else if(eventType === "moveForEcgStripMove") {
                            let nowStripIndex = EVENT_STRIP_UTIL._getStripIndex();
                            if(EVENT_STRIP_UTIL._canNext() === false && eventValue === "next") {
                                custom.etc.customAlertForError(`마지막입니다.`);
                                return false;
                            }
                            if(EVENT_STRIP_UTIL._canPrev() === false && eventValue === "prev") {
                                custom.etc.customAlertForError(`처음입니다.`);
                                return false;
                            }
                            let paramsEventValue = 720;
                            if(eventValue === "prev") {
                                paramsEventValue = -720;
                            }
                            info.stripChoiceSeconds.forStrip = info.stripChoiceSeconds.forStrip + paramsEventValue;
                            EVENT_STRIP_UTIL._changeStrip(eventValue, paramsEventValue);
                        }
                        else if(eventType === "changeForRange") {
                            $(this).addClass("selected");
                            eventValue = Number($(this).attr("data-event-value"));
                            EVENT_STRIP_UTIL._setNowMv(eventValue);
                            let fixValue = {
                                min: -1,
                                max: +3
                            }
                            if(eventValue === 5) {
                                fixValue = {
                                    min: -2,
                                    max: +6
                                }
                            }
                            else if(eventValue === 20) {
                                fixValue = {
                                    min: -0.5,
                                    max: +1.5
                                }
                            }
                            let position = EVENT_STRIP_UTIL._changeStripFor10UnitParamPosition(info.chartObj.for10);
                            EVENT_STRIP_UTIL._ecgDrawUnitOn10Strip(info.chartObj.for10, eventValue, position, "change");
                            _changeRangeYDrawChart(0, [info.ecgBaseline + fixValue.min, info.ecgBaseline + fixValue.max]);
                        }
                        else if(eventType === "moveForCaliper") {
                            if($(this).hasClass("selected") === true) {
                                $(this).removeClass("selected");
                            }
                            else {
                                $(this).addClass("selected");
                                EVENT_STRIP_UTIL._setEcgFor10EditMode("caliper", eventValue);
                            }
                        }
                    });

                    CUSTOM.EVENT.HTML.push(".selectForControl");
                    $(".selectForControl").off("change").change(function (e) {
                        etc.stopBubbling(e);
                        let selectedValue = $(this).val();
                        if(EVENT_STRIP_UTIL._getEcgFor10FindDataTerm() !== selectedValue) {
                            EVENT_STRIP_UTIL._setEcgFor10FindDataTerm(parseFloat(selectedValue));
                            // 하단 10초(기본값) 영역 그래프 데이타 다시 조회하고, 다시 그리기
                            _runEcgFor10Draw(info.stripChoiceSeconds.for10);
                        }
                    });

                    CUSTOM.EVENT.HTML.push(".buttonForAction");
                    $(".buttonForAction").off("click").click(function (e) {
                        etc.stopBubbling(e);
                        let eventType = $(this).attr("data-event-type");
                        let eventValue = $(this).attr("data-event-value");
                        $(".buttonForControl").each(function(index, item) {
                            let _t = $(item);
                            if(_t.attr("data-event-type") === "moveForCaliper") {
                                _t.removeClass("selected");
                            }
                        });
                        if(eventType === "addRhythm" && $(this).hasClass("selected") === false) {
                            EVENT_STRIP_UTIL._ecgInitFor10("addRhythm");
                            $(this).addClass("selected");
                            EVENT_STRIP_UTIL._setEcgFor10EditMode("addRhythm", eventValue, _addRhythmModal);
                            // _addRhythmModal();
                        }
                        else {

                            $(this).removeClass("selected");
                            EVENT_STRIP_UTIL._ecgInitFor10("addRhythm");
                        }
                    });

                    CUSTOM.EVENT.HTML.push(".buttonForJump");
                    $(".buttonForJump").off("click").click(function (e) {
                        etc.stopBubbling(e);

                        let selectedValue = $(`#dateMove`).val();
                        let inputDate = new Date($(`#dateMove`).val());
                        if(inputDate.isValid() === false) {
                            custom.etc.customAlertForError(`시간은 YYYY-MM-DD HH:MM:SS 형식으로 입력하세요.`);
                            return false;
                        }
                        let startDate = new Date(info.measurement.startDateTime);
                        let endDate = new Date();
                        if(inputDate < startDate) {
                            custom.etc.customAlertForError(`측정 시간은 ${startDate.toString("yyyy-MM-dd HH:mm:ss")} 이후로 입력하세요.`);
                        }
                        if(inputDate > endDate) {
                            custom.etc.customAlertForError(`측정 시간은 ${endDate.toString("yyyy-MM-dd HH:mm:ss")} 이전으로 입력하세요.`);
                        }
                        let elapsedSeconds = Date.elapsedSeconds(startDate, inputDate);
                        info.stripChoiceSeconds.forStrip = elapsedSeconds;
                        info.stripChoiceSeconds.for10 = elapsedSeconds;
                        EVENT_STRIP_UTIL._changeStripFor10();
                        _stripChangeBy10("random");
                        // if(EVENT_STRIP_UTIL._getEcgFor10FindDataTerm() !== selectedValue) {
                        //     EVENT_STRIP_UTIL._setEcgFor10FindDataTerm(parseFloat(selectedValue));
                        //     // 하단 10초(기본값) 영역 그래프 데이타 다시 조회하고, 다시 그리기
                        //     _runEcgFor10Draw(info.stripChoiceSeconds.for10);
                        // }
                    });

                    const _addRhythmModal = async function() {
                        const event2_html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/event2.js${ver_string}`);
                        const {CONST: EVENT2_CONST} = await import(`/js/custom/monitoring/event2_constant.js${ver_string}`);
                        let templateValue = {
                            id: "modalProcessForRhythm",
                            measurementInfo: info.measurement,
                            EVENT_TYPE: CUSTOM.BIO_SIGNAL.EVENT_TYPE,
                            ARRHYTHMIA: EVENT2_CONST.ARRHYTHMIA
                        }
                        let m = new modal(templateValue);
                        m.open(event2_html.modalProcessForAddRhythm, templateValue, _setAddEventForProcessRhythm);
                    }
                    const _setAddEventForProcessRhythm = function() {
                        const _processEnd = function() {
                            EVENT_STRIP_UTIL._ecgInitFor10();
                            modal.globalClose("modalProcessForRhythm");
                        }
                        CUSTOM.EVENT.HTML.push("#dataFormForProcessRhythm .btn_check");
                        $('#dataFormForProcessRhythm .btn_check').off("click").on('click', function(e){
                            etc.stopBubbling(e);
                            let dataFormId = "dataFormForProcessRhythm";
                            let form = etc.formParser(dataFormId);
                            let arrhythmiaCodeList = new Array();
                            $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).css("display", "none");
                            if(etc.formCheck(dataFormId) === true) {
                                for(let i = 1; i < 18; i++) {
                                    if(form[`arrhythmiaTypeCode${i}`] !== undefined) {
                                        arrhythmiaCodeList.push(form[`arrhythmiaTypeCode${i}`]);
                                    }
                                }
                                if(arrhythmiaCodeList.length <= 0 && String.isNullOrWhitespace(form[`manualArrhythmiaType`]) === true) {
                                    $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).css("display", "block");
                                    $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).text(`부정맥(Arrhythia) 종류 선택 또는 직접 입력하세요!`);
                                }

                                form.arrhythmiaCodeList = arrhythmiaCodeList;
                                let seconds = EVENT_STRIP_UTIL._getAddRhythmSeconds();
                                let passingParams = {
                                    measurementCode: form.measurementCode,
                                    eventType: Number(form.eventType),
                                    arrhythmiaCodeList: arrhythmiaCodeList,
                                    manualArrhythmiaType: form.manualArrhythmiaType,
                                    seconds: seconds.start,
                                    endSeconds: seconds.end,
                                    eventDateTime: Date.addSeconds(info.measurement.startDateTime, seconds.start).toString("yyyy-MM-dd HH:mm:ss"),
                                    ecgJsonInclude: 0
                                }
                                let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.INSERT_EVENT_INFO, passingParams);
                                let msg = "정상적으로 등록됐습니다."
                                if(response.result === false) {
                                    msg = "등록에 실패했습니다. 잠시 후 다시 시도해주세요."
                                }
                                custom.etc.customAlertForError(msg, [
                                    {
                                        name: _processEnd,
                                        params: [null]
                                    }
                                ]);
                                // let modalId = "customAlertForRhythmProcess";
                                // let initParameter = {
                                //     msg: msg,
                                //     id: modalId,
                                //     isBackgroundClickForClose: false,
                                //     button: {
                                //         cancel: {
                                //             isUse: false
                                //         },
                                //         del: {
                                //             isUse: false
                                //         },
                                //         ok: {
                                //             callback: [
                                //                 {
                                //                     name: _processEnd,
                                //                     params: [null]
                                //                 },
                                //                 {
                                //                     name: modal.globalClose,
                                //                     params: [modalId]
                                //                 }
                                //             ]
                                //         },
                                //     }
                                // }
                                // Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                            }
                        });
                    }
                }

                const info = {
                    measurement: null,
                    event: null,
                    ecgJson: null,
                    echJsonFor10: null,
                    ecgBaseline: 0,
                    type: "ECG",
                    choiceTime: null,
                    chartObj: {
                        for10: null,
                        forStrip: []
                    },
                    response: {
                        for10: null,
                        forStrip: null,
                    },
                    eventStartSeconds: 0,
                    stripChoiceSeconds: {
                        forStrip: null,
                        for10: 0
                    },
                    html: {
                        forStrip: htmlDatatable,
                        for10: htmlDatatableFor10
                    },
                    param: {
                        // header: {
                        //     "Content-Type": "application/json;charset=UTF-8",
                        //     'SX-Auth-Token': "SEERS_zaid_20220822_092326_W4701_CARDIO_TOKEN",
                        //     'SX-Client-IP': null
                        // }
                    }
                }

                setTimeout(function() {
                    let temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT(measurementCode);
                    info.measurement = temp.measurementInfo;
                    temp = CONST.UTIL.SYNC_GET_EVENT_INFO(measurementCode, bioSignalEventId);
                    info.event = temp.bioSignalEvent;
                    info.eventStartSeconds = Date.elapsedSeconds(new Date(info.measurement.startDateTime), new Date(info.event.eventDateTime));
                    // info.stripChoiceSeconds.forStrip = info.eventStartSeconds - 360;
                    // info.stripChoiceSeconds.for10 = info.eventStartSeconds - 360;
                    info.stripChoiceSeconds.forStrip = info.eventStartSeconds;
                    info.stripChoiceSeconds.for10 = info.eventStartSeconds;
                    // 최초 서버 설정을 알기 위해, 한번 호출하고, 그 다음에 데이타를 받는다.
                    info.response.forStrip = custom.request.api(GBL.API.URL.ECG.GET_ECG_FOR_STRIP, EVENT_STRIP_UTIL._getEcgForStripParams("now", info), null, null, info.param.header);
                    info.response.forStrip = custom.request.api(GBL.API.URL.ECG.GET_ECG_FOR_STRIP, EVENT_STRIP_UTIL._getEcgForStripParams("now", info), null, null, info.param.header);
                    if(info.response.forStrip.result === true) {
                        info.ecgJson = info.response.forStrip.ecgRawDataSimpleList;
                    }
                    $(`#contentsByStrip`).html("");
                    EVENT_STRIP_UTIL._runEcgGraph(info.ecgJson, "contentsByStrip", "ecgStripChart", "forStrip");

                    // info.response.for10 = custom.request.api(GBL.API.URL.ECG.GET_ECG, EVENT_STRIP_UTIL._getEcgFor10Params(), null, null, info.param.header);
                    // if(info.response.for10.result === true) {
                    //     info.echJsonFor10 = info.response.for10.ecgRawDataSimpleList;
                    // }
                    // EVENT_STRIP_UTIL._runEcgGraph(info.echJsonFor10, "contentsByStripFor10", "ecgStripChartFor10", "for10");
                    // _setAddEvent();
                    // EVENT_STRIP_UTIL._nowDateTimeChecked(info.stripChoiceSeconds.forStrip);
                    _runEcgFor10Draw();


                    // let _t = custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_ARRHYTHMIA_DESCRIPTION_LIST, {});
                    // if(_t.result === true) {
                    //     console.log("arrhythmiaDescriptionList::::::::::::::", _t.arrhythmiaDescriptionList);
                    // }
                }, 10);
            }
        }
    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;

        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.NONE] = "-";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.ARRHYTHMIA] = "부정맥";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.ST] = "ST segment";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.HR] = "심박";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.SPO2] = "산소포화도";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.RESP] = "호흡수";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.TEMP] = "체온";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.MANUAL] = "manual event";

    }
}
CONST.INIT();