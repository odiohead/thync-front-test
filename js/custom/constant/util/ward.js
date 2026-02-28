`use strict`;
/**
 * @file 병동 정보 조회 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 기관별 병동 조회 처리 파일
 * @author teo
 */
const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
const {API: WARD_API} = await import(`/js/custom/constant/data-init/api/ward.js${ver_string}`);
const {API: SICK_ROOM_API} = await import(`/js/custom/constant/data-init/api/sick-room.js${ver_string}`);
const {API: SICK_BED_API} = await import(`/js/custom/constant/data-init/api/sick-bed.js${ver_string}`);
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
    SYNC_GET_DETAIL: function(wardCode = null) {      //list(자체), parsing(code/value 의 밸류)
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        if(!wardCode){
            return {result : false};
        }
        passingParams.wardCode = wardCode;
        let response = custom.request.api(WARD_API.SELECT_DETAIL, passingParams);
        return response;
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
        let response = custom.request.api(GBL.API.URL.MANAGER.SICK_ROOM.SELECT, passingParams);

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
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    SYNC_GET_BED_LIST: function(choiceValue = null, returnType = "parsing", allInclude = false, column = "sickRoomCode", orderType = 0) { //list(자체), parsing(code/value 의 밸류), orderType: 0(기본값-OrderNumer ASC, sickbed ASC), 1(디스플레이 정렬-displayOrderNumber ASC, sickbed ASC)
        if(choiceValue === null) {
            return null;
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            sickBedOrderType: orderType
        }
        passingParams[column] = choiceValue !== "ALL" ? choiceValue : null;
        let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.SELECT, passingParams);

        if(response.result === true) {
            if(response.sickBedList !== null) {
                if(returnType === "list") {
                    return response.sickBedList;
                }
                if(response.sickBedList.length > 0) {
                    let result = {};
                    if(allInclude !== false) {
                        result[""] = allInclude;
                    }
                    for(let i = 0; i < response.sickBedList.length; i++) {
                        let choice = response.sickBedList[i];
                        result[choice.sickBedCode] = choice.sickBed;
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
    UPDATE_SICKBED_DISPLAYCODE: function(param = null) {
        if(param === null) {
            return {"result" : false};
        }
        if(param.sickBedDisplayCodeList === null) {
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "sickBedDisplayCodeList" : param.sickBedDisplayCodeList
        }
        let response = custom.request.api(SICK_BED_API.UPDATE_DISPLAY, passingParams);
        return response;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    UPDATE_DISPLAY_ORDER: function(param = null) {
        if(param === null) {
            return {"result" : false};
        }
        if(param.sickBedDisplayOrderNumberList  === null) {
            return {"result" : false};
        }
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "sickBedDisplayOrderNumberList" : param.sickBedDisplayOrderNumberList

        }
        let response = custom.request.api(SICK_BED_API.UPDATE_DISPLAY_ORDER, passingParams);
        return response;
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
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    SET_MY_WARD: function(wardList = null) {
        let wardInfo = null;
        if(GBL.ACCOUNT.INFO.wardSimple){
            wardList.filter(function (items) {
                if(items.wardCode === GBL.ACCOUNT.INFO.wardSimple.wardCode){
                    wardInfo = items;
                }
            });
        }
        if (wardInfo === null) {
            wardInfo = wardList[0];
        }
        return wardInfo;
    },
    /**
     *
     * @param {returnType}
     * @returns {object}
     */
    SET_MY_WARD2: function(wardList = null) {
        let wardInfo = null;
        // 병동 셀렉트 박스가 안보인다면, 간호사로 간주한다.
        if ($(`.ward-select-box-button`).is(`:hidden`) === true) {
            if (GBL.ACCOUNT.INFO.wardSimple === null) {
                custom.etc.customToastForError(`잘못된 로그인 정보입니다. 로그아웃으로 이동됩니다. 재로그인을 부탁드립니다.`);
                setTimeout(function() {
                    etc.move(`/logout`);
                }, 1000);
            }
            else {
                wardList.filter(function (items) {
                    if(items.wardCode === GBL.ACCOUNT.INFO.wardSimple.wardCode){
                        wardInfo = items;
                        return false;
                    }
                });
            }
        }

        // 셀렉트 박스가 있다면, 간호사가 아닌 다른 계정으로 간주한다.
        // 병동 셀렉트 박스를 계정에 따라 안보이게 처리하는 부분을 하지 않아도, 아래와 같이 처리를 해도 이상이 없다.
        else {
            wardList.filter(function (items) {
                if(items.wardCode === $(`.select-ward-box`).find(`.check`).val()){
                    wardInfo = items;
                    return false;
                }
            });
        }
        return wardInfo;
    },
}