`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */



const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
const {EVENT: ADD_RHYTHM_EVENT} = await import(`/js/custom/constant/event/monitoring/add-rhythm.js${ver_string}`);
const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
const {UTIL: BIO_CHART_RECORDING_BASE_UTIL} = await import(`/js/custom/bio-chart/recording.js${ver_string}`);
const common = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/recording.js${ver_string}${String.generateRandom(6)}`);
// 캐쉬때문에 문제가 발생(재로딩시)
GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_RECORDING': LANGUAGE}, true);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'INFO': {
        'DATA_TABLE_SELECTOR': null,
        'DATA_TABLE_DESIGN': null,
        'PAGE_PER_DATA_COUNT': 10,
        'PAGE_PER_PAGE_COUNT': 10,
        'SELECTED_DATAS': null,
        'DEFAULT_START_DATE': null,
        'DEFAULT_END_DATE': null,
        'ECG_CHART': {
            'COLOR': {
                'LINE': `#000000`,
                'UNIT_LINE': `#000000`,
                'UNIT_TEXT': `#000000`,
            }
        },
        'USE_PAGING': true,
        'USE_DATA_EVENT': true,
        'FORM_NAME': `searchForm`,
        'WARD_CODE': null,
        'CHECK_MEASUREMENT_INFOS': {},
        'CHECK_MEASUREMENT_CODES': {},
    },
    'BUTTON_ACTIVE': function(selector, active = true) {
        $(selector).css(`color`, `var(--default)`);
        $(selector).css(`background-color`, `var(--disabled)`);
        $(selector).css(`border-color`, `var(--disabled)`);
        $(selector).css(`cursor`, `default`);
        $(selector).removeClass(`active`);
        if (active === true) {
            $(selector).addClass(`active`);
            $(selector).css(`color`, `var(--white)`);
            $(selector).css(`background-color`, `var(--primary)`);
            $(selector).css(`border-color`, `var(--primary)`);
            $(selector).css(`cursor`, `pointer`);
        }
    },
    'DATA_PUSH': function() {
        UTIL.INFO.SELECTED_DATAS = [];
        $(`.data-checkbox`).each(function(index, item) {
            if ($(item).is(':checked') === true) {
                UTIL.INFO.SELECTED_DATAS.push(Number($(item).attr(`data-id`)));
            }
        });
    },
    'DATA_UPDATE_REPORT_STATUS': function(dataId, ReportValue) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
            bioSignalEventId: dataId,
            report: ReportValue
        }
        return custom.request.api(BIO_SIGNAL_API.UPDATE_EVENT_INFO, passingParams);
    },
    'DATA_DELETE': function(bioSignalEventId) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
            bioSignalEventId: bioSignalEventId
        }
        return custom.request.api(BIO_SIGNAL_API.DELETE_EVENT_INFO, passingParams);
    },
    'GET_START_DATE': function(addHours = 24) {
        let calcStartDate = new Date();
        calcStartDate.add({hours: (addHours - 24) * -1});
        if (calcStartDate < UTIL.INFO.DEFAULT_START_DATE) {
            calcStartDate = UTIL.INFO.DEFAULT_START_DATE;
        }
        return calcStartDate;
    },
    'GET_DATA': function(findCount = 0, mode = null) {
        let date = new Date();
        let formData = etc.formParser(UTIL.INFO.FORM_NAME);
        if (etc.validate.term(new Date(`${$(`#startDate`).val()} 00:00:00`), new Date(`${$(`#endDate`).val()} 23:59:59`)) === false) {
            let passingParameter = {
                time: 3000,
                bg: `bgRed`,
                // text: `검색 기간이 올바르지 않습니다! 정확히 입력하세요!`,
                text: _language.BASE.MESSAGE.SEARCH.INCORRECT_DURATION,
                position: `top-center`
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return false;
        }
        if (JSON.parse(formData.alarmCodeList).length <= 0) {
            let passingParameter = {
                time: 3000,
                // text: `알람은 하나라도 선택하셔야 합니다.`,
                text: _language.BASE.MESSAGE.SELECT.LEAST_ONE,
                bg: "bgRed",
                position: `top-center`
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return false;
        }
        $(UTIL.INFO.DATA_TABLE_SELECTOR).html(``);
        etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), common.searchingCenter);

        let pageNumber = 1;
        let count = UTIL.INFO.PAGE_PER_DATA_COUNT;
        if($('#recording_currentPage').length > 0) {
            pageNumber = Number($('#recording_currentPage').val());
            count = Number($('#recording_dataPerPage').val());
        }
        const passingParams = {
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: null,
                pageNumber: pageNumber,
                count: count,
                search: formData.search,
                startDateTime: `${$(`#startDate`).val()} 00:00:00`,
                endDateTime: `${$(`#endDate`).val()} 23:59:59`,
                order: "DESC",
                alarmCodeList: JSON.parse(formData.alarmCodeList),
                includeOtherLead: true
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_EVENT_PAGE_FOR_ORGAN_FOR_PAGE}`, // 전체 알람 api url 로 변경
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'sendTimeStamp': date.getTime(),
                'findCount': findCount,
                'mode': mode,
                'startDateTime': `${$(`#startDate`).val()} 00:00:00`,
                'endDateTime': `${$(`#endDate`).val()} 23:59:59`,
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': `RECODING_GET_DATA`,
            'add': {
                'searchAlarmData': GBL.CONSTANTS.get(`MONITORING.RECORDING.SEARCH_ALARM_DATA`),
                'parsingAlarmData': GBL.CONSTANTS.get(`MONITORING.RECORDING.PARSING_ALARM_DATA`)
            }
        }
        if (mode === null) {
            passingParams.parameter.measurementCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode;
            passingParams.info.apiUrl = `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_EVENT_PAGE}`;
        }
        else if (mode === `NONE`) {
            passingParams.parameter.wardCode = UTIL.INFO.WARD_CODE;
        }

        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.PARSING_DATA, passingParams, `RECODING_GET_DATA`, {useClose: false, functionCreate: custom.process.setWorkerApi, workerKey: `GLOBAL.WORKER.API`});
    },
    'PARSING_DATA': async function(result) {
        const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
        const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);

        // const measurement = result.measurement;
        // const date = result.date;

        const response = result.response;
        UTIL.INFO.CHECK_MEASUREMENT_CODES = {};
        let checkMeasurementCodeKey = `measurementCode`;
        let _findCheck = false;
        const _getMeasurementInfoForEnd = async function(paramMeasurementCodeList = null) {
            if (result.mode === `NONE`) {
                let _measurementCodeList = null;
                if (paramMeasurementCodeList !== null) {
                    _measurementCodeList = Object.keys(paramMeasurementCodeList);
                }
                let _p = {
                    includeAlarmSetting: false,
                    includeAlarmClearStatus: false,
                    includeDeviceStatus: false,
                    includeLastBioData: false,
                    includeOtherLead: false,
                    // completedStartDateTime: result.startDateTime,
                    // completedEndDateTime: result.endDateTime,
                    measurementStatusList: null,
                    measurementCodeList: _measurementCodeList
                };
                let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT(null, _p);
                if (_r.measurementInfoSimpleList !== null) {
                    for (let i = 0; i < _r.measurementInfoSimpleList.length; i++) {
                        UTIL.INFO.CHECK_MEASUREMENT_INFOS[_r.measurementInfoSimpleList[i][checkMeasurementCodeKey]] = _r.measurementInfoSimpleList[i];
                    }
                }
            }
            return void(0);
        }

        response.CONST = BIO_SIGNAL_CONST;
        $(UTIL.INFO.DATA_TABLE_SELECTOR).html(``);
        if (result.response.bioSignalEventSimpleList !== null) {
            if (result.response.bioSignalEventSimpleList[0].hasOwnProperty(`parentMeasurementCode`) === true) {
                checkMeasurementCodeKey = `parentMeasurementCode`;
            }
            for (let i = 0; i < result.response.bioSignalEventSimpleList.length; i++) {
                _findCheck = false;
                result.response.bioSignalEventSimpleList[i].measurement = null;
                if (result.mode === `NONE`) {
                    if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.${result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]}`) === false) {
                        if ((UTIL.INFO.CHECK_MEASUREMENT_CODES.hasOwnProperty(result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]) === false && UTIL.INFO.CHECK_MEASUREMENT_INFOS.hasOwnProperty(result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]) === false)) {
                            _findCheck = true;
                        }
                        if (_findCheck === true) {
                            UTIL.INFO.CHECK_MEASUREMENT_CODES[result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]] = result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey];
                        }
                    }
                }
            }
            if (Object.keys(UTIL.INFO.CHECK_MEASUREMENT_CODES).length > 0) {
                await _getMeasurementInfoForEnd(UTIL.INFO.CHECK_MEASUREMENT_CODES);
            }
            for (let i = 0; i < result.response.bioSignalEventSimpleList.length; i++) {
                result.response.bioSignalEventSimpleList[i].measurement = null;
                if (result.mode === `NONE`) {
                    if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.${result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]}`) === true) {
                        result.response.bioSignalEventSimpleList[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]}`);
                    }
                    else if (UTIL.INFO.CHECK_MEASUREMENT_INFOS.hasOwnProperty(result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]) === true) {
                        result.response.bioSignalEventSimpleList[i].measurement = UTIL.INFO.CHECK_MEASUREMENT_INFOS[result.response.bioSignalEventSimpleList[i][checkMeasurementCodeKey]];
                    }
                }
            }

            etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), UTIL.INFO.DATA_TABLE_DESIGN, {
                datas: result.response.bioSignalEventSimpleList,
                totalCount: result.response.totalCount,
                MEASUREMENT_CONST: MEASUREMENT_CONST,
                CONST: BIO_SIGNAL_CONST
            });
            if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                GBL.CONSTANTS.set(`FULL-MONITORING.RECORDING.DATAS`, result.response.bioSignalEventSimpleList, true);
            }
            $(`#recording-pagination`).show();
        }
        else {
            etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), common.notFoundCenter);
            if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                $(`.contents-by-no-data`).css(`color`, `var(--default)`);
            }
            $(`#recording-pagination`).html(``);
            $(`#recording-pagination`).show();
        }

        if (UTIL.INFO.USE_PAGING === true) {
            let pagingParameter = {
                prefix: "recording",
                divName: "#recording-pagination",
                totalData: response.totalCount,
                callback: UTIL.GET_DATA,
                callbackRun: false,
                dataPerPage: (result.findCount === 0 || result.findCount === null) ? UTIL.INFO.PAGE_PER_DATA_COUNT : result.findCount,
                pageCount: UTIL.INFO.PAGE_PER_PAGE_COUNT,
                baseParameter: [result.findCount, result.mode]
            }
            if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
            Seers.Loader.moduleLoad("paging", "index", pagingParameter);
        }
        if (UTIL.INFO.USE_DATA_EVENT === true) {
            EVENT.DATA();
        }
        else if (UTIL.INFO.USE_DATA_EVENT === `modal`) {
            $('.recording-list').slimScroll({
                height: `100%`,
                railVisible: true,
                railColor: '#222',
                railOpacity: 0.3,
                wheelStep: 5,
                allowPageScroll: false,
                disableFadeOut: false,
                size: `10px`
            });
            $(`.total-count`).text(custom.etc.toLocaleStringParsing(response.totalCount));

            $(`.recording-list-detail2`).css(`cursor`, `pointer`);
            CUSTOM.EVENT.HTML.push(`.recording-list-detail2`);
            $(`.recording-list-detail2`).off("click").on("click", function(e){
                etc.stopBubbling(e);
                // etc.move(`/monitoring/vital?measurementCode=${$(this).attr(`data-measurement-code`)}`);
                UTIL._MOVE_TO_RECODING_DETAIL_FROM_ALARM_MODAL($(this));
                return;
            });
        }
    },
    'SET_CHECK_SEARCH_ALARM': function() {
        let selectAlarms = [];
        const type = [`red`, `yellow`, `no`, `fall-accident`];
        for (let i = 0; i < type.length; i++) {
            $(`.search-alarm-${type[i]}`).each(function(index, item) {
                if ($(item).is(':checked') === true) {
                    selectAlarms.push($(item).val());
                }
            });
        }
        $(`#alarmCodeList`).val(JSON.stringify(selectAlarms));
    },
    '_GET_CALENDAR_PICKER_OPTIONS': function(yearRange, minDate, maxDate) {
        return {
            controlType: 'select',
            dateFormat: 'yy-mm-dd', // 일 표시 형식
            yearRange: `2021:${yearRange}`,
            dayNamesMin: _language.BASE.WORD.CALENDAR.ARRAY_DAYS,
            monthNamesShort: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            monthNames: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            yearSuffix: _language.BASE.WORD.CALENDAR.YEAR,
            minDate: minDate,
            maxDate: maxDate,
            showButtonPanel: false,
            onSelect: UTIL._CALENDAR_DATE_SELECTED,
            showTimepicker: false
        }
    },
    '_CALENDAR_DATE_SELECTED': function(choice, obj) {
        $(`#${obj.id}`).val(choice.substr(0, 10));
    },
    '_MOVE_TO_RECODING_DETAIL_FROM_ALARM_MODAL': function(object) {
        const bioSignalEventId = object.attr(`data-id`);
        const virtualNumber = object.attr(`data-virtual-number`);
        const totalCount = object.attr(`data-total-count`);
        const alarmCode = object.attr(`data-alarm-code`);
        const alarmName = object.attr(`data-alarm-name`);
        const measurementCode = object.attr(`data-measurement-code`)
        etc.move(`/monitoring/recording-detail?measurementCode=${measurementCode}&bioSignalEventId=${bioSignalEventId}&alarmCode=${alarmCode}&alarmName=${alarmName}&virtualNumber=${virtualNumber}&totalCount=${totalCount}`);
    }
}


