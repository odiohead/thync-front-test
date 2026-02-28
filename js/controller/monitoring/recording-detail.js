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

    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
    const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
    const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
    const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
    const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
    const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
    const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
    const {EVENT: REVIEW_EVENT} = await import(`/js/custom/constant/event/monitoring/review.js${ver_string}`);
    const {UTIL: ADD_RHYTHM_UTIL, EVENT: ADD_RHYTHM_EVENT} = await import(`/js/custom/constant/event/monitoring/add-rhythm.js${ver_string}`);
    const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/recording-detail.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/recording.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_RECORDING': LANGUAGE}, true);
    let _language = GBL.CONSTANTS.get(`LANGUAGE`);
    let _m = null;
    const _setAddEvent = function(content = `index`) {
        const bioSignalEvent = GBL.CONSTANTS.get(`MONITORING.RECORDING.SELECTED.INFO`);
        CUSTOM.EVENT.HTML.push(".btn-contain-report");
        $(".btn-contain-report").off("click").click(function (e) {
            etc.stopBubbling(e);
            let printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.PRINT;
            let msg = _language.MONITORING_RECORDING.MESSAGE.ADD_OK;
            let text = _language.MONITORING_RECORDING.WORD.ADDED_TO_REPORT;
            if ($(this).hasClass(`selected`) === true) {
                printStatus = BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE;
                msg = _language.MONITORING_RECORDING.MESSAGE.DELETE_OK;
                text = _language.MONITORING_RECORDING.WORD.ADD_TO_REPORT;
            }
            let response = RECORDING_UTIL.DATA_UPDATE_REPORT_STATUS(bioSignalEvent.bioSignalEventId, printStatus);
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
                    $(this).find(`.txt`).removeClass(`contain`);
                }
                else {
                    $(this).addClass(`selected`);
                    $(this).find(`.txt`).addClass(`contain`);
                }
            }
        });

        CUSTOM.EVENT.HTML.push(".btn-delete-alarm");
        $(".btn-delete-alarm").off("click").click(function (e) {
            etc.stopBubbling(e);
            const _process = function() {
                let response = RECORDING_UTIL.DATA_DELETE(bioSignalEvent.bioSignalEventId);
                if(response.result === true) {
                    let passingParameter = {
                        time: 3000,
                        bg: `bgBlue`,
                        text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1),
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    etc.move(`/monitoring/recording?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
                    modal.globalClose(modalId);
                }
            }
            let modalId = "customAlertForEventDelete";
            let initParameter = {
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

        CUSTOM.EVENT.HTML.push(".btn-go-back");
        $('.btn-go-back').off("click").on('click', function(e){
            etc.stopBubbling(e);
            etc.move(`/monitoring/recording?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        });

        CUSTOM.EVENT.HTML.push(".btn-print");
        $('.btn-print').off("click").on('click', function(e){
            etc.stopBubbling(e);
            etc.move(`/monitoring/report?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}&bioSignalEventId=${bioSignalEvent.bioSignalEventId}`);
        });

        CUSTOM.EVENT.HTML.push(".btn-edit-alarm");
        $('.btn-edit-alarm').off("click").on('click', async function(e){
            etc.stopBubbling(e);
            ADD_RHYTHM_UTIL.EDIT_RHYTHM_MODAL($(this));
        });

        let range = {
            start: null,
            now: null,
            end: null
        }
        let checkStart = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
        let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
        let checkNow = new Date(new Date().toString(`yyyy-MM-dd HH:59:59`));
        checkNow = checkEndForMax < checkNow ? checkEndForMax : checkNow;
        range.start = new Date(checkStart.toString(`yyyy-MM-dd HH:00:00`));
        range.end = checkEndForMax;
        range.now = new Date(new Date().add(-3).minute().toString('yyyy-MM-dd HH:mm:00'));
        if (GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE`) !== null) {
            range.now = GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE`);
        }
        else if (_m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || _m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
            range.now = new Date(_m.startDateTime);
            range.end = checkEnd;
        }
        GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE`, range.now, true);
        GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE_OBJECT`, new Date(range.now), true);
        GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE`, range.end.toString('yyyy-MM-dd HH:59:59'), true);
        GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE_OBJECT`, range.end, true);
        REVIEW_EVENT.BUTTON_INIT(range);
        let _r = GBL.CONSTANTS.get(`MONITORING.RECORDING.SELECTED.INFO`);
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
            'arrhythmiaDatas': [{
                startSeconds: _r.seconds > 0 ? _r.seconds : (_r.ecgJson !== null ? (_r.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                endSeconds: _r.endSeconds > 0 ? _r.endSeconds : (_r.ecgJson !== null ? (_r.ecgJson[_r.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0),
                arrhythmiaTypeCode: _r.arrhythmiaTypeCode,
                arrhythmiaCode: _r.arrhythmiaCode,
                bioSignalEventId: _r.bioSignalEventId,
                eventType: _r.eventType,
                alarmLevel: _r.alarmLevel
            }],
            '_clickTriggerForTrend': TREND_UTIL.CLICK_TRIGGER_FOR_TREND,
            'trend.util.selectedLine': TREND_DATA.UTIL.selectedLine,
            '_clickArrhythmiaEditOn10': ADD_RHYTHM_EVENT.MODIFY_BUTTON_EVENT
        }
        TREND_DATA.MOUSE.action.click.callback = TREND_UTIL.RUN_DRAW_FOR_UNDER_STRIP;
        // D3_FOR_STRIP_UTIL.STRIP_INFO = D3_FOR_STRIP_UTIL._getStripInfoClass(initInfo);
        GBL.CONSTANTS.multiSet(`STRIP_INFO`, initInfo);
        const _runDrawChart = function(clickSeconds) {
            TREND_UTIL.RUN_DRAW_FOR_UNDER_STRIP(clickSeconds);
        }
        const _getEventElapsedSeconds = function(eventDateTime) {
            return Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date(eventDateTime));
        }
        // _runDrawChart(_getEventElapsedSeconds(new Date(bioSignalEvent.eventDateTime)));
        let _center = _getEventElapsedSeconds(new Date(bioSignalEvent.eventDateTime));
        if (bioSignalEvent.seconds > 0 && bioSignalEvent.endSeconds > 0) {
            _center = ((bioSignalEvent.endSeconds - bioSignalEvent.seconds) / 2) + bioSignalEvent.seconds;
        }
        _runDrawChart(_center);
        GBL.CONSTANTS.set(`STRIP_INFO._clickSeconds`, _center, true);
    }
    const index = function(params = null) {
        // 검토의 트렌드에서 처리를 하는데, 만약 현재 트렌드를 가지않으면, 이벤트에서 이값으로 조회를 해버린다.
        // 그래서 초기
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`, null, true);
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
        _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        setTimeout(function() {
            let response = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), params.bioSignalEventId);
            if (response.result === true) {
                if (response.bioSignalEvent !== null) {
                    // response.bioSignalEvent.alarmCode = GBL.CONSTANTS.get(`MONITORING.RECORDING.SELECTED.ALARM_CODE`);
                    // response.bioSignalEvent.parsingForAlarmName = GBL.CONSTANTS.get(`MONITORING.RECORDING.SELECTED.ALARM.NAME`);
                    response.bioSignalEvent.alarmCode = params.hasOwnProperty(`alarmCode`) === true ? params.alarmCode : "";
                    response.bioSignalEvent.parsingForAlarmName = params.hasOwnProperty(`alarmName`) === true ? params.alarmName : "";
                    response.bioSignalEvent.parsingForClass = ARRHYTHMIA_CONST.LEVEL.CLASS_NAME[response.bioSignalEvent.alarmLevel];

                    // response.bioSignalEvent.parsingForEventType = GBL.CONSTANTS.get(`MONITORING.RECORDING.SELECTED.ALARM_LEVEL`) === 0 ? BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE.CUSTOM : BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE.DEFAULT;
                    response.bioSignalEvent.parsingForEventType = response.bioSignalEvent.alarmLevel === 0 ? BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE.CUSTOM : (ARRHYTHMIA_CONST.INFO.NOT_MODIFY_CODE.indexOf(response.bioSignalEvent.alarmCode) === -1 ? BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE.DEFAULT : BIO_SIGNAL_CONST.EVENT_ARRHYTHMIA_TYPE.CODE.CUSTOM);
                    response.bioSignalEvent.dataStartSeconds = response.bioSignalEvent.ecgJson !== null ? (response.bioSignalEvent.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0;
                    response.bioSignalEvent.dataEndSeconds = response.bioSignalEvent.ecgJson !== null ? (response.bioSignalEvent.ecgJson[response.bioSignalEvent.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) : 0;
                    if (response.bioSignalEvent.seconds > 0 && response.bioSignalEvent.endSeconds > 0) {
                        response.bioSignalEvent.dataStartSeconds = response.bioSignalEvent.seconds !== null ? response.bioSignalEvent.seconds : 0;
                        response.bioSignalEvent.dataEndSeconds = response.bioSignalEvent.endSeconds !== null ? response.bioSignalEvent.endSeconds : 0;
                    }
                    GBL.CONSTANTS.set(`MONITORING.RECORDING.SELECTED.INFO`, response.bioSignalEvent, true);
                    $(`.recording-detail-cont`).html(``);
                    etc.setHtmlParsing($(`.recording-detail-cont`), html.contents, {bioSignalEvent: response.bioSignalEvent, virtualNumber: (params.hasOwnProperty(`virtualNumber`) === true ? params.virtualNumber : 0), totalCount: (params.hasOwnProperty(`totalCount`) === true ? params.totalCount : 0), CONST: BIO_SIGNAL_CONST});
                    _setAddEvent(`info`);
                    custom.etc.removeLoading();
                }
            }
        }, 300)
    }

    return {
        index: index,
    };
};

export { promise }