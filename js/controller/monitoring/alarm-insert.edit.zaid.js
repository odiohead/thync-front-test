"use strict";

export const successSelectAlarmInsertInfoList = function(response, obj, passingParameter) {

    $(`[data-content-name="${passingParameter.divDataContentName}"]`).html("");
    // 전체 병실 구하기
    let notFound = true;

    if(response.result){
        if(response.bloodPressureList){
            notFound = false;
            for(let i = 0;i<response.bloodPressureList.length; i++){
                let timeDate = response.bloodPressureList[i].recordDateTime.split(" ");
                response.bloodPressureList[i].date = timeDate[0].replaceAll("-",".").substring(2,10);
                response.bloodPressureList[i].time = timeDate[1];
            }
            console.log("passingParameter.html:::::::::::", passingParameter.html);
            etc.setHtmlParsing($(`#alarmInsertList`), passingParameter.html, response);
            // 페이징 처리 파라미터 셋팅 및 호출
            let pagingParameter = {
                prefix: "alarmInsert",
                divName: ".pagination",
                totalData: response.totalCount,
                baseParameter: passingParameter.baseParameter,
                callback: passingParameter.pagingCallback,
                callbackRun: false,
                dataPerPage: GBL.PAGING.DATA.PAGE.PER_COUNT
            }

            if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
            Seers.Loader.moduleLoad("paging", "index", pagingParameter);

            passingParameter.endCallback(passingParameter.divDataContentName);
        }

    }
    if(notFound === true) {
        etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.not_found_html);
    }
}


export const successProcess = function(response, obj, passingParameter = null) {
    if(response != null) {
        if(passingParameter !== null) {
            modal.globalClose(passingParameter.id);
        }
        console.log(passingParameter);
        passingParameter.callback(passingParameter.modalTitle);
    }
}