export const EVENT = {
    'CALENDAR': function(firstTerm = 24) {
        let nowDate = new Date();
        let calcStartDate = UTIL.GET_START_DATE(firstTerm);
        $(`#startDate`).datetimepicker(UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
        $(`#endDate`).datetimepicker(UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
        $('.calendar_btn').on('click', function(e) {
            etc.stopBubbling(e);
            $(`#${$(this).attr(`data-input-id`)}`).timepicker('show');
        });
    },
    'INDEX': async function() {
        const _dateSelected = function(choice, obj) {
            $(`#${obj.id}`).val(choice.substr(0, 10));
        }
        const _getPickerOptions = function(yearRange, minDate, maxDate) {
            return {
                controlType: 'select',
                dateFormat: 'yy-mm-dd', // 일 표시 형식
                yearRange: `2021:${yearRange}`,
                dayNamesMin: _language.BASE.WORD.CALENDAR.ARRAY_DAYS,
                monthNamesShort: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
                monthNames: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
                yearSuffix: _language.BASE.WORD.CALENDAR.YEAR,
                minDate: minDate,
                maxDate: maxDate,
                showButtonPanel: false,
                onSelect: _dateSelected,
            }
        }

        const _selectBoxEvent = function() {
            SELECT_BOX_EVENT.ON_CLICK(`.select-box.sort-type-select`, `.option-list`, `.option-item`, `.label`, `selected`, EVENT.SELECT_BOX_CALLBACK);
        }
        CUSTOM.EVENT.HTML.push(`#chk-alarm-all`);
        $(`#chk-alarm-all`).off(`change`).change(function (e) {
            $(`.select-alarm-handling-cont`).removeClass('selected');
            if ($(this).is(':checked') === true) {
                $(`.data-checkbox`).prop(`checked`, true);
                // UTIL.BUTTON_ACTIVE(`.btn.btn-delete`, true);
                // UTIL.BUTTON_ACTIVE(`.btn.btn-contain-report`, true);
                $(`.select-alarm-handling-cont`).addClass('selected');
                UTIL.DATA_PUSH();
            }
            else {
                $(`.data-checkbox`).prop(`checked`, false);
                // UTIL.BUTTON_ACTIVE(`.btn.btn-delete`, false);
                // UTIL.BUTTON_ACTIVE(`.btn.btn-contain-report`, false);
                UTIL.INFO.SELECTED_DATAS = [];
            }
        });

        CUSTOM.EVENT.HTML.push(".btn-delete");
        $(".btn-delete").off("click").click(function (e) {
            const _process = function() {
                let resultOkCount = UTIL.INFO.SELECTED_DATAS.length;
                for (let i = 0; i < UTIL.INFO.SELECTED_DATAS.length; i++) {
                    let response = UTIL.DATA_DELETE(UTIL.INFO.SELECTED_DATAS[i]);
                    if(response.result === true) {
                        resultOkCount--;
                        if (resultOkCount === 0) {
                            let passingParameter = {
                                time: 3000,
                                bg: `bgBlue`,
                                // text: `정상적으로 삭제 됐습니다`,
                                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
                            }
                            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                            UTIL.GET_DATA();
                            $(`#chk-alarm-all`).prop(`checked`, false);
                            $(`#chk-alarm-all`).trigger(`change`);
                            modal.globalClose(modalId);
                        }
                    }
                }
            }
            if (UTIL.INFO.SELECTED_DATAS.length <= 0) {
                return;
            }

            let modalId = "customAlertForEventDelete";
            let initParameter = {
                // msg: `<p class="customAlertText">해당 이벤트를 삭제 하시겠습니까?</p>`,
                msg: `<p class="customAlertText">${_language.MONITORING_RECORDING.MESSAGE.WANT_DELETE}</p>`,
                id: modalId,
                isBackgroundClickForClose: false,
                button: {
                    ok: {
                        isUse: false
                    },
                    del: {
                        callback: [
                            {
                                name: _process,
                                params: [null]
                            },
                            {
                                name: modal.globalClose,
                                params: [modalId]
                            }
                        ]
                    },
                    cancel: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                        callback: [
                            {
                                name: etc.isFormSubmit,
                                params: ["dataFormForDelete", "end"]
                            },
                            {
                                name: modal.globalClose,
                                params: [modalId]
                            }
                        ]
                    }
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        });

        CUSTOM.EVENT.HTML.push(".btn-contain-report");
        $(".btn-contain-report").off("click").click(function (e) {
            const _process = function() {
                let resultOkCount = UTIL.INFO.SELECTED_DATAS.length;
                for (let i = 0; i < UTIL.INFO.SELECTED_DATAS.length; i++) {
                    let response = UTIL.DATA_UPDATE_REPORT_STATUS(UTIL.INFO.SELECTED_DATAS[i], BIO_SIGNAL_CONST.REPORT_TYPE.CODE.PRINT);
                    if(response.result === true) {
                        resultOkCount--;
                        if (resultOkCount === 0) {
                            let passingParameter = {
                                time: 3000,
                                bg: `bgBlue`,
                                // text: `정상적으로 보고서에 포함 됐습니다`,
                                text: _language.MONITORING_RECORDING.MESSAGE.ADD_OK,
                            }
                            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                            UTIL.GET_DATA();
                            $(`#chk-alarm-all`).prop(`checked`, false);
                            $(`#chk-alarm-all`).trigger(`change`);
                            modal.globalClose(modalId);
                        }
                    }
                }
            }
            if (UTIL.INFO.SELECTED_DATAS.length <= 0) {
                return;
            }

            let modalId = "customAlertForEventDelete";
            let initParameter = {
                msg: `<p class="customAlertText">${_language.MONITORING_RECORDING.MESSAGE.ADD}</p>`,
                id: modalId,
                isBackgroundClickForClose: false,
                button: {
                    ok: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForOk" style="width: 130px;"><p class="p"></p><span class="span">${_language.MONITORING_RECORDING.BUTTON.YES_ADD}</span></button>`,
                        callback: [
                            {
                                name: _process,
                                params: [null]
                            },
                            {
                                name: modal.globalClose,
                                params: [modalId]
                            }
                        ]
                    },
                    del: {
                        isUse: false
                    },
                    cancel: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                        callback: [
                            {
                                name: etc.isFormSubmit,
                                params: ["dataFormForDelete", "end"]
                            },
                            {
                                name: modal.globalClose,
                                params: [modalId]
                            }
                        ]
                    }
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        });

        // 검색 구간 설정
        // _selectBoxEvent(); // 기간을 라디오로 선택해서, 주석 처리
        CUSTOM.EVENT.HTML.push(".check-search-period-type");
        $(".check-search-period-type").off("change").change(function (e) {
            etc.stopBubbling(e);
            if ($(this).val() === `term`) {
                // _selectBoxEvent(); // 기간을 라디오로 선택해서, 주석 처리
                // $(`.select-box.sort-type-select`).removeClass(`disabled`); // 기간을 라디오로 선택해서, 주석 처리
                $(`.calendar_btn`).prop(`disabled`, true);
                $(`.calendar_btn`).css(`cursor`, `default`);
                $(`#startDate`).prop(`disabled`, true);
                $(`#endDate`).prop(`disabled`, true);
                $('#searchTerm').val($(this).attr(`data-hour`));
                let calcStartDate = UTIL.INFO.DEFAULT_START_DATE;
                if ($('#searchTerm').val() !== `all`) {
                    calcStartDate = UTIL.GET_START_DATE(Number($('#searchTerm').val()));
                }
                $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
            }
            else if ($(this).val() === `choice`) {
                // $(`.select-box.sort-type-select`).unbind(); // 기간을 라디오로 선택해서, 주석 처리
                // $(`.select-box.sort-type-select`).addClass(`disabled`); // 기간을 라디오로 선택해서, 주석 처리
                $(`.calendar_btn`).prop(`disabled`, false);
                $(`.calendar_btn`).css(`cursor`, `pointer`);
                $(`#startDate`).prop(`disabled`, false);
                $(`#endDate`).prop(`disabled`, false);
            }
        });

        // 조회
        CUSTOM.EVENT.HTML.push(".btn-date-inquiry");
        $(".btn-date-inquiry").off("click").click(function (e) {
            etc.stopBubbling(e);
            $(`#recording_currentPage`).val(1);
            UTIL.GET_DATA();
        });

        EVENT.CALENDAR();
        // let nowDate = new Date();
        // let calcStartDate = UTIL.GET_START_DATE();
        // $(`#startDate`).datetimepicker(UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        // $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
        // $(`#endDate`).datetimepicker(UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        // $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
        // $('.calendar_btn').on('click', function(e) {
        //     etc.stopBubbling(e);
        //     $(`#${$(this).attr(`data-input-id`)}`).timepicker('show');
        // });

        UTIL.SET_CHECK_SEARCH_ALARM();

        // 우측 경보 빨강 전체
        CUSTOM.EVENT.HTML.push(`#chk-alarm-red-all`);
        $(`#chk-alarm-red-all`).off(`change`).change(function (e) {
            etc.stopBubbling(e);
            if ($(this).is(':checked') === true) {
                $(`.search-alarm-red`).prop(`checked`, true);
            }
            else if (isAlarmAll(`red`) === true) {
                $(`.search-alarm-red`).prop(`checked`, false);
            }
            UTIL.SET_CHECK_SEARCH_ALARM();
        });

        // 우측 경보 노랑 전체
        CUSTOM.EVENT.HTML.push(`#chk-alarm-yellow-all`);
        $(`#chk-alarm-yellow-all`).off(`change`).change(function (e) {
            etc.stopBubbling(e);
            if ($(this).is(':checked') === true) {
                $(`.search-alarm-yellow`).prop(`checked`, true);
            }
            else if (isAlarmAll(`yellow`) === true) {
                $(`.search-alarm-yellow`).prop(`checked`, false);
            }
            UTIL.SET_CHECK_SEARCH_ALARM();
        });

        // 낙상
        CUSTOM.EVENT.HTML.push(`#chk-alarm-fall-accident`);
        $(`#chk-alarm-fall-accident`).off(`change`).change(function (e) {
            etc.stopBubbling(e);
            if ($(this).is(':checked') === true) {
                $(`.search-alarm-fall-accident`).prop(`checked`, true);
            }
            else  {
                $(`.search-alarm-fall-accident`).prop(`checked`, false);
            }
            UTIL.SET_CHECK_SEARCH_ALARM();
        });

        CUSTOM.EVENT.HTML.push(`.search-alarm-yellow`);
        $(`.search-alarm-yellow`).off(`change`).change(function (e) {
            etc.stopBubbling(e);
            UTIL.SET_CHECK_SEARCH_ALARM();
            checkAlarmAll(`yellow`);
        });
        CUSTOM.EVENT.HTML.push(`.search-alarm-red`);
        $(`.search-alarm-red`).off(`change`).change(function (e) {
            etc.stopBubbling(e);
            UTIL.SET_CHECK_SEARCH_ALARM();
            checkAlarmAll(`red`);
        });

        // 우측 경보 빨강 전체 여부 확인
        const isAlarmAll = function(type = `red`) {
            let isAll = true;
            $(`.search-alarm-${type}`).each(function(index, item) {
                if ($(item).is(':checked') === false) {
                    isAll = false;
                    return false;
                }
            });
            return isAll;
        }
        const checkAlarmAll = function(type = `red`) {
            let isAll = true;
            $(`#chk-alarm-${type}-all`).prop(`checked`, true);
            $(`.search-alarm-${type}`).each(function(index, item) {
                if ($(item).is(':checked') === false) {
                    isAll = false;
                    return false;
                }
            });
            if (isAll === false) {
                $(`#chk-alarm-${type}-all`).prop(`checked`, false);
            }
        }
        // CUSTOM.EVENT.HTML.push(`.search-alarm-red`);
        // $(`.search-alarm-red`).off(`change`).change(function (e) {
        //     etc.stopBubbling(e);
        //     UTIL.SET_CHECK_SEARCH_ALARM();
        //     checkAlarmAll(`red`);
        // });
    },
    'DATA': async function() {
        if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) === -1) {
            CUSTOM.EVENT.HTML.push(`.data-checkbox`);
            $(`.data-checkbox`).off(`change`).change(function (e) {
                $(`.select-alarm-handling-cont`).removeClass('selected');
                etc.stopBubbling(e);
                UTIL.DATA_PUSH();
                if (UTIL.INFO.SELECTED_DATAS.length > 0) {
                    // UTIL.BUTTON_ACTIVE(`.btn.btn-delete`, true);
                    // UTIL.BUTTON_ACTIVE(`.btn.btn-contain-report`, true);
                    $(`.select-alarm-handling-cont`).addClass('selected');
                }
                // else {
                //     UTIL.BUTTON_ACTIVE(`.btn.btn-delete`, false);
                //     UTIL.BUTTON_ACTIVE(`.btn.btn-contain-report`, false);
                // }
            });

            CUSTOM.EVENT.HTML.push(".btn-include-report");
            $(".btn-include-report").off("click").click(function (e) {
                etc.stopBubbling(e);
                let printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.PRINT;
                let msg = _language.MONITORING_RECORDING.MESSAGE.ADD_OK;
                let text = _language.MONITORING_RECORDING.WORD.ADDED_TO_REPORT;
                if ($(this).hasClass(`selected`) === true) {
                    printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE;
                    msg = _language.MONITORING_RECORDING.MESSAGE.DELETE_OK;
                    text = _language.MONITORING_RECORDING.WORD.ADD_TO_REPORT;
                }
                let response = UTIL.DATA_UPDATE_REPORT_STATUS(Number($(this).closest(`li`).attr(`data-id`)), printStatus);
                if(response.result === true) {
                    let passingParameter = {
                        time: 3000,
                        bg: `bgBlue`,
                        text: msg,
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    $(this).find(`.txt`).text(text);
                    if (printStatus === BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE) {
                        $(this).removeClass(`selected`);
                        $(this).find(`.txt`).removeClass(`include`);
                    }
                    else {
                        $(this).addClass(`selected`);
                        $(this).find(`.txt`).addClass(`include`);
                    }
                }
            });

            // 자세히, 닫기 처리
            // 양끝에 5초씩 더하고, 그 값이 10초 단위가 아니면, 10초 단위가 되게 다시 더해준다.
            const _getEcgDatas = function(start = 0, end = 0, ecgDatas = null) {
                if (start === 0 && end === 0 && ecgDatas !== null) {
                    start = Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                    end = Math.ceil(ecgDatas[ecgDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                }
                start = start - 5;
                end = end + 5;
                if ((end - start) % 10 !== 0) {
                    let _r = Math.round(((10 - (end - start) % 10)) / 2 * 100) / 100;
                    start = start - _r;
                    end = end + _r;
                }
                let params = {
                    measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                    startSeconds: start,
                    endSeconds: end
                }

                let response = custom.request.api(GBL.API.URL.ECG.GET_ECG, params);
                if (response.result === true) {
                    return {term: end - start, datas: response.ecgRawDataSimpleList};
                }
                else {
                    return null;
                }
            }
            CUSTOM.EVENT.HTML.push(".btn-expand-wave.toggle-button");
            $(".btn-expand-wave.toggle-button").off("click").click(function (e) {
                etc.stopBubbling(e);
                // 해당 이벤트의 상세 내용 부르기(정보를 조회 했을 경우 바로 사용, 아닐 경우 조회 후 처리 되게 )
                let buttonObj = $(this);
                let type = "ECG";
                let bioSignalEventId = Number(buttonObj.closest(`li`).attr(`data-id`));
                if($(this).hasClass("selected") === false) {
                    // 상세 요청시 이벤트 파형 ecg 정확히 조회하게 파라미터 추가
                    let temp = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), bioSignalEventId, true);
                    const eventDetail = temp.bioSignalEvent;
                    if((eventDetail.ecgJson !== null && eventDetail.ecgJson.length > 0) || eventDetail.ecgJsonInclude === 1) {
                        const divInfo = {
                            'scrollParentId': `ecg-parent-scroll-svg-${eventDetail.bioSignalEventId}`,
                            'chartId': `ecg-parent-${eventDetail.bioSignalEventId}`,
                            'childId': `ecg-parent-svg-${eventDetail.bioSignalEventId}`
                        }
                        GBL.CONSTANTS.set(`STRIP_INFO.chartObj.forRecording${bioSignalEventId}`, BIO_CHART_RECORDING_BASE_UTIL.RUN(divInfo, eventDetail), true);

                        $(`.btn-expand-wave.toggle-button`).removeClass('selected');
                        $(this).closest(`.top`).next(".wave").stop().slideToggle(300); // 자신 토글
                        $(this).toggleClass('selected').siblings().not(`.btn-include-report`).removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
                        $(this).closest(`li`).siblings("li").find(`.wave`).slideUp(300); // 자신을 제외한 나머지 닫기
                    }
                    else {
                        // custom.etc.customToastForError(`잠시 후 확인 가능합니다.`);
                        custom.etc.customToastForError(_language.MONITORING_RECORDING.MESSAGE.WAITING_SHORTLY);
                    }

                    // let temp = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), bioSignalEventId);
                    // const eventDetail = temp.bioSignalEvent;
                    // eventDetail.arrhythmiaStart = null;
                    // eventDetail.arrhythmiaEnd = null;
                    // eventDetail.ecgTerm = null;
                    // eventDetail.chartObj = null;
                    // if(eventDetail.ecgJson !== null && eventDetail.ecgJson.length > 0) {
                    //     eventDetail.arrhythmiaStart = eventDetail.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS];
                    //     eventDetail.arrhythmiaEnd = eventDetail.ecgJson[eventDetail.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS];
                    //     let ecg = _getEcgDatas(0, 0, eventDetail.ecgJson);
                    //     if (ecg !== null) {
                    //         eventDetail.ecgTerm = ecg.term;
                    //         eventDetail.ecgJson = ecg.datas;
                    //     }
                    //     eventDetail.chartObj = {
                    //         d3: new customD3(BIO_SIGNAL_UTIL.GET_D3_CHART_OPTIONS(eventDetail, true, 8)),
                    //         lineGenerator: null,
                    //         path: null
                    //     };
                    //     eventDetail.chartObj.d3.initChart();
                    //     let initInfo = {
                    //         'ecgFor10FindDataTerm': 10,
                    //         'nowMv': 10,
                    //         'chartOption.color.unitLine': UTIL.INFO.ECG_CHART.COLOR.UNIT_LINE,
                    //         'chartOption.color.unitText': UTIL.INFO.ECG_CHART.COLOR.UNIT_TEXT
                    //     }
                    //     D3_FOR_STRIP_UTIL.STRIP_INFO = D3_FOR_STRIP_UTIL._getStripInfoClass(initInfo);
                    //     // 단위 표시
                    //     console.log("eventDetail.ecgTerm:::::::::", eventDetail.ecgTerm);
                    //     D3_FOR_STRIP_UTIL._runEcg10StripBackgroundLineForDrawForNew(eventDetail.chartObj, eventDetail.ecgTerm);
                    //     let position = D3_FOR_STRIP_UTIL._changeStripFor10UnitParamPositionForNew(eventDetail.chartObj, eventDetail.ecgTerm);
                    //     D3_FOR_STRIP_UTIL._ecgDrawUnitOn10StripForNew(eventDetail.chartObj, 10, position, `create`, eventDetail.ecgTerm);
                    //     D3_FOR_STRIP_UTIL._changeStripFor10DateTimeTermText(eventDetail.chartObj, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), `create`, position);
                    //     // D3_FOR_STRIP_UTIL._changeStripFor10BaselineText(eventDetail.chartObj, `create`, position);
                    //
                    //     // svg에 생성할 도형 추가
                    //     eventDetail.chartObj.path = eventDetail.chartObj.d3.svgObj.org.append("path");
                    //
                    //     // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
                    //     eventDetail.chartObj.linearGenerator = d3.line();
                    //     eventDetail.chartObj.linearGenerator.x(d => eventDetail.chartObj.d3.scale.x(d[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]));
                    //     eventDetail.chartObj.linearGenerator.y(d => eventDetail.chartObj.d3.scale.y(d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE]));
                    //     // null 데이타는 공백으로 처리하는 부분
                    //     eventDetail.chartObj.linearGenerator.defined(function (d) { return d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] !== null; });
                    //
                    //     // 챠트 그리기
                    //     // eventDetail.chartObj.path.data(CONST.UTIL.GET_ECG_DATA(eventDetail.ecgJson));
                    //     eventDetail.chartObj.path.data(eventDetail.ecgJson);
                    //     eventDetail.chartObj.path.attr("d", eventDetail.chartObj.linearGenerator(eventDetail.ecgJson));
                    //     eventDetail.chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[type].chartOption.fill);
                    //     eventDetail.chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[type].chartOption.stroke_width);
                    //     eventDetail.chartObj.path.attr("stroke", UTIL.INFO.ECG_CHART.COLOR.LINE);
                    //
                    //     // 부정맥 표시
                    //     let size = eventDetail.chartObj.d3.getSvgSize();
                    //     let xStart = eventDetail.chartObj.d3.scale.x(eventDetail.arrhythmiaStart);
                    //     let xEnd = eventDetail.chartObj.d3.scale.x(eventDetail.arrhythmiaEnd);
                    //     let info = {
                    //         y: 0,
                    //         x: xStart,
                    //         width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
                    //         height: size.height,
                    //         color: ARRHYTHMIA_CONST.LEVEL.RGB[eventDetail.alarmLevel],
                    //         startSeconds: eventDetail.arrhythmiaStart,
                    //         endSeconds: eventDetail.arrhythmiaEnd
                    //     }
                    //     let arrhy = eventDetail.chartObj.d3.svgObj.org.append("g")
                    //     arrhy.style("opacity", 1);
                    //     let rect = arrhy.append("rect")
                    //         .attr("x", info.x)
                    //         .attr("y", info.y)
                    //         .attr("width", info.width)
                    //         .attr("height", info.height)
                    //         .attr("fill", info.color)
                    //         .attr("opacity", 0.2);
                    //     rect = arrhy.append("rect");
                    //     rect.attr("x", info.x);
                    //     rect.attr("y", info.y);
                    //     rect.attr("width", info.width);
                    //     rect.attr("height", info.height);
                    //     rect.attr("stroke", info.color);
                    //     rect.attr("fill", `transparent`);
                    //     rect.attr("opacity", 1);
                    // }
                }
                else{
                    $(`.btn-expand-wave.toggle-button`).removeClass('selected');
                    $(this).closest(`.top`).next(".wave").stop().slideToggle(300); // 자신 토글
                    $(this).closest(`li`).siblings("li").find(`.wave`).slideUp(300); // 자신을 제외한 나머지 닫기
                }
            });

            // 상세보기 페이지로
            CUSTOM.EVENT.HTML.push(".alarm-caption");
            $(".alarm-caption").off("click").click(function (e) {
                etc.stopBubbling(e);
                let bioSignalEventId = $(this).closest(`.recording-list-detail`).attr(`data-id`);
                // GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.ALARM.NAME`, $(this).closest(`.recording-list-detail`).attr(`data-alarm-name`), true);
                // GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.VIRTUAL_NUMBER`, $(this).closest(`.recording-list-detail`).attr(`data-virtual-number`), true);
                // GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.TOTAL_COUNT`, $(this).closest(`.recording-list-detail`).attr(`data-total-count`), true);
                // GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.ALARM_LEVEL`, Number($(this).closest(`.recording-list-detail`).attr(`data-alarm-level`)), true);
                // GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.ALARM_CODE`, $(this).closest(`.recording-list-detail`).attr(`data-alarm-code`), true);
                // let virtualNumber = $(this).closest(`.recording-list-detail`).attr(`data-virtual-number`);
                // let totalCount = $(this).closest(`.recording-list-detail`).attr(`data-total-count`);
                // let alarmCode = $(this).closest(`.recording-list-detail`).attr(`data-alarm-code`);
                // let alarmName = $(this).closest(`.recording-list-detail`).attr(`data-alarm-name`);
                // etc.move(`/monitoring/recording-detail?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}&bioSignalEventId=${bioSignalEventId}&alarmCode=${alarmCode}&alarmName=${alarmName}&virtualNumber=${virtualNumber}&totalCount=${totalCount}`);
                UTIL._MOVE_TO_RECODING_DETAIL_FROM_ALARM_MODAL($(this).closest(`.recording-list-detail`));
            });
        }
        else {
            const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
            const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
            const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
            const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
            const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
            let initInfo = {
                'stripChoiceSeconds.for10': 0,
                'stripChoiceSeconds.forMiddle': 0,
                'ecgFor10FindDataTerm': 10,
                'ecgForMiddleFindDataTerm': 180,
                'ecgForMiddleCount': 3,
                'ecgBaseline': 0,
                'type': CUSTOM.DEVICE.TYPE.STR.ECG,
                'nowMv': 10,
                'chartOption.background.useImage': false,
                'chartOption.color.line': `#2d2d2d`,
                'chartOption.color.unitLine': `#2d2d2d`,
                'chartOption.color.unitText': `#2d2d2d`,
                'ecgFor10Edit.mode': null,
                'ecgFor10Edit.action': null,
                'ecgFor10Edit.caliper.start': -1,
                'ecgFor10Edit.caliper.end': -1,
                'ecgFor10Edit.addRhythm.start': -1,
                'ecgFor10Edit.addRhythm.end': -1,
                'ecgFor10Edit.endCallback': null,
                'arrhythmiaLevel': ARRHYTHMIA_CONST.LEVEL,
                'arrhythmiaInfo': ARRHYTHMIA_CONST.INFO,
                '_clickTriggerForTrend': TREND_UTIL.CLICK_TRIGGER_FOR_TREND,
                'trend.util.selectedLine': TREND_DATA.UTIL.selectedLine,
                '_clickArrhythmiaEditOn10': ADD_RHYTHM_EVENT.MODIFY_BUTTON_EVENT
            }
            TREND_DATA.MOUSE.action.click.callback = TREND_UTIL.RUN_DRAW_FOR_UNDER_STRIP;
            // D3_FOR_STRIP_UTIL.STRIP_INFO = D3_FOR_STRIP_UTIL._getStripInfoClass(initInfo);
            // GBL.CONSTANTS.multiSet(`STRIP_INFO`, initInfo);
            const _d = GBL.CONSTANTS.get(`FULL-MONITORING.RECORDING.DATAS`);
            const _runDrawChart = function(clickSeconds, eventId = null) {
                let response = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), eventId);
                let _center = clickSeconds;
                let _r = null;
                if (_d !== null) {
                    for (let i = 0; i < _d.length; i++) {
                        if (_d[i].bioSignalEventId === eventId) {
                            _r = _d[i];
                            if (response.result === true) {
                                if (response.bioSignalEvent !== null) {
                                    if (response.bioSignalEvent.seconds > 0 && response.bioSignalEvent.endSeconds > 0) {
                                        _r.detailInfo = response.bioSignalEvent;
                                    }
                                }
                            }
                            break;
                        }
                    }
                    initInfo.arrhythmiaDatas = [{
                        // startSeconds: _r.seconds > 0 ? _r.seconds : (_r.ecgJson !== null ? (_r.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                        // endSeconds: _r.endSeconds > 0 ? _r.endSeconds : (_r.ecgJson !== null ? (_r.ecgJson[_r.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                        startSeconds: _r.detailInfo.seconds > 0 ? _r.detailInfo.seconds : (_r.ecgJson !== null ? (_r.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                        endSeconds: _r.detailInfo.endSeconds > 0 ? _r.detailInfo.endSeconds : (_r.ecgJson !== null ? (_r.ecgJson[_r.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                        arrhythmiaTypeCode: _r.hasOwnProperty(`arrhythmiaTypeCode`) === true ? _r.arrhythmiaTypeCode : null,
                        arrhythmiaCode: _r.hasOwnProperty(`arrhythmiaCode`) === true ? _r.arrhythmiaCode :  null,
                        bioSignalEventId: _r.bioSignalEventId,
                        eventType: _r.eventType,
                        alarmLevel: _r.alarmLevel
                    }];
                    if (_r.detailInfo.seconds > 0 && _r.detailInfo.endSeconds > 0) {
                        _center = ((_r.detailInfo.endSeconds - _r.detailInfo.seconds) / 2) + _r.detailInfo.seconds;
                    }
                }
                GBL.CONSTANTS.multiSet(`STRIP_INFO`, initInfo);
                TREND_UTIL.RUN_DRAW_FOR_UNDER_STRIP(_center);
            }
            const _getEventElapsedSeconds = function(eventDateTime) {
                return Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date(eventDateTime));
            }
            const _setLastBioSignal = function(paramEventId) {
                for (let i = 0; i < _d.length; i++) {
                    if (_d[i].bioSignalEventId === paramEventId) {
                        REVIEW_UTIL.VIEW_LAST_BIO_SIGNAL(_d[i]);
                        break;
                    }
                }
                $(`.focus-div .alarm-list-cont .alarm-list`).removeClass(`selected`);
                $(".alarm-list").each(function(index, item) {
                    if (Number($(item).attr(`data-id`)) === paramEventId) {
                        $(item).addClass(`selected`);
                        return false;
                    }
                });
            }
            if ($(`#choiceEventDateTime`).val() === ``) {
                if ($(".alarm-list").length > 0) {
                    $(".alarm-list").each(function(index, item) {
                        _runDrawChart(_getEventElapsedSeconds(new Date($(item).attr(`data-event-date-time`))), Number($(item).attr(`data-id`)));
                        _setLastBioSignal(Number($(item).attr(`data-id`)));
                        return false;
                    });
                }
                else {
                    _runDrawChart(_getEventElapsedSeconds(new Date()));
                }
            }
            CUSTOM.EVENT.HTML.push("#choiceEventDateTime");
            $("#choiceEventDateTime").off("change").change(function (e) {
                etc.stopBubbling(e);
                _runDrawChart(_getEventElapsedSeconds(new Date($(this).val())), Number($(this).attr(`data-id`)));
            });

            CUSTOM.EVENT.HTML.push(".alarm-list");
            $(".alarm-list").off("click").click(function (e) {
                etc.stopBubbling(e);
                $("#choiceEventDateTime").val($(this).attr(`data-event-date-time`));
                $("#choiceEventDateTime").attr(`data-id`, $(this).attr(`data-id`));
                $("#choiceEventDateTime").trigger(`change`);
                _setLastBioSignal(Number($(this).attr(`data-id`)));
                // for (let i = 0; i < _d.length; i++) {
                //     if (_d[i].bioSignalEventId === Number($(this).attr(`data-id`))) {
                //         _setLastBioSignal(_d[i]);
                //         break;
                //     }
                // }
            });
        }
    },
    'SELECT_BOX_CALLBACK': function(selectedItem){
        let addHours = selectedItem.attr(`data-hour`);
        let calcStartDate = UTIL.INFO.DEFAULT_START_DATE;
        let nowDate = null;
        if (addHours !== `all`) {
            calcStartDate = UTIL.GET_START_DATE(addHours);
        }
        $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
        $(`#endDate`).val(UTIL.INFO.DEFAULT_END_DATE.toString(`yyyy-MM-dd`));
        $('#searchTerm').val(addHours);
        $(`#recording_currentPage`).val(1);
        UTIL.GET_DATA();
    },
}