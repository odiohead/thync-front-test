"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */

const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: RECORDING_CONST} = await import(`/js/custom/constant/monitoring/recording.js${ver_string}`);
const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {UTIL: BIO_CHART_10_EDIT_UTIL} = await import(`/js/custom/bio-chart/10-edit.js${ver_string}`);
const {UTIL: ARRHYTHMIA_MIDDLE_10_UTIL} = await import(`/js/custom/bio-chart/util/arrhythmia/middle_10.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);
export const UTIL = {
    'GET_ALARM_LEVEL_LIST': function(ignoreAlarmList = null) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            alarmLevelList: [RECORDING_CONST.EVENT_TYPE.LEVEL.RED, RECORDING_CONST.EVENT_TYPE.LEVEL.YELLOW],
            wardCode: GBL.ACCOUNT.INFO.hasOwnProperty(`wardSimple`) === true ? GBL.ACCOUNT.INFO.wardSimple.wardCode : null,
        }
        let response = custom.request.api(BIO_SIGNAL_API.SELECT_ALARM_LEVEL_LIST, passingParams);
        if (response.result === true && response.bioSignalAlarmLevelList !== null) {
            if (ignoreAlarmList !== null) {
                response.bioSignalAlarmLevelList = response.bioSignalAlarmLevelList.filter(function(item) {
                    return ignoreAlarmList.includes(item.alarmCode) === true ? false : true;
                });
            }
            for (let i = 0; i < response.bioSignalAlarmLevelList.length; i++) {
                response.bioSignalAlarmLevelList[i].newLineStart = i % 4 === 0 ? true : false;
                response.bioSignalAlarmLevelList[i].newLineEnd = (i % 4 === 3) || i === response.bioSignalAlarmLevelList.length - 1 ? true : false;
            }
        }
        return response;
    },
    // 'RECORD': async function() {
    //     CUSTOM.EVENT.HTML.push(`.vital-toolBar .recoding-button`);
    //     $(`.vital-toolBar .recoding-button`).off("click").on('click', function(e){
    //         etc.stopBubbling(e);
    //         // DASHBOARD_UTIL.OPEN_DASHBOARD(`SEERS_DISPLAY_8YJQ`);
    //         // DASHBOARD_UTIL.OPEN_DASHBOARD(`KR_HUMC_DISPLAY_7FPO`);
    //         custom.etc.setReady();
    //     });
    // },
    'PROCESS_DELETE': function(uniqueId, dataDelete = true, typeCode = null) {
        $(`.arrhythmiaFor10`).each(function(index, item) {
            if (Number($(item).attr(`data-unique-id`)) === uniqueId) {
                $(item).remove();
                return false;
            }
        });
        $(`.arrhythmiaForMiddle`).each(function(index, item) {
            if (Number($(item).attr(`data-unique-id`)) === uniqueId) {
                $(item).remove();
            }
        });
        $(`.arrhythmiaForTrend-trend`).each(function(index, item) {
            if (Number($(item).attr(`data-unique-id`)) === uniqueId) {
                $(item).remove();
                return false;
            }
        });
        $(`.arrhythmiaForTrend-arrhythmia`).each(function(index, item) {
            if (Number($(item).attr(`data-unique-id`)) === uniqueId) {
                $(item).remove();
                return false;
            }
        });
        $(`.arrhythmiaForTrend-arrhythmia-top`).each(function(index, item) {
            if (Number($(item).attr(`data-unique-id`)) === uniqueId) {
                $(item).remove();
                return false;
            }
        });
        // 부정맥 데이타에서 해당 데이타를 삭제한다.
        if (dataDelete === true) {
            delete TREND_DATA.COMMON.arrhythmiaDatas[TREND_DATA.COMMON.arrhythmiaDatas.findIndex(function(data){ return data.bioSignalEventId === uniqueId})];
        }
        else {
            TREND_DATA.COMMON.arrhythmiaDatas[TREND_DATA.COMMON.arrhythmiaDatas.findIndex(function(data){ return data.bioSignalEventId === uniqueId})].arrhythmiaTypeCode = typeCode;
        }
    },
    'PROCESS_END': async function(arrhythmiaTypeCodeList = null, startSeconds = null, endSeconds = null, response = null, editParam = null, mode = `insert`) {
        if (GBL.CONSTANTS.get(`NOW_ACTION`) === `vital`) {
            modal.globalClose("modalProcessForRhythm");
            return;
        }
        else if (GBL.CONSTANTS.get(`NOW_ACTION`) === `recording-detail`) {
            etc.moveBack(-1);
        }
        BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
        let datas = [];
        let _t = null;
        if (mode === `update`) {
            $(`.arrhythmiaFor10`).each(function(index, item) {
                if (Number($(item).attr(`data-unique-id`)) === editParam.bioSignalEventId) {
                    UTIL.PROCESS_DELETE(Number(editParam.bioSignalEventId), false, arrhythmiaTypeCodeList[0]);
                    return false;
                }
            });
            if (arrhythmiaTypeCodeList !== null) {
                for(let i = 0; i < arrhythmiaTypeCodeList.length; i++) {
                    _t = {
                        start: startSeconds,
                        end: endSeconds,
                        typeCode: arrhythmiaTypeCodeList[i],
                        code: null,
                        id: editParam.bioSignalEventId
                    }
                    datas.push(_t);
                }
            }
        }
        else {
            if (response.hasOwnProperty(`arrhythmiaEventList`) === true) {
                TREND_DATA.COMMON.arrhythmiaDatas = TREND_DATA.COMMON.arrhythmiaDatas.concat(response.arrhythmiaEventList);
                TREND_DATA.COMMON.arrhythmiaDatas = TREND_DATA.COMMON.arrhythmiaDatas.sort(function (a, b) {
                    return b.startSeconds - a.startSeconds;
                });
                GBL.CONSTANTS.set(`STRIP_INFO.arrhythmiaDatas`, TREND_DATA.COMMON.arrhythmiaDatas, true);
                for(let i = 0; i < response.arrhythmiaEventList.length; i++) {
                    _t = {
                        start: response.arrhythmiaEventList[i].startSeconds,
                        end: response.arrhythmiaEventList[i].endSeconds,
                        typeCode: response.arrhythmiaEventList[i].arrhythmiaTypeCode,
                        code: response.arrhythmiaEventList[i].arrhythmiaCode,
                        id: response.arrhythmiaEventList[i].bioSignalEventId
                    }
                    datas.push(_t);
                }
            }
        }
        let passingParams = null;
        for(let i = 0; i < datas.length; i++) {
            passingParams = {
                start: datas[i].start,
                end: datas[i].end,
                typeCode: datas[i].typeCode,
                code: datas[i].code,
                id: datas[i].id
            }
            ARRHYTHMIA_MIDDLE_10_UTIL.__PROCESS_END_RUN(passingParams);

            delete passingParams.id;
            delete passingParams.typeCode;
            delete passingParams.start;
            delete passingParams.end;
            let type = `trend`;
            passingParams.startSeconds = editParam.seconds;
            passingParams.endSeconds = editParam.endSeconds;
            passingParams.arrhythmiaTypeCode = datas[i].typeCode;
            passingParams.bioSignalEventId = datas[i].id;
            TREND_DATA.UTIL.createArrhythmia(TREND_DATA[type.toUpperCase()][6], type, [passingParams]);
            type = `arrhythmia`;
            TREND_DATA.UTIL.createArrhythmia(TREND_DATA[type.toUpperCase()][6], type, [passingParams]);
            EVENT.MODIFY_BUTTON_EVENT();
        }
        // BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
        modal.globalClose("modalProcessForRhythm");
    },
    'PROCESS_RHYTHM': function() {
        CUSTOM.EVENT.HTML.push("#dataFormForProcessRhythm .btn_check");
        $('#dataFormForProcessRhythm .btn_check').off("click").on('click', function(e){
            etc.stopBubbling(e);
            const _l = GBL.CONSTANTS.get(`LANGUAGE`);
            let dataFormId = "dataFormForProcessRhythm";
            let form = etc.formParser(dataFormId);
            let arrhythmiaCodeList = new Array();
            $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).css("display", "none");
            if(etc.formCheck(dataFormId) === true) {
                for(let i = 1; i < 100; i++) {
                    if(form[`arrhythmiaTypeCode${i}`] !== undefined) {
                        arrhythmiaCodeList.push(form[`arrhythmiaTypeCode${i}`]);
                    }
                }
                if(arrhythmiaCodeList.length <= 0 && String.isNullOrWhitespace(form[`manualArrhythmiaType`]) === true) {
                    $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).css("display", "block");
                    $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).text(`${_l.BASE.MESSAGE.ERROR_ARRHYTHMIA}`);
                    return;
                }

                form.arrhythmiaCodeList = arrhythmiaCodeList;
                let start = Math.round(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.start`) * 1000) / 1000;
                let end = Math.round(GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.addRhythm.end`) * 1000) / 1000;
                if (start > end) {
                    let _t = start;
                    start = end;
                    end = _t;
                }
                const center = (Math.round((end - start) / 2 * 1000) / 1000) + start;
                let passingParams = {
                    measurementCode: form.measurementCode,
                    eventType: Number(form.eventType),
                    arrhythmiaCodeList: arrhythmiaCodeList,
                    manualArrhythmiaType: form.manualArrhythmiaType,
                    seconds: start,
                    endSeconds: end,
                    eventDateTime: Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, center).toString("yyyy-MM-dd HH:mm:ss"),
                    ecgJsonInclude: 0
                }
                let apiUrl = BIO_SIGNAL_API.INSERT_EVENT_INFO;
                let modeTitle1 = _language.BASE.WORD.PROCESS.ADD1;
                let modeTitle2 = _language.BASE.WORD.PROCESS.ADD2;
                let mode = `insert`;
                if (form.hasOwnProperty(`bioSignalEventId`) === true) {
                    delete passingParams.arrhythmiaCodeList;
                    start = Number(form.dataStartSeconds);
                    end = Number(form.dataEndSeconds);
                    passingParams.arrhythmiaTypeCode = arrhythmiaCodeList[0];
                    passingParams.bioSignalEventId = Number(form.bioSignalEventId);
                    passingParams.seconds = start;
                    passingParams.endSeconds = end;
                    apiUrl = BIO_SIGNAL_API.UPDATE_EVENT_DATA;
                    modeTitle1 = _language.BASE.WORD.PROCESS.UPDATE1;
                    modeTitle2 = _language.BASE.WORD.PROCESS.UPDATE2;
                    mode = `update`;
                }
                let response = custom.request.api(apiUrl, passingParams);
                let msg = _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, modeTitle1);
                if(response.result === false) {
                    msg = _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, modeTitle2);
                }
                custom.etc.customAlertForError(msg, [
                    {
                        name: UTIL.PROCESS_END,
                        params: [arrhythmiaCodeList, start, end, response, passingParams, mode]
                    }
                ]);
            }
        });

        CUSTOM.EVENT.HTML.push("#dataFormForProcessRhythm .btn_delete");
        $('#dataFormForProcessRhythm .btn_delete').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let dataFormId = "dataFormForProcessRhythm";
            let form = etc.formParser(dataFormId);
            $(`#manualArrhythmiaType`).closest(`.layer_popup_body`).find(`.invalid-feedback`).css("display", "none");
            if(etc.formCheck(dataFormId) === true) {
                let passingParams = {
                    measurementCode: form.measurementCode,
                    eventType: Number(form.eventType),
                    bioSignalEventId: Number(form.bioSignalEventId)
                }
                let response = custom.request.api(BIO_SIGNAL_API.DELETE_EVENT_INFO, passingParams);
                // let response = {result: true};
                let msg = _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1);
                if(response.result === false) {
                    msg = _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE2);
                }
                UTIL.PROCESS_DELETE(Number(form.bioSignalEventId), true);
                // UTIL.PROCESS_DELETE(form.bioSignalEventId, form.dataUniqueCode);
                modal.globalClose("modalProcessForRhythm");
            }
        });

        CUSTOM.EVENT.HTML.push("#dataFormForProcessRhythm .btn_cancel");
        $('#dataFormForProcessRhythm .btn_cancel').off("click").on('click', function(e){
            BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
            CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`hide`);
            modal.globalClose("modalProcessForRhythm");
        });

        $(".input").off("click").on("click", function(){
            if($(".input:checked").length>0 || $("#manualArrhythmiaType").val().length>0){
                $(".btn_check").addClass("active");
            }
            if($(".input:checked").length<1 && $("#manualArrhythmiaType").val().length<1){
                $(".btn_check").removeClass("active");
            }
        })
        $("#manualArrhythmiaType").off("keyup").on("keyup", function() {
            if($(".input:checked").length>0 || $(this).val().length>0){
                $(".btn_check").addClass("active");
            }
            if($(".input:checked").length<1 && $(this).val().length<1){
                $(".btn_check").removeClass("active");
            }
        })
    },
    'ADD_RHYTHM_MODAL': async function() {
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/add-rhythm-modal.js${ver_string}`);
        const _l = GBL.CONSTANTS.get(`LANGUAGE`);
        let response = UTIL.GET_ALARM_LEVEL_LIST([`HIGH_HR`, `LOW_HR`, `MISSED`, `HR_MAX`, `HR_MIN`, `RESP_MAX`, `RESP_MIN`, `TEMP_MIN`, `TEMP_MAX`, `SPO2_MIN`, `ST_MAX`, 'ST_MIN']);
        let bioSignalAlarmLevelList = [];
        if (response.bioSignalAlarmLevelList === null) {
            const _processEnd = function () {
                modal.globalClose("modalProcessForRhythm");
                CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`hide`);
            }
            custom.etc.customAlertForError(`${_l.MONITORING_REVIEW.MESSAGE.NOT_ARRHYTHMIA}`, [
                {
                    name: _processEnd,
                    params: [null]
                }
            ]);
        }
        let templateValue = {
            id: "modalProcessForRhythm",
            measurementInfo: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`),
            EVENT_TYPE: BIO_SIGNAL_CONST.EVENT_TYPE.CODE,
            ARRHYTHMIA: ARRHYTHMIA_CONST.INFO,
            mode: `add`,
            bioSignalAlarmLevelList: response.bioSignalAlarmLevelList,
        }
        let m = new modal(templateValue);
        m.open(html.modalProcessForAddRhythm, templateValue, UTIL.PROCESS_RHYTHM);
    },
    'EDIT_RHYTHM_MODAL': async function(choiceObj) {
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/add-rhythm-modal.js${ver_string}`);
        let response = UTIL.GET_ALARM_LEVEL_LIST();
        if (response.bioSignalAlarmLevelList === null) {
            const _processEnd = function () {
                modal.globalClose("modalProcessForRhythm");
                CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`hide`);
            }
            custom.etc.customAlertForError(_language.BASE.MESSAGE.ARRHYTHMIA.ASK_ADMINISTRATOR, [
                {
                    name: _processEnd,
                    params: [null]
                }
            ]);
        }
        let templateValue = {
            id: "modalProcessForRhythm",
            measurementInfo: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`),
            EVENT_TYPE: BIO_SIGNAL_CONST.EVENT_TYPE.CODE,
            EVENT_ARRHYTHMIA_TYPE: BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE,
            ARRHYTHMIA: ARRHYTHMIA_CONST.INFO,
            mode: `edit`,
            typeCode: choiceObj.attr(`data-type-code`),
            dataUniqueCode: choiceObj.attr(`data-unique-code`),
            dataUniqueId: choiceObj.attr(`data-unique-id`),
            dataStartSeconds: choiceObj.attr(`data-start-seconds`),
            dataEndSeconds: choiceObj.attr(`data-end-seconds`),
            dataEventType: Number(choiceObj.attr(`data-event-type`)),
            bioSignalAlarmLevelList: response.bioSignalAlarmLevelList,
        }
        let m = new modal(templateValue);
        m.open(html.modalEditForAddRhythm, templateValue, UTIL.PROCESS_RHYTHM);
    },
}

