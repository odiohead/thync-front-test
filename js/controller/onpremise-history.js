`use strict`;
/**
 * @file 환자관리 처리 파일
 * @version 0.0.2
 * @updateData 2023.04.19 10:10
 * @description 환자관리 메뉴 처리 파일
 * @author teo
 */

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: DATE_UTIL} = await import(`/js/custom/constant/util/date.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: DEVICE_UTIL} = await import(`/js/custom/constant/util/device.js${ver_string}`);
    const {UTIL: PATIENT_UTIL} = await import(`/js/custom/constant/util/patient/list.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {EVENT: DRAG_DROP_EVENT} = await import(`/js/custom/constant/event/drag-drop.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/patient.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: SELECT_WARD_BOX_UTIL} = await import(`/js/custom/constant/util/select-ward-box.js${ver_string}`);
    const {UTIL: SELECT_ETC_BOX_UTIL} = await import(`/js/custom/constant/util/select-etc-box.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/patient.js${ver_string}`);
    const modal_html = await import(`/template/${GBL.DESIGN.THEME}/content/modal/modal.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/patient.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'PATIENT': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    const ignoreAuthAction = ['index'];
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const _selectedInfo = {
        wardCode: null,
        sickBedDatas: null
    }
    let initParams = null;
    let measurementInfo = null;
    // 전남화순 또는 로칼에서는 측정기간 30일로(임시로 추가함, 나중에 ui 추가하면 이부분 제거)
    if (GBL.API.BASE_URL.indexOf(`8080`) !== -1) {
        MEASUREMENT_CONST.DURATION = 1 * 24 * 30;
    }
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).CHANGE_PATIENT_DURATION.IS_USE === true) {
        MEASUREMENT_CONST.DURATION = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).CHANGE_PATIENT_DURATION.VALUE;
    }
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                Handlebars.registerHelper('parsingRoom', function(value) {
                    if (/^\d+$/.test(value)) {
                        return Number(value); // 숫자로 변환 (앞 0 제거 효과)
                    }
                    return value;
                });
                resolve(true);
            }
            let options = {
                files: [
                    `/js/util/jquery/jquery-3.5.1.min.js${ver_string}`,
                    `/js/util/jquery/jquery.ui-1.12.1.min.js${ver_string}`,
                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                    `/assets/css/theme/thync/jquery-ui-timepicker-addon.css${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient-with-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient-with-ring-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal-with-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal-with-ring-blood-pressure.css${ver_string}`);
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }

    const setAddEvent = function(content ="index") {
        CUSTOM.EVENT.HTML.push(".history-list .li");
        $(".history-list .li").off(`click`).click(function (e) {
            if (!$(this).data("measurementCode")) {
                return;
            }
            else {
                if (new Date() <= new Date($(this).attr(`data-end-date-time`)).addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.MONITORING)) {
                    etc.move(`/onpremise-report?measurementCode=${$(this).data("measurementCode")}`)
                }
                else {
                    custom.etc.customToastForColor(_language.PATIENT.MESSAGE.HISTORY_MONITORING_VIEW.replace(`{{DAY}}`, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.MONITORING), `bgRed`);
                }
            }
        });
    }
    const setHistoryPage = function(patientCode) {
        let all = null;
        let a = [];
        let b = [];
        // 현재 측정과 측정이력 데이타를 합친다.
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
            measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            search : patientCode
        }
        let temp = MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParams);
        if (temp.result === true) {
            if (temp.measurementInfoSimpleList !== null) {
                if (temp.measurementInfoSimpleList.length > 0) {
                    a = temp.measurementInfoSimpleList;
                }
            }
        }

        passingParams = {
            "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,
            "measurementStatusList" : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END, CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED],
            "search" : patientCode,
            "completedStartDateTime" : `${new Date().addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.VIEW * -1).toString(`yyyy-MM-dd`)} 00:00:00`,
            "completedEndDateTime" : `${new Date().toString(`yyyy-MM-dd`)} 23:59:59`,
            "pageNumber" : 1,
            "count" : 9999,
            "orderType": 1 // 0: 병상/병실/측정생성시간정렬(Default), 1: 측정 종료 시간 내림차순
        }
        temp = MEASUREMENT_UTIL.GET_MEASUREMENT_LIST_PAGE(passingParams);
        $("#measuremenetHistoryList").html("");
        if (temp.result === true) {
            if (temp.measurementInfoSimpleList !== null) {
                if (temp.measurementInfoSimpleList.length > 0) {
                    b = temp.measurementInfoSimpleList;
                }
            }
        }
        all = a.concat(b);
        if (all.length > 0) {
            etc.setHtmlParsing( $("#measuremenetHistoryList") , html.historyListLiForOnpremise , {measurementInfoSimpleList: all});
        }
        else {
            let style = { style : "padding: 42px;  font-size: 20px;"};
            etc.setHtmlParsing( $("#measuremenetHistoryList") , html.not_found , style);
        }
        setAddEvent();
    }


    const index = function(params = null) {
        if (params !== null && params.hasOwnProperty(`patientCode`) === true && String.isNullOrWhitespace(params.patientCode) === false) {
            $(`${GBL.DESIGN.MAIN_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.historyForOnpremise);
            setHistoryPage(params.patientCode);
        }
        else {
            alert(`검색하려는 환자 번호가 없습니다!`);
            window.close();
        }
    }
    return {
        index: index,
        pre: pre
    };
};

export { promise }