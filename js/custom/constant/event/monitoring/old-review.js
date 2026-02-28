"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보를 정의 하는 파일
 * @author zaid
 */


const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
export const EVENT = {
    _changeRangeYDrawChart: function(eventValue = 0, rangeY = null) {
        if(eventValue !== 0) {
            D3_FOR_STRIP_UTIL.STRIP_INFO.set(`baseLine`, parseFloat((D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgBaseLine`) + eventValue).toFixed(4)), true);
        }

        let originalMinMax = D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`).d3.getMinMax();
        let minMax = {
            x: [originalMinMax.x[0], originalMinMax.x[1]],
            y: [originalMinMax.y[0] + eventValue, originalMinMax.y[1] + eventValue]
        };
        if(rangeY !== null) {
            minMax.y = rangeY;
        }
        D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`).d3.reSetMinMax(minMax, ["x", "y"]);
        // D3_FOR_STRIP_UTIL._changeRange(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`), minMax);
        D3_FOR_STRIP_UTIL._runEcgGraphForDrawLine(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`), D3_FOR_STRIP_UTIL.STRIP_INFO.get(`echJsonFor10`));
        UTIL._changeStripFor10BaselineText();
    },



    BUTTON_INIT: function(rangeDate) {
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
            dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
            // monthNamesShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
            monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
            monthNames: ['1월.', '2월.', '3월.', '4월.', '5월.', '6월.', '7월.', '8월.', '9월.', '10월.', '11월.', '12월.'],
            yearSuffix: `년`,
            minDate: new Date(rangeDate.start.toString(`yyyy-MM-dd HH:00:00`)),
            maxDate: new Date(rangeDate.end.toString(`yyyy-MM-dd HH:59:59`)),
            showButtonPanel: false
            // onSelect: DatetimePicker.onSelect
        }
        $(`#dateMove`).val(parsingDateTime);
        $(`#dateMove`).datetimepicker(pickerOptions);


        // 임의 처리
        $(`.cont`).css(`overflow-y`, `scroll`);
        // 부정맥 버튼 이벤트 처리
        CUSTOM.EVENT.HTML.push(".buttonForArrhythmia");
        $(".buttonForArrhythmia").off("click").click(function (e) {
            etc.stopBubbling(e);
            let scrollLeft = 0;
            if ($(this).hasClass(`selected`) === false) {
                scrollLeft = $('#trendChartForParent .chartScrollParent').scrollLeft();
                $(`#trendChartForParent`).hide();
                $(`#trendChartForArrhythmiaForParent`).show();
                $('#trendChartForArrhythmiaForParent .chartScrollParent').scrollLeft(scrollLeft);
                $(this).addClass(`selected`);
            }
            else {
                scrollLeft = $('#trendChartForArrhythmiaForParent .chartScrollParent').scrollLeft();
                $(`#trendChartForParent`).show();
                $(`#trendChartForArrhythmiaForParent`).hide();
                $('#trendChartForParent .chartScrollParent').scrollLeft(scrollLeft);
                $(this).removeClass(`selected`);
            }
        });

        // 기능 버튼 처리
        CUSTOM.EVENT.HTML.push(".buttonForControl");
        $(".buttonForControl").off("click").click(function (e) {
            etc.stopBubbling(e);
            let eventType = $(this).attr("data-event-type");
            let eventValue = $(this).attr("data-event-value");
            $(this).siblings().removeClass('selected'); // 자신을 제외한 나머지 on 클래스 제거
            // caliper 관련 처리한 내용은 모두 초기화
            D3_FOR_STRIP_UTIL._ecgInitFor10();
            if(eventType === "moveForBaseLine") {
                eventValue = Number($(this).attr("data-event-value"));
                let parsingEventValue = 0.5;
                if (D3_FOR_STRIP_UTIL.STRIP_INFO.get(`nowMv`) === 5) {
                    parsingEventValue = 1;
                }
                if (D3_FOR_STRIP_UTIL.STRIP_INFO.get(`nowMv`) === 20) {
                    parsingEventValue = 0.25;
                }
                EVENT._changeRangeYDrawChart(parsingEventValue * eventValue);
            }
            else if(eventType === "moveForEcgMove") {
                let _isFirst = function() {
                    if((choiceDateObj.getTime() - (ecgForFindDataTerm / 2) * 1000) === startDateObj.getTime()) {
                        return true;
                    }
                    return false;
                }
                let _isLast = function() {
                    if((choiceDateObj.getTime() + (ecgForFindDataTerm / 2) * 1000) === endDateObj.getTime()) {
                        return true;
                    }
                    return false;
                }
                let _getRangeObj = function() {
                    // let [rangeStartSeconds, rangeEndSeconds] = _arrhythmiaDraw._getRange();
                    // let rangeStartDateObj = new Date(Date.addSeconds(CUSTOM.MEASUREMENT_INFO.selected.startDateTime, rangeStartSeconds).toString("yyyy-MM-dd HH:mm:ss"));
                    // let rangeEndDateObj = new Date(Date.addSeconds(CUSTOM.MEASUREMENT_INFO.selected.startDateTime, rangeEndSeconds).toString("yyyy-MM-dd HH:mm:ss"));
                    let rangeStartDateObj = new Date(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`search.startDateTime`));
                    let rangeEndDateObj = new Date(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`search.endDateTime`));
                    return [rangeStartDateObj, rangeEndDateObj];
                }
                let _getFistDateSeconds = function() {
                    return D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) / 2;
                }

                let _getLastDateSeconds = function() {
                    return Date.elapsedSeconds(startDateObj, endDateObj) - ((ecgForFindDataTerm / 2) / 2);
                }

                let eventMode = $(this).attr("data-event-mode");
                let choiceSecondsKeyName = `stripChoiceSeconds.for10`;
                // let ecgFor10FindDataTerm = D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
                let ecgForFindDataTerm = D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`);
                if (eventMode === `middle`) {
                    ecgForFindDataTerm = D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`);
                    choiceSecondsKeyName = `stripChoiceSeconds.forMiddle`;
                }
                let paramsEventValue = ecgForFindDataTerm;
                let [rangeStartDateObj, rangeEndDateObj] = _getRangeObj();
                let startDateObj = new Date(CUSTOM.MEASUREMENT_INFO.selected.startDateTime);
                let endDateObj = new Date();
                if(CUSTOM.MEASUREMENT_INFO.selected.measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END) {
                    endDateObj = new Date(CUSTOM.MEASUREMENT_INFO.selected.endDateTime);
                }
                let choiceDateObj = Date.addSeconds(new Date(CUSTOM.MEASUREMENT_INFO.selected.startDateTime), D3_FOR_STRIP_UTIL.STRIP_INFO.get(choiceSecondsKeyName));


                // 비교값은 현재 시간에서 간격을 더한 값으로 비교한다.
                //    - 비교값은 처음/ 끝이 넘어갈 경우 처음/ 끝으로 설정한다.
                // trigger 발동 - 현재 부정맥 간격 범위 안에서 비교값이 있는 경우
                // move 발동 - 현재 부정맥 간격 범위가 아닐경우
                let moveType = "trigger"; // trigger, move
                if((eventValue === "prev" || eventValue === "first") && _isFirst() === true) {
                    custom.etc.customAlertForError(`처음입니다.`);
                    return void(0);
                }
                if((eventValue === "next" || eventValue === "last") && _isLast() === true) {
                    custom.etc.customAlertForError(`마지막입니다.`);
                    return void(0);
                }
                if(eventValue === "first") {
                    D3_FOR_STRIP_UTIL.STRIP_INFO.set(choiceSecondsKeyName, _getFistDateSeconds(), true);
                }
                else if(eventValue === "last") {
                    D3_FOR_STRIP_UTIL.STRIP_INFO.set(choiceSecondsKeyName, _getLastDateSeconds(), true);
                }
                else {
                    let checkElapsedSeconds = paramsEventValue;
                    if(eventMode === "arrhythmia") {
                        let arrhythmiaRange = info.param.arrhythmiaRange;
                        checkElapsedSeconds = arrhythmiaRange * 3600;
                    }
                    if(eventValue === "prev") {
                        checkElapsedSeconds = checkElapsedSeconds * -1;
                    }
                    D3_FOR_STRIP_UTIL.STRIP_INFO.set(choiceSecondsKeyName, D3_FOR_STRIP_UTIL.STRIP_INFO.get(choiceSecondsKeyName) + checkElapsedSeconds, true);
                    let checkDateObj = Date.addSeconds(CUSTOM.MEASUREMENT_INFO.selected.startDateTime, D3_FOR_STRIP_UTIL.STRIP_INFO.get(choiceSecondsKeyName) + checkElapsedSeconds);
                    if(checkDateObj.getTime() < startDateObj.getTime()) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.set(choiceSecondsKeyName, _getFistDateSeconds());
                    }
                    if(checkDateObj.getTime() > endDateObj.getTime()) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.set(choiceSecondsKeyName, _getLastDateSeconds());
                    }
                    if(rangeStartDateObj.getTime() > checkDateObj.getTime() || checkDateObj.getTime() > rangeEndDateObj.getTime()) {
                        moveType = "move";
                    }
                }
                moveType = "trigger";
                if(moveType === "move") {
                    sessionStorage.setItem("ecgChoiceDatetime", Date.addSeconds(CUSTOM.MEASUREMENT_INFO.selected.startDateTime, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`)).toString("yyyy-MM-dd HH:mm:ss"));
                    index(info.measurement, info.param.layerName, info.param.designName);
                }
                if(moveType === "trigger") {
                    // _arrhythmiaDraw.clickTrigger(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
                    if (eventMode === `10`) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.get(`_clickTriggerForTrend`)(`trend`, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
                        // D3_FOR_STRIP_UTIL.runEcgFor10Draw({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
                    }
                    else if (eventMode === `middle`) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.get(`_clickTriggerForTrend`)(`trend`, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.forMiddle`));
                        // D3_FOR_STRIP_UTIL.runEcgForMiddleDraw({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.forMiddle`));
                    }

                }
                return void(0);
            }
            else if(eventType === "changeForRange") {
                $(this).addClass("selected");
                eventValue = Number($(this).attr("data-event-value"));
                D3_FOR_STRIP_UTIL._setNowMv(eventValue);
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
                let position = D3_FOR_STRIP_UTIL._changeStripFor10UnitParamPosition(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`));
                D3_FOR_STRIP_UTIL._ecgDrawUnitOn10Strip(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`), eventValue, position, "change");
                _changeRangeYDrawChart(0, [D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgBaseLine`) + fixValue.min, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgBaseLine`) + fixValue.max]);
            }
            else if(eventType === "moveForCaliper") {
                if($(this).hasClass("selected") === true) {
                    $(this).removeClass("selected");
                }
                else {
                    $(this).addClass("selected");
                    D3_FOR_STRIP_UTIL._setEcgFor10EditMode("caliper", eventValue);
                }
            }
            else if(eventType === "moveForArrhythmia") {
                eventValue = $(this).attr("data-event-value");
                const isArrhy = function (element)  {
                    if (eventValue === `prev`) {
                        if(element.startSeconds < D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`)) {
                            return true;
                        }
                    }
                    if (eventValue === `next`) {
                        if(element.startSeconds > D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`)) {
                            return true;
                        }
                    }
                }
                let arrhythmias = D3_FOR_STRIP_UTIL.STRIP_INFO.get(`arrhythmiaDatas`);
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
                    D3_FOR_STRIP_UTIL.STRIP_INFO.get(`_clickTriggerForTrend`)(`TREND`, choice.startSeconds);
                }
            }
            else if(eventType === "changeForMiddleRange") {
                if(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgForMiddleFindDataTerm`) !== eventValue) {
                    D3_FOR_STRIP_UTIL.STRIP_INFO.set(`ecgForMiddleFindDataTerm`, parseFloat(eventValue), true);
                    D3_FOR_STRIP_UTIL.runEcgForMiddleDraw({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.forMiddle`));
                }
            }
        });

        CUSTOM.EVENT.HTML.push(".selectForControl");
        $(".selectForControl").off("change").change(function (e) {
            etc.stopBubbling(e);
            let selectedValue = $(this).val();
            let selectedMode = $(this).attr("data-event-mode");
            if(selectedMode === `10`) { //10,  arrhythmia
                let selectedType = $(this).attr("data-event-type");
                if(selectedType === "time") {
                    if(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgFor10FindDataTerm`) !== selectedValue) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.set(`ecgFor10FindDataTerm`, parseFloat(selectedValue), true);
                        // 하단 10초(기본값) 영역 그래프 데이타 다시 조회하고, 다시 그리기
                        D3_FOR_STRIP_UTIL.runEcgFor10Draw({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.for10`));
                    }
                }
                else if(selectedType === "scale") {
                    if(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`nowMv`) !== selectedValue) {
                        D3_FOR_STRIP_UTIL.STRIP_INFO.set(`nowMv`, parseFloat(selectedValue), true);
                        let fixValue = {
                            min: -1,
                            max: +3
                        }
                        if(parseFloat(selectedValue) === 5) {
                            fixValue = {
                                min: -2,
                                max: +6
                            }
                        }
                        else if(parseFloat(selectedValue) === 20) {
                            fixValue = {
                                min: -0.5,
                                max: +1.5
                            }
                        }
                        let position = D3_FOR_STRIP_UTIL._changeStripFor10UnitParamPosition(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`));
                        D3_FOR_STRIP_UTIL._ecgDrawUnitOn10Strip(D3_FOR_STRIP_UTIL.STRIP_INFO.get(`chartObj.for10`), parseFloat(selectedValue), position, "change");
                        EVENT._changeRangeYDrawChart(0, [D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgBaseline`) + fixValue.min, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`ecgBaseline`) + fixValue.max]);
                    }
                }
            }
            else {
                sessionStorage.setItem("ecgChoiceDatetime", info.choiceDatetime);
                sessionStorage.setItem("arrhythmiaRange", selectedValue);
                index(info.measurement, info.param.layerName, info.param.designName);
            }
        });

        CUSTOM.EVENT.HTML.push(".buttonForJump");
        $(".buttonForJump").off("click").click(function (e) {
            etc.stopBubbling(e);

            let inputDate = new Date($(`#dateMove`).val());
            let startDateObj = new Date(CUSTOM.MEASUREMENT_INFO.selected.startDateTime);
            let endDateObj = new Date(inputDate);
            Date.elapsedSeconds(startDateObj, endDateObj);
            D3_FOR_STRIP_UTIL.STRIP_INFO.set(`stripChoiceSeconds.forMiddle`, Date.elapsedSeconds(startDateObj, endDateObj), true);
            D3_FOR_STRIP_UTIL.STRIP_INFO.get(`_clickTriggerForTrend`)(`trend`, D3_FOR_STRIP_UTIL.STRIP_INFO.get(`stripChoiceSeconds.forMiddle`));

            return void(0);
        });
    }
}