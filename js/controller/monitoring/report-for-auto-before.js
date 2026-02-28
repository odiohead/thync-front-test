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
    const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
    const {CONST: REPORT_CONST} = await import(`/js/custom/constant/monitoring/report.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
    const {UTIL: D3_TREND_FOR_REPORT_UTIL, CONST: D3_TREND_FOR_REPORT_CONST} = await import(`/js/custom/constant/util/monitoring/d3-trend-for-report.js${ver_string}`);
    const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {UTIL: BIO_CHART_REPORT_BASE_UTIL} = await import(`/js/custom/bio-chart/report.js${ver_string}`);
    const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/report-for-auto.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/report.js${ver_string}${String.generateRandom(6)}`);
    const {CONST: RECORDING_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/recording.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_REPORT': LANGUAGE}, true);
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_RECORDING': RECORDING_LANGUAGE}, true);
    let _language = GBL.CONSTANTS.get(`LANGUAGE`);
    // let jsPDF = null;
    let allCanvas = {
        objects: [],
        totalHeight: 0,
        space: 10
    };
    const info = {
        choiceEventId: null,
        choiceMeasurementCode: null,
        event: null,
        measurement: null,
        totalEcgSeconds: 0,
        type: "ECG",
        ecgBaseline: 0,
        datas: null,
        ecgMinMaxY: null,
        ecgScale: null,
        ecgScaleAuto: true,
        find: {
            type: `default`, // default(보고서 메뉴 클릭해서), auto(자동 다운로드로 url 직접 접근, 특정 부정맥만 조회해서 처리),
            arrhythmiaCodeList: null, // tryType = auto일때 값이 있어야 함 // ASYSTOLE,PAUSE,BRADY,TACHY,VT
            term: {
                value: null,
                type: `hour` // hour/ minute
            }

        },
        searchDateTerm: {
            s: new Date().add({days: -1}).toString(`yyyy-MM-dd 00:00:00`),
            e: new Date().add({days: -1}).toString("yyyy-MM-dd 23:59:59"),
            t: `0D 23h 59m 59s`,
            trendTerm: {
                s: new Date().add({days: -1}).toString(`yyyy-MM-dd 00:00:00`),
                e: new Date().add({days: -1}).toString("yyyy-MM-dd 23:59:59"),
            }
        },
        saveClickTime: null
    }
    let _m = null;
    let totalPage = 0;

    const _getSearchDateTerm = function() {
        // 측정 시작일도 아니고 측정 종료일도 아니면, 해당일은 계속 측정만

        // 처리 날짜를 파라미터로 받음
        if (info.find.type === `auto` && info.find.term.value !== null) {
            // 측정 시작일(해당일에 종료 안됨)
            if (new Date(info.measurement.startDateTime).toString(`yyyy-MM-dd`) === new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd`) && new Date(info.measurement.startDateTime).toString(`yyyy-MM-dd`) !== new Date(info.measurement.endDateTime).toString(`yyyy-MM-dd`)) {
                info.searchDateTerm.s = new Date(info.measurement.startDateTime).toString('yyyy-MM-dd HH:mm:ss');
                info.searchDateTerm.e = new Date(info.measurement.startDateTime).toString("yyyy-MM-dd 23:59:59");
                info.searchDateTerm.trendTerm.s = new Date(info.measurement.startDateTime).toString('yyyy-MM-dd 00:00:00');
                info.searchDateTerm.trendTerm.e = new Date(info.measurement.startDateTime).toString("yyyy-MM-dd 23:59:59");
                info.searchDateTerm.t = Date.elapsedTime('d_h_m_s', info.searchDateTerm.s, info.searchDateTerm.e);
            }

            // 측정 시작일(해당일에 종료됨)
            else if (new Date(info.measurement.startDateTime).toString(`yyyy-MM-dd`) === new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd`) && new Date(info.measurement.startDateTime).toString(`yyyy-MM-dd`) === new Date(info.measurement.endDateTime).toString(`yyyy-MM-dd`)) {
                info.searchDateTerm.s = new Date(info.measurement.startDateTime).toString('yyyy-MM-dd HH:mm:ss');
                info.searchDateTerm.e = new Date(info.measurement.endDateTime).toString('yyyy-MM-dd HH:mm:ss');
                info.searchDateTerm.trendTerm.s = new Date(info.measurement.startDateTime).toString('yyyy-MM-dd 00:00:00');
                info.searchDateTerm.trendTerm.e = new Date(info.measurement.startDateTime).toString("yyyy-MM-dd 23:59:59");
                info.searchDateTerm.t = Date.elapsedTime('d_h_m_s', info.searchDateTerm.s, info.searchDateTerm.e);
            }

            // 측정 종료일(해당일에 종료됨)
            else if (new Date(info.measurement.startDateTime).toString(`yyyy-MM-dd`) !== new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd`) && new Date(info.measurement.endDateTime).toString(`yyyy-MM-dd`) === new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd`)) {
                info.searchDateTerm.s = new Date(info.measurement.endDateTime).toString(`yyyy-MM-dd 00:00:00`);
                info.searchDateTerm.e = new Date(info.measurement.endDateTime).toString('yyyy-MM-dd HH:mm:ss');
                info.searchDateTerm.trendTerm.s = new Date(info.measurement.endDateTime).toString(`yyyy-MM-dd 00:00:00`);
                info.searchDateTerm.trendTerm.e = new Date(info.measurement.endDateTime).toString('yyyy-MM-dd 23:59:59');
                info.searchDateTerm.t = Date.elapsedTime('d_h_m_s', info.searchDateTerm.s, info.searchDateTerm.e);
            }

            // 측정 시작일도 아니고 측정 종료일도 아니면, 해당일은 계속 측정만
            else {
                info.searchDateTerm.s = new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd 00:00:00`);
                info.searchDateTerm.e = new Date(`${info.find.term.value} 00:00:00`).toString('yyyy-MM-dd 23:59:59');
                info.searchDateTerm.trendTerm.s = new Date(`${info.find.term.value} 00:00:00`).toString(`yyyy-MM-dd 00:00:00`);
                info.searchDateTerm.trendTerm.e = new Date(`${info.find.term.value} 00:00:00`).toString('yyyy-MM-dd 23:59:59');
                info.searchDateTerm.t = `1D`;
            }
        }
    }

    const _saveForPDF = function() {
        _download.util._saveForPreProcess();

        _download.util.addProgressBar();
        _download.util.updateProgressBar("Preparing", 0);
        _download.util.updateProgressBar("Converting", 0);


        // body size 32,767 넘는 경우 그릴 수 없으므로 모든 페이지 숨김처리
        $("#reportPreviewContents").children()
            .filter((i, e) => {
                return $(e).children().length > 0;
            })
            .each((i, e) => {
                $(e).addClass('pdf-target').hide();
            });

        let pdf = new jsPDF();
        _download.recursivelyConverting(pdf, 1);
    }
    // 데이타 한개라도 선택했는지 확인
    const dataCheck = function() {
        let _s = `hide`;
        $(`.data-checkbox`).each(function(index, item) {
            if ($(item).is(':checked') === true) {
                _s = `show`;
            }
        });
        _toggleViewForMultiDeleteButton(_s);
    }
    const _toggleViewForMultiDeleteButton = function(type = `show`) {
        if (type === `hide`) {
            $(`.select-report-handling-cont`).removeClass(`selected`);
            $(`.btn-remove-report`).css(`cursor`, `default`);
        }
        else {
            $(`.select-report-handling-cont`).addClass(`selected`);
            $(`.btn-remove-report`).css(`cursor`, `pointer`);
        }
    }
    const _dataCheckedCount = function() {
        let result = 0;
        $(`.data-checkbox`).each(function(index, item) {
            if ($(item).is(':checked') === true) {
                result++;
            }
        });
        return result;
    }
    const _isAllDataChecked = function() {
        let result = true;
        $(`.data-checkbox`).each(function(index, item) {
            if ($(item).is(':checked') === false) {
                result = false;
            }
        });
        return result;
    }
    const _setNumbering = function() {
        // 현재페이지, 총페이지수 업데이트
        let page = 1;
        $(`.now-range-page`).each(function(index, item) {
            $(item).text(page++);
        });
        $(`.total-page`).text(totalPage);
        setTimeout(function() {
            _setAddEvent(`data`);
        }, 100);
    }
    const _reDraw = function() {
        setTimeout(function() {
            // $(`#reportPreviewContents`).html(`<div id="previewRhythmCOMMENT0" class="previewRhythmCOMMENT" style="page-break-after:always"></div>`);
            // 페이지 구분 삭제
            $(`.divideCOMMENT`).remove();
            // 알람 모두 삭제
            $(`.previewRhythmCOMMENT`).remove();
            _runSelectData(true);
            dataCheck();
            // if (_parsing.event.datas.length > 0) {
            //     _runDraw();
            // }
            // else {
            //     _setNumbering();
            // }
        }, 300);
    }
    const _dataDelete = function(bioSignalEventId) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            bioSignalEventId: bioSignalEventId,
            report: BIO_SIGNAL_CONST.REPORT_TYPE.CODE.NONE
        }
        return custom.request.api(GBL.API.URL.BIO_SIGNAL.UPDATE_EVENT_INFO, passingParams);
    }
    const _confirmDelete = function(type = `one`, bioSignalEventId = null) {
        const modalId = "customAlertForEventDelete";
        let runProcess = _deleteForOne;
        let params = [bioSignalEventId, modalId];
        if (type === `multi`) {
            runProcess = _deleteForMulti;
            params = [modalId];
        }
        let initParameter = {
            msg: `<p class="customAlertText">${_language.MONITORING_RECORDING.MESSAGE.WANT_DELETE}</p>`,
            id: modalId,
            isBackgroundClickForClose: false,
            button: {
                ok: {
                    isUse: false
                },
                del: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForDelete customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.BASE.BUTTON.DELETE}</span></button>`,
                    callback: [
                        {
                            name: runProcess,
                            params: params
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
    }
    const _deleteForOne = function(bioSignalEventId, modalId) {
        const response = _dataDelete(bioSignalEventId);
        if (response.result === true) {
            _reDataParsing([bioSignalEventId]);
            _deleteEnd(modalId);
        }
    }
    const _deleteForMulti = function(modalId) {
        let isDeleted = false;
        let allDeleteDatas = [];
        $(`.data-checkbox`).each(function(index, item) {
            if ($(item).is(':checked') === true) {
                let bioSignalEventId = Number($(item).val());
                const response = _dataDelete(bioSignalEventId);
                allDeleteDatas.push(bioSignalEventId);
                if (response.result === false) {
                    return false;
                }
                isDeleted = true;
            }
        });
        if (isDeleted === true) {
            _reDataParsing(allDeleteDatas);
            _deleteEnd(modalId);
        }
    }
    const _deleteEnd = function(modalId) {
        let passingParameter = {
            time: 3000,
            bg: `bgBlue`,
            // text: `정상적으로 삭제 됐습니다`,
            text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
        }
        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        modal.globalClose(modalId);
        $(`#chk-alarm-all`).prop(`checked`, false);
        _reDraw();
    }
    const _reDataParsing = function(datas) {
        let _t = Array.deepCopy(_parsing.event.datas);
        _parsing.event.datas = [];
        for (let i = 0; i < _t.length; i++) {
            if (datas.indexOf(_t[i].bioSignalEventId) === -1) {
                _parsing.event.datas.push(_t[i]);
            }
        }
    }
    const setWindowSize = function() {
        let intViewportWidth = window.innerWidth;
        document.querySelector('#reportParentDiv').setAttribute("style", `width:${intViewportWidth}px; margin-left: 35px;`);
    }
    const ecgDrawUnitOn10Strip = function(svg, mV, position, size) {
        // 운영 서버에서도 표시되게, 인증시 필요
        let xAddMargin = 1;
        let text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 10 mm/mV`;
        let calUnit = 2;
        // auto
        if(info.ecgScaleAuto === true) {
            calUnit = Math.round((1 / info.ecgScale) * 10000) / 10000;
        }
        else {
            if (mV == 2.0) {
                calUnit = 4;
                text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 20 mm/mV`;
            }
            // 2.0 mv
            else if (mV == 0.5) {
                calUnit = 1;
                text = `25.0 mm/s &nbsp;&nbsp;&nbsp; 5 mm/mV`;
            }
        }
        customD3.drawSimpleText(svg, text, {
            font_family: "sans-serif",
            font_size: 9,
            font_weight: 500,
            x: position.text.x,
            y: position.text.y
        });

        let x = position.line.x + (xAddMargin * size.line.x);
        let y = position.line.y;
        customD3.drawSimpleLine(svg, {
            d: `M${x},${y} L${x},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y - (calUnit * size.line.y)} L${x + (1 * size.line.x)},${y}`,
            fill: "none",
            stroke_width: 2,
            stroke: "#000000",
            opacity: 1
        });
    }

    const _setAddEvent = function(content = `index`) {
        let selectBoxCallback = function(selectedItem =  null) {
            if (selectedItem.attr(`data-mode`) === `download`) {
                $(`#report-save-type`).val($(selectedItem).attr(`data-type`));
                $(`.btn-save`).prop(`disabled`, true);
                $(`.btn-save`).css(`cursor`, `default`);
                $(`.btn-save`).text(_language.MONITORING_REPORT.BUTTON.SAVE);
                if ($(`#report-save-type`).val() !== `NONE`) {
                    $(`.btn-save`).prop(`disabled`, false);
                    $(`.btn-save`).css(`cursor`, `pointer`);
                    if($(`#report-save-type`).val() === `PRINT`) {
                        $(`.btn-save`).text(_language.MONITORING_REPORT.BUTTON.PRINT);
                    }
                }
            }
            else if (selectedItem.attr(`data-mode`) === `measurement-history`) {
                etc.move(`/monitoring/report?measurementCode=${selectedItem.attr(`data-code`)}`)
            }
        }
        if (content === `index`) {
            // window.addEventListener("DOMContentLoaded", function() {
            //     setWindowSize();
            // });
            // window.addEventListener("resize", function() {
            //     setWindowSize();
            // });
            // setWindowSize();

            CUSTOM.EVENT.HTML.push(`.btn-save`);
            $(`.btn-save`).off(`click`).click(function (e) {
                etc.stopBubbling(e);
                if ($(`#report-save-type`).val() !== `NONE`) {
                    info.saveClickTime = new Date().toString("yyyyMMddHHmmss");
                    if ($(`#report-save-type`).val() === `PDF`) {
                        _saveForPDF();
                    }
                    else if($(`#report-save-type`).val() === `JPG`) {
                        _download.jpg_download_per_page("all");
                    }
                    else if($(`#report-save-type`).val() === `JPG_PER_PAGE`) {
                        _download.jpg_download_per_page();
                    }
                    else if($(`#report-save-type`).val() === `PRINT`) {
                        _download.jpg_download_per_page("all", true);
                    }
                    else if($(`#report-save-type`).val() === `XML`) {
                        custom.etc.setReady();
                    }
                }
            });


            // 셀렉트박스 이벤트 공통
            SELECT_BOX_EVENT.ON_CLICK(`#download-type-select-box.select-box`, `.option-list`, `.option-item`, `.label`, `selected`, selectBoxCallback);
            SELECT_BOX_EVENT.ON_CLICK("#measurement-history-select-box.select-box",".option-list",".option-item",".label","selected", selectBoxCallback);

            // 전체 선택 버튼
            CUSTOM.EVENT.HTML.push(`#chk-alarm-all`);
            $(`#chk-alarm-all`).off(`change`).change(function (e) {
                etc.stopBubbling(e);
                if ($(this).is(':checked') === true) {
                    $(`.data-checkbox`).prop(`checked`, true);
                }
                else {
                    $(`.data-checkbox`).prop(`checked`, false);
                }
                dataCheck();
            });

            // 삭제 선택 버튼
            CUSTOM.EVENT.HTML.push(`.btn-remove-report`);
            $(`.btn-remove-report`).off(`click`).click(function (e) {
                etc.stopBubbling(e);
                if ($(this).closest(`.select-report-handling-cont`).hasClass(`selected`) === true) {
                    _confirmDelete(`multi`);
                }
            });

            // _runSummaryDraw();
        }
        else if (content === `data`) {
            CUSTOM.EVENT.HTML.push(`.btn-delete`);
            $(`.btn-delete`).off(`click`).click(function (e) {
                etc.stopBubbling(e);
                let bioSignalEventId = Number($(this).attr(`data-unique-id`));
                _confirmDelete(`one`, bioSignalEventId);
            });

            CUSTOM.EVENT.HTML.push(`.data-checkbox`);
            $(`.data-checkbox`).off(`change`).change(function (e) {
                etc.stopBubbling(e);
                if (_isAllDataChecked() === false) {
                    $(`#chk-alarm-all`).prop(`checked`, false);
                }
                else {
                    $(`#chk-alarm-all`).prop(`checked`, true);
                }
                if (_dataCheckedCount() <= 0) {
                    _toggleViewForMultiDeleteButton(`hide`);
                }
                else {
                    _toggleViewForMultiDeleteButton(`show`);
                }
            });

            // 명시적인 처리 완료 태그를 심는다.
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), `<span class="rendering-done"></span>`);
        }
    }
    const _getEcgDataForPt = function(choiceData, startSeconds) {
        let ecgDatas = [];
        // let checkFirstSeconds = info.event.ecgJson[0].seconds;
        for(let i = 0; i < choiceData.ecgJson.length; i++) {
            if(startSeconds <= choiceData.ecgJson[i][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] && (startSeconds + 10) > choiceData.ecgJson[i][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) {
                ecgDatas.push(choiceData.ecgJson[i]);
            }
        }
        return ecgDatas;
    }
    const _getEcgDataForDb = function(startSeconds) {
        let ecgDatas = null;
        let params = {
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode,
            startSeconds: startSeconds,
            endSeconds: startSeconds + 10
        }
        let response = custom.request.api(GBL.API.URL.ECG.GET_ECG, params, null, null);
        if (response.result === true) {
            ecgDatas = response.ecgRawDataSimpleList;
            if (ecgDatas === null || ecgDatas.length === 0) {
                ecgDatas = new Array();
                let _t = {};
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.startSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                ecgDatas.push(_t);
                _t[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] = params.endSeconds;
                _t[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] = -100;
                ecgDatas.push(_t);
            }
        }
        return ecgDatas;
    }

    const getD3ChartOptions = function(divName, datas) {
        let chartId = divName;
        let childId = `${divName}_chart`;
        let minMax = {
            x: [datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS], datas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + 10],
            y: [info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.min, info.ecgBaseline + CUSTOM.CHART.CONFIG[info.type].chartOption.sensitivity.default.max]
        };
        if(info.ecgScaleAuto === true) {
            minMax.y = info.ecgMinMaxY;
        }
        let d3Options = {
            type: "line",
            divName: {
                parent: chartId,
                chart: childId
            },
            size: {
                width: $(`#${chartId}`).innerWidth(),
                height: $(`#${chartId}`).innerHeight()
            },
            data: {
                datas: datas,
                info: {
                    x: CUSTOM.CHART.CHART_USE_COLUMN.SECONDS,
                    y: CUSTOM.CHART.CHART_USE_COLUMN.VALUE
                },
                minMax: minMax
            }
        };
        return d3Options;
    }
    const _runEcgGraphForDraw = function(choiceData, divName, ecgDatas) {
        let chartObj = {
            d3: new customD3(getD3ChartOptions(divName, ecgDatas)),
            lineGenerator: null,
            path: null
        };
        chartObj.d3.initChart();

        chartObj.d3.svgObj.org.style( 'background-image', `url(/assets/images/theme/console/10strip_cell_27x27_for_report.png)`)
        chartObj.d3.svgObj.org.style( 'background-size', `21px 21px`);

        // svg에 생성할 도형 추가
        chartObj.path = chartObj.d3.svgObj.org.append("path");

        // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
        chartObj.linearGenerator = d3.line();
        chartObj.linearGenerator.x(d => chartObj.d3.scale.x(d[CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]));
        chartObj.linearGenerator.y(d => chartObj.d3.scale.y(d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE]));
        // null 데이타는 공백으로 처리하는 부분
        chartObj.linearGenerator.defined(function (d) { return d[CUSTOM.CHART.CHART_USE_COLUMN.VALUE] !== null; });

        // 챠트 그리기
        // chartObj.path.data(CONST.UTIL.GET_ECG_DATA(eventDetail[bioSignalEventId].ecgJson));
        chartObj.path.data(ecgDatas);
        chartObj.path.attr("d", chartObj.linearGenerator(ecgDatas));
        chartObj.path.attr("fill", CUSTOM.CHART.CONFIG[info.type].chartOption.fill);
        chartObj.path.attr("stroke-width", CUSTOM.CHART.CONFIG[info.type].chartOption.stroke_width);
        chartObj.path.attr("stroke", `#505050`);

        let margin = chartObj.d3.getSvgMargin();
        let size = chartObj.d3.getSvgSize();
        let minmax = chartObj.d3.getMinMax();
        let chart_desc_txt_x = margin.left + 5;
        let chart_desc_txt_y = size.height + margin.top - 5;
        let unitSize = {
            line: {
                x: size.width / 52,
                y: size.height / 8
            }
        }
        ecgDrawUnitOn10Strip(chartObj.d3.svgObj.org, 1, {
            text: {
                x: chart_desc_txt_x,
                y: chart_desc_txt_y
            },
            line: {
                x: eval(size.width / 52 + margin.left) + 1,
                y: eval(size.height + margin.top - size.height / 8)
            }
        }, unitSize);

        let timeTitle = ` / ${Date.addSeconds(choiceData.eventDateTime, Math.floor(ecgDatas[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("yyyy-MM-dd HH:mm:ss")} ~ ${Date.addSeconds(choiceData.eventDateTime, Math.floor(ecgDatas[ecgDatas.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS])).toString("yyyy-MM-dd HH:mm:ss")}`;
        let addMarginTextTime = 110;
        customD3.drawSimpleText(chartObj.d3.svgObj.org, timeTitle, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 800,
            x: chart_desc_txt_x + addMarginTextTime,
            y: chart_desc_txt_y
        });

        timeTitle = ` / baseline: ${info.ecgBaseline}`;
        addMarginTextTime = 340;
        customD3.drawSimpleText(chartObj.d3.svgObj.org, timeTitle, {
            font_family: "sans-serif",
            font_size: 10,
            font_weight: 800,
            x: chart_desc_txt_x + addMarginTextTime,
            y: chart_desc_txt_y
        });

        // 해당 부정맥 표시
        let xStart = chartObj.d3.scale.x(choiceData.seconds);
        let xEnd = chartObj.d3.scale.x(choiceData.endSeconds);
        let arrhythmiaDrawInfo = {
            y: 0,
            x: xStart,
            width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
            height: size.height,
            color: ARRHYTHMIA_CONST.LEVEL.RGB[choiceData.alarmLevel],
            name: choiceData.arrhythmiaType,
            showName: true
        }
        let arrhy = chartObj.d3.svgObj.org.append("g")
        arrhy.style("opacity", 1);
        let rect = arrhy.append("rect")
            .attr("x", arrhythmiaDrawInfo.x)
            .attr("y", arrhythmiaDrawInfo.y)
            .attr("width", arrhythmiaDrawInfo.width)
            .attr("height", arrhythmiaDrawInfo.height)
            .attr("fill", arrhythmiaDrawInfo.color)
            .attr("opacity", 0.2);
        rect = arrhy.append("rect");
        rect.attr("x", arrhythmiaDrawInfo.x);
        rect.attr("y", arrhythmiaDrawInfo.y);
        rect.attr("width", arrhythmiaDrawInfo.width);
        rect.attr("height", arrhythmiaDrawInfo.height);
        rect.attr("stroke", arrhythmiaDrawInfo.color);
        rect.attr("fill", `transparent`);
        rect.attr("opacity", 1);
        if (arrhythmiaDrawInfo.showName === true) {
            let options = {
                font_family: "sans-serif",
                font_size: 10,
                font_weight: 500,
                x: xStart,
                y: arrhythmiaDrawInfo.y + Math.round(arrhythmiaDrawInfo.height / 2),
                fill: arrhythmiaDrawInfo.color,
                text_anchor: `start`
            }
            if (minmax.x[0] <= choiceData.seconds && choiceData.seconds <= minmax.x[1]) {
                customD3.drawSimpleText(arrhy, arrhythmiaDrawInfo.name, options);
            }
            if (minmax.x[0] <= choiceData.endSeconds && choiceData.endSeconds <= minmax.x[1]) {
                options.x = xEnd;
                options.text_anchor = `end`;
                customD3.drawSimpleText(arrhy, arrhythmiaDrawInfo.name, options);
            }
        }
    }
    const _ecgDrawForArrhythmia = function(chartObj, info) {
        let xStart = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].startSeconds);
        let xEnd = chartObj.d3.scale.x(UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].endSeconds);
        let arrhythmiaDrawInfo = {
            y: 0,
            x: xStart,
            width: (xEnd - xStart) < 1 ? 1 : (xEnd - xStart),
            height: size.height,
            color: ARRHYTHMIA_CONST.LEVEL.RGB[choiceData.alarmLevel],
            name: ARRHYTHMIA_CONST.LEVEL.RGB[choiceData.alarmLevel],
            typeCode: choiceData.arrhythmiaType,
            showName: false,
            startSeconds: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].startSeconds,
            endSeconds: UTIL.STRIP_INFO.get(`echJsonForArrhythmia`)[i].endSeconds,
        }

        let arrhy = chartObj.d3.svgObj.org.append("g")
        arrhy.style("opacity", 1);
        let rect = arrhy.append("rect")
            .attr("x", info.x)
            .attr("y", info.y)
            .attr("width", info.width)
            .attr("height", info.height)
            .attr("fill", info.color)
            .attr("opacity", 0.2);
        rect = arrhy.append("rect");
        rect.attr("x", info.x);
        rect.attr("y", info.y);
        rect.attr("width", info.width);
        rect.attr("height", info.height);
        rect.attr("stroke", info.color);
        rect.attr("fill", `transparent`);
        rect.attr("opacity", 1);
        // if (info.showName === true) {
        //     let options = {
        //         font_family: "sans-serif",
        //         font_size: 10,
        //         font_weight: 500,
        //         x: info.x,
        //         y: info.y + Math.round(info.height / 2),
        //         fill: info.color,
        //         text_anchor: `start`
        //     }
        //     customD3.drawSimpleText(arrhy, info.name, options);
        //     options.x = info.width + info.x;
        //     options.text_anchor = `end`;
        //     customD3.drawSimpleText(arrhy, info.name, options);
        // }
    }

    const _runEcgGraph = function(choiceData, divName, startSeconds) {

        // 현재 데이타의 y축 범위 설정(가운데 잘보이게 처리)
        let minMaxValue = customD3.getDataMinMax(choiceData.ecgJson, CUSTOM.CHART.CHART_USE_COLUMN.VALUE, false, [29.999, -100]);
        let term = Math.round((minMaxValue[1] - minMaxValue[0]) * 10000) / 10000; // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
        info.ecgScale = Math.round((term / 5) * 10000) / 10000;
        info.ecgMinMaxY = [minMaxValue[0] - info.ecgScale, minMaxValue[1] + (info.ecgScale * 2)];

        // 데이타를 10초 단위로 짤라서 그래프를 그린다.
        // let ecgDatas = _getEcgDataForPt(choiceData, startSeconds);
        let ecgDatas = _getEcgDataForDb(startSeconds);
        info.ecgBaseline = parseFloat(SOCKET_D3.CHART.getBaseline(choiceData.ecgJson).toFixed(4));
        let endSeconds = startSeconds + 10;
        // etc.setHtmlParsing($(`#contentsByEventEcgGraph`), html.eventEcgGraphData, {graphId: `ecgChart${pt}`});
        _runEcgGraphForDraw(choiceData, divName, ecgDatas);
    }

    const _runSelectData = function(redraw = false) {
        // $(`#contentsByTotalCount`).text(_parsing.event.datas.length);;
        if (_parsing.event.datas !== null) {
            for(let i = 0; i < _parsing.event.datas.length; i++) {
                let choice = _parsing.event.datas[i];
                if (redraw === false) {
                    choice.ecgJson = null;
                    choice.parsingEventType = REPORT_CONST.EVENT_TYPE.STRING[choice.eventType];
                    if(typeof choice.parsingEventType === "undefined") {
                        if(choice.eventType ===  REPORT_CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA) {
                            choice.parsingEventType = choice.arrhythmiaType;
                        }
                    }
                    let temp = REPORT_CONST.UTIL.SYNC_GET_EVENT_INFO(choice.measurementCode, choice.bioSignalEventId);
                    if(temp.bioSignalEvent.ecgJson !== null && temp.bioSignalEvent.ecgJson.length > 0) {
                        choice.ecgJson = temp.bioSignalEvent.ecgJson;
                    }
                    choice.maxValue = temp.bioSignalEvent.maxValue === null ? "-" : temp.bioSignalEvent.maxValue;
                    choice.minValue = temp.bioSignalEvent.minValue === null ? "-" : temp.bioSignalEvent.minValue;
                    choice.value = temp.bioSignalEvent.value === null ? "-" : temp.bioSignalEvent.value;
                    choice.duration = 0;
                    if(choice.ecgJson !== null && choice.ecgJson.length > 0) {
                        choice.duration = Math.round((choice.ecgJson[choice.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - choice.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) * 10) / 10;
                    }
                    // 목록의 종료시간은 무의미하여, 상세 정보로 대체한다.
                    // 목록의 시간과 상세의 시간이 다르면 목록의 시간을 상세로 대체한다.
                    if (choice.endSeconds !== temp.bioSignalEvent.endSeconds) {
                        choice.endSeconds = temp.bioSignalEvent.endSeconds;
                    }
                    if(choice.ecgJsonInclude === 1 || (choice.seconds > 0 && choice.endSeconds > 0)) {
                        let endSeconds = choice.endSeconds;
                        if (choice.seconds === endSeconds) {
                            endSeconds = choice.seconds + 10;
                        }
                        choice.duration = choice.endSeconds - choice.seconds;
                        choice.ecgJson = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS({startSeconds: choice.seconds + 5, endSeconds: endSeconds + 5});
                    }
                    choice.parsingDuration = Date.elapsedTimeForDurationSeconds("m_s", choice.duration).replace(":", "m ") + "s";
                    choice.title = choice.parsingEventType;
                    if(choice.eventType === REPORT_CONST.EVENT_TYPE.CODE.ARRHYTHMIA) {
                        choice.title = choice.arrhythmiaType;
                    }
                    if (choice.endSeconds === 0) {
                        choice.endSeconds = choice.seconds + choice.duration;
                    }
                }
                choice.number = String.setFillString(i + 1, 2, 0)
            }
            // info.datas = response.bioSignalEventSimpleList;
        }
        _runDraw();
    }
    const _processEnd = function(type = "fault") {
        let __processEnd = function() {
            setInterval(function() {
                etc.move(`/monitoring/recording?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            }, 1000 * 1);
        }
        // let msg = "잘못된 요청입니다. 잠시 후 창이 종료됩니다.";
        let msg = _language.BASE.MESSAGE.INVALID_REQUEST;
        if(type === null) {
            // msg = "출력할 부정맥이 없습니다. 기록실로 이동합니다.";
            msg = _language.MONITORING_REPORT.MESSAGE.NOT_PRINT;
        }
        custom.etc.customAlertForError(msg, [
            {
                name: __processEnd,
                params: [null]
            }
        ]);
        return false;
    }


    const _parsing = {
        'draw': {
            'start': false,
        },
        'event': {
            'datas': null,
            'getData': function() {
                BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
                const passingParams = {
                    'parameter': Object.assign(custom.request.getDefaultParam(true), {
                        requester: GBL.ACCOUNT.INFO.userCode,
                        measurementCode: _m.measurementCode,
                        pageNumber: 1,
                        count: 999999,
                        startDateTime: info.searchDateTerm.s,
                        endDateTime: info.searchDateTerm.e,
                        order: "DESC",
                        includeOtherLead: true,
                        alarmCodeList: info.find.arrhythmiaCodeList
                    }),
                    'info': {
                        'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_EVENT_PAGE}`,
                        'token': GBL.ACCOUNT.TOKEN
                    },
                    'receiveParams': {
                        'sendTimeStamp': new Date().getTime(),
                    },
                    'ver_string': ver_string,
                    'PROCESS_TYPE': `RECODING_GET_DATA`,
                    'add': {
                        'searchAlarmData': GBL.CONSTANTS.get(`MONITORING.RECORDING.SEARCH_ALARM_DATA`),
                        'parsingAlarmData': GBL.CONSTANTS.get(`MONITORING.RECORDING.PARSING_ALARM_DATA`)
                    }
                }
                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), _parsing.event.getResult, passingParams, `RECODING_GET_DATA`, {useClose: true, functionCreate: null});
            },
            'getResult': function(workerResult) {
                // _runSelectData(workerResult);
                let _checkSummaryDraw = false;
                if (workerResult.response.result === true) {
                    if(workerResult.response.bioSignalEventSimpleList !== null) {
                        _parsing.event.datas = workerResult.response.bioSignalEventSimpleList;
                        // 데이타 가공
                        if (info.find.type === `auto`) {
                            if (_parsing.event.datas.length > 10) {
                                _parsing.event.datas = Array.getItemsSorted(_parsing.event.datas,`bioSignalEventId`);
                            }
                            // 순회하면서 3000초 미만인 데이타만 10개찾기, 10개가 안되도 됨.
                            let _tempDatas = [];
                            for (let i = 0; i < _parsing.event.datas.length; i++) {
                                // 상세 조회
                                let response = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(_parsing.event.datas[i]['measurementCode'], _parsing.event.datas[i].bioSignalEventId);
                                if (response.result === true) {
                                    if (response.bioSignalEvent !== null) {
                                        if (response.bioSignalEvent.endSeconds - response.bioSignalEvent.seconds < 3000) {
                                            _tempDatas.push(_parsing.event.datas[i]);
                                        }
                                    }
                                }
                                if (_tempDatas.length === 10) {
                                    break;
                                }
                            }
                            _parsing.event.datas = _tempDatas;
                        }
                        if (_parsing.trend.datas !== null && _parsing.draw.start === false) {
                            _checkSummaryDraw = true;
                        }
                    }
                    else if (_parsing.trend.datas !== null && _parsing.draw.start === false) {
                        _checkSummaryDraw = true;
                    }
                    if (_checkSummaryDraw === true) {
                        // 트렌드 그리기 호출(해당 함수에서 부정맥 그리기 호출)
                        console.log(`트렌드 그릭1::::`);
                        _parsing.draw.start = true;
                        _runSummaryDraw();
                        $(`#contentsByEpisodeCount`).val(_parsing.event.datas === null ? `-` : _parsing.event.datas.length);
                    }
                    // else {
                    //     _processEnd(null);
                    // }
                }
                else {
                    _processEnd(null);
                }
            }
        },
        'trend': {
            'datas': null,
            'getData': function(worker = null) {
                const passingParams = {
                    'parameter': Object.assign(custom.request.getDefaultParam(true), {
                        requester: GBL.ACCOUNT.INFO.userCode,
                        measurementCode: _m.measurementCode,
                        // startDateTime: new Date(_m.startDateTime).toString(`yyyy-MM-dd 00:00:00`),
                        // endDateTime: new Date(_m.endDateTime).toString(`yyyy-MM-dd 23:59:59`),
                        startDateTime: info.searchDateTerm.s,
                        endDateTime: info.searchDateTerm.e,
                    }),
                    'info': {
                        'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_TREND_LIST}`,
                        'token': GBL.ACCOUNT.TOKEN
                    },
                    'receiveParams': {
                        // startDateTime: new Date(_m.startDateTime).toString(`yyyy-MM-dd 00:00:00`),
                        // endDateTime: new Date(_m.endDateTime).toString(`yyyy-MM-dd 23:59:59`),
                        startDateTime: info.searchDateTerm.trendTerm.s,
                        endDateTime: info.searchDateTerm.trendTerm.e,
                        // 'measurement': measurement,
                        // 'sendTimeStamp': date.getTime(),
                        // 'date': date
                    },
                    'ver_string': ver_string,
                    'PROCESS_TYPE': `RUN_TREND_CHART_ON_REPORT_FOR_AUTO_DAY`
                }
                if (custom.etc.isTrendCandle() === true) {
                    passingParams.info.apiUrl = `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_TREND_SUMMARY_LIST}`;
                }
                let _w = GBL.CONSTANTS.get(`GLOBAL.WORKER.API`);
                if (worker !== null) {
                    _w = worker;
                }
                custom.etc.workerChart.run(_w, _parsing.trend.getResult, passingParams, `RUN_TREND_CHART_ON_REPORT_FOR_AUTO_DAY`, {useClose: true, functionCreate: null});
            },
            'getResult':  function(workerResult) {
                console.log("trend.workerResult:::::", workerResult);
                let _checkSummaryDraw = false;
                if (workerResult.response.result === true) {
                    if(workerResult.response.parsingForBioSignalsGraphicalTrendDataList !== null) {
                        _parsing.trend.datas = workerResult.response.parsingForBioSignalsGraphicalTrendDataList;
                        console.log("_parsing.trend.datas::::", _parsing.trend.datas);
                        if (_parsing.event.datas !== null && _parsing.draw.start === false) {
                            _checkSummaryDraw = true;
                        }
                        else if (_parsing.event.datas === null && _parsing.draw.start === false) {
                            _checkSummaryDraw = true;
                        }
                        if (_checkSummaryDraw === true) {
                            // 트렌드 그리기 호출(해당 함수에서 부정맥 그리기 호출)
                            console.log(`트렌드 그릭2::::`);
                            _parsing.draw.start = true;
                            _runSummaryDraw();
                            if (_parsing.event.datas !== null) {
                                $(`#contentsByEpisodeCount`).text(_parsing.event.datas.length);
                            }
                        }
                    }
                    else {
                        _processEnd(null);
                    }
                }
                else {
                    _processEnd(null);
                }
            }
        }
    }


    // 일별 출력 기능 적용 이전의 측정 일별 레포트 출력을 위한것으로 처리 날짜를 직접 받아서 진행

    const index = function(params = null) {
        if (params.hasOwnProperty(`find_type`) === true && params.find_type !== null) {
            info.find.type = params.find_type;
        }
        else {
            info.find.type = `auto`;
        }
        if (params.hasOwnProperty(`find_arrhythmia`) === true && params.find_arrhythmia !== null) {
            info.find.arrhythmiaCodeList = params.find_arrhythmia.split(`,`);
        }
        else {
            info.find.arrhythmiaCodeList = `ASYSTOLE,PAUSE,BRADY,TACHY,VT`.split(`,`);
        }
        if (params.hasOwnProperty(`find_term`) === true && params.find_term !== null) {
            info.find.term.value = params.find_term;
        }
        else {
            info.find.term.value = `yesterday`;
        }
        if (params.hasOwnProperty(`find_term_type`) === true && params.find_term_type !== null) {
            info.find.term.type = params.find_term_type;
        }
        else {
            info.find.term.type = `hour`;
        }
        if (params.hasOwnProperty(`bubble`) === true) {
            D3_TREND_FOR_REPORT_CONST.ETC.BUBBLE.IS_USE = JSON.parse(params.bubble);
        }

        _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        info.measurement = _m;

        _getSearchDateTerm();
        info.measurement.parsingForStartDateTime = info.searchDateTerm.s;
        info.measurement.parsingForEndDateTime = info.searchDateTerm.e;
        info.measurement.parsingForTerm = info.searchDateTerm.t;
        const [historyMeasurements, choiceMeasurement] = MONITORING_MEASUREMENT_UTIL.GET_HISTORY_MEASUREMENT();
        const parsingValue = {
            info: _m,
            currentDateTime: Date.getNow(),
            historyMeasurements: historyMeasurements,
            choiceMeasurement: choiceMeasurement
        };
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, parsingValue);

        // 병렬로 워커에 데이타를 요청한다.(같은 워커에 동시 api 조회 2번은 안되는듯)
        _parsing.event.getData();
        let trendWorker = custom.process.setAddWorkerApi();
        _parsing.trend.getData(trendWorker);

        // 최초 기본 바탕만 그린다. 그리고 이벤트 처리에서 데이타를 조회하고 그래프를 그리기 시작한다.
        _setAddEvent();
        custom.etc.removeLoading();
    }

    const _workerInit = function () {
        GBL.CONSTANTS.get(`GLOBAL.WORKER.API`).terminate();
        GBL.CONSTANTS.del(`GLOBAL.WORKER.API`);
        custom.process.setWorkerApi();
    }

    const _runSummaryDraw = function() {
        // 워커 종료 다시 등록
        _workerInit();
        
        let notFirst = true;
        for (let i = 0; i < _parsing.trend.datas.length; i++) {
        // for (let i = 0; i < 1; i++) {
            notFirst = i > 0 ? true : false;
            etc.setHtmlParsing($(`#reportPreviewContents`), html.addPage, {notFirst: notFirst, divIdName: `previewSummary${i}`, divClassName: `previewSummary`});

            // 새페이지에 header/footer 처리
            const parsingValue = {
                info: info,
                CONST: REPORT_CONST,
                currentDateTime: Date.getNow(),
                // isViewDivider: true
            };
            $(`#previewSummary${i}`).html('');
            etc.setHtmlParsing($(`#previewSummary${i}`), html.header, parsingValue);
            etc.setHtmlParsing($(`#previewSummary${i}`), html.footer, parsingValue);

            let parsingObject = {};
            let titleParsingObject = {
                measurement: _m
            };
            parsingObject.title = etc.setHtmlParsing(null, html.titleForSummaryFirst, titleParsingObject, false);
            if($('.previewSummary').length > 1) {
                titleParsingObject.contentClassName = "previewReportSummary";
                parsingObject.title = etc.setHtmlParsing(null, html.titleForSummaryNull, titleParsingObject, false);
            }
            parsingObject.contentClassName = "previewReportSummary2";
            etc.setHtmlParsing($(`#previewSummary${i} > .contents`), html.summaryForParent, parsingObject);

            parsingObject = {
                'pt': i,
                'date': _parsing.trend.datas[i].data.date,
                'measurement': _m,
                'parsingInfo': _parsing.trend.datas[i].data.parsingDataInfo
            };
            etc.setHtmlParsing($(`#previewSummary${i} > .contents > .previewReportSummary2`), html.summaryForInIo, parsingObject);
            if (i > 0) {
                $(`#previewSummary${i} > .contents > .previewReportSummary2`).css(`height`, `1387px`)
            }
            // 트렌드 챠트 그리기
            GBL.CONSTANTS.set(`REPORT.TREND_DATA`, _parsing.trend.datas[i], true);
            let selectorName = {
                forScrollParent: `trend-hr-scroll-svg${i}`,
                parent: `previewSummary${i} .previewReportSummary2 #trend-hr`,
                chart: `trend-hr-svg${i}`,
            };
            let etcParam = {
                'min': _m.measurementAlarmSetting.heartRateMin,
                'max': _m.measurementAlarmSetting.heartRateMax
            }
            D3_TREND_FOR_REPORT_UTIL.RUN_TREND(selectorName, `HR`, etcParam);

            selectorName = {
                forScrollParent: `trend-resp-scroll-svg${i}`,
                parent: `previewSummary${i} .previewReportSummary2 #trend-resp`,
                chart: `trend-resp-svg${i}`,
            };
            etcParam = {
                'min': _m.measurementAlarmSetting.respMin,
                'max': _m.measurementAlarmSetting.respMax
            }
            D3_TREND_FOR_REPORT_UTIL.RUN_TREND(selectorName, `RESP`, etcParam);

            selectorName = {
                forScrollParent: `trend-spo2-scroll-svg${i}`,
                parent: `previewSummary${i} .previewReportSummary2 #trend-spo2`,
                chart: `trend-spo2-svg${i}`,
            };
            etcParam = {
                'min': _m.measurementAlarmSetting.spo2Min,
                'max': 100
            }
            D3_TREND_FOR_REPORT_UTIL.RUN_TREND(selectorName, `SPO2`, etcParam);

            selectorName = {
                forScrollParent: `trend-temp-scroll-svg${i}`,
                parent: `previewSummary${i} .previewReportSummary2 #trend-temp`,
                chart: `trend-temp-svg${i}`,
            };
            etcParam = {
                'min': _m.measurementAlarmSetting.tempMin,
                'max': _m.measurementAlarmSetting.tempMax,
            }
            D3_TREND_FOR_REPORT_UTIL.RUN_TREND(selectorName, `TEMP`, etcParam);

            selectorName = {
                forScrollParent: `trend-nbp-scroll-svg${i}`,
                parent: `previewSummary${i} .previewReportSummary2 #trend-nbp`,
                chart: `trend-nbp-svg${i}`,
            };
            etcParam = {
                'min': 50,
                'max': 140,
            }
            D3_TREND_FOR_REPORT_UTIL.RUN_TREND(selectorName, `NBP`, etcParam);
        }

        setTimeout(function() {
            _runSelectData()
        }, 200);

    }

    const _runDraw = function() {
        totalPage = _parsing.trend.datas.length;
        let notFirst = true;
        const __parsing = function(pageNumber = 0, startPt = 0) {
            etc.setHtmlParsing($(`#reportPreviewContents`), html.addPage, {notFirst: notFirst, divIdName: `previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length}`, divClassName: `previewRhythmCOMMENT`, divideDivClassName: `divideCOMMENT`});

            // 새페이지에 header/footer 처리
            const parsingValue = {
                info: info,
                CONST: REPORT_CONST,
                currentDateTime: Date.getNow(),
                // isViewDivider: true
            };
            // if(pageNumber === 0) {
            //     parsingValue.isViewDivider = false;
            // }
            $(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1}`).html('');
            etc.setHtmlParsing($(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1}`), html.header, parsingValue);
            etc.setHtmlParsing($(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1}`), html.footer, parsingValue);

            let parsingObject = {};
            let titleParsingObject = {};
            titleParsingObject.episode = _parsing.event.datas.length;
            parsingObject.title = etc.setHtmlParsing(null, html.titleForFirst, titleParsingObject, false);
            if($('.previewRhythmCOMMENT').length > 1) {
                titleParsingObject.contentClassName = "previewReportRhythmCOMMENT";
                parsingObject.title = etc.setHtmlParsing(null, html.titleForNull, titleParsingObject, false);
            }
            parsingObject.contentClassName = "previewReportRhythmCOMMENT2";
            etc.setHtmlParsing($(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1} > .contents`), html.rhythmForParent, parsingObject);


            // 챠트 출력
            let endPt = _parsing.event.datas.length;
            let i = 0;
            let pageRemain = 27;
            if (pageNumber === 0) {
                pageRemain = 25;
            }
            let isIng = false;
            // let etc = {
            //     rhythmDatas: [],
            //     use: {
            //         "includeRrHbClass": true,
            //         "includeArrhythmia": false,
            //         "includeBeatPattern": false, // 현재 10초 스트립에서는 사용하지 않는다.
            //         "includeActivityLevel": false,
            //         "includeActivityAverage": true,
            //         "includeHeartRateAverage": false
            //     }
            // }
            for(i = startPt; i < endPt; i++) {
                isIng = false;
                if(typeof _parsing.event.datas[i] != "undefined") {
                    const choiceData = _parsing.event.datas[i];
                    let parsingObject = {};
                    let chartParingObject = {};
                    // let useStripButton = true;
                    // let baseLine = _parsing.event.datas[i].baseLine ? _parsing.event.datas[i].baseLine : REPORT_PREVIEW.INFO.baseLine;
                    // if(choiceData.duration >= 10.001) {
                    //     useStripButton = false;
                    // }

                    parsingObject.title = etc.setHtmlParsing(null, html.rhythmForChartUnitTitle, choiceData, false);


                    // 구간이 5초미만
                    // if(choiceData.duration <= 10.001 && pageRemain > 4) {
                    //     parsingObject.chart = _setRhythmArea(choiceData, i);
                    //     isIng = true;
                    // }
                    // else if(choiceData.duration > 10.001 && choiceData.duration <= 20 && pageRemain > 8) {// 구간이 5초이상, 15초 미만
                    //     parsingObject.chart = _setRhythmArea(choiceData, i);
                    //     isIng = true;
                    // }
                    // else if(choiceData.duration > 20 && pageRemain > 12) {// 구간이 15초초과, 25초 이하
                    //     parsingObject.chart = _setRhythmArea(choiceData, i);
                    //     isIng = true;
                    // }
                    if(choiceData.duration <= 5.001 && pageRemain > 4) {
                        parsingObject.chart = _setRhythmArea(choiceData, i);
                        isIng = true;
                    }
                    else if(choiceData.duration > 5.001 && choiceData.duration <= 15.001 && pageRemain > 8) {// 구간이 5초이상, 15초 미만
                        parsingObject.chart = _setRhythmArea(choiceData, i);
                        isIng = true;
                    }
                    else if(choiceData.duration > 15.001 && choiceData.duration <= 25.001 && pageRemain > 12) {// 구간이 15초초과, 25초 이하
                        parsingObject.chart = _setRhythmArea(choiceData, i);
                        isIng = true;
                    }
                    else if(choiceData.duration > 25.001 && pageRemain > 12) {// 구간이 25초초과
                        parsingObject.chart = _setRhythmArea(choiceData, i);
                        isIng = true;
                    }
                    if(isIng === false) {
                        break;
                    }

                    etc.setHtmlParsing($(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1} > .contents > .previewReportRhythmCOMMENT2`), html.rhythmForChartUnit, parsingObject);
                    if ($('.previewRhythmCOMMENT').length > 1) {
                        $(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1} > .contents > .previewReportRhythmCOMMENT2`).css(`height`, `1435px`);
                    }
                    // $(`#previewRhythmCOMMENT${$('.previewRhythmCOMMENT').length - 1} > .contents > .previewReportRhythmCOMMENT2`).append(html);
                    //
                    // 챠트 그리기
                    // 구간이 10초이하
                    // if(choiceData.duration <= 10.001 && pageRemain > 4) {
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                    //     pageRemain -= 4;
                    // }
                    // else if(choiceData.duration > 10.001 && choiceData.duration <= 20.001 && pageRemain > 8) {// 구간이 5초초과, 15초 이하
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + 10);
                    //     pageRemain -= 8;
                    // }
                    // else if(choiceData.duration > 20.001 && choiceData.duration <= 30.001 && pageRemain > 12) {// 구간이 15초초과, 25초 이하
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + 10);
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + 20);
                    //     pageRemain -= 12;
                    // }
                    // else if(choiceData.duration > 30.001 && pageRemain > 12) {// 구간이 25초초과
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, ((choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + choiceData.ecgJson[choiceData.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]) / 2) - 5);
                    //     _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData.ecgJson[choiceData.ecgJson.length - 1][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] - 10);
                    //     pageRemain -= 12;
                    // }
                    let rangeX = null;
                    const baseLine = parseFloat(SOCKET_D3.CHART.getBaseline(choiceData.ecgJson).toFixed(4));
                    GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, baseLine, true);
                    if(choiceData.duration <= 5.001 && pageRemain > 4) {
                        // // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}`, choiceData.seconds - 5);

                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}`, choiceData, {startSeconds: choiceData.seconds - 5, endSeconds: choiceData.seconds + 5}, [choiceData.seconds - 5, choiceData.seconds + 5]);

                        pageRemain -= 4;
                    }
                    else if(choiceData.duration > 5.001 && choiceData.duration <= 15.001 && pageRemain > 8) {// 구간이 5초초과, 15초 이하
                        // // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS]);
                        // // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData.ecgJson[0][CUSTOM.CHART.CHART_USE_COLUMN.SECONDS] + 10);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.seconds - 5);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData.seconds + 5);

                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData, {startSeconds: choiceData.seconds - 5, endSeconds: choiceData.seconds + 5}, [choiceData.seconds - 5, choiceData.seconds + 5]);
                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData, {startSeconds: choiceData.seconds + 5, endSeconds: choiceData.endSeconds + 15}, [choiceData.seconds + 5, choiceData.seconds + 15]);

                        pageRemain -= 8.5;
                    }
                    else if(choiceData.duration > 15.001 && choiceData.duration <= 25.001 && pageRemain > 12) {// 구간이 15초초과, 25초 이하
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.seconds - 5);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData.seconds + 5);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData.seconds + 15);

                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData, {startSeconds: choiceData.seconds - 5, endSeconds: choiceData.seconds + 5}, [choiceData.seconds - 5, choiceData.seconds + 5]);
                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData, {startSeconds: choiceData.seconds + 5, endSeconds: choiceData.seconds + 15}, [choiceData.seconds + 5, choiceData.seconds + 15]);
                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData, {startSeconds: choiceData.seconds + 15, endSeconds: choiceData.endSeconds + 25}, [choiceData.seconds + 15, choiceData.seconds + 25]);

                        pageRemain -= 13;
                    }
                    else if(choiceData.duration > 25.001 && pageRemain > 12) {// 구간이 25초초과
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData.seconds - 5);
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_2`, ((choiceData.seconds + choiceData.endSeconds) / 2));
                        // _runEcgGraph(choiceData, `rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData.endSeconds - 5);

                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_1`, choiceData, {startSeconds: choiceData.seconds - 5, endSeconds: choiceData.seconds + 5}, [choiceData.seconds - 5, choiceData.seconds + 5]);
                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_2`, choiceData, {startSeconds: ((choiceData.seconds + choiceData.endSeconds) / 2) - 5, endSeconds: ((choiceData.seconds + choiceData.endSeconds) / 2) + 5}, [((choiceData.seconds + choiceData.endSeconds) / 2) - 5, ((choiceData.seconds + choiceData.endSeconds) / 2) + 5]);
                        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart${String.setFillString(i, 2, 0)}_3`, choiceData, {startSeconds: choiceData.endSeconds - 5, endSeconds: choiceData.endSeconds + 5}, [choiceData.endSeconds - 5, choiceData.endSeconds + 5]);

                        pageRemain -= 13;
                    }
                    startPt++;
                }
                else {
                    break;
                }
            }
            if(startPt < _parsing.event.datas.length) {
                totalPage++;
                __parsing(pageNumber + 1, startPt);
            }
            else  {
                totalPage++;
                _setNumbering();
            }
        }
        const _setRhythmArea = function(choiceData, dataPt) {
            let chartParingObject = {};

            // if(choiceData.duration <= 10.001) {
            //     chartParingObject.rhythmStripChart = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}`;
            //     return etc.setHtmlParsing(null, html.rhythmForChartUnitOne, chartParingObject, false);
            // }
            //
            // // 구간이 5초이상, 15초 미만
            // if(choiceData.duration > 10.001 && choiceData.duration <= 20.001) {
            //     chartParingObject.rhythmStripChart1 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_1`;
            //     chartParingObject.rhythmStripChart2 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_2`;
            //     return etc.setHtmlParsing(null, html.rhythmForChartUnitTwo, chartParingObject, false);
            // }
            //
            // // 구간이 15초 이상
            // if(choiceData.duration > 20.001) {
            //     chartParingObject.rhythmStripChart1 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_1`;
            //     chartParingObject.rhythmStripChart2 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_2`;
            //     chartParingObject.rhythmStripChart3 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_3`;
            //     return etc.setHtmlParsing(null, html.rhythmForChartUnitThree, chartParingObject, false);
            // }

            if(choiceData.duration <= 5.001) {
                chartParingObject.rhythmStripChart = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}`;
                return etc.setHtmlParsing(null, html.rhythmForChartUnitOne, chartParingObject, false);
            }

            // 구간이 5초이상, 15초 미만
            if(choiceData.duration > 5.001 && choiceData.duration <= 15.001) {
                chartParingObject.rhythmStripChart1 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_1`;
                chartParingObject.rhythmStripChart2 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_2`;
                return etc.setHtmlParsing(null, html.rhythmForChartUnitTwo, chartParingObject, false);
            }

            // 구간이 15초 이상
            if(choiceData.duration > 15.001 && choiceData.duration <= 25.001) {
                chartParingObject.rhythmStripChart1 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_1`;
                chartParingObject.rhythmStripChart2 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_2`;
                chartParingObject.rhythmStripChart3 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_3`;
                return etc.setHtmlParsing(null, html.rhythmForChartUnitThree, chartParingObject, false);
            }

            // 구간이 15초 이상
            if(choiceData.duration > 25.001) {
                chartParingObject.rhythmStripChart1 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_1`;
                chartParingObject.rhythmStripChart2 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_2`;
                chartParingObject.rhythmStripChart3 = `rhythmStripChart${String.setFillString(dataPt, 2, 0)}_3`;
                return etc.setHtmlParsing(null, html.rhythmForChartUnitThree, chartParingObject, false);
            }
        }

        if (_parsing.event.datas !== null && _parsing.event.datas.length > 0) {
            __parsing();
        }
        else {
            _setNumbering();
        }
    }

    const _download = {};
    _download.util = {};
    _download.compareOrganizationCode = function(organizationCode = null) {
        // 요청하는 기관이 있으면 계속 추가
        if (((location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) && (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode.indexOf(organizationCode) !== -1)))) {
            return true;
        }
        return false;
    };
    _download.getDownloadImageFileExt = function(type = `full`) {
        if (_download.compareOrganizationCode(`서울삼성기관코드로변경`) === true) {
            return `png`;
        }
        else {
            return type === `full` ? `jpeg` : `jpg`;
        }
    }
    _download.getDownloadFileName = function(type = "pdf", parsingPageNum = null) { // pdf, jpg, per_jpg, etc
        let fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${info.saveClickTime}_Additional_Strips.pdf`;
        if (_download.compareOrganizationCode(`서울삼성기관코드로변경`) === true) {
            fileName = `[${info.saveClickTime}][${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}][=][=][AutoExport].pdf`;
            if(type == "jpg") {
                fileName = `[${info.saveClickTime}][${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}][=][=][AutoExport].png`;
            }
            if(type == "per_jpg") {
                fileName = `[${info.saveClickTime}][${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}][=][${parsingPageNum}][AutoExport].png`;
            }
        }
        else {
            fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${info.saveClickTime}_Additional_Strips_${info.searchDateTerm.s.substr(0, 10)}.pdf`;
            if(type == "jpg") {
                fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${info.saveClickTime}_Additional_Strips.jpg`;
            }
            if(type == "per_jpg") {
                fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${info.saveClickTime}_Additional_Strips_${parsingPageNum}.jpg`
            }
        }
        return fileName;
    }
    _download.recursivelyConverting = function (pdf, pageNum, type = "file") {
        _download.promiseHtmlPageConvertToCanvas(pdf, pageNum)
            .then(function (pageNum) {
                if (pageNum === $(".pdf-target").length) {
                    _download.util.updateProgressBar("Downloading", 100);
                    return _download.saveAsPdf(pdf, type);
                } else {
                    pageNum++;
                    return _download.recursivelyConverting(pdf, pageNum, type);
                }
            });
    };
    _download.saveAsPdf = function (pdf, type = "file") {
        setTimeout(function () {
            if(type == "print") {
                let iframe = document.createElement('iframe');
                iframe.src = pdf.output('bloburl');
                iframe.setAttribute('style', 'display: none;');
                document.body.appendChild(iframe);
                iframe.contentWindow.print();
                // print가 호출된지를 알수가 없어, 1초후로 임의 처리
                setTimeout(function() {
                    _download.util._saveForPostProcess();
                }, 1000);
            }
            else {
                let pdfFileName = _download.getDownloadFileName("pdf");
                pdf.save(pdfFileName);
                _download.util._saveForPostProcess(pdfFileName);
            }

        }, 1000);
    };
    _download.promiseHtmlPageConvertToCanvas = function (pdf, pageNum)  {
        return new Promise(function (resolve) {
            let target = $(".pdf-target");
            let curTarget = target.eq(pageNum - 1);
            $(curTarget).show();

            html2canvas1_4_1(curTarget[0], {allowTaint: true, logging: true, width: 1052, height: 1569, letterRendering: true, svgRendering: true, useCORS: true})
                .then(
                    function(canvas) {
                        let padding = 15;
                        let image = canvas.toDataURL(`image/${_download.getDownloadImageFileExt()}`, 10.0);
                        pdf.addImage(image, `${_download.getDownloadImageFileExt()}`, padding, padding, pdf.internal.pageSize.getWidth() - 2 * padding, 0, null, 'NONE');
                        if (pageNum !== target.length) {
                            pdf.addPage();
                        }

                        // 첫 페이지가 아니면 다 그리고 난 후 다시 보이지 않도록 처리
                        // $(curTarget).css('display', (pageNum === 1) ? 'inline-block' : 'none');
                        // progressBar
                        let toPercentage = Math.round(pageNum / target.length * 100);
                        _download.util.updateProgressBar("Converting", toPercentage);
                        resolve(pageNum);
                    }
                );
        });
    };
    _download.jpg_download_per_page = function (type = "per_page", print = false) {
        allCanvas.totalHeight = 0;
        allCanvas.object = [];

        _download.util._saveForPreProcess();
        _download.util.addProgressBar();
        _download.util.updateProgressBar("Preparing", 0);
        _download.util.updateProgressBar("Converting", 0);

        // body size 32,767 넘는 경우 그릴 수 없으므로 모든 페이지 숨김처리
        $("#reportPreviewContents").children()
            .filter((i, e) => {
                return $(e).children().length > 0;
            })
            .each((i, e) => {
                $(e).addClass('pdf-target').hide();
            });
        if (print === true) {
            let pdf = new jsPDF();
            _download.recursivelyConverting(pdf, 1,"print");
        }
        else {
            _download.recursivelyConvertingForJpg_for_page(1, type, print);
        }
    };
    _download.recursivelyConvertingForJpg_for_page = function (pageNum, type, print = false) {
        let percent_complete = Math.floor((pageNum / $(".pdf-target").length) * 100);
        _download.util.updateProgressBar("Converting", percent_complete);
        _download.util.updateProgressPageNum($(".pdf-target").length, pageNum, "center");
        _download.promiseHtmlPageConvertToCanvasForJpg_for_page(pageNum, type)
            .then(
                function (data) {
                    let type = data['type'];
                    let pageNum = data['pageNum'];
                    let parsingPageNum = ("0" + pageNum).slice(-2);
                    let curTarget = data['curTarget'];
                    let fileName = _download.getDownloadFileName("per_jpg", parsingPageNum);
                    _download.promisehtml2canvas_for_jpg(curTarget, fileName, pageNum, type)
                        .then(function (data) {
                            if(type == "all") {
                                // if(allCanvas.object.length > 0) {
                                //     allCanvas.totalHeight += allCanvas.space;
                                // }
                                allCanvas.totalHeight += data.canvas.height;
                                allCanvas.object.push(data.canvas);
                            }
                            if (data.pageNum === $(".pdf-target").length) {
                                // if(type == "all") {
                                //     _download.util.updateProgressBar("Converting", 100);
                                // }
                                // else {
                                //     _download.util.updateProgressBar("Downloading", 100);
                                //     _download.util.initProcess();
                                // }

                                if(type == "all") {
                                    let test = document.createElement("canvas");
                                    let context = test.getContext('2d');
                                    test.setAttribute("width", data.canvas.width);
                                    test.setAttribute("height", allCanvas.totalHeight);
                                    test.setAttribute("style", `width: ${data.canvas.width}px; height:${allCanvas.totalHeight}px;`);
                                    test.setAttribute("id", "test");
                                    let tempHeight = 0;
                                    for(let k = 0; k < allCanvas.object.length; k++) {
                                        // 전체 페이지 출력시 하단에 페이지 구분(푸터)가 있어 굳이 또 구분선을 넣을 필요가 없다.
                                        // if(k > 0) {
                                        //     context.fillStyle = "#C6C3C3";
                                        //     context.fillRect(0, tempHeight, data.canvas.width, allCanvas.space);
                                        //     tempHeight += allCanvas.space;
                                        // }
                                        context.drawImage(allCanvas.object[k], 0, tempHeight);
                                        tempHeight += allCanvas.object[k].height;
                                    }
                                    allCanvas.object = test;

                                    // let filename = `report-${Server.measurementCode}.jpg`;
                                    let fileName = _download.getDownloadFileName("jpg");
                                    _download.canvasDownload(fileName, allCanvas.object, print)
                                        .then(function (data) {
                                                _download.util.updateProgressBar("Downloading", 100);
                                                _download.util.initProcess();
                                                // _download.util.changeDivider();
                                                return null;
                                            }
                                        );
                                }
                                else  {
                                    _download.util.initProcess(fileName.replace(`_${parsingPageNum}`, ``));
                                    // _download.util.changeDivider();
                                }
                            }
                            else {
                                pageNum++;
                                return _download.recursivelyConvertingForJpg_for_page(pageNum, type, print);
                            }
                        });

                }
            )
    };
    _download.promiseHtmlPageConvertToCanvasForJpg_for_page = function (pageNum, type, print = false) {
        return new Promise(function (resolve) {
            let target = $(".pdf-target");
            let curTarget = target.eq(pageNum - 1);
            $(curTarget).show();

            let data = {
                curTarget: curTarget,
                pageNum: pageNum,
                type: type
            }
            resolve(data);
        });
    };
    _download.promisehtml2canvas_for_jpg = function(print_selector, filename, pageNum, type, print = false) {
        return new Promise(function (resolve) {
            html2canvas1_4_1(print_selector[0], {allowTaint: true, useCORS: true, logging: true})
                .then(
                    function(canvas) {
                        if(type == "all") {
                            let data = {
                                canvas: canvas,
                                pageNum: pageNum
                            }
                            resolve(data);
                        }
                        else {
                            _download.canvasDownload(filename, canvas)
                                .then(function () {
                                        _download.util.updateProgressBar("Downloading", 100);
                                        let data = {
                                            canvas: canvas,
                                            pageNum: pageNum,
                                            type: type
                                        }
                                        resolve(data);
                                    }
                                );
                        }
                    }
                );

        });
    }
    _download.canvasDownload = function(filename, canvas, print = false) {
        return new Promise(function (resolve) {
            let link = document.createElement('a');
            link.href = canvas.toDataURL(`image/${_download.getDownloadImageFileExt()}`, 1.0);
            link.download = filename;

            let _OBJECT_URL;
            let request = new XMLHttpRequest();
            request.addEventListener('readystatechange', function(e) {
                if(request.readyState == 2 && request.status == 200) {}
                else if(request.readyState == 3) {
                    // addProgressBar();
                    // updateProgressBar("Preparing", 0);
                }
                else if(request.readyState == 4) {
                    _OBJECT_URL = URL.createObjectURL(request.response);
                    if(print === false) {
                        link.download = filename;
                        link.href =_OBJECT_URL;
                        _download.util.updateProgressBar("Downloading", 100);
                        link.click();
                        resolve(null);
                    }
                    else {
                        printJS(_OBJECT_URL, 'image');
                        setTimeout(function() {
                            resolve(null);
                        }, 2000)
                    }
                }
            });
            request.addEventListener('progress', function(e) {
                let percent_complete = Math.floor((e.loaded / e.total) * 100);
                _download.util.updateProgressBar("Downloading", percent_complete);
            });
            request.responseType = 'blob';
            request.open('get', canvas.toDataURL(`image/${_download.getDownloadImageFileExt()}`, 1.0));
            request.send();
        });
    }
    _download.util.addProgressBar = function () {
        // progress bar position
        let posX = ($(window).width() / 2) - (320 / 2) + $(window).scrollLeft();
        let posY = ($(window).height() / 2) - (106 / 2) + $(window).scrollTop();
        let body = $("body");
        body.append(`
            <style>
                /**********************************
                * Progress Bar
                ***********************************/
                .progress-modal {
                    position: absolute;
                }
                
                #progress-bar-wrapper {
                    border: 1px solid #c7c7c7;
                    border-radius: 3px;
                    z-index: 1;
                    padding: 30px;
                    background-color: #ffffff;
                }
                
                #progress-bar-title {
                    font-size: 15px;
                    color: #333333;
                    text-align: center;
                    font-weight: bold;
                    font-family: Arial;
                    margin-bottom: 20px;
                }
                
                #progress-bar-back {
                    width: 200px;
                    height: 6px;
                    background-color: #e7e7e7;
                    float: left;
                    margin: 6px;
                    border-radius: 5px;
                }
                
                #progress-bar-front {
                    width: 0;
                    height: 100%;
                    background-color: #6AB8A9;
                    border-radius: 5px;
                    /*transition: width 350ms ease 0s;*/
                    /*-webkit-transition: width 350ms ease 0s;*/
                }
                
                #progress-bar-percentage {
                    float: left;
                    width: 32px;
                    font-size: 12px;
                    color: #333333;
                    margin-left: 6px;
                    padding: 1px 0 0 1px;
                }
                
                #progress-bar-dim {
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: #000000;
                    opacity: 0.3;
                }
            </style>
            <div id='progress-bar-wrapper' class='progress-modal' style='left:${posX}px;top:${posY}px;'>
                <div id='progress-bar-title'>Preparing..</div>
                <div id='progress-bar-back'><div id='progress-bar-front'></div></div>
                <div id='progress-bar-percentage'>0%</div>
                <div id='progress-bar-per-page'></div>
            </div>
            <div id='progress-bar-dim' class='progress-modal'></div>
        `);
    }
    _download.util.updateProgressBar = function (title, toPercentage) {
        $("#progress-bar-title").text(title);
        $("#progress-bar-front").width(toPercentage * 2);
        $("#progress-bar-percentage").text(toPercentage + "%");
    }
    _download.util.updateProgressPageNum = function (total, now, align) {
        let content = "";
        let content_align = "";
        content_align += "text-align: " + align + ";";
        if(align != "center")
        {
            content_align += "margin-" + align + ":10px;"
        }
        content += "<div style='" + content_align + "'>";
        content += "<span style='font-size:15pt;font-weight:bold;'>" + now + "</span>";
        content += "<span style='font-size:8pt;font-weight:bold;'> / " + total + "</span>";
        content += "</div>";
        $("#progress-bar-per-page").html(content);
    }
    _download.util.initProcess = function(fileName) {
        let _length = $(".pdf-target").length;
        $("body").removeClass("non-scrolling");
        $(".pdf-target").removeClass("pdf-target");
        $(".progress-modal").remove();
        $(`.btn-save`).prop(`disabled`, false);
        $(`.checkbox-box`).show();
        $(`.btn-delete`).show();
        $(`.preview-page-divider`).show();
        $(`.preview-page-divider`).css(`width`, `1050px`);
        // 명시적인 처리 완료 태그를 심는다.
        setTimeout(function() {
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), `<span class="downloading-pdf-done" data-file-name="${fileName}" data-file-length="${_length}"></span>`);
        }, 100);
    }
    _download.util._saveForPreProcess = function() {
        $(`.report-container`).scrollTop(0);
        $(`.btn-save`).prop(`disabled`, true);
        $(`.checkbox-box`).hide();
        $(`.btn-delete`).hide();
        $(`.preview-page-divider`).hide();
    }
    _download.util._saveForPostProcess = function(pdfFileName) {
        $(".pdf-target").removeClass("pdf-target");
        $(".progress-modal").remove();
        $(`.btn-save`).prop(`disabled`, false);
        $(`.checkbox-box`).show();
        $(`.btn-delete`).show();
        $(`.preview-page-divider`).show();
        $(`.preview-page-divider`).css(`width`, `1050px`);
        // 명시적인 처리 완료 태그를 심는다.
        setTimeout(function() {
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), `<span class="downloading-pdf-done" data-file-name="${pdfFileName}"></span>`);
        }, 200);
    }

    return {
        'index': index,
    };
};

export { promise }