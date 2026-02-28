"use strict";

const {CONST: CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
export const successSelectBioSignalsTrendDataList = function(response, obj, passingParameter) {

    let resultDatas = {
        'startDateTime': passingParameter.startDateTime,
        'endDateTime': passingParameter.endDateTime,
        'duration': Date.elapsedSeconds(new Date(passingParameter.startDateTime), new Date(passingParameter.endDateTime)),
        'arrhythmia': [],
        'st': [],
        'hr': [],
        'spo2': [],
        'resp': [],
        'temp': [],
        'manual': [],
        'event': []
    };
    if(response.bioSignalsGraphicalTrendDataList != null) {
        if(response.bioSignalsGraphicalTrendDataList.length > 0) {
            for(let key in response.bioSignalsGraphicalTrendDataList) {
                let choice = response.bioSignalsGraphicalTrendDataList[key];
                choice.seconds = Date.elapsedSeconds(new Date(passingParameter.startDateTime), new Date(choice.dateTime));
                // dataType = 1
                // 1. 부정맥
                // 2. ST segment
                // 3. 심박
                // 4. 산소포화도
                // 5. 호흡수
                // 6. 체온
                // 10. manual event
                // if(choice.eventType === 1) {
                //     resultDatas.arrhythmia.push(choice);
                // }
                // else if(choice.eventType === 2) {
                //     resultDatas.st.push(choice);
                // }
                // else if(choice.eventType === 3) {
                //     resultDatas.hr.push(choice);
                // }
                // else if(choice.eventType === 4) {
                //     resultDatas.spo2.push(choice);
                // }
                // else if(choice.eventType === 5) {
                //     resultDatas.resp.push(choice);
                // }
                // else if(choice.eventType === 6) {
                //     resultDatas.temp.push(choice);
                // }
                // else if(choice.eventType === 10) {
                //     resultDatas.manual.push(choice);
                // }
                // dataType = 0; trend 데이타
                if(choice.dataType === CUSTOM.BIO_SIGNAL.DATA_TYPE.TREND) {
                    choice.value = choice.hr;
                    resultDatas.hr.push(Array.deepCopy(choice));
                    choice.value = choice.resp;
                    resultDatas.resp.push(Array.deepCopy(choice));
                    choice.value = choice.temp;
                    resultDatas.temp.push(Array.deepCopy(choice));
                }
                // 시간대만 표시를 할거라서 값은 임으로 변경
                else if(choice.dataType === CUSTOM.BIO_SIGNAL.DATA_TYPE.EVENT) {
                    choice.value = 5;
                    resultDatas.event.push(Array.deepCopy(choice));
                }
            }
        }
    }

    if(passingParameter.hasOwnProperty("endCallback") === true) {
        setTimeout(function() {
            passingParameter.endCallback(resultDatas, passingParameter.params);
        }, 10)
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