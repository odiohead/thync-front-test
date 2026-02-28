"use strict";

const promise = async function() {
    const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
    const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
    const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
    SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/monitoring/tabular_constant.js${ver_string}`);
    const model = await import(`/js/model/monitoring/tabular.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/tabular.js${ver_string}`);
    const common_html = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    let measurementInfo = null;

    const setAddEvent = function() {

    }

    const index = function(measurement = null, layerName = null, designName = "index") {
        measurementInfo = measurement;
        let parsingValue = {
            measurementInfo: measurementInfo,
            dataInfo: JSON.stringify(CONST.DATA.INFO.index),
            dataContentName: CONST.DATA.CONTENT_NAME.index,
            CONST: CONST,
        };
        $(`${layerName}`).html('');
        etc.setHtmlParsing($(`${layerName}`), html[designName], parsingValue);

        // let runSubscribe = function(measurementCode) {
        //     if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
        //         if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
        //             SOCKET_D3.CHART.setDataInit(measurementCode);
        //             SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
        //
        //             // ecg 챠트 5분마다 초기화
        //             if(CUSTOM.REFRESH.ECG.IS_USE === true) {
        //                 CUSTOM.REFRESH.ECG.INTERVAL.OBJ[measurementCode] = new Worker( `/js/module/window-worker/worker-interval.js` );
        //                 etc.intervalUseWorker.start(CUSTOM.REFRESH.ECG.INTERVAL.OBJ[measurementCode], true, function() {
        //                     SOCKET_D3.CHART.setEcgChartDataInit(measurementCode);
        //                 }, CUSTOM.REFRESH.ECG.INTERVAL.TERM);
        //             }
        //         }
        //         else {
        //             setTimeout(function() {
        //                 runSubscribe(measurementCode)
        //             }, 100);
        //         }
        //     }
        //     else {
        //         setTimeout(function() {
        //             runSubscribe(measurementCode)
        //         }, 100);
        //     }
        // }
        // setTimeout(function() {
        //     runSubscribe(measurementInfo.measurementCode)
        // }, 100);


        // setAddEvent();
        SelectBioSignalsTrendDataPage();
    }

    const SelectBioSignalsTrendDataPage = function(data = CONST.DATA.INFO.index) {
        // 호출 데이타 조회
        let passingAddParams = {
            html: html[data.template],
            searching: common_html.searching,
            not_found_html: common_html.not_found,
            divDataContentName: data.contentName,
            constant: null,
            baseParameter: data,
            endCallback: setAddEvent,
            pagingCallback: SelectBioSignalsTrendDataPage
        };
        if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
            passingAddParams.html = html.dataTableForDashboardClone;
        }
        let pageNumber = 1;
        let count = GBL.PAGING.DATA.PAGE.PER_COUNT;
        if(CONST.hasOwnProperty("PAGING") === true) {
            count = CONST.PAGING.DATA.PAGE.PER_COUNT;
        }
        if($('#tabular_currentPage').length > 0) {
            pageNumber = Number($('#tabular_currentPage').val());
            count = Number($('#tabular_pageCount').val());
        }
        let delayTime = 0;
        if(data !== null) {
            if(data.callback.delay != "") {
                delayTime = data.callback.delay;
            }
        }

        // 파라미터 검사
        let date = new Date();
        let formData = etc.formParser("searchForm");
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementInfo.measurementCode,
            pageNumber: pageNumber,
            count: count,
            search: formData.search,
            startDateTime: measurementInfo.startDateTime,
            endDateTime: date.toString('yyyy-MM-dd HH:mm:ss'),
            order: "DESC"
        }

        setTimeout(function() {
            custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_TREND_PAGE, passingParams, model.successSelectBioSignalsTrendDataPage, passingAddParams);
        }, delayTime);
    }

    return {
        index: index
    };
};

export { promise }