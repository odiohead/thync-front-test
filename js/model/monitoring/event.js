"use strict";

const {CONST: CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
const {CONST: EVENT_CONST} = await import(`/js/custom/monitoring/event_constant.js${ver_string}`);
export const successSelectBioSignalEventSimplePage = function(response, obj, passingParameter) {
    // console.log("response:::::::::::::", response);
    let _getEventTypeInfo = function(eventType) {
        let result = {
            color: "#00FF22",
            title: "HR.bpm"
        }
        if(eventType === EVENT_CONST.EVENT_TYPE.CODE.SPO2) {
            result = {
                color: "#00FFFF",
                title: "SpO2"
            }
        }
        if(eventType === EVENT_CONST.EVENT_TYPE.CODE.RESP) {
            result = {
                color: "#EEFF00",
                title: "RESP"
            }
        }
        if(eventType === EVENT_CONST.EVENT_TYPE.CODE.TEMP) {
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
            notFound = false;
            let startVirtualNumber = Number.getStartVirtualNumber(response.totalCount);
            for(let i = 0; i < response.bioSignalEventSimpleList.length; i++) {
                let choice = response.bioSignalEventSimpleList[i];
                choice.parsingEventType = EVENT_CONST.EVENT_TYPE.STRING[choice.eventType];
                choice.eventTypeInfo = _getEventTypeInfo(choice.eventType);
                choice.virtualNumber = startVirtualNumber - i;
            }
            $('#totalCount').text(Number.comma(response.totalCount));
            response.CONST = EVENT_CONST;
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
        passingParameter.endCallback(passingParameter.divDataContentName);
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