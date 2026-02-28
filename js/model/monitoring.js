"use strict";

const {CONST: SOCKET_CONST} = await import(`/js/module/socket/constant.js${ver_string}`);
const {FUNCTION: DEFAULT_FUNCTION} = await import(`/js/module/socket/library/default.js${ver_string}`);
const {FUNCTION: CUSTOM_FUNCTION} = await import(`/js/module/socket/library/custom.js${ver_string}`);
SOCKET_CONST.SET_FUNCTION(DEFAULT_FUNCTION, CUSTOM_FUNCTION);
const {CONST: CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/old-measurement.js${ver_string}`);
const {CONST: WARD_CONST} = await import(`/js/custom/constant/ward.js${ver_string}`);
const {CONST: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
export const successSelectMeasurementInfoList = function(response, obj, passingParameter) {

    // 전체 병실 구하기
    let notFound = true;
    let allBedDatas = null;
    if(custom.etc.isNurse() === true) {
        allBedDatas = WARD_UTIL.SYNC_GET_BED_LIST(GBL.ACCOUNT.INFO.wardSimple.wardCode, "list", false, "wardCode");
    }
    else {
        allBedDatas = WARD_UTIL.SYNC_GET_BED_LIST("ALL", "list");
    }
    if(allBedDatas != null) {
        notFound = false;
    }
    $(`[data-content-name="${passingParameter.divDataContentName}"]`).html("");
    let tempResponse = Array.deepCopy(response);
    response = {
        measurementInfoSimpleList: [],
        ward: null,
        sickRoom: null,
        sickBed: null
    };
    if(allBedDatas !== null) {
        for(let i = 0; i < allBedDatas.length; i++) {
            let measurementExist = false;
            let measurement = null;
            if(tempResponse.measurementInfoSimpleList !== null) {
                response.ward = tempResponse.measurementInfoSimpleList[0]['ward'];
                for(let j = 0; j < tempResponse.measurementInfoSimpleList.length; j++) {
                    if(allBedDatas[i].sickBedCode == tempResponse.measurementInfoSimpleList[j].sickBedCode) {
                        measurementExist = true;
                        // measurement = tempResponse.measurementInfoSimpleList[j];
                        measurement = MEASUREMENT_CONST.UTIL.GET_DEFAULT_MEASUREMENT_INFO(tempResponse.measurementInfoSimpleList[j]);
                    }
                }
            }
            let obj = {
                measurementCode: null
            };
            if(measurementExist === true) {
                obj = Array.deepCopy(measurement);
            }
            obj.baseBedInfo = Array.deepCopy(allBedDatas[i]);
            response.measurementInfoSimpleList.push(obj);
        }
    }

    // 2021-10-07 생체 신호 구독은 2가지로 구분함
    // 1. 기존 구조는 BioSignalData
    // 2. 마지막 값 구조는 BioSignalSimpleData
    if(response.measurementInfoSimpleList != null) {
        if(response.measurementInfoSimpleList.length > 0) {
            etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.html, response);

            let runSubscribe = function(measurementCode) {
                if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
                    if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
                        SOCKET_D3.CHART.setDataInit(measurementCode);
                        if(url.getNowAction() == "select") {
                            SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
                        }
                        else {
                            SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.SIMPLE, measurementCode);
                        }
                    }
                    else {
                        setTimeout(function() {
                            runSubscribe(measurementCode)
                        }, 100);
                    }
                }
                else {
                    setTimeout(function() {
                        runSubscribe(measurementCode)
                    }, 100);
                }
            }
            if(tempResponse.measurementInfoSimpleList){
                for(let j = 0; j < tempResponse.measurementInfoSimpleList.length; j++) {
                    let choiceMeasurementCode = tempResponse.measurementInfoSimpleList[j].measurementCode;
                    setTimeout(function() {
                        runSubscribe(choiceMeasurementCode)
                    }, 100);
                }
            }

        }
        passingParameter.endCallback(passingParameter.divDataContentName);
    }

    if(notFound === true) {
        $('#totalCount').text("-");
        etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.not_found_html);
    }
}



export const successSelectMeasurementInfoListForDisplay = function(response, obj, passingParameter) {

    // 해당 대시보드 화면에 등록한  병실 구하기
    let notFound = true;
    let allBedDatas = null;
    let choiceDashboardInfo = null;
    let choiceDisplayCode = null;
    let choiceSickRoom = null;
    let sickRoomList = null;
    if(passingParameter.hasOwnProperty("choiceDashboardInfo") === true) {
        if(passingParameter.choiceDashboardInfo !== null) {
            choiceDashboardInfo = passingParameter.choiceDashboardInfo;
            allBedDatas = choiceDashboardInfo.sickBedDatas;
        }
    }
    if(passingParameter.hasOwnProperty("choiceDisplayCode") === true) {
        if(passingParameter.choiceDisplayCode !== null) {
            choiceDisplayCode = passingParameter.choiceDisplayCode;
        }
    }
    if(passingParameter.hasOwnProperty("choiceSickRoom") === true) {
        if(passingParameter.choiceSickRoom !== null) { // 병실별 보기 일경우 6인 class 적용 추후 삭제
            choiceSickRoom = passingParameter.choiceSickRoom;
        }
    }
    if(passingParameter.hasOwnProperty("sickBedDatas") === true) {
        if(passingParameter.sickBedDatas !== null) {
            allBedDatas = passingParameter.sickBedDatas;
        }
    }
    if(passingParameter.hasOwnProperty("sickRoomList") === true) {
        if(passingParameter.sickRoomList !== null) {
            sickRoomList = passingParameter.sickRoomList;
        }
    }
    if(allBedDatas != null) {
        notFound = false;
    }
    $(`[data-content-name="${passingParameter.divDataContentName}"]`).html("");
    let tempResponse = Array.deepCopy(response);
    response = {
        measurementInfoSimpleList: [],
        ward: null,
        sickRoom: null,
        sickBed: null,
        choiceDashboardInfo: choiceDashboardInfo,
        choiceDisplayCode: choiceDisplayCode,
        choiceSickRoom: choiceSickRoom,
        sickRoomList: sickRoomList,
        MEASUREMENT_RESPONSE_CODE: CUSTOM.MEASUREMENT.RESPONSE.CODE,
        ARRHYTHMIA_WARNING_TYPE: CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE
    };
    if(allBedDatas !== null) {
        for(let i = 0; i < allBedDatas.length; i++) {
            let measurementExist = false;
            let measurement = null;
            if(tempResponse.measurementInfoSimpleList !== null) {
                response.ward = tempResponse.measurementInfoSimpleList[0]['ward'];
                for(let j = 0; j < tempResponse.measurementInfoSimpleList.length; j++) {
                    if(allBedDatas[i].sickBedCode == tempResponse.measurementInfoSimpleList[j].sickBedCode) {
                        measurementExist = true;
                        // measurement = tempResponse.measurementInfoSimpleList[j];
                        // measurement.useDeviceList = MEASUREMENT_CONST.UTIL.GET_USE_DEVICE(measurement.deviceInfoList);
                        // CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode] = measurement;
                        // CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode].emergencyInfo = {
                        //     red: measurement.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? true : false,
                        //     yellow: false,
                        //     blue: false,
                        //     redProcess: measurement.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? "ing" : null, // "null(경보발생) / ing(대응중) / end(해제)"
                        //     redType: null // 부정맥 종류
                        // };
                        // CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode].measurementAlarmSetting.nowValue = {
                        //     hrVal: `-`,
                        //     respVal: `-`,
                        //     tempVal: `-`,
                        //     spo2Val: `-`,
                        //     ewsVal: `-`,
                        //     pvcVal: `-`,
                        //     nbpVal: `&nbsp;&nbsp;-&nbsp;&nbsp;/&nbsp;&nbsp;-&nbsp;&nbsp;`,
                        //     nbp2Val: ``,
                        //     nbp3Val: ``,
                        //     nbp4Val: ``
                        // };
                        // // if(CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode].measurementAlarmSetting.scale === 4) {
                        // //     CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode].measurementAlarmSetting.scale = 10;
                        // // }
                        // // measurement.genderForParsing = MEASUREMENT_CONST.GENDER.STRING[measurement.gender];
                        // // let temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_ALARM(measurement.measurementCode);
                        // // measurement.alarm = temp.measurementAlarmSetting;
                        // // measurement.alarm = measurement.measurementAlarmSetting;
                        measurement = MEASUREMENT_CONST.UTIL.GET_DEFAULT_MEASUREMENT_INFO(tempResponse.measurementInfoSimpleList[j]);

                        if(passingParameter.hasOwnProperty("measurements") === true) {
                            passingParameter['measurements'][measurement.measurementCode] = measurement;
                        }

                        // 마지막 연결 상태값을 확인해서 leadoff 처리해준다.
                        // setTimeout(function() {
                        //     SOCKET_D3.DEVICE.changeLead(measurement.measurementCode, 0, true);
                        // }, 1000)
                    }
                }
            }
            let obj = {
                measurementCode: null
            };
            if(measurementExist === true) {
                obj = Array.deepCopy(measurement);
            }
            obj.baseBedInfo = Array.deepCopy(allBedDatas[i]);
            response.measurementInfoSimpleList.push(obj);
        }
    }

    // 2021-10-07 생체 신호 구독은 2가지로 구분함
    // 1. 기존 구조는 BioSignalData
    // 2. 마지막 값 구조는 BioSignalSimpleData
    if(response.measurementInfoSimpleList != null) {
        if(response.measurementInfoSimpleList.length > 0) {
            if(choiceSickRoom !== null) { // 병실별 보기 일경우 6인 class 적용 추후 삭제, dashboard_6 만 현재 있음
                // $(`[data-content-name="${passingParameter.divDataContentName}"]`).addClass(("dashboard_"+response.measurementInfoSimpleList.length));
                $(`[data-content-name="${passingParameter.divDataContentName}"]`).addClass(("dashboard_6"));
            }
            etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.html, response);

            let runSubscribe = function(measurementCode) {
                if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
                    if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
                        // SOCKET_D3.CHART.setDataInit(measurementCode);
                        if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() == "select") {
                            SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
                        }
                        else {
                            SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.SIMPLE, measurementCode);
                        }
                    }
                    else {
                        setTimeout(function() {
                            runSubscribe(measurementCode)
                        }, 100);
                    }
                }
                else {
                    setTimeout(function() {
                        runSubscribe(measurementCode)
                    }, 100);
                }
            }
            if(tempResponse.measurementInfoSimpleList) {
                for (let j = 0; j < tempResponse.measurementInfoSimpleList.length; j++) {
                    let choiceMeasurementCode = tempResponse.measurementInfoSimpleList[j].measurementCode;
                    setTimeout(function () {
                        runSubscribe(choiceMeasurementCode)
                    }, 100);
                }
            }
        }
        passingParameter.endCallback(passingParameter.divDataContentName);
    }

    if(notFound === true) {
        $('#totalCount').text("-");
        etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.not_found_html);
    }
}
// export const successSelectRoomMeasurementInfoListForDisplay = function(response, obj, passingParameter) {
//     // 해당 대시보드 화면에 등록한  병실 구하기
//     let notFound = true;
//     let allBedDatas = null;
//     let choiceDashboardInfo = null;
//
//     if(response.measurementInfoSimpleList != null) {
//         notFound = false;
//     }
//     $(`[data-content-name="${passingParameter.divDataContentName}"]`).html("");
//     let tempResponse = Array.deepCopy(response);
//     response = {
//         measurementInfoSimpleList: [],
//         ward: null,
//         sickRoom: null,
//         sickBed: null,
//         choiceDashboardInfo: choiceDashboardInfo,
//         roomId: passingParameter.hasOwnProperty("roomId") === true ? passingParameter.roomId : "SK_SICK_ROOM_4SCU"
//     };
//     if(tempResponse.measurementInfoSimpleList !== null) {
//         for(let i = 0; i < tempResponse.measurementInfoSimpleList.length; i++) {
//             let measurementExist = false;
//             let measurement = null;
//
//             measurementExist = true;
//             measurement = tempResponse.measurementInfoSimpleList[i];
//             CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode] = measurement;
//             CUSTOM.MEASUREMENT_INFO.list[measurement.measurementCode].emergencyInfo = {
//                 red: measurement.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? true : false,
//                 yellow: false,
//                 blue: false,
//                 redProcess: measurement.respondingStatus === CUSTOM.MEASUREMENT.RESPOND.CODE.ING ? "ing" : "" // "null(경보발생) / ing(대응중) / end(해제)"
//             };
//             measurement.genderForParsing = MEASUREMENT_CONST.GENDER.STRING[measurement.gender];
//             // let temp = MEASUREMENT_CONST.UTIL.SYNC_GET_MEASUREMENT_ALARM(measurement.measurementCode);
//             // measurement.alarm = temp.measurementAlarmSetting;
//             measurement = tempResponse.measurementInfoSimpleList[i];
//
//             if(passingParameter.hasOwnProperty("measurements") === true) {
//                 passingParameter['measurements'][measurement.measurementCode] = measurement;
//             }
//             let obj = {
//                 measurementCode: null
//             };
//             if(measurementExist === true) {
//                 obj = Array.deepCopy(measurement);
//             }
//             obj.baseBedInfo = Array.deepCopy(tempResponse.measurementInfoSimpleList[i].sickBedCode);
//             response.measurementInfoSimpleList.push(obj);
//         }
//     }
//
//     // 2021-10-07 생체 신호 구독은 2가지로 구분함
//     // 1. 기존 구조는 BioSignalData
//     // 2. 마지막 값 구조는 BioSignalSimpleData
//     if(response.measurementInfoSimpleList != null) {
//         if(response.measurementInfoSimpleList.length > 0) {
//             $(`[data-content-name="${passingParameter.divDataContentName}"]`).addClass(("dashboard_"+response.measurementInfoSimpleList.length));
//             etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.html, response);
//
//             let runSubscribe = function(measurementCode) {
//                 if(CUSTOM.MODULE['socket'].STOMP.CLIENT !== null) {
//                     if(CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE.hasOwnProperty(measurementCode) === false) {
//                         SOCKET_D3.CHART.setDataInit(measurementCode);
//                         if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() == "select") {
//                             SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.NORMAL, measurementCode);
//                         }
//                         else {
//                             SOCKET_CONST.FUNCTION.CALLBACK.stompForSubscribe(SOCKET_CONST.STOMP.DATA_TYPE.SIMPLE, measurementCode);
//                         }
//                     }
//                     else {
//                         setTimeout(function() {
//                             runSubscribe(measurementCode)
//                         }, 100);
//                     }
//                 }
//                 else {
//                     setTimeout(function() {
//                         runSubscribe(measurementCode)
//                     }, 100);
//                 }
//             }
//             for(let j = 0; j < tempResponse.measurementInfoSimpleList.length; j++) {
//                 let choiceMeasurementCode = tempResponse.measurementInfoSimpleList[j].measurementCode;
//                 setTimeout(function() {
//                     runSubscribe(choiceMeasurementCode)
//                 }, 100);
//             }
//         }
//         passingParameter.endCallback(passingParameter.divDataContentName);
//     }
//
//     if(notFound === true) {
//         $('#totalCount').text("-");
//         etc.setHtmlParsing($(`[data-content-name="${passingParameter.divDataContentName}"]`), passingParameter.not_found_html);
//     }
// }


export const successProcess = function(response, obj, passingParameter = null) {
    if(response != null) {
        if(passingParameter !== null) {
            modal.globalClose(passingParameter.id);
        }
    }
}