export const EVENT = {
    'ADD_BUTTON_EVENT': function() {
        CUSTOM.EVENT.HTML.push(".btn-rhythm.btn-add-rhythm");
        $(".btn-rhythm.btn-add-rhythm").off("click").click(async function (e) {
            etc.stopBubbling(e);
            CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`show`);
            // if (GBL.CONSTANTS.get(`ADD.RHYTHM.START.SECONDS`) === null || GBL.CONSTANTS.get(`ADD.RHYTHM.END.SECONDS`) === null) {
            //     let passingParameter = {
            //         time: 3000,
            //         text: `리듬 구간을 선택해주세요.`,
            //         loader: false,
            //         bg: "bgRed",
            //     }
            //     Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //     return;
            // }
            BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
            BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_EDIT_MODE("addRhythm", `horizontal`, UTIL.ADD_RHYTHM_MODAL);
            // UTIL.ADD_RHYTHM_MODAL();
            $(".arrhythmiaFor10").off("click");
            $(this).addClass(`selected`);
        });
    },
    'MODIFY_BUTTON_EVENT': function() {
        CUSTOM.EVENT.HTML.push(".arrhythmiaFor10");
        $(".arrhythmiaFor10").off("click").click(async function (e) {
            etc.stopBubbling(e);
            BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
            UTIL.EDIT_RHYTHM_MODAL($(this));
        });
    }
}