`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
const {UTIL: SICK_BED_UTIL} = await import(`/js/custom/constant/util/sick-bed.js${ver_string}`);
const {API: SICK_BED_API} = await import(`/js/custom/constant/data-init/api/sick-bed.js${ver_string}`);
const {API: DEVICE_API} = await import(`/js/custom/constant/data-init/api/device.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    SYNC_GET_MEASUREMENT: function(measurementCode) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode,
            leadList: null
        }
        let response = custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_DETAIL, passingParams);
        return response;
    },
    GET_AGE: function(year = null,month =null,date=null) {
        if(year === null || month === null || date === null){
            return 0;
        }
        const today = new Date();
        const birthDate = new Date(year+"."+month+"."+date);

        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    },
    GET_MEASUREMENT_LIST: function(params = {}) {
        console.log("==========GET_MEASUREMENT_LIST=========");
        if(params === null){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        if(!params.hasOwnProperty("measurementType")){
            return {result : false};
        }
        passingParams.measurementType = params.measurementType;
        $.each(params , function (id , value) {
            if(value != null && value != undefined && value != ""){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_LIST, passingParams);
        return response;
    },
    GET_MEASUREMENT_LIST_PAGE: function(params = {}) {
        console.log("==========GET_MEASUREMENT_LIST_PAGE=========");
        if(params === null){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        if(!params.hasOwnProperty("measurementType")){
            return {result : false};
        }
        passingParams.measurementType = params.measurementType;
        $.each(params , function (id , value) {
            if(value != null && value != undefined && value != ""){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_PAGE, passingParams);
        return response;
    },
    GET_PATIENT_LIST: function(params = {}) {
        console.log("==========GET_PATIENT_LIST=========");
        if(params === null){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        if(!params.hasOwnProperty("wardCode") || params.wardCode === ""){
            return {result : false};
        }
        // if(!params.hasOwnProperty("sickRoomCode") || params.sickRoomCode === ""){
        //     return {result : false};
        // }

        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(MEASUREMENT_API.SELECT_ROOM_PATIENT_LIST, passingParams);
        return response;
    },
    UPDATE_MEASUREMENT_INFO: function(params = null) {
        console.log("==========UPDATE_MEASUREMENT_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
           return {result : false};
        }
        if(!params.hasOwnProperty("measurementStatus")){
           return {result : false};
        }
        let header = {
           "Content-Type": "application/json;charset=UTF-8",
           'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
           'SX-Client-IP': null,
           'SX-API-ROUTE': params.apiRoute,
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        let response = custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_INFO, passingParams , null , null , header);
        return response;
    },
    UPDATE_MEASUREMENT_INFO_FOR_MOUSE_MOVE: async function(params = null) {
        console.log("==========UPDATE_MEASUREMENT_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementStatus")){
            return {result : false};
        }
        let header = {
            "Content-Type": "application/json;charset=UTF-8",
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null,
            'SX-API-ROUTE': params.apiRoute,
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
        }
        let _p = {}; // 세부 api 실행시 사용
        let _r = null;
        const _d = [];
        $.each(params , function (id , value) {
            if(value != null && value != undefined){
                passingParams[id] = value;
            }
        });
        // 먼저 기존 병실의 측정 날리고, 수정완료후에 변경될 병실의 정보로 업데이트(의료기기)
        let response = {
            result: true
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
            let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${passingParams.measurementCode}`);
            _p = {
                measurementCode : passingParams.measurementCode,
                deviceInfoIdList : [],
            }
            if (_m.deviceInfoList !== null && _m.deviceInfoList.length > 0) {
                for (let i = 0; i < _m.deviceInfoList.length; i++) {
                    _p.deviceInfoIdList.push(_m.deviceInfoList[i].deviceInfoId);
                }
                response = UTIL.DELETE_DEVICE_INFO(_p);
                await etc.pause(150);
            }

            // 변경될 병상에 공정 정보가 있는지 확인
            if (response.result === true) {
                _p = {
                    wardCode : passingParams.wardCode,
                    sickRoomCode : passingParams.sickRoomCode,
                    sickBedCode : passingParams.sickBedCode,
                }
                _r = custom.request.api(SICK_BED_API.SELECT, _p);
                if (_r.result === true) {
                    if (_r.sickBedList !== null && _r.sickBedList[0].deviceList !== null) {
                        for (let i = 0; i < _r.sickBedList[0].deviceList.length; i++) {
                            _d.push({
                                deviceType: _r.sickBedList[0].deviceList[i].deviceType,
                                deviceCode: _r.sickBedList[0].deviceList[i].deviceCode,
                                serialNumber: _r.sickBedList[0].deviceList[i].serialNumber,
                                macAddress: _r.sickBedList[0].deviceList[i].macAddress
                            });
                        }
                        _p = {
                            measurementCode : passingParams.measurementCode,
                            deviceInfoList : _d,
                        }
                        response = custom.request.api(MEASUREMENT_API.INSERT_MEASUREMENT_INSERT_DEVICE_INFO, _p);
                        await etc.pause(100);
                    }
                }
            }
        }
        if (response.result === true) {
            response = custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_INFO, passingParams , null , null , header);
        }
        return response;
    },
    DELETE_MEASUREMENT_INFO: function(params = null) {
        console.log("==========DELETE_MEASUREMENT_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        let header = {
            "Content-Type": "application/json;charset=UTF-8",
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null,
            'SX-API-ROUTE': params.apiRoute,
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            measurementCode : params.measurementCode,
        }
        let response = custom.request.api(MEASUREMENT_API.DELETE_MEASUREMENT_INFO, passingParams,null,null,header);
        return response;
    },
    INSERT_DEVICE_INFO: function(params = null) {
        console.log("==========UPDATE_DEVICE_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("deviceInfoList")){
            return {result : false};
        }

        let passingParams = {
            measurementCode : params.measurementCode,
            deviceInfoList : params.deviceInfoList,
            lead: params.lead
        }
        let response = custom.request.api(MEASUREMENT_API.INSERT_MEASUREMENT_INSERT_DEVICE_INFO, passingParams );
        if (response.result === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
            let passingParams = {
                deviceType : params.deviceInfoList[0].deviceType,
                deviceCode : params.deviceInfoList[0].deviceCode === "" ? null : params.deviceInfoList[0].deviceCode,
                serialNumber : params.deviceInfoList[0].serialNumber,
                macAddress : params.deviceInfoList[0].macAddress,
                sickBedCode: params.deviceInfoList[0].sickBedCode,
                sickRoomCode: params.deviceInfoList[0].sickRoomCode
            }
            response = custom.request.api(DEVICE_API.UPDATE, passingParams );
        }
        return response;
    },
    UPDATE_DEVICE_INFO: function(params = null) {
        console.log("==========UPDATE_DEVICE_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("deviceInfoId")){
            return {result : false};
        }
        if(!params.hasOwnProperty("deviceType")){
            return {result : false};
        }
        if(!params.hasOwnProperty("serialNumber")){
            return {result : false};
        }
        if(!params.hasOwnProperty("macAddress")){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            measurementCode : params.measurementCode,
            deviceInfoId : params.deviceInfoId,
            deviceType : params.deviceType,
            deviceCode : params.deviceCode,
            serialNumber : params.serialNumber,
            macAddress : params.macAddress,
            lead: params.lead,
            // 혈압 주기 정보
            autoMode: params.autoMode,
            autoTimeValue: params.autoTimeValue,
            autoTimeValueEtc: params.autoTimeValueEtc,
            autoTimeValueType: params.autoTimeValueType
        }
        let response = custom.request.api(MEASUREMENT_API.INSERT_MEASUREMENT_UPDATE_DEVICE_INFO, passingParams );

        if (response.result === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
            let passingParams = {
                deviceType : params.deviceType,
                deviceCode : params.deviceCode === "" ? null : params.deviceCode,
                serialNumber : params.serialNumber,
                macAddress : params.macAddress,
                sickBedCode: params.sickBedCode,
                sickRoomCode: params.sickRoomCode
            }
            response = custom.request.api(DEVICE_API.UPDATE, passingParams );
        }
        return response;
    },
    UPDATE_DEVICE_INFO_FOR_SELF: function(params = null) {
        console.log("==========UPDATE_DEVICE_INFO=========");
        let response = null;
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("deviceType")){
            return {result : false};
        }
        if(!params.hasOwnProperty("serialNumber")){
            return {result : false};
        }
        if(!params.hasOwnProperty("macAddress")){
            return {result : false};
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
            let passingParams = {
                deviceType : params.deviceType,
                deviceCode : params.deviceCode,
                serialNumber : params.serialNumber,
                macAddress : params.macAddress,
                sickBedCode: params.sickBedCode,
                sickRoomCode: params.sickRoomCode
            }
            response = custom.request.api(DEVICE_API.UPDATE, passingParams );
        }
        return response;
    },
    DELETE_DEVICE_INFO: function(params = null) {
        console.log("==========UPDATE_DEVICE_INFO=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("deviceInfoIdList")){
            return {result : false};
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            measurementCode : params.measurementCode,
            deviceInfoIdList : params.deviceInfoIdList,

        }
        let response = custom.request.api(MEASUREMENT_API.INSERT_MEASUREMENT_DELETE_DEVICE_INFO, passingParams );
        return response;
    },
    UPDATE_MEASUREMENT_STATUS: function(params = null) {
        console.log("==========UPDATE_MEASUREMENT_STATUS=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementStatus")){
            return {result : false};
        }
        if(!params.hasOwnProperty("dateTime")){
            return {result : false};
        }

        let header = {
            "Content-Type": "application/json;charset=UTF-8",
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null,
            'SX-API-ROUTE': params.apiRoute,
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            measurementCode : params.measurementCode,
            measurementStatus : params.measurementStatus,
            dateTime : params.dateTime
        }
        let response = custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_INFO_STATUS , passingParams,null,null,header );
        return response;
    },
    UPDATE_MEASUREMENT_RESPONSE_STATUS: function(params = null) {
        console.log("==========UPDATE_MEASUREMENT_RESPONSE_STATUS=========");
        if(params === null){
            return {result : false};
        }
        if(!params.hasOwnProperty("measurementCode")){
            return {result : false};
        }
        if(!params.hasOwnProperty("respondingStatus")){
            return {result : false};
        }
        let header = {
            "Content-Type": "application/json;charset=UTF-8",
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null,
            'SX-API-ROUTE': params.apiRoute,
        }
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            measurementCode : params.measurementCode,
            respondingStatus : params.respondingStatus,

        }
        let response = custom.request.api(MEASUREMENT_API.UPDATE_MEASUREMENT_RESPOND, passingParams,null,null,header );
        return response;
    },

}