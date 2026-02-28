"use strict";

const {CONST: CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {CONST: REPORT_CONST} = await import(`/js/custom/monitoring/report_constant.js${ver_string}`);
export const successSelectBioSignalEventSimplePage = function(response, obj, passingParameter) {
    // console.log("response:::::::::::::", response);
    let _getEventTypeInfo = function(eventType) {
        let result = {
            color: "#00FF22",
            title: "HR.bpm"
        }
        if(eventType === REPORT_CONST.EVENT_TYPE.CODE.SPO2) {
            result = {
                color: "#00FFFF",
                title: "SpO2"
            }
        }
        if(eventType === REPORT_CONST.EVENT_TYPE.CODE.RESP) {
            result = {
                color: "#EEFF00",
                title: "RESP"
            }
        }
        if(eventType === REPORT_CONST.EVENT_TYPE.CODE.TEMP) {
            result = {
                color: "#FF3184",
                title: "Temp.°C"
            }
        }
        return result;
    }
    $(`[data-content-name="${passingParameter.divDataContentName}"]`).html("");
    let notFound = true;
    if(response.bioSignalEventSimpleList != null) {
        if(response.bioSignalEventSimpleList.length > 0) {
            // 향후 ecg 파일도 같이 받을 것이라, 일단 상세보기로 처리한다.
            notFound = false;
            let startVirtualNumber = Number.getStartVirtualNumber(response.totalCount);
            for(let i = 0; i < response.bioSignalEventSimpleList.length; i++) {
                let choice = response.bioSignalEventSimpleList[i];
                choice.ecgJson = null;
                choice.parsingEventType = REPORT_CONST.EVENT_TYPE.STRING[choice.eventType];
                choice.eventTypeInfo = _getEventTypeInfo(choice.eventType);
                choice.virtualNumber = startVirtualNumber - i;
                let temp = REPORT_CONST.UTIL.SYNC_GET_EVENT_INFO(choice.measurementCode, choice.bioSignalEventId);
                if(temp.bioSignalEvent.ecgJson !== null && temp.bioSignalEvent.ecgJson.length > 0) {
                    choice.ecgJson = temp.bioSignalEvent.ecgJson;
                }
                choice.maxValue = temp.bioSignalEvent.maxValue === null ? "-" : temp.bioSignalEvent.maxValue;
                choice.minValue = temp.bioSignalEvent.minValue === null ? "-" : temp.bioSignalEvent.minValue;
                choice.value = temp.bioSignalEvent.value === null ? "-" : temp.bioSignalEvent.value;
            }
            passingParameter.etcInfo.bioSignalEventSimpleList = response.bioSignalEventSimpleList;
            $('#totalCount').text(Number.comma(response.totalCount));
            response.CONST = REPORT_CONST;
            etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.html, response);

            let pagingParameter = {
                prefix: "event",
                divName: "#event-pagination",
                totalData: response.totalCount,
                baseParameter: passingParameter.baseParameter,
                callback: passingParameter.pagingCallback,
                callbackRun: false,
                dataPerPage: GBL.PAGING.DATA.PAGE.PER_COUNT,
                designName: "paging_sub"
            }
            if(CONST.hasOwnProperty("PAGING") === true) {
                pagingParameter.dataPerPage = CONST.PAGING.DATA.PAGE.PER_COUNT;
            }
            if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
            Seers.Loader.moduleLoad("paging", "index", pagingParameter);
        }
    }

    if(notFound === true) {
        $('#totalCount').text("-");
        let parsingValue = {
            colspan: passingParameter.baseParameter.colspan,
        }
        etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.not_found_html, parsingValue);
    }
    if(passingParameter.hasOwnProperty("endCallback") === true) {
        passingParameter.endCallback("datas");
    }
}



export const successProcess = function(response, obj, passingParameter = null) {
    if(response != null) {
        alert("정상적으로 처리됐습니다");
        if(passingParameter.hasOwnProperty("callback") === true) {
            for(let i = 0; i < passingParameter.callback.length; i++) {
                passingParameter.callback[i].name(...passingParameter.callback[i].params);
            }
        }
        if(passingParameter.hasOwnProperty("id") === true) {
            modal.globalClose(passingParameter.id);
        }
    }
}