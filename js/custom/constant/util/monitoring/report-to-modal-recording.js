
const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/report-to-modal.js${ver_string}`);
const {UTIL: CHART_MIDDLE_10_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common_middle_10.js${ver_string}`);
const {UTIL: BIO_CHART_REPORT_BASE_UTIL} = await import(`/js/custom/bio-chart/report.js${ver_string}`);
const {UTIL: ARRHYTHMIA_MIDDLE_10_UTIL} = await import(`/js/custom/bio-chart/util/arrhythmia/middle_10.js${ver_string}`);
const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);


const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);

const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/report.js${ver_string}${String.generateRandom(6)}`);
const {CONST: RECORDING_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/recording.js${ver_string}${String.generateRandom(6)}`);
const {CONST: REPORT_TO_MODAL_LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/report-to-modal.js${ver_string}${String.generateRandom(6)}`);
// 캐쉬때문에 문제가 발생(재로딩시)
GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_REPORT': LANGUAGE}, true);
GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_RECORDING': RECORDING_LANGUAGE}, true);
GBL.CONSTANTS.set(`LANGUAGE`, {'REPORT_TO_MODAL_LANGUAGE': REPORT_TO_MODAL_LANGUAGE}, true);
let _language = GBL.CONSTANTS.get(`LANGUAGE`);

// 버튼 생성
const _CREATE_PRINT_FOR_REVIEW = function() {
    if ($(`.wave.option-list .button-for-control.print-button`).length <= 0) {
        $(`.wave.option-list`).append(`
            <style>
            .print-button {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 64px;
                height: 32px;
                background: var(--select);
                border: 1px solid var(--select);
                border-radius: 4px;
                color: var(--white);
                font-size: var(--font-size-small);
                font-weight: var(--font-weight-medium);
                line-height: 1;
                opacity: 0.3;
            }
            .print-button {
                transition-duration: 0.4s;
            }
            .print-button:hover {
                opacity: 1;
            }            
            </style>
            <div style="position: absolute; right: 10px; top: 10px; z-index: 10; width: auto; height: 32px;">
                <button type="button" class="button-for-control print-button">파형인쇄</button>
            </div>                
        `);
    }
};

// 버튼 이벤트
const _OPEN_PRINT_FOR_REVIEW = function() {
    $(`.wave.option-list .print-button`).off(`click`).click(function() {
        const dataObject = $(this).closest(`.recording-list-detail`);
        const bioSignalEventId = dataObject.attr(`data-id`);
        const virtualNumber = dataObject.attr(`data-virtual-number`);
        const totalCount = dataObject.attr(`data-total-count`);
        const alarmCode = dataObject.attr(`data-alarm-code`);
        const alarmName = dataObject.attr(`data-alarm-name`);
        const measurementCode = dataObject.attr(`data-measurement-code`)

        let eventInfo = null;
        const response = BIO_SIGNAL_UTIL.SYNC_GET_EVENT_INFO(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), bioSignalEventId);
        if (response.result === true) {
            if (response.bioSignalEvent !== null) {
                response.bioSignalEvent.parsingForAlarmName = alarmName;
                eventInfo = response.bioSignalEvent;
                GBL.CONSTANTS.set(`MONITORING.RECORDING.EVENT_INFO`, eventInfo);
            }
        }
        const objectChart = GBL.CONSTANTS.get(`STRIP_INFO.chartObj.forRecording${bioSignalEventId}`);
        GBL.CONSTANTS.set(`objectChart`, objectChart);
        const minMax = objectChart.d3.getMinMax();
        const type = `recording`;
        const etcInfo = {
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            bioSignalEventId: $(this).closest(`.recording-list-detail`).attr(`data-id`),
            eventInfo: eventInfo,
            term: {
                startSeconds: eventInfo.seconds,
                endSeconds: eventInfo.endSeconds,
            },
            baseline: GBL.CONSTANTS.get(`STRIP_INFO.ecgBaseLine`),
            minMax: minMax
        };
        let modalObj = null;
        const modalId = `modal-print-chart-10${String.generateRandom(6)}`;
        const nowDate = new Date().toString('yyyy.MM.dd HH:mm:ss');
        const templateValue = {
            id: modalId,
            nowDate: nowDate,
            sftpSetting: GBL.CONSTANTS.get(`MONITORING.RECORDING.SFTP_SETTING`),
        }
        etcInfo.modalId = modalId;
        modalObj = new modal(templateValue);
        modalObj.open(html.modalForPrintChart10, templateValue, [{name: _PROCESS_PRINT_FOR_REVIEW_OPEN, params: [type, etcInfo]}]);

        // type(10초, 이벤트 상세)
        // etc
    })
}

// 모달 오픈 후 callback 처리
const _PROCESS_PRINT_FOR_REVIEW_OPEN = function(type, etcInfo) {
    let selectBoxCallback = function(selectedItem =  null) {
        if (selectedItem.attr(`data-mode`) === `download`) {
            $(`#modal-download-type-select-box #report-save-type`).val($(selectedItem).attr(`data-type`));
            $(`#${etcInfo.modalId} .btn-save`).prop(`disabled`, true);
            $(`#${etcInfo.modalId} .btn-save`).css(`cursor`, `default`);
            $(`#${etcInfo.modalId} .btn-save`).text(_language.MONITORING_REPORT.BUTTON.SAVE);
            if ($(`#modal-download-type-select-box #report-save-type`).val() !== `NONE`) {
                $(`#${etcInfo.modalId} .btn-save`).prop(`disabled`, false);
                $(`#${etcInfo.modalId} .btn-save`).css(`cursor`, `pointer`);
                if($(`#modal-download-type-select-box #report-save-type`).val() === `PRINT`) {
                    $(`#${etcInfo.modalId} .btn-save`).text(_language.MONITORING_REPORT.BUTTON.PRINT);
                }
            }
        }
        else if (selectedItem.attr(`data-mode`) === `measurement-history`) {
            etc.move(`/monitoring/report?measurementCode=${selectedItem.attr(`data-code`)}`)
        }
    }

    let loadingEnd = async function() {
        // 종료버튼 클릭
        CUSTOM.EVENT.HTML.push(`.confirm-btn`);
        $(`.confirm-btn`).off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            modal.globalClose(etcInfo.modalId);
            $('iframe').remove();
        })
        SELECT_BOX_EVENT.ON_CLICK(`#modal-download-type-select-box.select-box`, `.option-list`, `.option-item`, `.label`, `selected`, selectBoxCallback);
        CUSTOM.EVENT.HTML.push(`#${etcInfo.modalId} .btn-save`);
        $(`#${etcInfo.modalId} .btn-save`).off(`click`).click(function (e) {
            etc.stopBubbling(e);
            if ($(`#modal-download-type-select-box #report-save-type`).val() !== `NONE`) {
                _download.util.preAddProgressBar();
                setTimeout(function() {
                    if ($(`#modal-download-type-select-box #report-save-type`).val() === `PDF`) {
                        _saveForPDF();
                    }
                    else if ($(`#modal-download-type-select-box #report-save-type`).val() === `EMR`) {
                        _saveForEMR();
                    }
                    else if($(`#modal-download-type-select-box #report-save-type`).val() === `JPG`) {
                        _download.jpg_download_per_page("all");
                    }
                    else if($(`#modal-download-type-select-box #report-save-type`).val() === `JPG_PER_PAGE`) {
                        _download.jpg_download_per_page();
                    }
                    else if($(`#modal-download-type-select-box #report-save-type`).val() === `PRINT`) {
                        _download.jpg_download_per_page("all", true);
                    }
                    else if($(`#modal-download-type-select-box #report-save-type`).val() === `XML`) {
                        custom.etc.setReady();
                    }
                }, 10);
            }
        });
        _PROCESS_FOR_RECORDING(etcInfo);
    }
    let options = {
        files: [
            `/js/util/download/jspdf.min.js`,
            // `/js/util/download/jspdf-2.5.1.js`,
            `/js/util/download/canvg.js`,
            `/js/util/download/_html2canvas.js`,
            `/js/util/download/html2canvas.1.4.1.js`
        ],
        errorAfterType: "stop",
        callback: loadingEnd
    }
    let fileLoading = new preFileLoading();
    fileLoading.setInit(options);
    fileLoading.run();
}
const _PROCESS_FOR_RECORDING = function(etcInfo) {
    // ecg 데이타 조회
    const measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${etcInfo.measurementCode}`);
    let checkTerm = etcInfo.term;
    // 이벤트와 레포트 출력의 모양을 맞추기 위
    // if (etcInfo.term.endSeconds - etcInfo.term.startSeconds <= 0) {
        checkTerm = {
            startSeconds: etcInfo.term.startSeconds - 5,
            endSeconds: etcInfo.term.startSeconds + 5
        }
    // }
    const ecgDatas = CHART_MIDDLE_10_COMMON_UTIL._GET_ECG_FOR_STRIP_DATAS(checkTerm);
    const choiceData = {
        duration: etcInfo.term.endSeconds - etcInfo.term.startSeconds,
        ecgJson: ecgDatas,
        seconds: etcInfo.term.startSeconds,
        endSeconds: etcInfo.term.endSeconds,
        alarmLevel: etcInfo.eventInfo.alarmLevel
    }
    const parsingObject = {};
    let titleParsingObject = {};
    titleParsingObject.parsingDuration = Date.elapsedTimeForDurationSeconds("m_s", choiceData.duration).replace(":", "m ") + "s";
    titleParsingObject.measurement = measurement;
    titleParsingObject.event = etcInfo.eventInfo;
    parsingObject.title = etc.setHtmlParsing(null, html.rhythmForChartUnitTitle, titleParsingObject, false);
    parsingObject.chart = _SET_RHYTHM_AREA(choiceData);

    etc.setHtmlParsing($(`#${etcInfo.modalId} .custom-layer-modal-section .chart-container`), html.rhythmForChartUnit, parsingObject, true, null, `prepend`);


    // const baseLine = parseFloat(SOCKET_D3.CHART.getBaseline(ecgDatas).toFixed(4));
    // GBL.CONSTANTS.set(`STRIP_INFO.ecgBaseLine`, etcInfo.baseline, true);


    if(choiceData.duration <= 5.001) {
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart`, choiceData, {startSeconds: etcInfo.term.startSeconds - 5, endSeconds: etcInfo.term.startSeconds + 5}, [etcInfo.term.startSeconds - 5, etcInfo.term.startSeconds + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
    }
    else if(choiceData.duration > 5.001 && choiceData.duration <= 15.001) {// 구간이 5초초과, 15초 이하
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_1`, choiceData, {startSeconds: etcInfo.term.startSeconds - 5, endSeconds: etcInfo.term.startSeconds + 5}, [etcInfo.term.startSeconds - 5, etcInfo.term.startSeconds + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_2`, choiceData, {startSeconds: etcInfo.term.startSeconds + 5, endSeconds: etcInfo.term.endSeconds + 15}, [etcInfo.term.startSeconds + 5, etcInfo.term.startSeconds + 15], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
    }
    else if(choiceData.duration > 15.001 && choiceData.duration <= 25.001) {// 구간이 15초초과, 25초 이하
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_1`, choiceData, {startSeconds: etcInfo.term.startSeconds - 5, endSeconds: etcInfo.term.startSeconds + 5}, [etcInfo.term.startSeconds - 5, etcInfo.term.startSeconds + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_2`, choiceData, {startSeconds: etcInfo.term.startSeconds + 5, endSeconds: etcInfo.term.startSeconds + 15}, [etcInfo.term.startSeconds + 5, etcInfo.term.startSeconds + 15], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_3`, choiceData, {startSeconds: etcInfo.term.startSeconds + 15, endSeconds: etcInfo.term.endSeconds + 25}, [etcInfo.term.startSeconds + 15, etcInfo.term.startSeconds + 25], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
    }
    else if(choiceData.duration > 25.001) {// 구간이 25초초과
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_1`, choiceData, {startSeconds: etcInfo.term.startSeconds - 5, endSeconds: etcInfo.term.startSeconds + 5}, [etcInfo.term.startSeconds - 5, etcInfo.term.startSeconds + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_2`, choiceData, {startSeconds: ((etcInfo.term.startSeconds + etcInfo.term.endSeconds) / 2) - 5, endSeconds: ((etcInfo.term.startSeconds + etcInfo.term.endSeconds) / 2) + 5}, [((etcInfo.term.startSeconds + etcInfo.term.endSeconds) / 2) - 5, ((etcInfo.term.startSeconds + etcInfo.term.endSeconds) / 2) + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
        BIO_CHART_REPORT_BASE_UTIL.RUN(`rhythmStripChart_3`, choiceData, {startSeconds: etcInfo.term.endSeconds - 5, endSeconds: etcInfo.term.endSeconds + 5}, [etcInfo.term.endSeconds - 5, etcInfo.term.endSeconds + 5], true, GBL.CONSTANTS.get(`STRIP_INFO.nowMv`), GBL.CONSTANTS.get(`STRIP_INFO.ecgFor10FindDataTerm`));
    }

    // setTimeout(function() {
    //     _download.jpg_download_per_page("all", true);
    // }, 100);
}

const _SET_RHYTHM_AREA = function(choiceData) {
    let chartParingObject = {};

    if(choiceData.duration <= 5.001) {
        chartParingObject.rhythmStripChart = `rhythmStripChart`;
        return etc.setHtmlParsing(null, html.rhythmForChartUnitOne, chartParingObject, false);
    }

    // 구간이 5초이상, 15초 미만
    if(choiceData.duration > 5.001 && choiceData.duration <= 15.001) {
        chartParingObject.rhythmStripChart1 = `rhythmStripChart_1`;
        chartParingObject.rhythmStripChart2 = `rhythmStripChart_2`;
        return etc.setHtmlParsing(null, html.rhythmForChartUnitTwo, chartParingObject, false);
    }

    // 구간이 15초 이상
    if(choiceData.duration > 15.001 && choiceData.duration <= 25.001) {
        chartParingObject.rhythmStripChart1 = `rhythmStripChart_1`;
        chartParingObject.rhythmStripChart2 = `rhythmStripChart_2`;
        chartParingObject.rhythmStripChart3 = `rhythmStripChart_3`;
        return etc.setHtmlParsing(null, html.rhythmForChartUnitThree, chartParingObject, false);
    }

    // 구간이 15초 이상
    if(choiceData.duration > 25.001) {
        chartParingObject.rhythmStripChart1 = `rhythmStripChart_1`;
        chartParingObject.rhythmStripChart2 = `rhythmStripChart_2`;
        chartParingObject.rhythmStripChart3 = `rhythmStripChart_3`;
        return etc.setHtmlParsing(null, html.rhythmForChartUnitThree, chartParingObject, false);
    }
}

// 부정맥 조회


// 출력 관련 처리
const _saveForPDF = function() {
    _download.util._saveForPreProcess();

    _download.util.addProgressBar();
    _download.util.updateProgressBar("Preparing", 0);
    _download.util.updateProgressBar("Converting", 0);


    // body size 32,767 넘는 경우 그릴 수 없으므로 모든 페이지 숨김처리
    $(".custom-layer-modal-section .chart-container").children()
        .filter((i, e) => {
            return $(e).children().length > 0;
        })
        .each((i, e) => {
            $(e).addClass('pdf-target').hide();
        });
    let pdf = new jsPDF();
    _download.recursivelyConverting(pdf, 1);
}
const _saveForEMR = function() {
    console.log("emr");
    _download.util._saveForPreProcess();

    _download.util.addProgressBar();
    _download.util.updateProgressBar("Preparing", 0);
    _download.util.updateProgressBar("Converting", 0);


    // body size 32,767 넘는 경우 그릴 수 없으므로 모든 페이지 숨김처리
    $(".custom-layer-modal-section .chart-container").children()
        .filter((i, e) => {
            return $(e).children().length > 0;
        })
        .each((i, e) => {
            $(e).addClass('pdf-target').hide();
        });

    let pdf = new jsPDF();
    _download.recursivelyConverting(pdf, 1, `emr`);
}

let allCanvas = {
    objects: [],
    totalHeight: 0,
    space: 10
};
const _download = {};
_download.util = {};
_download.getDownloadFileName = function(type = "pdf", parsingPageNum = null) { // pdf, jpg, per_jpg, etc
    let fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${new Date().toString("yyyyMMddHHmmss")}_Additional_Strips.pdf`;
    if(type == "jpg") {
        fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${new Date().toString("yyyyMMddHHmmss")}_Additional_Strips.jpg`;
    }
    if(type == "per_jpg") {
        fileName = `${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode}_${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).name}_${new Date().toString("yyyyMMddHHmmss")}_Additional_Strips_${parsingPageNum}.jpg`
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
        else if (type === `emr`) {
            const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            const _e = GBL.CONSTANTS.get(`MONITORING.RECORDING.EVENT_INFO`);
            const objectChart = GBL.CONSTANTS.get(`objectChart`);
            const parsingTime = _e.eventDateTime;
            const fileObj = pdf.output(`blob`);
            const fileName = `${_m.patientCode}_${_m.name}_${parsingTime}_ecg_Strip_${new Date().toString(`yyyyMMddHHmmss`)}`;
            const param = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                sftpSetting: GBL.CONSTANTS.get(`MONITORING.RECORDING.SFTP_SETTING`),
                file: new File(
                    [fileObj],
                    `${fileName}.pdf`,
                    { type: fileObj.type || `application/octet-stream` }
                ),
                eventName: _e.parsingForAlarmName
            }
            const etcParam = {
                isFormData: true
            };
            const header = {
                'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
                'SX-Client-IP': null
            }
            $(`#progress-bar-wrapper`).html(`
                <div id='progress-bar-title'>${REPORT_TO_MODAL_LANGUAGE.MESSAGE.ING}</div>
            `);
            const uploadResult = custom.request.api(GBL.API.URL.MEASUREMENT.UPLOAD_EMR_STRIPS , param , null ,null , header, etcParam);
            if (uploadResult.result === true) {
                $(`#progress-bar-wrapper`).html(`
                    <div id='progress-bar-title'>${REPORT_TO_MODAL_LANGUAGE.MESSAGE.OK}</div>
                `);
            }
            else {
                $(`#progress-bar-wrapper`).html(`
                    <div id='progress-bar-title'>${REPORT_TO_MODAL_LANGUAGE.MESSAGE.FAIL}</div>
                `);
            }
            setTimeout(function() {
                _download.util._saveForPostProcess();
            }, 300);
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
                    let image = canvas.toDataURL('image/jpeg', 10.0);
                    pdf.addImage(image, 'jpeg', padding, padding, pdf.internal.pageSize.getWidth() - 2 * padding, 0, null, 'NONE');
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
    // $(".custom-layer-modal-section .chart-container").children()
    //     .filter((i, e) => {
    //         return $(e).children().length > 0;
    //     })
    //     .each((i, e) => {
    //         $(e).addClass('pdf-target').hide();
    //     });
    $(".custom-layer-modal-section .chart-container .cont").addClass('pdf-target');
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
                                _download.util.initProcess();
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
        link.href = canvas.toDataURL('image/jpeg', 1.0);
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
        request.open('get', canvas.toDataURL('image/jpeg', 1.0));
        request.send();
    });
}
_download.util.preAddProgressBar = function () {
    let body = $(`.custom-layer-modal-section`);
    if ($(`#progress-bar-wrapper`).length <= 0) {
        body.append(`
            <style>
                /**********************************
                * Progress Bar
                ***********************************/
                .progress-modal {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);                    
                }
                
                #progress-bar-wrapper {
                    border: 1px solid #c7c7c7;
                    border-radius: 3px;
                    z-index: 200000;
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
            <div id='progress-bar-wrapper' class='progress-modal'>
                <div id='progress-bar-title' style="padding-top: 20px;">${REPORT_TO_MODAL_LANGUAGE.MESSAGE.READY}</div>
            </div>
        `);
    }
    else {
        $(`#progress-bar-wrapper`).html(`
                <div id='progress-bar-title'>Preparing..</div>
                <div id='progress-bar-back'><div id='progress-bar-front'></div></div>
                <div id='progress-bar-percentage'>0%</div>
                <div id='progress-bar-per-page'></div>    
        `);
    }
}
_download.util.addProgressBar = function () {
    $(`#progress-bar-wrapper`).html(`
                <div id='progress-bar-title'>Preparing..</div>
                <div id='progress-bar-back'><div id='progress-bar-front'></div></div>
                <div id='progress-bar-percentage'>0%</div>
                <div id='progress-bar-per-page'></div>    
    `);
}
// _download.util.addProgressBar = function () {
//     // progress bar position
//     // let posX = ($(window).width() / 2) - (320 / 2) + $(window).scrollLeft();
//     // let posY = ($(window).height() / 2) - (106 / 2) + $(window).scrollTop();
//     let body = $(`.custom-layer-modal-section`);
//     body.append(`
//             <style>
//                 /**********************************
//                 * Progress Bar
//                 ***********************************/
//                 .progress-modal {
//                     position: absolute;
//                     top: 50%;
//                     left: 50%;
//                     transform: translate(-50%, -50%);
//                 }
//
//                 #progress-bar-wrapper {
//                     border: 1px solid #c7c7c7;
//                     border-radius: 3px;
//                     z-index: 200000;
//                     padding: 30px;
//                     background-color: #ffffff;
//                 }
//
//                 #progress-bar-title {
//                     font-size: 15px;
//                     color: #333333;
//                     text-align: center;
//                     font-weight: bold;
//                     font-family: Arial;
//                     margin-bottom: 20px;
//                 }
//
//                 #progress-bar-back {
//                     width: 200px;
//                     height: 6px;
//                     background-color: #e7e7e7;
//                     float: left;
//                     margin: 6px;
//                     border-radius: 5px;
//                 }
//
//                 #progress-bar-front {
//                     width: 0;
//                     height: 100%;
//                     background-color: #6AB8A9;
//                     border-radius: 5px;
//                     /*transition: width 350ms ease 0s;*/
//                     /*-webkit-transition: width 350ms ease 0s;*/
//                 }
//
//                 #progress-bar-percentage {
//                     float: left;
//                     width: 32px;
//                     font-size: 12px;
//                     color: #333333;
//                     margin-left: 6px;
//                     padding: 1px 0 0 1px;
//                 }
//
//                 #progress-bar-dim {
//                     top: 0;
//                     left: 0;
//                     width: 100%;
//                     height: 100%;
//                     background: #000000;
//                     opacity: 0.3;
//                 }
//             </style>
//             <div id='progress-bar-wrapper' class='progress-modal'>
//                 <div id='progress-bar-title'>Preparing..</div>
//                 <div id='progress-bar-back'><div id='progress-bar-front'></div></div>
//                 <div id='progress-bar-percentage'>0%</div>
//                 <div id='progress-bar-per-page'></div>
//             </div>
// <!--            <div id='progress-bar-dim' class='progress-modal'></div>-->
//         `);
// }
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
_download.util.initProcess = function() {
    $(".progress-modal").remove();
    $("body").removeClass("non-scrolling");
    $(".pdf-target").removeClass("pdf-target");
    $(`.btn-save`).prop(`disabled`, false);
}
_download.util._saveForPreProcess = function() {
    $(`.report-container`).scrollTop(0);
    // $(`.btn-save`).prop(`disabled`, true);
    // $(`.checkbox-box`).hide();
    // $(`.btn-delete`).hide();
    // $(`.preview-page-divider`).hide();
}
_download.util._saveForPostProcess = function(pdfFileName) {
    $(".pdf-target").removeClass("pdf-target");
    $(".progress-modal").remove();
    // $(`.btn-save`).prop(`disabled`, false);
    // $(`.checkbox-box`).show();
    // $(`.btn-delete`).show();
    // $(`.preview-page-divider`).show();
    // $(`.preview-page-divider`).css(`width`, `1050px`);
    // 명시적인 처리 완료 태그를 심는다.
    setTimeout(function() {
        // etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), `<span class="downloading-pdf-done" data-file-name="${pdfFileName}"></span>`);
    }, 100);
}


export const UTIL = {
    'RUN_REVIEW': function() {
        // 버튼 생성
        _CREATE_PRINT_FOR_REVIEW();

        // 버튼 이벤트
        _OPEN_PRINT_FOR_REVIEW();
    },

};