`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */

const promise = async() => {
    const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
    const {CONST: REPORT_CONST} = await import(`/js/custom/constant/monitoring/report.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: SELECT_WARD_BOX_UTIL} = await import(`/js/custom/constant/util/select-ward-box.js${ver_string}`);
    const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {EVENT: SEARCH_PATIENT_EVENT} = await import(`/js/custom/constant/event/monitoring/search-patient.js${ver_string}`);
    const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_BASE': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    const _selectedInfo = {
        wardCode: null
    }

    const htmlForCommon = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/common.js${ver_string}`);
    // 하위 액션 처리내용이 많아서 파일 분리(index)
    let _t = await import(`/js/controller/monitoring/index.js${ver_string}`);
    const subControllerForIndex = await _t.promise();
    // vital
    _t = await import(`/js/controller/monitoring/vital.js${ver_string}`);
    const subControllerForVital = await _t.promise();
    // alarm
    _t = await import(`/js/controller/monitoring/alarm-setting.js${ver_string}`);
    const subControllerForAlarm = await _t.promise();
    // alarm-insert
    _t = await import(`/js/controller/monitoring/alarm-insert.js${ver_string}`);
    const subControllerForAlarmInsert = await _t.promise();
    // review
    _t = await import(`/js/controller/monitoring/review.js${ver_string}`);
    const subControllerForReview = await _t.promise();
    // recording
    _t = await import(`/js/controller/monitoring/recording.js${ver_string}`);
    const subControllerForRecording = await _t.promise();
    // recording
    _t = await import(`/js/controller/monitoring/recording-detail.js${ver_string}`);
    const subControllerForRecordingDetail = await _t.promise();
    // report
    _t = await import(`/js/controller/monitoring/report.js${ver_string}`);
    const subControllerForReport = await _t.promise();// report
    // report2
    _t = await import(`/js/controller/monitoring/report2.js${ver_string}`);
    const subControllerForReport2 = await _t.promise();
    _t = await import(`/js/controller/monitoring/report-for-auto.js${ver_string}`);
    const subControllerForReportForAuto = await _t.promise();// report
    _t = await import(`/js/controller/monitoring/report-for-auto-before.js${ver_string}`);
    const subControllerForReportForAutoBefore = await _t.promise();// report
    _t = await import(`/js/controller/monitoring/excel-download.js${ver_string}`);
    const subControllerForExcelDownload = await _t.promise();
    _t = await import(`/js/controller/monitoring/temp-row-data.js${ver_string}`);
    const subControllerForTempRowData = await _t.promise();

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = async function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = async function() {
                // if(typeof CUSTOM.MODULE['socket'] === "undefined" || CUSTOM.MODULE['socket'].STOMP.CLIENT === null) {
                //     GBL.MODULE.IS_LOADING['socket'] = await Seers.Loader.moduleLoad("socket", "index");
                //     // 소켓 연결을 최종적으로 연결됐는지 확인(async/await로 파악 불가, 라이브러리 마지막에서 callback 함수로 처리를 했음)
                //     const socketConnectedCheck = function() {
                //         if(CUSTOM.MODULE['socket'].STOMP.CLIENT === null || (CUSTOM.MODULE['socket'].STOMP.CLIENT !== null && CUSTOM.MODULE['socket'].STOMP.CLIENT['DATA_01'].isConnected === false)) {
                //             setTimeout(function() {
                //                 socketConnectedCheck();
                //             }, 100);
                //         }
                //         else {
                //             resolve(true);
                //         }
                //     }
                //     socketConnectedCheck();
                // }
                // else {
                //     resolve(true);
                // }
                Handlebars.registerHelper('checkArrhythmia', function(type, object, options) {
                    if(object.parsingForAlarmName.indexOf(type) !== -1) {
                        return options.fn(this);
                    }
                    return options.inverse(this);
                });
                resolve(true);
            }
            let options = {
                files: [
                    `/js/util/d3/library/d3-5.1.16.js`,
                    `/js/util/d3/library/d3.selection-1.0.0.js`,
                    `/js/util/d3/custom/d3.js${ver_string}`,
                    `/js/util/socketD3/socketD3.js${ver_string}`,
                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                    `/assets/css/theme/thync/jquery-ui-timepicker-addon.css${ver_string}`,
                    ...custom.etc.getStyle()
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const preAction = async function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                _dataInit();
                // 무조건 스트립관련 변수는 삭제한다.
                GBL.CONSTANTS.delDeep(`STRIP_INFO`);

                // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
                // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
                if (GBL.CONSTANTS.get(`NOW_ACTION`) === `index`) {
                    PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.defaultHeader, _afterForHeader, true, {
                            'monitoringInfo': GBL.CONSTANTS.get(`MONITORING.monitoringInfo`),
                            'isNurse': custom.etc.isNurse(USER_CONST)
                        }
                    );

                    // 병동 셀렉트 박스 추가
                    if (custom.etc.isNurse(USER_CONST) === false) {
                        SELECT_WARD_BOX_UTIL._MAKE_SELECT_BOX(_selectedInfo, {
                            'parent': `.ward-select-box-button`,
                            'box': `.select-ward-box`,
                            'option-list': `.option-list`,
                            'option-item': `.option-item`,
                            'label': `.label`,
                            'selected-class': `selected`,
                            'box-id': 'wardSelectBoxButton'
                        }, {
                            'width': `width: 216px;`,
                            'height': `height: 32px;`,
                            'margin-left': `margin-left: 20px;`,
                        });
                    }
                    resolve(true);
                }
                else {
                    $(`${GBL.DESIGN.MAIN_DIV_NAME}`).scrollTop(0);
                    if (String.isNullOrWhitespace(params) === true && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === null) {
                        etc.move(`/monitoring/index`);
                    }
                    else if (String.isNullOrWhitespace(params) === false) {
                        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE`, params.measurementCode, true);
                    }
                    // if (String.isNullOrWhitespace(GBL.WINDOW_HISTORY_STATE.GET_BACK_ACTION()) === true || GBL.WINDOW_HISTORY_STATE.GET_BACK_ACTION() === `index` ) {
                    //     PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.subHeader, _afterForHeader);
                    // }
                    PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.subHeader, _afterForHeader);
                }

                // 레프트 세팅
                PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);

                // 자동 플레이 워커 등록 및 제거
                if (GBL.CONSTANTS.get(`NOW_ACTION`) === `review` || GBL.CONSTANTS.get(`NOW_ACTION`) === `recording-detail`) {
                    // 10초 자동 스트립 워커 로딩
                    if (GBL.CONSTANTS.has(`WORKER.CHART.10`) === false) {
                        GBL.CONSTANTS.set(`WORKER.CHART.10`, new Worker( `/js/module/window-worker/worker-auto-chart.js${ver_string}` ), true)
                    }
                }
                else {
                    // 10초 자동 스트립 워커 로딩
                    if (GBL.CONSTANTS.has(`WORKER.CHART.10`) === true) {
                        GBL.CONSTANTS.get(`WORKER.CHART.10`).terminate();
                        GBL.CONSTANTS.del(`WORKER.CHART.10`);
                    }
                }
                resolve(true);
            }
            let options = {
                files: [...custom.etc.getStyle()],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    /**
     * 해당 메뉴에서 사용되는 전역변수 설정 함수
     * @description 해당 메뉴에서 사용되는 전역변수 설정 함수를 설정한다.
     *              설정된 변수는 메뉴의 이동시에 모두 초기화 된다.
     * @returns {void}
     */
    const _dataInit = function() {
        // 모든 구독 제거
        custom.etc.runUnsubscribe();

        let monitoringInfo = {
            'view': `all`, // all/bed
            'mode': `card` // card/list
        }
        if (GBL.CONSTANTS.has(`MONITORING.monitoringInfo`) === false) {
            GBL.CONSTANTS.set(`MONITORING.monitoringInfo`, monitoringInfo, true);
        }
    }
    /**
     * 레프트메뉴 처리 후 필요한 처리 함수
     * @description 레프트메뉴 처리 후 혹시 필요할지 모르는 후 처리를 기술한다.
     * @returns {void}
     */
    const _afterForLeft = function() {
        console.log("_afterForLeft");
    }
    /**
     * 헤더메뉴 처리 후 필요한 처리 함수
     * @description 헤더메뉴 처리 후 혹시 필요할지 모르는 후 처리를 기술한다.
     * @returns {void}
     */
    const _afterForHeader = function() {
        GBL.CONSTANTS.set(`CONSTANTS`, {REPORT_CONST_EVENT_TYPE_CODE: REPORT_CONST.EVENT_TYPE.CODE}, true);
        if (GBL.CONSTANTS.get(`NOW_ACTION`) === `index`) {
            let selectBoxCallback = function(selectedItem =  null) {
                let monitoringInfo = GBL.CONSTANTS.get(`MONITORING.monitoringInfo`);
                monitoringInfo.view = selectedItem.attr(`data-code`);
                GBL.CONSTANTS.set(`MONITORING.monitoringInfo`, monitoringInfo, true);
                subControllerForIndex._runDataRendering();
            }
            // 리스트일때 카드형인지/목록형인지 처리
            MONITORING_INDEX_EVENT.VIEW_TYPE(subControllerForIndex._runDataRendering);
            // 셀렉트박스 이벤트 공통
            SELECT_BOX_EVENT.ON_CLICK(`.select-box`, `.option-list`, `.option-item`, `.label`, `selected`, selectBoxCallback);
            // 측정 환자 검색 및 회원 등록
            SEARCH_PATIENT_EVENT.SEARCH_PATIENT();

            RECORDING_UTIL.INFO.DEFAULT_START_DATE = new Date(`${new Date().getFullYear() - 3}-01-01 00:00:00`).toString(`yyyy-MM-dd`);
            RECORDING_EVENT.CALENDAR();

            CUSTOM.EVENT.HTML.push(".btn-latest-alarm");
            $(".btn-latest-alarm").css(`cursor`, `pointer`);
            $(".btn-latest-alarm").off("click").click(async function (e) {
                if (custom.etc.isNurse() === false) {
                    custom.etc.customToastForColor(_language.MONITORING_BASE.MESSAGE.CANNOT_VIEW_LATEST_ALARM);
                    return;
                }
                etc.stopBubbling(e);
                const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
                const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
                const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
                const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/index.js${ver_string}${String.generateRandom(6)}`);
                GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_INDEX': LANGUAGE}, true);

                const _afterRun = function() {
                    let alarmCodeList = BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
                    $(`#alarmCodeList`).val(JSON.stringify(alarmCodeList));
                    // RECORDING_UTIL.SET_CHECK_SEARCH_ALARM();

                    RECORDING_UTIL.INFO.DEFAULT_START_DATE = new Date(`${new Date().getFullYear() - 3}-01-01 00:00:00`).toString(`yyyy-MM-dd`);
                    RECORDING_EVENT.CALENDAR();

                    // let calcStartDate = new Date().add({hours: - 24});
                    // $(`#startDate`).datetimepicker(RECORDING_UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), `${nowDate.getFullYear() - 3}-01-01`, nowDate.toString(`yyyy-MM-dd`)));
                    // $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
                    // $(`#endDate`).datetimepicker(RECORDING_UTIL._GET_CALENDAR_PICKER_OPTIONS(nowDate.getFullYear(), `${nowDate.getFullYear() - 3}-01-01`, nowDate.toString(`yyyy-MM-dd`)));
                    // $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
                    // $('.calendar-button').on('click', function(e) {
                    //     etc.stopBubbling(e);
                    //     $(`#${$(this).attr(`data-input-id`)}`).timepicker('show');
                    // });

                    // 조회
                    CUSTOM.EVENT.HTML.push(".btn-date-inquiry");
                    $(".btn-date-inquiry").off("click").click(function (e) {
                        etc.stopBubbling(e);
                        $(`#recording_currentPage`).val(1);
                        RECORDING_UTIL.GET_DATA(RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT, `NONE`);
                    });


                    RECORDING_UTIL.INFO.DATA_TABLE_SELECTOR = `.recording-list`;
                    RECORDING_UTIL.INFO.DATA_TABLE_DESIGN = htmlForCommon.dataTableForLatestAlarm;
                    RECORDING_UTIL.INFO.USE_PAGING = true;
                    RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT = 10;
                    RECORDING_UTIL.INFO.USE_DATA_EVENT = `modal`;
                    RECORDING_UTIL.INFO.FORM_NAME = `modalForSearchForm`;
                    RECORDING_UTIL.INFO.WARD_CODE = GBL.ACCOUNT.INFO.wardSimple.wardCode;
                    RECORDING_UTIL.GET_DATA(RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT, `NONE`);
                }

                let modalObj = null;
                let templateValue = {
                    id: "latestAlarmModal",
                    isBackgroundClickForClose : true,
                    modalEventCallback : null,
                    useSearchOption: {
                        term: true,
                        total: true
                    },
                    action : GBL.CONSTANTS.get(`NOW_ACTION`)
                }
                modalObj = new modal(templateValue)
                modalObj.open(htmlForCommon.modalForLatestAlarm, templateValue, _afterRun);
                CUSTOM.EVENT.HTML.push(`.confirm-btn`);
                $(`.confirm-btn`).off("click").on("click", function(e){
                    e.preventDefault();
                    modalObj.close();
                })
            });
        }
        else {
            $(`.sub-patient-detail-info`).html(``);
            // 바로 페이지 접근시 현재 측정정보 조회, 목록에서 이동시에는 목록에서 조회한 정보를 그대로 사용한다.
            // 장비 상태등 최신 정보를 유지하기 위해 조회를 하는것으로 변경
            // if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) === false) {
                let temp = MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
                if (temp.result === true) {
                    if (temp.measurementInfo !== null) {
                        SOCKET_MEASUREMENT_UTIL.GET_DEFAULT_MEASUREMENT_INFO(temp.measurementInfo, DEVICE_CONST, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
                    }
                }
            // }
            let simple = false;
            if (GBL.CONSTANTS.get(`NOW_ACTION`) !== `index` && GBL.CONSTANTS.get(`NOW_ACTION`) !== `vital`) {
                simple = true;
            }
            etc.setHtmlParsing($(`.sub-patient-detail-info`), htmlForCommon.dataTableForHeader, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), simple: simple})

            // 회원의 Pacer/ DNR 표시
            let _t = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);

            // 회원 수정 클릭
            CUSTOM.EVENT.HTML.push(".btn-patient-edit");
            $(".btn-patient-edit").css(`cursor`, `pointer`);
            $(".btn-patient-edit").off("click").click(function (e) {
                etc.stopBubbling(e);
                etc.move(`/patient/register?wardCode=${_t.wardCode}&sickRoomCode=${_t.sickRoomCode}&sickBedCode=${_t.sickBedCode}&measurementCode=${_t.measurementCode}`);
            });
            // 알람 클릭
            CUSTOM.EVENT.HTML.push(".btn-alarm-setting");
            $(".btn-alarm-setting").css(`cursor`, `pointer`);
            $(".btn-alarm-setting").off("click").click(function (e) {
                etc.stopBubbling(e);
                etc.move(`/monitoring/alarm-setting?mode=hr&measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            });
            // 뒤로 클릭
            CUSTOM.EVENT.HTML.push(".btn-back");
            $(".btn-back").css(`cursor`, `pointer`);
            $(".btn-back").off("click").click(function (e) {
                etc.stopBubbling(e);
                // 그냥 모니터링 메인화면으로,, 뒤로 이동을 하니 계속 왔다갔다함.(2025.07.08 edit by zaid)
                // etc.moveBack(1, `/monitoring/index`);
                etc.move(`/monitoring/index`);
            });
            // 최근 알람 관련
            if (GBL.CONSTANTS.get(`NOW_ACTION`) !== `recording` && GBL.CONSTANTS.get(`NOW_ACTION`) !== `excel-download` && GBL.CONSTANTS.get(`NOW_ACTION`) !== `temp-row-data`) {
                $(`.btn-latest-alarm`).show();

                CUSTOM.EVENT.HTML.push(".btn-latest-alarm");
                $(".btn-latest-alarm").css(`cursor`, `pointer`);
                $(".btn-latest-alarm").off("click").click(async function (e) {
                    etc.stopBubbling(e);
                    const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
                    const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
                    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
                    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/index.js${ver_string}${String.generateRandom(6)}`);
                    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_INDEX': LANGUAGE}, true);

                    const _afterRun = function() {
                        let alarmCodeList = BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
                        $(`#alarmCodeList`).val(JSON.stringify(alarmCodeList));
                        // RECORDING_UTIL.SET_CHECK_SEARCH_ALARM();
                        RECORDING_UTIL.INFO.DEFAULT_START_DATE = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
                        let nowDate = new Date();
                        let calcStartDate = RECORDING_UTIL.GET_START_DATE(24);
                        $(`#startDate`).val(calcStartDate.toString(`yyyy-MM-dd`));
                        $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));

                        RECORDING_UTIL.INFO.DATA_TABLE_SELECTOR = `.recording-list`;
                        RECORDING_UTIL.INFO.DATA_TABLE_DESIGN = htmlForCommon.dataTableForLatestAlarm;
                        RECORDING_UTIL.INFO.USE_PAGING = true;
                        RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT = 10;
                        RECORDING_UTIL.INFO.USE_DATA_EVENT = `modal`;
                        RECORDING_UTIL.INFO.FORM_NAME = `modalForSearchForm`;
                        RECORDING_UTIL.GET_DATA(RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT);
                    }

                    let modalObj = null;
                    let templateValue = {
                        id: "latestAlarmModal",
                        isBackgroundClickForClose : true,
                        modalEventCallback : null,
                        useSearchOption: {
                            term: false,
                            total: true
                        },
                        action : GBL.CONSTANTS.get(`NOW_ACTION`)
                    }
                    modalObj = new modal(templateValue)
                    modalObj.open(htmlForCommon.modalForLatestAlarm, templateValue, _afterRun);
                    CUSTOM.EVENT.HTML.push(`.confirm-btn`);
                    $(`.confirm-btn`).off("click").on("click", function(e){
                        etc.stopBubbling(e);
                        modalObj.close();
                    })
                });
            }
            else {
                $(".btn-latest-alarm").off("click").click(async function (e) {
                    etc.stopBubbling(e);
                    let passingParameter = {
                        time: 3000,
                        // text: `해당 메뉴에서는 최근 알람 기능을 제공하지 않습니다`,
                        text: _language.MONITORING_BASE.MESSAGE.CANNOT_VIEW_THIS_MENU_LATEST_ALARM,
                        loader: false,
                        icon: "error",
                        bg: "bgRed",
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                });
            }
        }
    }

    const setAddEvent = function(content ="index") {

    }

    const index = async function(params = null) {
        GBL.CONSTANTS.set(`MONITORING.allBedDatas`, null, true);
        subControllerForIndex.index(params);
    }
    const vital = function(params = null) {
        subControllerForVital.index(params);
    }
    const alarmSetting = function(params = null) {
        subControllerForAlarm.index(params);
    }
    const alarmInsert = function(params = null) {
        subControllerForAlarmInsert.index(params);
    }
    const review = function(params = null) {
        subControllerForReview.index(params);
    }
    const recording = function(params = null) {
        subControllerForRecording.index(params);
    }
    const recordingDetail = function(params = null) {
        subControllerForRecordingDetail.index(params);
    }
    const report = function(params = null) {
        subControllerForReport.index(params);
    }
    const report2 = function(params = null) {
        subControllerForReport2.index(params);
    }
    const reportForAuto = function(params = null) {
        subControllerForReportForAuto.index(params);
    }
    const reportForAutoBefore = function(params = null) {
        subControllerForReportForAutoBefore.index(params);
    }
    const excelDownload = function(params = null) {
        subControllerForExcelDownload.index(params);
    }
    const tempRowData = function(params = null) {
        subControllerForTempRowData.index(params);
    }

    return {
        'index': index,
        'vital': vital,
        'alarm-setting': alarmSetting,
        'review': review,
        'recording': recording,
        'report': report,
        'report2': report2,
        'report-for-auto': reportForAuto,
        'report-for-auto-before': reportForAutoBefore,
        'alarm-insert': alarmInsert,
        'pre': pre,
        'preAction': preAction,
        'recording-detail': recordingDetail,
        'excel-download': excelDownload,
        'temp-row-data': tempRowData
    };
};

export { promise }