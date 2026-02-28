`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {
    const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
    const {CONST: REPORT_CONST} = await import(`/js/custom/constant/monitoring/report.js${ver_string}`);
    const {CONST: RECORDING_CONST} = await import(`/js/custom/constant/monitoring/recording.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
    const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
    const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    // const {EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/event/monitoring/recording.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/recording.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/recording.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_RECORDING': LANGUAGE}, true);

    // let selectedDatas = [];
    // const _buttonActive = function(selector, active = true) {
    //     $(selector).css(`color`, `var(--default)`);
    //     $(selector).css(`background-color`, `var(--disabled)`);
    //     $(selector).css(`border-color`, `var(--disabled)`);
    //     $(selector).css(`cursor`, `default`);
    //     $(selector).removeClass(`active`);
    //     if (active === true) {
    //         $(selector).addClass(`active`);
    //         $(selector).css(`color`, `var(--white)`);
    //         $(selector).css(`background-color`, `var(--primary)`);
    //         $(selector).css(`border-color`, `var(--primary)`);
    //         $(selector).css(`cursor`, `pointer`);
    //     }
    // }
    // const _dataPush = function() {
    //     selectedDatas = [];
    //     $(`.data-checkbox`).each(function(index, item) {
    //         if ($(item).is(':checked') === true) {
    //             selectedDatas.push(Number($(item).attr(`data-id`)));
    //         }
    //     });
    // }
    // const _dataUpdateReportStatus = function(dataId, ReportValue) {
    //     let passingParams = {
    //         requester: GBL.ACCOUNT.INFO.userCode,
    //         measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
    //         bioSignalEventId: dataId,
    //         report: ReportValue
    //     }
    //     return custom.request.api(BIO_SIGNAL_API.UPDATE_EVENT_INFO, passingParams);
    // }
    const _setAddEvent = function(content = `index`) {
        // let defaultStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        RECORDING_UTIL.INFO.DEFAULT_START_DATE = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        RECORDING_UTIL.INFO.DEFAULT_END_DATE = new Date(new Date().toString(`yyyy-MM-dd 23:59:59`));
        if (content === `index`) {
            const selectBoxCallback = function(selectedItem) {
                if(selectedItem.attr(`data-hour`)){
                    RECORDING_EVENT.SELECT_BOX_CALLBACK(selectedItem);
                }
                if (selectedItem.attr(`data-type`) === `measurement-history`) {
                    etc.move(`/monitoring/recording?measurementCode=${selectedItem.attr(`data-code`)}`)
                }
            }
            RECORDING_EVENT.INDEX();
            SELECT_BOX_EVENT.ON_CLICK("#measurement-history-select-box.select-box"," .option-list",".option-item",".label","selected", selectBoxCallback);

            // const _dateSelected = function(choice, obj) {
            //     $(`#${obj.id}`).val(choice.substr(0, 10));
            // }
            // const _getPickerOptions = function(yearRange, minDate, maxDate) {
            //     return {
            //         controlType: 'select',
            //         dateFormat: 'yy-mm-dd', // 일 표시 형식
            //         yearRange: `2021:${yearRange}`,
            //         dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
            //         monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
            //         monthNames: ['1월.', '2월.', '3월.', '4월.', '5월.', '6월.', '7월.', '8월.', '9월.', '10월.', '11월.', '12월.'],
            //         yearSuffix: `년`,
            //         minDate: minDate,
            //         maxDate: maxDate,
            //         showButtonPanel: false,
            //         onSelect: _dateSelected,
            //     }
            // }
            // const _getStartDate = function(addHours = 24) {
            //     let calcStartDate = new Date();
            //     calcStartDate.add({hours: addHours * -1});
            //     if (calcStartDate < defaultStartDate) {
            //         calcStartDate = defaultStartDate;
            //     }
            //     return calcStartDate;
            // }
            // const _selectBoxCallback = function(selectedItem =  null) {
            //     let addHours = selectedItem.attr(`data-hour`);
            //     let calcStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
            //     let nowDate = null;
            //     if (addHours !== `all`) {
            //         calcStartDate = _getStartDate(addHours);
            //     }
            //     $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
            //     _getData();
            // }
            // const _selectBoxEvent = function() {
            //     SELECT_BOX_EVENT.ON_CLICK(`.select-box.sort-type-select`, `.option-list`, `.option-item`, `.label`, `selected`, _selectBoxCallback);
            // }
            // CUSTOM.EVENT.HTML.push(`#chk-alarm-all`);
            // $(`#chk-alarm-all`).off(`change`).change(function (e) {
            //     if ($(this).is(':checked') === true) {
            //         $(`.data-checkbox`).prop(`checked`, true);
            //         _buttonActive(`.btn.btn-delete`, true);
            //         _buttonActive(`.btn.btn-contain-report`, true);
            //         _dataPush();
            //     }
            //     else {
            //         $(`.data-checkbox`).prop(`checked`, false);
            //         _buttonActive(`.btn.btn-delete`, false);
            //         _buttonActive(`.btn.btn-contain-report`, false);
            //         selectedDatas = [];
            //     }
            // });
            //
            // CUSTOM.EVENT.HTML.push(".btn-delete");
            // $(".btn-delete").off("click").click(function (e) {
            //     const _process = function() {
            //         let resultOkCount = selectedDatas.length;
            //         for (let i = 0; i < selectedDatas.length; i++) {
            //             let passingParams = {
            //                 requester: GBL.ACCOUNT.INFO.userCode,
            //                 measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
            //                 bioSignalEventId: selectedDatas[i]
            //             }
            //             let response = custom.request.api(BIO_SIGNAL_API.DELETE_EVENT_INFO, passingParams);
            //             if(response.result === true) {
            //                 resultOkCount--;
            //                 if (resultOkCount === 0) {
            //                     let passingParameter = {
            //                         time: 3000,
            //                         bg: `bgBlue`,
            //                         text: `정상적으로 삭제 됐습니다`,
            //                     }
            //                     Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //                     _getData();
            //                     modal.globalClose(modalId);
            //                 }
            //             }
            //         }
            //     }
            //     if (selectedDatas.length <= 0) {
            //         return;
            //     }
            //
            //     let modalId = "customAlertForEventDelete";
            //     let initParameter = {
            //         msg: `해당 이벤트를 삭제 하시겠습니까?`,
            //         id: modalId,
            //         isBackgroundClickForClose: false,
            //         button: {
            //             ok: {
            //                 isUse: false
            //             },
            //             del: {
            //                 callback: [
            //                     {
            //                         name: _process,
            //                         params: [null]
            //                     },
            //                     {
            //                         name: modal.globalClose,
            //                         params: [modalId]
            //                     }
            //                 ]
            //             },
            //             cancel: {
            //                 callback: [
            //                     {
            //                         name: etc.isFormSubmit,
            //                         params: ["dataFormForDelete", "end"]
            //                     },
            //                     {
            //                         name: modal.globalClose,
            //                         params: [modalId]
            //                     }
            //                 ]
            //             }
            //         }
            //     }
            //     Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
            // });
            //
            // CUSTOM.EVENT.HTML.push(".btn-contain-report");
            // $(".btn-contain-report").off("click").click(function (e) {
            //     const _process = function() {
            //         let resultOkCount = selectedDatas.length;
            //         for (let i = 0; i < selectedDatas.length; i++) {
            //             let response = _dataUpdateReportStatus(selectedDatas[i], BIO_SIGNAL_CONST.REPORT_TYPE.CODE.PRINT);
            //             if(response.result === true) {
            //                 resultOkCount--;
            //                 if (resultOkCount === 0) {
            //                     let passingParameter = {
            //                         time: 3000,
            //                         bg: `bgBlue`,
            //                         text: `정상적으로 보고서에 포함 됐습니다`,
            //                     }
            //                     Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //                     _getData();
            //                     modal.globalClose(modalId);
            //                 }
            //             }
            //         }
            //     }
            //     if (selectedDatas.length <= 0) {
            //         return;
            //     }
            //
            //     let modalId = "customAlertForEventDelete";
            //     let initParameter = {
            //         msg: `해당 이벤트를 보고서에 포함 하시겠습니까?`,
            //         id: modalId,
            //         isBackgroundClickForClose: false,
            //         button: {
            //             ok: {
            //                 callback: [
            //                     {
            //                         name: _process,
            //                         params: [null]
            //                     },
            //                     {
            //                         name: modal.globalClose,
            //                         params: [modalId]
            //                     }
            //                 ]
            //             },
            //             del: {
            //                 isUse: false
            //             },
            //             cancel: {
            //                 callback: [
            //                     {
            //                         name: etc.isFormSubmit,
            //                         params: ["dataFormForDelete", "end"]
            //                     },
            //                     {
            //                         name: modal.globalClose,
            //                         params: [modalId]
            //                     }
            //                 ]
            //             }
            //         }
            //     }
            //     Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
            // });
            //
            // // 검색 구간 설정
            // _selectBoxEvent();
            // CUSTOM.EVENT.HTML.push(".check-search-period-type");
            // $(".check-search-period-type").off("change").change(function (e) {
            //     etc.stopBubbling(e);
            //     console.log("$(this).val()::::", $(this).val());
            //     if ($(this).val() === `term`) {
            //         _selectBoxEvent();
            //         $(`.select-box.sort-type-select`).removeClass(`disabled`);
            //         $(`.calendar_btn`).prop(`disabled`, true);
            //         $(`.calendar_btn`).css(`cursor`, `default`);
            //         $(`#startDate`).prop(`disabled`, true);
            //         $(`#endDate`).prop(`disabled`, true);
            //     }
            //     else if ($(this).val() === `choice`) {
            //         $(`.select-box.sort-type-select`).unbind();
            //         $(`.select-box.sort-type-select`).addClass(`disabled`);
            //         $(`.calendar_btn`).prop(`disabled`, false);
            //         $(`.calendar_btn`).css(`cursor`, `pointer`);
            //         $(`#startDate`).prop(`disabled`, false);
            //         $(`#endDate`).prop(`disabled`, false);
            //     }
            // });
            //
            // // 조회
            // CUSTOM.EVENT.HTML.push(".btn-date-inquiry");
            // $(".btn-date-inquiry").off("click").click(function (e) {
            //     etc.stopBubbling(e);
            //     _getData();
            // });
            //
            // // 달력 설정
            // // let defaultStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
            // // let calcStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
            // // let nowDate = new Date();
            // // calcStartDate.add({days: -1});
            // // console.log("defaultStartDate:::", defaultStartDate.toString(`yyyy-MM-dd 00:00:00`));
            // // console.log("calcStartDate:::", calcStartDate.toString(`yyyy-MM-dd 00:00:00`));
            //
            // let nowDate = new Date();
            // let calcStartDate = _getStartDate();
            // $(`#startDate`).datetimepicker(_getPickerOptions(nowDate.getFullYear(), defaultStartDate, nowDate.toString(`yyyy-MM-dd`)));
            // $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
            // $(`#endDate`).datetimepicker(_getPickerOptions(nowDate.getFullYear(), defaultStartDate, nowDate.toString(`yyyy-MM-dd`)));
            // $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
            // $('.calendar_btn').on('click', function(e) {
            //     etc.stopBubbling(e);
            //     $(`#${$(this).attr(`data-input-id`)}`).timepicker('show');
            // });

            // 10초 스트립 캡쳐 기능 활성화 관련(트렌드 등등 로딩이 필요해.. 이곳에서 1초 후 실행)
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).SPECIAL.UNIT_ECG_CAPTURE === true) {
                const _run = async function() {
                    if ($(`.recording-list-detail`).length > 0) {
                        $(`#wrap`).attr(`data-html2canvas-ignore`, `true`);
                        const {UTIL: REPORT_TO_MODAL_UTIL} = await import(`/js/custom/constant/util/monitoring/report-to-modal-recording.js${ver_string}`);
                        REPORT_TO_MODAL_UTIL.RUN_REVIEW();
                    }
                    setTimeout(function() {
                        _run();
                    }, 100);
                }
                setTimeout(function() {
                    _run();
                }, 100);
            }
        }
        else if (content === `data`) {
            RECORDING_EVENT.DATA();
            // CUSTOM.EVENT.HTML.push(`.data-checkbox`);
            // $(`.data-checkbox`).off(`change`).change(function (e) {
            //     _dataPush();
            //     if (selectedDatas.length > 0) {
            //         _buttonActive(`.btn.btn-delete`, true);
            //         _buttonActive(`.btn.btn-contain-report`, true);
            //     }
            //     else {
            //         _buttonActive(`.btn.btn-delete`, false);
            //         _buttonActive(`.btn.btn-contain-report`, false);
            //     }
            // });
            //
            // CUSTOM.EVENT.HTML.push(".btn-include-report");
            // $(".btn-include-report").off("click").click(function (e) {
            //     let printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.PRINT;
            //     let msg = `정상적으로 보고서에 포함 됐습니다`;
            //     let text = `보고서에 포함됨`;
            //     if ($(this).hasClass(`selected`) === true) {
            //         printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE;
            //         msg = `정상적으로 보고서에 제외 됐습니다`;
            //         text = `보고서에 포함`;
            //     }
            //     let response = _dataUpdateReportStatus(Number($(this).closest(`li`).attr(`data-id`)), printStatus);
            //     if(response.result === true) {
            //         let passingParameter = {
            //             time: 3000,
            //             bg: `bgBlue`,
            //             text: msg,
            //         }
            //         Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //         $(this).find(`.txt`).text(text);
            //         if (printStatus === BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE) {
            //             $(this).removeClass(`selected`);
            //             $(this).find(`.txt`).removeClass(`include`);
            //         }
            //         else {
            //             $(this).addClass(`selected`);
            //             $(this).find(`.txt`).addClass(`include`);
            //         }
            //     }
            // });
            //
            // // 자세히, 닫기 처리
            // CUSTOM.EVENT.HTML.push(".btn-expand-wave.toggle-button");
            // $(".btn-expand-wave.toggle-button").off("click").click(function () {
            //     // 해당 이벤트의 상세 내용 부르기(정보를 조회 했을 경우 바로 사용, 아닐 경우 조회 후 처리 되게 )
            //     let buttonObj = $(this);
            //     let type = "ECG";
            //     let bioSignalEventId = Number(buttonObj.closest(`li`).attr(`data-id`));
            //     // 시간차가 생겨서 나중에 데이타가 보일 수 있으니 무조건 조회하게 수정
            //     // if(typeof eventDetail[bioSignalEventId] === "undefined") {
            //     //     let temp = CONST.UTIL.SYNC_GET_EVENT_INFO(measurementInfo.measurementCode, bioSignalEventId);
            //     //     eventDetail[bioSignalEventId] = temp.bioSignalEvent;
            //     //     eventDetail[bioSignalEventId].chartObj = null;
            //     // }
            //     if($(this).hasClass("selected") === false) {
            //         let temp = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode, bioSignalEventId);
            //         const eventDetail = temp.bioSignalEvent;
            //         eventDetail.chartObj = null;
            //         if(eventDetail.ecgJson !== null && eventDetail.ecgJson.length > 0) {
            //             eventDetail.chartObj = {
            //                 d3: new customD3(BIO_SIGNAL_UTIL.GET_D3_CHART_OPTIONS(eventDetail, true)),
            //                 lineGenerator: null,
            //                 path: null
            //             };
            //             eventDetail.chartObj.d3.initChart();
            //             let initInfo = {
            //                 'ecgFor10FindDataTerm': 10,
            //                 'nowMv': 10,
            //             }
            //             D3_FOR_STRIP_UTIL.STRIP_INFO = D3_FOR_STRIP_UTIL._getStripInfoClass(initInfo);
            //             // 단위 표시
            //             let position = D3_FOR_STRIP_UTIL._changeStripFor10UnitParamPosition(eventDetail.chartObj);
            //             D3_FOR_STRIP_UTIL._ecgDrawUnitOn10Strip(eventDetail.chartObj, 10, position);
            //             D3_FOR_STRIP_UTIL._changeStripFor10DateTimeTermText(eventDetail.chartObj, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), `create`, position);
            //             // D3_FOR_STRIP_UTIL._changeStripFor10BaselineText(eventDetail.chartObj, `create`, position);
            //
            //             // svg에 생성할 도형 추가
            //             eventDetail.chartObj.path = eventDetail.chartObj.d3.svgObj.org.append("path");
            //
            //             // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
            //             eventDetail.chartObj.linearGenerator = d3.line();
            //             eventDetail.chartObj.linearGenerator.x(d => eventDetail.chartObj.d3.scale.x(d[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]));
            //             eventDetail.chartObj.linearGenerator.y(d => eventDetail.chartObj.d3.scale.y(d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE]));
            //             // null 데이타는 공백으로 처리하는 부분
            //             eventDetail.chartObj.linearGenerator.defined(function (d) { return d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] !== null; });
            //
            //             // 챠트 그리기
            //             // eventDetail.chartObj.path.data(CONST.UTIL.GET_ECG_DATA(eventDetail.ecgJson));
            //             eventDetail.chartObj.path.data(eventDetail.ecgJson);
            //             eventDetail.chartObj.path.attr("d", eventDetail.chartObj.linearGenerator(eventDetail.ecgJson));
            //             eventDetail.chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[type].chartOption.fill);
            //             eventDetail.chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[type].chartOption.stroke_width);
            //             eventDetail.chartObj.path.attr("stroke", `#1a1a1a`);
            //         }
            //     }
            //     $(this).closest(`.top`).next(".wave").stop().slideToggle(300); // 자신 토글
            //     $(this).toggleClass('selected').siblings().removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
            //     $(this).closest(`.top`).next(".wave").siblings(".wave").slideUp(300); // 자신을 제외한 나머지 닫기
            //
            //     // confirm 된 데이타는 confirm/remove 영역 삭제
            //     // 화면에 표시가 안되고, 먼저 처리를 하면 기존 사이즈를 알 수 없어, 표시후 처리
            //     // if(eventDetail.confirm === 1) {
            //     //     buttonDelete2(buttonObj.next(".table_content").find(".btn_confirm"));
            //     //     // buttonObj.next(".table_content").find(".btn_confirm").remove();
            //     // }
            // });
        }
    }
    const index = function(params = null) {
        // 검토의 트렌드에서 처리를 하는데, 만약 현재 트렌드를 가지않으면, 이벤트에서 이값으로 조회를 해버린다.
        // 그래서 초기
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`, null, true);
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        const [historyMeasurements, choiceMeasurement, sftpSetting] = MONITORING_MEASUREMENT_UTIL.GET_HISTORY_MEASUREMENT();
        GBL.CONSTANTS.set(`MONITORING.RECORDING.SFTP_SETTING`, sftpSetting);
        // 검색용 경보 리스트 조회
        BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {
            searchAlarmData: GBL.CONSTANTS.get(`MONITORING.RECORDING.SEARCH_ALARM_DATA`),
            loading: htmlForUnit.loading,
            historyMeasurements: historyMeasurements,
            choiceMeasurement: choiceMeasurement,
            RECORDING_CONST: RECORDING_CONST
        });
        _setAddEvent();
        _runProcess();
        // _getData();
        // SelectBioSignalEventSimplePage();
        custom.etc.removeLoading();
    }

    const _runProcess = function() {
        GBL.CONSTANTS.set(`CONSTANTS`, {REPORT_CONST_EVENT_TYPE_CODE: REPORT_CONST.EVENT_TYPE.CODE}, true);
        RECORDING_UTIL.INFO.DATA_TABLE_SELECTOR = `.recording-list`;
        RECORDING_UTIL.INFO.DATA_TABLE_DESIGN = html.dataTable;
        RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT = 10;
        RECORDING_UTIL.INFO.PAGE_PER_PAGE_COUNT = 10;
        RECORDING_UTIL.INFO.USE_PAGING = true;
        RECORDING_UTIL.INFO.USE_DATA_EVENT = true;
        RECORDING_UTIL.INFO.FORM_NAME = `searchForm`;
        RECORDING_UTIL.GET_DATA(RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT);
    }

    // const _getData = function() {
    //     $(`.recording-list-view .recording-list`).html(``);
    //     etc.setHtmlParsing($(`.recording-list-view .recording-list`), common.searching);
    //
    //     let pageNumber = 1;
    //     let count = 10;
    //     if($('#recording_currentPage').length > 0) {
    //         pageNumber = Number($('#recording_currentPage').val());
    //         count = Number($('#recording_pageCount').val());
    //     }
    //     let date = new Date();
    //     let formData = etc.formParser("searchForm");
    //     const passingParams = {
    //         'parameter': Object.assign(custom.request.getDefaultParam(true), {
    //             requester: GBL.ACCOUNT.INFO.userCode,
    //             measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
    //             pageNumber: pageNumber,
    //             count: count,
    //             search: formData.search,
    //             startDateTime: `${$(`#startDate`).val()} 00:00:00`,
    //             endDateTime: `${$(`#endDate`).val()} 23:59:59`,
    //             order: "DESC",
    //         }),
    //         'info': {
    //             'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_EVENT_PAGE}`,
    //             'token': GBL.ACCOUNT.TOKEN
    //         },
    //         'receiveParams': {
    //             'sendTimeStamp': date.getTime(),
    //         },
    //         'ver_string': ver_string,
    //         'PROCESS_TYPE': `RECODING_GET_DATA`
    //     }
    //     custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), _getParsing, passingParams);
    // }
    // const _getParsing = function(result) {
    //     console.log("result::::::::::", result);
    //     // const measurement = result.measurement;
    //     // const date = result.date;
    //     const response = result.response;
    //
    //     $(`.recording-list-view .recording-list`).html(``);
    //     if (result.response.bioSignalEventSimpleList !== null) {
    //         etc.setHtmlParsing($(`.recording-list-view .recording-list`), html.dataTable, response);
    //     }
    //     else {
    //         etc.setHtmlParsing($(`.recording-list-view .recording-list`), common.not_found);
    //     }
    //
    //     let pagingParameter = {
    //         prefix: "recording",
    //         divName: "#recording-pagination",
    //         totalData: response.totalCount,
    //         callback: _getData,
    //         callbackRun: false,
    //         dataPerPage: 10,
    //         pageCount: 10,
    //     }
    //     if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
    //         pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
    //         pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
    //         pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
    //     }
    //     Seers.Loader.moduleLoad("paging", "index", pagingParameter);
    //
    //     _setAddEvent(`data`);
    // }

    return {
        index: index,
    };
};

export { promise }