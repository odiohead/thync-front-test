"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보를 정의 하는 파일
 * @author zaid
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
const {UTIL: CHART_TIME_VALIDATE_UTIL} = await import(`/js/custom/constant/util/monitoring/chart-time-validate.js${ver_string}`);
const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
const {UTIL: BIO_CHART_10_UTIL} = await import(`/js/custom/bio-chart/util/10/chart.js${ver_string}`);
const {UTIL: BIO_CHART_10_BASE_UTIL} = await import(`/js/custom/bio-chart/10.js${ver_string}`);
const {UTIL: BIO_CHART_10_EDIT_UTIL} = await import(`/js/custom/bio-chart/10-edit.js${ver_string}`);
const {UTIL: BIO_CHART_MIDDLE_BASE_UTIL} = await import(`/js/custom/bio-chart/middle.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const {EVENT: MOUSE_MIDDLE_10_EVENT} = await import(`/js/custom/bio-chart/event/mouse/middle_10.js${ver_string}`);
const {EVENT: ACTION_MIDDLE_10_EVENT} = await import(`/js/custom/bio-chart/event/action/middle_10.js${ver_string}`);
// const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);
export const EVENT = {
    HOTKEY_INIT: function() {
        let KeyDownCode = -1;
        let Keycode = {
            KEY_ENTER: 13,
            KEY_SHIFT: 16,
            KEY_CTRL: 17,
            KEY_ALT: 18,
            KEY_ESC: 27,
            KEY_DELETE: 46,
            KEY_ARROW_LEFT: 37,
            KEY_ARROW_UP: 38,
            KEY_ARROW_RIGHT: 39,
            KEY_ARROW_DOWN: 40,
            KEY_F: 70,
            KEY_G: 71,
            KEY_N: 78,
            KEY_Q: 81,
            KEY_S: 83,
            KEY_V: 86,
            KEY_Z: 90,
            KEY_LEFT: 37,
            KEY_RIGHT: 39,
            KEY_UP: 38,
            KEY_DOWN: 40
        };
        CUSTOM.EVENT.HTML.push("#app");
        $("#app").off("keydown").keydown(function (e) {
           // etc.stopBubbling(e);
            let charCode = (typeof e.which == "number") ? e.which : e.keyCode;
            if (charCode == Keycode.KEY_SHIFT || charCode == Keycode.KEY_CTRL || charCode == Keycode.KEY_ALT) {
                KeyDownCode = charCode;
            }
            // 모든 기능 초기화
            if (charCode === Keycode.KEY_ESC) {
                KeyDownCode = null;
                BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
            }
            // 부정맥 이동
            if (KeyDownCode == Keycode.KEY_CTRL && charCode === Keycode.KEY_LEFT) {
                $(`.button-for-control.btn.btn-go-alarm-left`).trigger(`click`);
            }
            if (KeyDownCode == Keycode.KEY_CTRL && charCode === Keycode.KEY_RIGHT) {
                $(`.button-for-control.btn.btn-go-alarm-right`).trigger(`click`);
            }
            // 미들스트립 이동
            if (KeyDownCode == Keycode.KEY_SHIFT && charCode === Keycode.KEY_LEFT) {
                $(`.button-for-control.btn.btn-strip-left.middle`).trigger(`click`);
            }
            if (KeyDownCode == Keycode.KEY_SHIFT && charCode === Keycode.KEY_RIGHT) {
                $(`.button-for-control.btn.btn-strip-right.middle`).trigger(`click`);
            }
            // 10초스트립 이동
            if (charCode === Keycode.KEY_LEFT) {
                $(`.button-for-control.btn.btn-strip-left.ten`).trigger(`click`);
            }
            if (charCode === Keycode.KEY_RIGHT) {
                $(`.button-for-control.btn.btn-strip-right.ten`).trigger(`click`);
            }
            // 베이스라인 이동
            if (charCode === Keycode.KEY_UP) {
                $(`.button-for-control.btn.btn-baseline-move.btn-baseline-up`).trigger(`click`);
            }
            if (charCode === Keycode.KEY_DOWN) {
                $(`.button-for-control.btn.btn-baseline-move.btn-baseline-down`).trigger(`click`);
            }
        });
    },
    BUTTON_INIT: async function(rangeDate = null) {
        let backEventName = null;
        let backEventValue = null;

        // 기능 버튼 클릭시 10초 마우스 이벤트 영역을 활성화 시킨다.(mouse-event-for-10)
        if (rangeDate !== null) {
            let parsingDateTime = rangeDate.now.toString(`yyyy-MM-dd HH:mm:00`);
            let nowDate = new Date();
            let pickerOptions = {
                // hour: addZero(d.getHours()),
                // minute: addZero(d.getMinutes()),
                // second: addZero(d.getSeconds()),
                // changeMonth: true,
                // changeYear: true,
                controlType: 'select',
                timeFormat: 'HH:mm:ss',
                dateFormat: 'yy-mm-dd',
                yearRange: `2021:${nowDate.getFullYear()}`,
                // dayNames: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
                // dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
                // // monthNamesShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
                // monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
                // monthNames: ['1월.', '2월.', '3월.', '4월.', '5월.', '6월.', '7월.', '8월.', '9월.', '10월.', '11월.', '12월.'],
                // yearSuffix: `년`,
                dayNamesMin: _language.BASE.WORD.CALENDAR.ARRAY_DAYS,
                monthNamesShort: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
                monthNames: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
                yearSuffix: _language.BASE.WORD.CALENDAR.YEAR,
                minDate: new Date(rangeDate.start.toString(`yyyy-MM-dd HH:00:00`)),
                maxDate: new Date(rangeDate.end.toString(`yyyy-MM-dd HH:59:59`)),
                showButtonPanel: false
                // onSelect: DatetimePicker.onSelect
            }
            $(`#date-move`).val(parsingDateTime);
            $(`#date-move`).datetimepicker(pickerOptions);
            CUSTOM.EVENT.HTML.push(".button-for-calender");
            $('.button-for-calender').on('click', function(e) {
                etc.stopBubbling(e);
                $('#date-move').timepicker('show');
            });
        }

        // const selectBoxCallback = function(selectedItem) {
        //     if (selectedItem.attr(`data-type`) === `arrhythmia-category`) {
        //         selectedItem.parent().parent(".select-box").find(".label").attr(`data-code`, selectedItem.attr(`data-code`));
        //         TREND_UTIL.RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW();
        //     }
        //     else if (selectedItem.attr(`data-type`) === `measurement-history`) {
        //         etc.move(`/monitoring/review?measurementCode=${selectedItem.attr(`data-code`)}`)
        //     }
        // }
        //
        // // 임의 처리
        // $(`.cont`).css(`overflow-y`, `scroll`);
        // 부정맥 버튼 이벤트 처리
        CUSTOM.EVENT.HTML.push("#button-for-arrhythmia");
        $("#button-for-arrhythmia").off("change").change(function (e) {
            etc.stopBubbling(e);
            let scrollLeft = 0;
            if ($(this).is(":checked") === true) {
                scrollLeft = $('#trend-chart-for-parent .chartScrollParent').scrollLeft();
                $(`#trend-chart-for-parent`).hide();
                $(`#trend-arrhythmia-chart-for-parent`).show();
                $('#trend-arrhythmia-chart-for-parent .chartScrollParent').scrollLeft(scrollLeft);

                // SELECT_BOX_EVENT.ON_CLICK("#arrhythmia-category-select-box.select-box","#arrhythmia-category-select-box .option-list","#arrhythmia-category-select-box .option-item",".label","selected", selectBoxCallback);
                $("#arrhythmia-category-select-box.select-box").removeClass("disabled")
            }
            else {
                scrollLeft = $('#trend-arrhythmia-chart-for-parent .chartScrollParent').scrollLeft();
                $(`#trend-chart-for-parent`).show();
                $(`#trend-arrhythmia-chart-for-parent`).hide();
                $('#trend-chart-for-parent .chartScrollParent').scrollLeft(scrollLeft);

                // all-items 로 변경
                let selectedItem = $(`#arrhythmia-category-select-box .option-list li[data-code="ALL-ALARMS"]`);
                if($(`#arrhythmia-category-select-box .option-list`).css("display") === "none"){
                    $(`#arrhythmia-category-select-box`).trigger("click");
                }
                selectedItem.trigger("click");

                $("#arrhythmia-category-select-box.select-box").addClass("disabled");
            }
        });

        // if(!$("#button-for-arrhythmia").is(":checked")){
        //     $("#arrhythmia-category-select-box.select-box").on('click').off('click').addClass("disabled");
        // }
        // else {
        //     SELECT_BOX_EVENT.ON_CLICK("#arrhythmia-category-select-box.select-box","#arrhythmia-category-select-box .option-list","#arrhythmia-category-select-box .option-item",".label","selected", selectBoxCallback);
        // }

        // 준비중 처리
        CUSTOM.EVENT.HTML.push(".btn-baseline-set");
        $(".btn-baseline-set").off("click").click(function (e) {
            etc.stopBubbling(e);
            custom.etc.setReady();
        });
        CUSTOM.EVENT.HTML.push(".btn-play-pause");
        $(".btn-play-pause").off("click").click(function (e) {
            etc.stopBubbling(e);
            custom.etc.setReady();
        });

        // 트렌드 챠트 표시 시간 처리
        const changeTrendTerm = async function(term) {
            const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
            $(`#trendChart`).html(``);
            $(`#trendChartForArrhythmia`).html(``);
            TREND_DATA.COMMON.time.durationHour = term;
            let checkNow = new Date(new Date().toString(`yyyy-MM-dd HH:59:59`));
            let calcDuration = (checkNow - TREND_DATA.COMMON.time.calcStartDate) / 1000;
            let durationHour = TREND_DATA.COMMON.time.durationHour;
            let unitHourForSecond = TREND_DATA.COMMON.time.unitHourForSecond;
            TREND_DATA.COMMON.time.duration = calcDuration < unitHourForSecond * durationHour ? unitHourForSecond * durationHour : calcDuration;
            TREND_DATA.COMMON.time.checkDuration = unitHourForSecond * durationHour;
            TREND_DATA.COMMON.minMax = {
                x: [0 - TREND_DATA.COMMON.time.calcStart, TREND_DATA.COMMON.time.duration - TREND_DATA.COMMON.time.calcStart],
                y: [0, 100]
            };
            if (custom.etc.isTrendCandle() === true) {
                TREND_UTIL.RUN_TREND_CHART_FOR_CANDLE(`trend`);
            }
            else {
                TREND_UTIL.RUN_TREND_CHART(`trend`);
            }
            let leadMeasurementCode = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`);
            let lead = 2;
            let isMultiChannel = false;
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`) !== null) {
                isMultiChannel = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MULTI_CHANNEL;
            }
            if (isMultiChannel === true) {
                leadMeasurementCode = $(`#lead-measurement-code-${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).val();
                lead = Number($(`#lead-${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).val());
            }
            REVIEW_UTIL.RUN_ARRHYTHMIA_TREND(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`),leadMeasurementCode, lead);
        }
        const rangeButtonDisabled = function(choiceValuePt) {
            $(`.btn-scale-increase`).removeClass(`active`);
            $(`.btn-scale-increase`).css(`cursor`, `default`);
            $(`.btn-scale-decrease`).removeClass(`active`);
            $(`.btn-scale-decrease`).css(`cursor`, `default`);
            if (choiceValuePt > 0 && choiceValuePt < 5) {
                $(`.btn-scale-increase`).addClass(`active`);
                $(`.btn-scale-increase`).css(`cursor`, `pointer`);
                $(`.btn-scale-decrease`).addClass(`active`);
                $(`.btn-scale-decrease`).css(`cursor`, `pointer`);
            }
            if (choiceValuePt === 0) {
                $(`.btn-scale-increase`).addClass(`active`);
                $(`.btn-scale-increase`).css(`cursor`, `pointer`);
            }
            if (choiceValuePt === 5) {
                $(`.btn-scale-decrease`).addClass(`active`);
                $(`.btn-scale-decrease`).css(`cursor`, `pointer`);
            }
        }
        const rangeSliderActive = function(choiceValue) {
            $(".control-slider-cont .detail-list li").each(async function (index, item) {
                $(this).removeClass(`active`);
                if (Number($(this).attr(`data-range-pt`)) === choiceValue) {
                    $(this).addClass(`active`);
                    changeTrendTerm(Number($(this).attr(`data-range`)));
                    rangeButtonDisabled(Number($(`#scale-range`).val()));
                }
            });
        }

        // 이벤트 감지가 안된다.
        CUSTOM.EVENT.HTML.push("#scale-range");
        $("#scale-range").off("change").change( function (e) {
            etc.stopBubbling(e);
            rangeSliderActive(Number($(this).val()));
        });
        CUSTOM.EVENT.HTML.push(".control-slider-cont .detail-list li");
        $(".control-slider-cont .detail-list li").off("click").click(function (e) {
            etc.stopBubbling(e);
            $(this).siblings().removeClass(`active`);
            $(this).addClass(`active`);
            $(`#scale-range`).val($(this).attr(`data-range-pt`));
            $('#scale-range').trigger('change');
        });
        CUSTOM.EVENT.HTML.push(".btn-scale-decrease");
        $(".btn-scale-decrease").off("click").click(function (e) {
            etc.stopBubbling(e);
            if (Number($(`#scale-range`).val()) > 0) {
                $(`#scale-range`).val(Number($(`#scale-range`).val()) - 1);
                rangeSliderActive(Number($(`#scale-range`).val()));
            }
        });
        CUSTOM.EVENT.HTML.push(".btn-scale-increase");
        $(".btn-scale-increase").off("click").click(function (e) {
            etc.stopBubbling(e);
            if (Number($(`#scale-range`).val()) < 5) {
                $(`#scale-range`).val(Number($(`#scale-range`).val()) + 1);
                rangeSliderActive(Number($(`#scale-range`).val()));
            }
        });


        // 스크롤 좌우
        CUSTOM.EVENT.HTML.push(".button-for-scroll");
        $(".button-for-scroll").off("click").click(function (e) {
            etc.stopBubbling(e);
            let scrollLeft = 0;
            if ($(this).is(":checked") === false) {
                scrollLeft = $('#trend-chart-for-parent .chartScrollParent').scrollLeft() + Number($(this).attr(`data-value`));
            }
            else {
                scrollLeft = $('#trend-arrhythmia-chart-for-parent .chartScrollParent').scrollLeft() + Number($(this).attr(`data-value`))
            }
            $('#trend-chart-for-parent .chartScrollParent').scrollLeft(scrollLeft);
            $('#trend-arrhythmia-chart-for-parent .chartScrollParent').scrollLeft(scrollLeft);
        });

        // 기능 버튼 처리
        CUSTOM.EVENT.HTML.push(".button-for-control");
        $(".button-for-control").off("click").click(async function (e) {
            const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
            etc.stopBubbling(e);
            let msg = null;
            let eventType = $(this).attr(`data-event-type`);
            let eventValue = $(this).attr(`data-event-value`);


            if (checkNowPlayType !== `pause`) {
                // custom.etc.customToastForError(`자동 이동중에는 사용할 수 없습니다`);
                custom.etc.customToastForError(_language.MONITORING_REVIEW.MESSAGE.CAN_NOT_USE_ON_AUTO);
                return;
            }

            $(this).siblings().each(function(index, item) {
                if ((eventType === $(item).attr(`data-event-type`) && eventType !== "moveForCaliper") || (eventType === "moveForCaliper" && backEventValue !== eventValue)) {
                    $(item).removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
                }
            });

            // caliper 관련 처리한 내용은 모두 초기화
            if (eventType !== "moveForCaliper" && GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10Edit.mode`) !== `addRhythm`) {
                BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
            }
            if(eventType === "moveForBaseLine") {
                eventValue = Number($(this).attr("data-event-value"));
                let parsingEventValue = 0.5;
                if (GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) === 5) {
                    parsingEventValue = 1;
                }
                if (GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) === 20) {
                    parsingEventValue = 0.25;
                }
                GBL.CONSTANTS.set(`STRIP_INFO.run.moveForBaseLine`, true, true);
                ACTION_MIDDLE_10_EVENT._DRAW_FOR_CHANGE_RANGE_Y(parsingEventValue * eventValue);
            }
            else if(eventType === "moveForEcgMove") {
                let _getRangeObj = function() {
                    // let [rangeStartSeconds, rangeEndSeconds] = _arrhythmiaDraw._getRange();
                    // let rangeStartDateObj = new Date(Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, rangeStartSeconds).toString("yyyy-MM-dd HH:mm:ss"));
                    // let rangeEndDateObj = new Date(Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, rangeEndSeconds).toString("yyyy-MM-dd HH:mm:ss"));
                    let rangeStartDateObj = new Date(GBL.CONSTANTS.get(`STRIP_INFO.search.startDateTime`));
                    let rangeEndDateObj = new Date(GBL.CONSTANTS.get(`STRIP_INFO.search.endDateTime`));
                    return [rangeStartDateObj, rangeEndDateObj];
                }
                let _getFistDateSeconds = function() {
                    return ecgForFindDataTerm / 2;
                }

                let _getLastDateSeconds = function() {
                    return Date.elapsedSeconds(startDateObj, endDateObj) - ((ecgForFindDataTerm / 2) / 2);
                }

                let eventMode = $(this).attr("data-event-mode");
                let choiceSecondsKeyName = `stripChoiceSeconds.for10`;
                // let ecgFor10FindDataTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
                let ecgForFindDataTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`);
                if (eventMode === `middle`) {
                    ecgForFindDataTerm = GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`);
                    choiceSecondsKeyName = `stripChoiceSeconds.forMiddle`;
                }
                let paramsEventValue = ecgForFindDataTerm;
                let checkElapsedSeconds = paramsEventValue;
                if(eventValue === "prev") {
                    checkElapsedSeconds = checkElapsedSeconds * -1;
                }
                let [rangeStartDateObj, rangeEndDateObj] = _getRangeObj();
                let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
                let endDateObj = new Date();
                if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END) {
                    endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
                }
                let choiceDateObj = Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, GBL.CONSTANTS.get(`STRIP_INFO.${choiceSecondsKeyName}`) + checkElapsedSeconds);

                if((eventValue === "prev" || eventValue === "first") && CHART_TIME_VALIDATE_UTIL.IS_LESS_FIRST(choiceDateObj, ecgForFindDataTerm) === true) {
                    // custom.etc.customToastForError(`처음입니다.`);
                    custom.etc.customToastForError(_language.MONITORING_REVIEW.MESSAGE.FIRST);
                    if (CHART_TIME_VALIDATE_UTIL.IS_FIRST(choiceDateObj, ecgForFindDataTerm) === false) {
                        eventValue = `first`;
                    }
                    else {
                        return false;
                    }
                }
                if((eventValue === "next" || eventValue === "last") && CHART_TIME_VALIDATE_UTIL.IS_MORE_LAST(choiceDateObj, ecgForFindDataTerm) === true) {
                    // custom.etc.customToastForError(`마지막입니다.`);
                    custom.etc.customToastForError(_language.MONITORING_REVIEW.MESSAGE.LAST);
                    if (CHART_TIME_VALIDATE_UTIL.IS_LAST(choiceDateObj, ecgForFindDataTerm) === false) {
                        eventValue = `last`;
                    }
                    else {
                        return false;
                    }
                }
                if(eventValue === "first") {
                    GBL.CONSTANTS.set(`STRIP_INFO.${choiceSecondsKeyName}`, CHART_TIME_VALIDATE_UTIL.GET_FIRST_SECONDS(ecgForFindDataTerm), true);
                }
                else if(eventValue === "last") {
                    GBL.CONSTANTS.set(`STRIP_INFO.${choiceSecondsKeyName}`, CHART_TIME_VALIDATE_UTIL.GET_LAST_SECONDS(ecgForFindDataTerm), true);
                }
                else {
                    GBL.CONSTANTS.set(`STRIP_INFO.${choiceSecondsKeyName}`, GBL.CONSTANTS.get(`STRIP_INFO.${choiceSecondsKeyName}`) + checkElapsedSeconds, true);
                }
                // _arrhythmiaDraw.clickTrigger(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`));
                if (eventMode === `10`) {
                    GBL.CONSTANTS.get(`STRIP_INFO._clickTriggerForTrend`)(`trend`, GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`));
                }
                else if (eventMode === `middle`) {
                    GBL.CONSTANTS.get(`STRIP_INFO._clickTriggerForTrend`)(`trend`, GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`));
                }
                return false;
            }
            else if(eventType === "changeForRange") {
                $(this).addClass("selected");
                eventValue = Number($(this).attr("data-event-value"));
                if (GBL.CONSTANTS.get(`STRIP_INFO.nowMv`) !== eventValue) {
                    GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, (GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) * Number(GBL.CONSTANTS.get(`STRIP_INFO.nowMv`)) / Number(eventValue)), true);
                }
                GBL.CONSTANTS.set(`STRIP_INFO.nowMv`, eventValue, true);
                let fixValue = {
                    min: - CHART_BASE_CONST.OFFSET['10'].MIN,
                    max: + CHART_BASE_CONST.OFFSET['10'].MAX
                }
                if(eventValue === 5) {
                    fixValue = {
                        min: - CHART_BASE_CONST.OFFSET['5'].MIN,
                        max: + CHART_BASE_CONST.OFFSET['5'].MAX
                    }
                }
                else if(eventValue === 20) {
                    fixValue = {
                        min: - CHART_BASE_CONST.OFFSET['20'].MIN,
                        max: + CHART_BASE_CONST.OFFSET['20'].MAX
                    }
                }
                let _count = {
                    width: null,
                    height: null
                };

                // 유닛 라인
                let chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.for10`);
                let _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-line`);
                _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `term_for_vital`);
                _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `volt`);
                CHART_COMMON_UTIL._CREATE_UNIT_LINE(chartObj, _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                for (let pt = 0; pt < 3; pt++) {
                    chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt}`);
                    _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-line`);
                    _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `term_for_middle`, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 3);
                    _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `volt`);
                    CHART_COMMON_UTIL._CREATE_UNIT_LINE(chartObj, _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                }
                // 단위 다시 그리기
                BIO_CHART_10_BASE_UTIL.RUN_CHANGE_UNIT_TEXT({
                    parentId: `stripFor10`,
                    paramChartIdForPrefix: `ecgStripChartFor10`
                });
                ACTION_MIDDLE_10_EVENT._DRAW_FOR_CHANGE_RANGE_Y(0, [GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + fixValue.min, GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`) + fixValue.max]);
            }
            else if(eventType === "changeForTerm") {
                let _count = {
                    width: null,
                    height: null
                };
                $(this).addClass("selected");
                if (GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) !== eventValue) {
                    GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10FindDataTerm`, parseFloat(eventValue), true);
                    // 하단 10초(기본값) 영역 그래프 데이타 다시 조회하고, 다시 그리기
                    BIO_CHART_10_BASE_UTIL.RUN({
                        parentId: `stripFor10`,
                        paramChartIdForPrefix: `ecgStripChartFor10`
                    }, GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`));
                    MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_CLICK_TRIGGER(GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`));

                    // 유닛 라인
                    for (let pt = 0; pt < 3; pt++) {
                        let chartObj = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt}`);
                        let _o = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `unit-line`);
                        _count.width = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `term_for_middle`, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 3);
                        _count.height = CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#${chartObj.d3.getObjDivName().parent}`, `volt`);
                        // CHART_COMMON_UTIL._CREATE_UNIT_LINE(chartObj, _o, {marginLeft: 2, marginBottom: 1, chartWidth: 50}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                        CHART_COMMON_UTIL._CREATE_UNIT_LINE(GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${pt}`), _o, {marginLeft: 2, marginBottom: 1, chartWidth: _count.width, chartHeight: _count.height}, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
                    }
                    $('#trend-chart-for-parent .chartScrollParent').scrollLeft($(`#${TREND_DATA.COMMON.divName.trend.chart}`).innerWidth());
                }
            }

            else if(eventType === "moveForCaliper") {
                // _SET_ECG_FOR_10_INIT 이함수에 selected도 초기화가 있어, 어쩔수 없이 따로 뺌.
                if($(this).hasClass("selected") === true) {
                    $(this).removeClass("selected");
                    BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
                }
                else {
                    if (backEventValue !== eventValue) {
                        BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_INIT();
                    }
                    $(this).addClass("selected");
                    BIO_CHART_10_EDIT_UTIL._SET_ECG_FOR_10_EDIT_MODE("caliper", eventValue);
                }

                // $(".arrhythmiaFor10").off("click");
                if($(this).hasClass("selected") === true) {
                    CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`show`);
                }
                else {
                    CHART_MIDDLE_10_COMMON_UTIL._ACTIVATE_MOUSE_EVENT_AREA(`hide`);
                }
            }
            else if(eventType === "moveForArrhythmia") {
                eventValue = $(this).attr("data-event-value");
                const isArrhy = function (element)  {
                    if (eventValue === `prev`) {
                        if(element.startSeconds < GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`)) {
                            return true;
                        }
                    }
                    if (eventValue === `next`) {
                        if(element.startSeconds > GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.for10`)) {
                            return true;
                        }
                    }
                }
                let arrhythmias = GBL.CONSTANTS.get(`STRIP_INFO.arrhythmiaDatas`);
                arrhythmias.sort(function(a, b){
                    return b.startSeconds - a.startSeconds
                })
                if (eventValue === `next`) {
                    arrhythmias.sort(function(a, b){
                        return a.startSeconds - b.startSeconds
                    })
                }
                const choice = arrhythmias.find(isArrhy);
                if (choice !== undefined) {
                    if (REVIEW_UTIL.EXIST_EVENT_DETAIL(choice.bioSignalEventId) === false) {
                        REVIEW_UTIL.EVENT_DETAIL(choice.bioSignalEventId, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`));
                    }
                    else {
                        REVIEW_UTIL.VIEW_LAST_BIO_SIGNAL(choice);
                    }
                    GBL.CONSTANTS.get(`STRIP_INFO._clickTriggerForTrend`)(`TREND`, choice.startSeconds);
                }
                else {
                    // msg = `처음입니다.`;
                    msg = _language.MONITORING_REVIEW.MESSAGE.FIRST;
                    if (eventValue === `next`) {
                        // msg = `마지막입니다.`;
                        msg = _language.MONITORING_REVIEW.MESSAGE.LAST;
                    }
                    custom.etc.customToastForError(msg);
                }
            }
            else if(eventType === "changeForMiddleRange") {
                $(this).addClass("selected");
                if(GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) !== eventValue) {
                    GBL.CONSTANTS.set(`STRIP_INFO.ecgForMiddleFindDataTerm`, parseFloat(eventValue), true);
                    BIO_CHART_MIDDLE_BASE_UTIL.RUN({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`));
                }
            }

            backEventValue = eventValue;
        });
        //
        //
        CUSTOM.EVENT.HTML.push(".button-for-jump");
        $(".button-for-jump").off("click").click(function (e) {
            etc.stopBubbling(e);
            if (checkNowPlayType !== `pause`) {
                // custom.etc.customToastForError(`자동 이동중에는 사용할 수 없습니다`);
                custom.etc.customToastForError(_language.MONITORING_REVIEW.MESSAGE.CAN_NOT_USE_ON_AUTO);
                return;
            }
            let inputDate = new Date($(`#date-move`).val());
            let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
            let endDateObj = new Date(inputDate);
            Date.elapsedSeconds(startDateObj, endDateObj);
            GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, Date.elapsedSeconds(startDateObj, endDateObj), true);
            GBL.CONSTANTS.get(`STRIP_INFO._clickTriggerForTrend`)(`trend`, GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`));

        });

        //
        const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
        let checkNowPlayType = `pause`;
        CUSTOM.EVENT.HTML.push(".btn-play");
        $(".btn-play").off("click").on('click', function (e) {
            etc.stopBubbling(e);
            let msg = null;
            let playType = $(this).attr(`data-play-type`);
            let playSpeed = Number($(this).attr(`data-play-speed`));
            let processType = "start";
            let nowEcgData = GBL.CONSTANTS.get(`STRIP_INFO.echJsonFor10`); // 현 10초 스트립 데이타
            let nowClickSeconds = GBL.CONSTANTS.get(`STRIP_INFO._clickSeconds`);
            let isRun = true;
            // let startDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
            // let endDateObj = new Date();
            // if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END) {
            //     endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
            // }
            let startSeconds = 0;
            let endSeconds = Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), GBL.CONSTANTS.get(`MONITORING.REVIEW.END_DATE_OBJECT`));
            // if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END) {
            //     endSeconds = Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime));
            // }
            // 선택 시간 -5가 시작 시간보다 작을 수 없고, 선택 시간 +5가 종료 시간보다 클 수 없다.
            if (playType === checkNowPlayType) {
                isRun = false;
                msg = _language.MONITORING_REVIEW.MESSAGE.SAME_ACTION;
            }
            if (playType === `left` && startSeconds > nowClickSeconds - GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2) {
                isRun = false;
                // msg = `처음입니다`;
                msg = _language.MONITORING_REVIEW.MESSAGE.FIRST;
            }
            else if (playType === `right` && endSeconds < nowClickSeconds + GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`) / 2) {
                isRun = false;
                // msg = `마지막입니다`;
                msg = _language.MONITORING_REVIEW.MESSAGE.LAST;
            }
            if (checkNowPlayType !== `pause` && playType !== `pause` && playType !== checkNowPlayType) {
                isRun = false;
                // msg = `정지를 누른 후 다른 방향을 누르세요`;
                msg = _language.MONITORING_REVIEW.MESSAGE.CLICK_STOP;
            }
            if (isRun === false) {
                custom.etc.customToastForError(msg);
                return;
            }

            checkNowPlayType = playType;
            $(this).siblings().each(function(index, item) {
                $(item).removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
            });
            $(this).addClass('selected');

            if (playType === 'pause') { // pause
                processType = `end`;
            }

            const searchMeasurementCode =  GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`) === null ? GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`);
            const passingParameter = {
                startSeconds: startSeconds,
                endSeconds: endSeconds,
                processType: processType,
                playType: playType,
                playTerm: GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`),
                nowEcgData: nowEcgData,
                nowClickSeconds: nowClickSeconds,
                columnInfo: CUSTOM.CHART.CHART_USE_COLUMN,
                playSpeed: playSpeed,
                api: {
                    'parameter': Object.assign(custom.request.getDefaultParam(true), {
                        requester: GBL.ACCOUNT.INFO.userCode,
                        measurementCode: searchMeasurementCode
                    }),
                    'info': {
                        'apiUrl': `${GBL.API.BASE_URL}${GBL.API.URL.ECG.GET_ECG}`,
                        'token': GBL.ACCOUNT.TOKEN
                    }
                }
            }
            custom.etc.workerChart.run(GBL.CONSTANTS.get(`WORKER.CHART.10`), function(params) {
                // 10초 스트립 그리는 처리
                if (params.chartData.length > 0 && params.type === `ing`) {
                    TREND_DATA.UTIL.selectedLine(`trend`, `click`, {seconds: params.clickSeconds}, true, true, `#date-move`);
                    TREND_DATA.UTIL.selectedLine(`arrhythmia`, `click`, {seconds: params.clickSeconds}, true, true, `#date-move`);
                    MOUSE_MIDDLE_10_EVENT.ACTION.FOR_MIDDLE.__MOUSE_ACTION_FOR_CLICK_TRIGGER(params.clickSeconds);
                    GBL.CONSTANTS.set(`STRIP_INFO._clickSeconds`, params.clickSeconds, true);
                    GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.for10`, params.clickSeconds, true);
                    GBL.CONSTANTS.set(`STRIP_INFO.echJsonFor10`, params.chartData, true);
                    BIO_CHART_10_UTIL._RUN({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, {startSeconds: params.clickSeconds - 5, endSeconds: params.clickSeconds + 5});
                    let choiceDateObj = Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, params.clickSeconds);

                    // 미들 스트립의 시작, 끝 시간보다 이전으로 계속 플레이시 다시 그리기
                    // let middleDatas = GBL.CONSTANTS.get(`STRIP_INFO.echJsonForMiddle`);
                    // if (params.clickSeconds < middleDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] || params.clickSeconds > middleDatas[middleDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) {
                    // 미들스트립에서 데이타가 정상적으로 있지 않고, 끊기는 경우가 있어, 데이타로 처리를 하면 안된다.(24.08.27 zaid)
                    // 3개의 객체의 minmax 값을 merge 해서 처리해야 한다.
                    // GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.${paramNumberPt}`).d3.getMinMax().x // 0, 1, 2
                    const _checkMin = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.0`).d3.getMinMax().x[0];
                    const _checkMax = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forStrip.2`).d3.getMinMax().x[1];
                    const _checkMiddleSeconds = GBL.CONSTANTS.get(`STRIP_INFO.stripChoiceSeconds.forMiddle`);
                    let _drawMiddleChart = false;
                    if (playType === `right` && params.clickSeconds > _checkMiddleSeconds) {
                        _drawMiddleChart = true;
                    }
                    if (playType === `left` && params.clickSeconds < _checkMiddleSeconds) {
                        _drawMiddleChart = true;
                    }
                    if ((params.clickSeconds < _checkMin || params.clickSeconds > _checkMax) && (params.clickSeconds >= startSeconds && params.clickSeconds <= endSeconds) && _drawMiddleChart === true) {
                        GBL.CONSTANTS.set(`STRIP_INFO.stripChoiceSeconds.forMiddle`, params.clickSeconds, true);
                        // let term = {
                        //     // startSeconds: middleDatas[middleDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS],
                        //     // endSeconds: middleDatas[middleDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)
                        //     startSeconds: _checkMax,
                        //     endSeconds: _checkMax + GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)
                        // };
                        // if(CHART_TIME_VALIDATE_UTIL.IS_LESS_FIRST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)) === true) {
                        //     term = {
                        //         startSeconds: 0,
                        //         endSeconds: GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)
                        //     }
                        // }
                        // else if(CHART_TIME_VALIDATE_UTIL.IS_MORE_LAST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)) === true) {
                        //     let _l = CHART_TIME_VALIDATE_UTIL.GET_LAST_SECONDS(GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`), `real`);
                        //     term = {
                        //         startSeconds: _l - GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`),
                        //         endSeconds: _l
                        //     }
                        // }
                        // else if (params.clickSeconds < middleDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) {
                        //     term = {
                        //         startSeconds: middleDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`),
                        //         endSeconds: middleDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]
                        //     }
                        // }
                        if (playType === `right`) {
                            BIO_CHART_MIDDLE_BASE_UTIL.RUN({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, params.clickSeconds + (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2));
                        }
                        else {
                            BIO_CHART_MIDDLE_BASE_UTIL.RUN({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, params.clickSeconds - (GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`) / 2));
                        }
                    }
                }
                if (params.type !== `ing`) {
                    // msg = `처음입니다`;
                    msg = _language.MONITORING_REVIEW.MESSAGE.FIRST;
                    if (params.type === `end`) {
                        // msg = `마지막입니다`
                        msg = _language.MONITORING_REVIEW.MESSAGE.LAST;
                    }
                    custom.etc.customToastForError(msg);
                    $(`.btn-play`).siblings().each(function(index, item) {
                        $(item).removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
                    });
                    $(`.btn-play`).each(function(index, item) {
                        if ($(item).attr(`data-play-type`) === `pause`) {
                            checkNowPlayType = `pause`;
                            $(item).addClass('selected');
                            return false;
                        }
                    })
                }

            }, passingParameter, null, {useClose: true, functionCreate: null});
        });
    }
}