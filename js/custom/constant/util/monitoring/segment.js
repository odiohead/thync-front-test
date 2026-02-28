`use strict`;

/**
 * @file ST Segment 처리 파일
 * @version 0.0.1
 * @description 각 ST Segment 처리 파일
 * @author ella
 */

const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
const {UTIL: BIO_CHART_SEGMENT_BASE_UTIL} = await import(`/js/custom/bio-chart/segment.js${ver_string}`);
const htmlForCommon = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/common.js${ver_string}`);

export const UTIL = {
    ON_CLICK: function(selectECG = `#chart-ecg`, siblingsTitle = `.alarm-tit`) {
        // ST segment 팝업
        CUSTOM.EVENT.HTML.push(selectECG);
        $(selectECG).off("click").click(function(){
            let modalObj = null;
            const nowDate = new Date().toString('yyyy.MM.dd HH:mm:ss');
            let templateValue = {
                id: "stSegmentModal",
                nowDate: nowDate,
            }

            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            }

            let response = custom.request.api(BIO_SIGNAL_API.SELECT_RECENT_MULTI_ST_SEGMENT_INFO, passingParams);

            if(response){
                if($(siblingsTitle).hasClass("off")){
                    if(response.stSignalData[0].stDataList !== null){
                        modalObj = new modal(templateValue);
                        modalObj.open(htmlForCommon.modalForStSegment, templateValue);

                        let divInfo ={};
                        for(let i=1; i<4; i++){
                            divInfo[i] = {}
                            divInfo[i].childId = "st-segment-svg"+[i];
                            divInfo[i].chartId = "st-segment-parent"+[i];
                            divInfo[i].stValue = "st-value";
                            divInfo[i].hrValue = "hr-value";
                            divInfo[i].leadInfo = i;
                            BIO_CHART_SEGMENT_BASE_UTIL.RUN(divInfo[i], response.stSignalData);
                        }
                    }

                    CUSTOM.EVENT.HTML.push(`.confirm-btn`);
                    $(`.confirm-btn`).off(`click`).on(`click`, function(e){
                        e.preventDefault();
                        modalObj.close();
                    })
                }
            }
        })
    },
    SET_ALARM: function(choiceObj, value) {
        if(choiceObj.hasClass("st-top-cont")){
            choiceObj.removeClass(`off`);
            choiceObj.siblings(`.alarm-tit`).addClass(`off`);
            if (value === 0) {
                choiceObj.addClass(`off`);
                choiceObj.siblings(`.alarm-tit`).removeClass(`off`);
            }
        }
    },
    CHECK_ALARM: function(data) {
        for (let i = 0; i < data.sickBedList.length; i++) {
            // 빨강 경보 확인
            if (data.sickBedList[i].measurement !== null) {
                let choice = data.sickBedList[i].measurement;
                UTIL.SET_ALARM($(`#div${choice.measurementCode} .vital-detail .st-top-cont`), choice.measurementAlarmSetting.stAlertAlarm);
            }
        }
    },
}