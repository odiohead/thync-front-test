`use strict`;
/**
 * @file 병동 정보 조회 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 기관별 병동 조회 처리 파일
 * @author teo
 */
const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
const {API: WARD_API} = await import(`/js/custom/constant/data-init/api/ward-for-admin.js${ver_string}`);
const {API: SICK_ROOM_API} = await import(`/js/custom/constant/data-init/api/sick-room-for-admin.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} WARD 각 메뉴의 기관별 병동 조회 관련 처리 정의
 * @description 각 메뉴의 화면에서 사용되는 기관별 병동 조회 유틸 함수 정의
 */
export const UTIL = {
    /**
     *
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    SYNC_GET_LIST: function(includeSickRoom = false , includeSickBed = false, returnType = "parsing", allInclude = false, wardLengthCheck = true) {      //list(자체), parsing(code/value 의 밸류)
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            includeSickRoom: includeSickRoom,
            includeSickBed: includeSickRoom
        }
        let response = custom.request.api(WARD_API.SELECT, passingParams);

        if(response.result === true) {
           // if(custom.etc.isNurse() === true) {
            if(wardLengthCheck === true){
                const _processEnd = function () {
                    if(GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER){
                        etc.move(`/login`);
                    }else{
                        etc.move(`/admin-setting/ward`);
                    }
                    return false;
                }
                if(response.wardList === null){
                    let msg = `아직 병실 등록이 되지 않았습니다.<br>병실 등록 후 이용하세요`;
                    if(GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER){
                        msg =`아직 병실이 등록 되지 않았습니다.<br>관리자에게 문의후 사용해주세요.`;
                    }
                    custom.etc.customAlertForError(msg, [
                        {
                            name: _processEnd,
                            params: [null]
                        }
                    ]);
                }
            }
            if(allInclude === false) {
                let tempResponse = {wardList: []};
                let _t = Array.deepCopy(response);
                for(let key in _t.wardList) {
                    if(GBL.ACCOUNT.INFO.wardSimple){
                        if(_t.wardList[key].wardCode === GBL.ACCOUNT.INFO.wardSimple.wardCode) {
                            tempResponse.wardList.push(_t.wardList[key]);
                            break;
                        }
                    }
                }
                if(tempResponse.wardList.length > 0) {
                    response.wardList = tempResponse.wardList;
                }
            }
            if(response.wardList !== null) {
                if(returnType === "list") {
                    return response.wardList;
                }
                if(response.wardList.length > 0) {
                    let result = {};
                    if(allInclude !== false) {
                        result[""] = allInclude;
                    }
                    for(let i = 0; i < response.wardList.length; i++) {
                        let choice = response.wardList[i];
                        if(includeSickRoom === false) {
                            result[choice.wardCode] = choice.ward;
                        }
                        else {
                            if(choice.sickRoomList !== null) {
                                result[choice.wardCode] = choice.ward;
                            }
                        }
                    }
                    return result;
                }
            }
        }
        return null;
    },
    /**
     *
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    SYNC_GET_ROOM_LIST: function(wardCode = null, includeSickBed = false, returnType = "parsing", allInclude = false) { //list(자체), parsing(code/value 의 밸류)
        if(wardCode === null) {
            return null;
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            wardCode: wardCode,
            includeSickBed: includeSickBed
        }
        let response = custom.request.api(SICK_ROOM_API.SELECT, passingParams);

        if(response.result === true) {
            if(response.sickRoomList !== null) {
                if(returnType === "list") {
                    return response.sickRoomList;
                }
                if(response.sickRoomList.length > 0) {
                    let result = {};
                    if(allInclude !== false) {
                        result[""] = allInclude;
                    }
                    for(let i = 0; i < response.sickRoomList.length; i++) {
                        let choice = response.sickRoomList[i];
                        result[choice.sickRoomCode] = choice.sickRoom;
                    }
                    return result;
                }
            }
        }
        return null;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    INSERT_WARD: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.ward  === null) {
            return {"result" : false};
        }
        if(params.orderNumber  === null) {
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
        let response = custom.request.api(WARD_API.INSERT, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    DELETE_WARD: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.wardCode  === null) {
            return {"result" : false};
        }

        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "wardCode" : params.wardCode
        }
        let response = custom.request.api(WARD_API.DELETE, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    UPDATE_WARD: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.ward  === null) {
            return {"result" : false};
        }
        if(params.wardCode  === null) {
            return {"result" : false};
        }
        if(params.orderNumber  === null) {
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
        console.log(passingParams);
        let response = custom.request.api(WARD_API.UPDATE, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    INSERT_SICKROOM: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.wardCode  === null) {
            return {"result" : false};
        }
        if(params.sickRoom  === null) {
            return {"result" : false};
        }
        if(params.numberPatientRoom  === null) {
            return {"result" : false};
        }
        if(params.orderNumber  === null){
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
        let response = custom.request.api(SICK_ROOM_API.INSERT, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    DELETE_SICKROOM: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.wardCode  === null) {
            return {"result" : false};
        }

        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "wardCode" : params.wardCode,
            "sickRoomCode" : params.sickRoomCode
        }
        let response = custom.request.api(SICK_ROOM_API.DELETE, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    UPDATE_SICKROOM: function(params = null) {
        if(params === null) {
            return {"result" : false};
        }
        if(params.sickRoomCode  === null) {
            return {"result" : false};
        }
        if(params.wardCode  === null) {
            return {"result" : false};
        }
        if(params.orderNumber  === null) {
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
        let response = custom.request.api(SICK_ROOM_API.UPDATE, passingParams);
        return response;
    },
}