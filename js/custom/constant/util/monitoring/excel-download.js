`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */



const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);

const common = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'SEARCH_DATAS': null,
    'MIN_MAX': null,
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
        'USE_PAGING': false,
        'USE_DATA_EVENT': true,
        'FORM_NAME': `searchForm`
    },
    'GET_START_DATE': function(addHours = null) {
        let calcStartDate = new Date();
        if (addHours !== null) {
            calcStartDate.add({hours: (addHours - 24) * -1});
            if (calcStartDate < UTIL.INFO.DEFAULT_START_DATE) {
                calcStartDate = UTIL.INFO.DEFAULT_START_DATE;
            }
        }
        else {
            calcStartDate = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        }
        return calcStartDate;
    },
    'GET_DATA': function() {
        let date = new Date();
        let formData = etc.formParser(UTIL.INFO.FORM_NAME);
        if (etc.validate.term(new Date(`${$(`#startDate`).val()} 00:00:00`), new Date(`${$(`#endDate`).val()} 00:00:00`)) === false) {
            let passingParameter = {
                time: 3000,
                bg: `bgRed`,
                text: `검색 기간이 올바르지 않습니다! 정확히 입력하세요!`,
                position: `top-center`
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return false;
        }
        $(UTIL.INFO.DATA_TABLE_SELECTOR).html(``);
        etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), common.searching);

        let pageNumber = 1;
        let count = UTIL.INFO.PAGE_PER_DATA_COUNT;
        if($('#recording_currentPage').length > 0) {
            pageNumber = Number($('#recording_currentPage').val());
            count = Number($('#recording_dataPerPage').val());
        }
        const passingParams = {
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                pageNumber: pageNumber,
                count: 9999,
                search: formData.search,
                startDateTime: `${$(`#startDate`).val()} 00:00:00`,
                endDateTime: `${$(`#endDate`).val()} 23:59:59`,
                order: "DESC",
                alarmCodeList: JSON.parse(formData.alarmCodeList),
                includeOtherLead: true
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_TREND_PAGE}`,
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'sendTimeStamp': date.getTime(),
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': `EXCEL_DOWNLOAD_GET_DATA`,
            'add': {
                'measurement': GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)
            }
        }
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.PARSING_DATA, passingParams, `EXCEL_DOWNLOAD_GET_DATA`, {useClose: true, functionCreate: custom.process.setWorkerApi, workerKey: `GLOBAL.WORKER.API`});
    },
    'PARSING_DATA': async function(result) {
        const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);

        // const measurement = result.measurement;
        // const date = result.date;
        const response = result.response;
        response.CONST = BIO_SIGNAL_CONST;

        $(UTIL.INFO.DATA_TABLE_SELECTOR).html(``);
        if (result.response.bioSignalsTrendDataList !== null) {
            UTIL.SEARCH_DATAS = result.response.bioSignalsTrendDataList;
            UTIL.MIN_MAX = result.response.isFind;
            etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), UTIL.INFO.DATA_TABLE_DESIGN, response);
            if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                GBL.CONSTANTS.set(`FULL-MONITORING.RECORDING.DATAS`, result.response.bioSignalsTrendDataList, true);
            }
            $(`#recording-pagination`).show();
        }
        else {
            etc.setHtmlParsing($(UTIL.INFO.DATA_TABLE_SELECTOR), common.not_found);
            $(`#recording-pagination`).hide();
        }
        if (UTIL.INFO.USE_PAGING === true) {
            let pagingParameter = {
                prefix: "recording",
                divName: "#recording-pagination",
                totalData: response.totalCount,
                callback: UTIL.GET_DATA,
                callbackRun: false,
                dataPerPage: UTIL.INFO.PAGE_PER_DATA_COUNT,
                pageCount: UTIL.INFO.PAGE_PER_PAGE_COUNT,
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
    },
    'EXCEL': function(datas, fileName = `excel`, sheetName = `sheet`, useColumn = {hr: true, spo2: true, temp: true}) {
        let hr = -1;
        let spo2 = -1;
        let temp = -1;
        let pt = 1;
        const changeColor = function (sheet) {
            if (UTIL.MIN_MAX.max.hr !== false && hr > 0) {
                sheet.getRow(UTIL.MIN_MAX.max.hr + 1).getCell(hr).font = {color: {argb: "ffff0000"}, bold: true};
            }
            if (UTIL.MIN_MAX.min.hr !== false && hr > 0) {
                sheet.getRow(UTIL.MIN_MAX.min.hr + 1).getCell(hr).font = {color: {argb: "ff0000ff"}, bold: true};
            }
            if (UTIL.MIN_MAX.max.spo2 !== false && spo2 > 0) {
                sheet.getRow(UTIL.MIN_MAX.max.spo2 + 1).getCell(spo2).font = {color: {argb: "ffff0000"}, bold: true};
            }
            if (UTIL.MIN_MAX.min.spo2 !== false && spo2 > 0) {
                sheet.getRow(UTIL.MIN_MAX.min.spo2 + 1).getCell(spo2).font = {color: {argb: "ff0000ff"}, bold: true};
            }
            if (UTIL.MIN_MAX.max.temp !== false && temp > 0) {
                sheet.getRow(UTIL.MIN_MAX.max.temp + 1).getCell(temp).font = {color: {argb: "ffff0000"}, bold: true};
            }
            if (UTIL.MIN_MAX.min.temp !== false && temp > 0) {
                sheet.getRow(UTIL.MIN_MAX.min.temp + 1).getCell(temp).font = {color: {argb: "ff0000ff"}, bold: true};
            }
        }
        const header = [
            // {
            //     key: "virtualNumber",
            //     header: "번호",
            //     width: 10,
            //     style: { numFmt: '#,##0;' }
            // },
            // {
            //     key: "ward",
            //     header: "병동",
            //     width: 20,
            //     style: { numFmt: '#,##0;' }
            // },
            // {
            //     key: "sickRoom",
            //     header: "병실",
            //     width: 15,
            //     style: { numFmt: '#,##0;' }
            // },
            // {
            //     key: "sickBed",
            //     header: "병상",
            //     width: 15,
            //     style: { numFmt: '#,##0;' }
            // },
            // {
            //     key: "parsingMaskingName",
            //     header: "이름",
            //     width: 30
            // },
            // {
            //     key: "parsingGender",
            //     header: "성별",
            //     width: 10
            // },
            // {
            //     key: "parsingAge",
            //     header: "나이",
            //     width: 10
            // },
            // {
            //     key: "patientCode",
            //     header: "MRN",
            //     width: 30
            // }
            {
                key: "dateTime",
                header: "시간",
                width: 25
            }
        ];
        if (useColumn.hr === true) {
            hr = ++pt;
            header.push({
                key: "hr",
                header: "HR",
                width: 10
            });
        }
        if (useColumn.spo2 === true) {
            spo2 = ++pt;
            header.push({
                key: "spo2",
                header: "SPO2",
                width: 10
            });
        };
        if (useColumn.temp === true) {
            temp = ++pt;
            header.push({
                key: "temp",
                header: "TEMP",
                width: 10
            });
        };
        // header.push({
        //     key: "dateTime",
        //     header: "시간",
        //     width: 25
        // });
        custom.etc.excelDownload(fileName, sheetName, header, datas, changeColor);
    },
}


