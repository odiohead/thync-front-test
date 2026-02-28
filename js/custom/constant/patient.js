export const CONST = {
    PARENT_CLASS: {
        INDEX: "",
        VIEW: ""
    },
    PATIENT: {
        STATUS: {
            TYPE: {
                CODE: {
                    NONE: 0,
                    READY: 1,
                    RESERVATION: 2,
                    ENTRANCE: 3,
                    EXIT: 4,
                    OVER: 5,
                    ETC: 9
                },
                STRING: {}
            }
        },
    },
    SELECT_BOX_DESIGN : {
        WARD_LIST :`<li class="option-item default-background default-select-color" data-code=""></li>`,
    },
    HEADER_DETAIL : {
      TOTAL_COUNT : "#monitoringTotalCount",
      USE_COUNT : "#monitoringUseCount"
    },
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    DATA: {

    },
    UTIL: {
        customFormCheck : function (id) {
            const setMessage = function(msg) {
                let result = `
                <div class="fr invalidFeedback ">
                    ${msg}
                </div>
            `;
                return result
            }
            let checkForm = $(`${id}`);
            let checkResult = true;
            checkForm.find(".check").each(function (index,items) {
                if($(items).val() == "" || $(items).val() == null){
                    let alertView = $("."+$(items).data("warning"));
                    let msg = "*오류 안내 문구 표기";
                    $(items).addClass("isInvalid");
                    if($(alertView).children(".invalidFeedback").length <= 0){
                        $(alertView).append(setMessage(msg));
                    }
                    checkResult = false;
                }
            })
            return checkResult;
        },
        setselectBoxData : function () {

        },
        EVENT : {

        },

    },
    INIT: function() {
        Handlebars.registerHelper('deviceSettingView', function(deviceInfo = null) {
            let isMultiChannel = false;
            let existMc200m = false;
            let bpUse = false;
            let skylabsUse = false;
            let charmUse = false;
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`) !== null) {
                isMultiChannel = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MULTI_CHANNEL;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                bpUse = true;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                skylabsUse = true;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
                charmUse = true;
            }
            let returnHtml = "";
            for(let i = 0 ; i < deviceInfo.length; i++){
                if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG && existMc200m === false) {
                    // if (isMultiChannel === true) {
                    //     returnHtml += `<p class="img cardio on" style="display: flex; align-items: end; justify-content: end; font-size: 10px; color: #048">${deviceInfo[i].lead}</p>`;
                    // }
                    // else {
                    //     returnHtml += "<p class='img cardio on'></p>";
                    // }
                    returnHtml += "<p class='img cardio on' style='position: absolute; left: 0px;'></p>";
                    existMc200m = true;
                }
                else if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                    returnHtml += `<p class='img spo2 on' style='position: absolute; left: ${(bpUse === true || skylabsUse === true || charmUse === true) ? 40 : 56}px;'></p>`;
                }
                else if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
                    returnHtml += `<p class='img temp on' style='position: absolute; left: ${(bpUse === true || skylabsUse === true || charmUse === true) ? 20 : 28}px;'></p>`;
                }
                else {
                    if (bpUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                            returnHtml += "<p class='img bp on' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                    if (skylabsUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                            returnHtml += "<p class='img skylabs on' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                    if (charmUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                            returnHtml += "<p class='img charm on' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                }
            }
            return returnHtml;
        });
        Handlebars.registerHelper('deviceSettingViewStandby', function(deviceInfo = null) {
            let isMultiChannel = false;
            let existMc200m = false;
            let bpUse = false;
            let skylabsUse = false;
            let charmUse = false;
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`) !== null) {
                isMultiChannel = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MULTI_CHANNEL;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                bpUse = true;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                skylabsUse = true;
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
                charmUse = true;
            }
            let returnHtml = "";
            for(let i = 0 ; i < deviceInfo.length; i++){
                if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG && existMc200m === false) {
                    returnHtml += `<p class='img cardio standby'></p>`;
                    existMc200m = true;
                }
                else if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                    returnHtml += `<p class='img spo2 standby' style='position: absolute; left: ${bpUse === true ? 40 : 56}px;'></p>`;
                }
                else if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE && skylabsUse === false) {
                    returnHtml += `<p class='img temp standby' style='position: absolute; left: ${bpUse === true ? 20 : 28}px;'></p>`;
                }
                else {
                    if (bpUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                            returnHtml += "<p class='img bp standby' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                    if (skylabsUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                            returnHtml += "<p class='img skylabs standby' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                    if (charmUse === true) {
                        if (deviceInfo[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                            returnHtml += "<p class='img charm standby' style='position: absolute; left: 60px;'></p>";
                        }
                    }
                }
            }
            return returnHtml;
        });
        Handlebars.registerHelper('measurementStatusText', function(measurementStatus = null) {
            return  CUSTOM.MEASUREMENT.STATUS.TITLE[measurementStatus];
        });
        Handlebars.registerHelper('checkHisConnect', function(type = "") {
            if (CUSTOM.CONNECT_HIS === 0) {
               if(type === "class"){
                    return "disabled"
               }
               else {
                    if(type === "btn"){
                        return `disabled="disabled"`
                    }
               }
            } else {
                return ""
            }
        });
    }
}
CONST.INIT();