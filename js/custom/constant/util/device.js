`use strict`;
/**
 * @file 병동 정보 조회 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 기관별 병동 조회 처리 파일
 * @author teo
 */

const {API: DEVICE_API} = await import(`/js/custom/constant/data-init/api/device.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/device-setting.js${ver_string}${String.generateRandom(6)}`);
GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_DEVICE': LANGUAGE}, true);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} WARD 각 메뉴의 기관별 병동 조회 관련 처리 정의
 * @description 각 메뉴의 화면에서 사용되는 기관별 병동 조회 유틸 함수 정의
 */
export const UTIL = {
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    SELECT_DEVICE_PAGE: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(DEVICE_API.SELECT, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    SELECT_UNUSED_DEVICE_PAGE: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(DEVICE_API.UNUSED_SELECT, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    INSERT_DEVICE: function(params = null) {
        let etcParams = {
            httpStatusErrorFunction : {
                5: function (data) {
                    console.log(`httpStatusErrorFunction data:::::::: API `, data);
                    let passingParameter = {
                        heading : _language.ADMIN_DEVICE.MESSAGE.DEVICE_REGISTRATION_ERROR,
                        text : `${data.message.replace("Insert fail",_language.ADMIN_DEVICE.MESSAGE.DEVICE_REGISTRATION_DUPLICATED)}` ,
                        icon : "error",
                        hideAfter : false,
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);

                }
            }
        }
        if(params === null) {
            return {"result" : false};
        }
        if(params.wardCode === null || params.wardCode === ""){
            return {"result" : false};
        }
        if(params.serialNumber === null || params.serialNumber === ""){
            return {"result" : false};
        }
        if(params.deviceType === null || params.deviceType === ""){
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(DEVICE_API.INSERT, passingParams , null , null , null , etcParams);
        return response ?? "{result : false}";
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    DELETE_DEVICE: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.serialNumber === null || params.serialNumber === ""){
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(DEVICE_API.DELETE, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
     UPDATE_DEVICE: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.serialNumber === null || params.serialNumber === ""){
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(DEVICE_API.UPDATE, passingParams);
        return response;
    },
    DEVICE_SERIAL_CHECK : function (data = null) {
        let passingParams = null;
        if(!data){
            passingParams = {
                result: false,
                msg : _language.ADMIN_DEVICE.MESSAGE.INVALID_SERIAL_NUMBER
            }
            return passingParams;
        }
        else{
            let checkDeviceType = /A|P|C/g;
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                checkDeviceType = /A|P|C|E/g;
            }
            let checkDeviceNum = /\d/g;
            let checkDeviceKor = /[ㄱ-ㅎㅏ-ㅣ]/g;
            data = data.replaceAll(checkDeviceKor,"");
            //시리얼 번호다 - 포함 AAA0000-A000000 일떄
            if(data.indexOf("-") !== -1){
                let splitNumber = data.split("-");
                data = splitNumber[1];
            }
            let checkType = data.match(checkDeviceType);
            let checkNum = data.match(checkDeviceNum);
            if(!checkNum){
                passingParams = {
                    result: false,
                    msg : _language.ADMIN_DEVICE.MESSAGE.INVALID_SERIAL_NUMBER
                }
            }
            else if(!checkType){
                passingParams = {
                    result: false,
                    msg : _language.ADMIN_DEVICE.MESSAGE.INVALID_SERIAL_NUMBER
                }
            }
            else if(checkNum.length !== 6 ){
                console.log("숫자 자릿수 에러 6자리 이상");
                passingParams = {
                    result: false,
                    msg : _language.ADMIN_DEVICE.MESSAGE.INVALID_SERIAL_NUMBER
                }
            }
            else{
                passingParams = {
                    "result": true,
                    "deviceTypeName" : checkType[0],
                    "deviceType" : checkType[0] ?? (checkType[0] === "A" ) ? 1 : (checkType[0] === "P" ) ? 3 : (checkType[0] === "C" ) ? 2 : 0,
                    "serialNumber" : data.replaceAll(checkDeviceType,""),
                    "serialFullNumber": data,
                }
            }
            return passingParams
        }
    }
}