export const EVENT = {
    'INDEX': async function() {
        const _dateSelected = function(choice, obj) {
            $(`#${obj.id}`).val(choice.substr(0, 10));
        }
        const _getPickerOptions = function(yearRange, minDate, maxDate) {
            return {
                controlType: 'select',
                dateFormat: 'yy-mm-dd', // 일 표시 형식
                yearRange: `2021:${yearRange}`,
                dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
                monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
                monthNames: ['1월.', '2월.', '3월.', '4월.', '5월.', '6월.', '7월.', '8월.', '9월.', '10월.', '11월.', '12월.'],
                yearSuffix: `년`,
                minDate: minDate,
                maxDate: maxDate,
                showButtonPanel: false,
                onSelect: _dateSelected,
            }
        }
        const _selectBoxCallback = function(selectedItem =  null) {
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
        }
        const _selectBoxEvent = function() {
            SELECT_BOX_EVENT.ON_CLICK(`.select-box.sort-type-select`, `.option-list`, `.option-item`, `.label`, `selected`, _selectBoxCallback);
        }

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
                let calcStartDate = UTIL.INFO.DEFAULT_START_DATE;
                if ($('#searchTerm').val() !== `all`) {
                    calcStartDate = UTIL.GET_START_DATE($('#searchTerm').val());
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
        CUSTOM.EVENT.HTML.push(".button-search");
        $(".button-search").off("click").click(function (e) {
            etc.stopBubbling(e);
            $(`#recording_currentPage`).val(1);
            UTIL.GET_DATA();
        });
        // 엑셀 다운로드
        CUSTOM.EVENT.HTML.push(".button-excel");
        $(".button-excel").off("click").on("click", function (e) {
            etc.stopBubbling(e);
            const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            const fileName = `${measurement.ward}-${measurement.sickRoom}-${measurement.sickBed}-${measurement.name}(${custom.etc.genderParsing(measurement.gender, false)},${custom.etc.ageParsing(measurement.birthday, measurement.age)})_${measurement.patientCode}_${new Date().toString(`yyyyMMdd.HHmmss`)}`;
            UTIL.EXCEL(UTIL.SEARCH_DATAS, fileName, null, {hr: $(`#use-hr`).is(":checked"), spo2: $(`#use-spo2`).is(":checked"), temp: $(`#use-temp`).is(":checked")});
        });

        // 항목 노출여부
        CUSTOM.EVENT.HTML.push(".use-data");
        $(".use-data").off("click").on("click", function (e) {
            const choiceObject = $(`.column-${$(this).attr('data-type')}`);
            if ($(this).is(":checked") === true) {
                choiceObject.show();
            }
            else {
                choiceObject.hide();
            }
        });

        let nowDate = new Date();
        let calcStartDate = UTIL.GET_START_DATE();
        $(`#startDate`).datetimepicker(_getPickerOptions(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
        $(`#endDate`).datetimepicker(_getPickerOptions(nowDate.getFullYear(), UTIL.INFO.DEFAULT_START_DATE, nowDate.toString(`yyyy-MM-dd`)));
        $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
        $('.calendar_btn').on('click', function(e) {
            etc.stopBubbling(e);
            $(`#${$(this).attr(`data-input-id`)}`).timepicker('show');
        });
    },
    'DATA': async function() {

    }
}