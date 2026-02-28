`use strict`;
/**
 * @file SELECT-BOX 공통 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 SELECT-BOX 공통 생성 처리 파일
 * @author teo
 */

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} WARD 각 메뉴의 기메뉴의 SELECT-BOX 공통 생성 관련 처리 정의
 * @description 각 메뉴의 화면에서 메뉴의 SELECT-BOX 공통 생성 유틸 함수 정의
 */
export const UTIL = {
    /**
     *
     * @param {returnType} string SELECT-BOX 공통 HTML TEXT
     * @param {TYPE} string YEAR : 년도 , MONTH : 월 , DAY : 일
     * @returns {String}
     */
    SET_DATE_SELECT_BOX: function (TYPE = null , DATE_OBJ = {START_INFO : 0 , END_INFO : 0} , ORDER_BY = "ASC") {
        if(TYPE === null){
            return true;
        }
        let reTurnHtml = "";
        if(ORDER_BY === "ASC"){
            for(let i = DATE_OBJ.START_INFO; i <= DATE_OBJ.END_INFO; i++){
                if(i < 10){
                    reTurnHtml += `<li class="option-item default-background default-select-color" data-type="`+TYPE+`"   data-value="0`+i+`">`+"0"+i+`</li>`
                }else{
                    reTurnHtml += `<li class="option-item default-background default-select-color" data-type="`+TYPE+`"   data-value="`+i+`">`+i+`</li>`
                }

            }
        }
        else{
            for(let i = DATE_OBJ.END_INFO; i >= DATE_OBJ.START_INFO; i--){
                if(i < 10){
                    reTurnHtml += `<li class="option-item default-background default-select-color" data-type="`+TYPE+`"   data-value="0`+i+`">`+"0"+i+`</li>`
                }else{
                    reTurnHtml += `<li class="option-item default-background default-select-color" data-type="`+TYPE+`"   data-value="`+i+`">`+i+`</li>`
                }

            }
        }

        return reTurnHtml;
    },
    /**
     *
     * @param {returnType} string SELECT-BOX 공통 HTML TEXT
     * @param {TYPE} string 1 : ECG , 2 : TEMP , 3 : SpO2 , 8 : RTLS
     * @param {object} DEVICE_OBJ
     * @returns {object}
     */
    SET_DEVICE_SELECT_BOX: function (TYPE = null ,DEVICE_OBJ = null) {
        if(TYPE === null){
            return true;
        }
        DEVICE_OBJ.requester = GBL.ACCOUNT.INFO.userCode;
        DEVICE_OBJ.organizationCode = GBL.ACCOUNT.INFO.organizationCode;
        let response = custom.request.api("/Device/SelectDeviceRegisterUnusedPage", DEVICE_OBJ);
        let reTurnHtml = "";
        let leadType = null;
        if (DEVICE_OBJ.deviceLeadType !== undefined) {
            leadType = DEVICE_OBJ.deviceLeadType;
        }
        if(response.deviceRegisterList){
            for(let i = 0 ; i < response.deviceRegisterList.length; i++){
                let dataInfo = `data-device-type="${response.deviceRegisterList[i].deviceType}" data-serial-number="${response.deviceRegisterList[i].serialNumber}" data-device-code="${response.deviceRegisterList[i].deviceCode}" data-mac-address="${response.deviceRegisterList[i].macAddress}" data-lead-type="${leadType}"`;

                let diviceInfo = DEVICE_OBJ.deviceName+" serial No "+response.deviceRegisterList[i].serialNumber;
                reTurnHtml += `<li class="option-item default-background default-select-color" `+dataInfo+`">`+diviceInfo+`</li>`
            }
        }else{
            reTurnHtml += `<li class="option-item default-background default-select-color">장치 없음</li>`
        }

        return reTurnHtml;

    },
    /**
     *
     * @param {returnType} string 병동 SELECT-BOX 공통 HTML TEXT
     * @param {object} MY_WARD_CODE
     * @returns {object}
     */
    SET_WARD_SELECT_BOX: function (SELECT_DATA = null ,MY_CODE = null , ALL_CHECK = false , CUSTOM_TYPE = null , checkBedList = false, afterProcess = null) {
        const _l = GBL.CONSTANTS.get(`LANGUAGE`);
        let _disabled = ` disabled`;
        if (GBL.CONSTANTS.get(`NOW_ACTION`) === `history`) {
            _disabled = ``;
        }
        let selectHtml ="";
        if(!SELECT_DATA.list){
            selectHtml += `<li class="option-item default-background default-select-color"  data-type="`+SELECT_DATA.type+`"  data-custom-type="`+CUSTOM_TYPE+`"  >${_l.BASE.WORD.NO_DATA}</li>`;
            $(SELECT_DATA.setSelectBoxID).children(".option-list").html("");
            $(SELECT_DATA.setSelectBoxID).children(".option-list").html(selectHtml);
        }
        else{
            if(ALL_CHECK === true){
                selectHtml += `<li class="option-item default-background default-select-color" data-type="`+SELECT_DATA.type+`" data-code="" data-custom-type="`+CUSTOM_TYPE+`">${_l.BASE.WORD.ALL}</li>`;
            }
            if(SELECT_DATA.list){
                let myWardExist = true; // 디비상으로 계정 입력시, 다른 기관의 병동코드일 경우가 있어 추가함.(병동일 경우에만)
                // if(SELECT_DATA.type === "ward") {
                //     for (let i = 0; i < SELECT_DATA.list.length; i++) {
                //         if(MY_CODE !== null && SELECT_DATA.list[i].wardCode === MY_CODE) {
                //             myWardExist = true;
                //         }
                //     }
                // }
                for(let i = 0; i < SELECT_DATA.list.length; i++){
                    if(SELECT_DATA.type ==="ward"){
                        selectHtml += `<li class="option-item default-background default-select-color" data-type="`+SELECT_DATA.type+`" data-ward-code="`+SELECT_DATA.list[i].wardCode+`"  data-custom-type="`+CUSTOM_TYPE+`" >`+SELECT_DATA.list[i].ward+`</li>`;
                        if(myWardExist === true) {
                            if(SELECT_DATA.list[i].wardCode == MY_CODE) {
                                $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[i].ward);
                                $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[i].wardCode);
                            }
                        }
                        else {
                            $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[0].ward);
                            $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[0].wardCode);
                        }
                    }
                    else if(SELECT_DATA.type ==="sickRoom"){
                        if(checkBedList){
                            if(!SELECT_DATA.list[i].sickBedList){
                                selectHtml += `<li class="option-item default-background default-select-color"  data-type="`+SELECT_DATA.type+`" data-sickRoom-code="`+SELECT_DATA.list[i].sickRoomCode+`" data-custom-type="`+CUSTOM_TYPE+`" >`+SELECT_DATA.list[i].sickRoom+` ${_l.PATIENT.WORD.NO_AVAILABLE_BEDS}</li>`;
                            }
                            else{
                                selectHtml += `<li class="option-item default-background default-select-color"  data-type="`+SELECT_DATA.type+`" data-sickRoom-code="`+SELECT_DATA.list[i].sickRoomCode+`" data-custom-type="`+CUSTOM_TYPE+`" >`+SELECT_DATA.list[i].sickRoom+`</li>`;
                            }
                        }
                        else{
                            selectHtml += `<li class="option-item default-background default-select-color"  data-type="`+SELECT_DATA.type+`" data-sickRoom-code="`+SELECT_DATA.list[i].sickRoomCode+`" data-custom-type="`+CUSTOM_TYPE+`" >`+SELECT_DATA.list[i].sickRoom+`</li>`;
                        }
                        if(SELECT_DATA.list[i].sickRoomCode == MY_CODE){
                            $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[i].sickRoom);
                            $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[i].sickRoomCode);
                        }
                    }
                    else if(SELECT_DATA.type === "sickBed") {
                        if(SELECT_DATA.list[i].measurementCode){
                            selectHtml += `<li class="option-item default-background default-select-color${_disabled}" data-type="`+SELECT_DATA.type+`" data-sickBed-code="`+SELECT_DATA.list[i].sickBedCode+`"  data-custom-type="`+CUSTOM_TYPE+`"  >`+SELECT_DATA.list[i].sickBed+`</li>`;
                        } else{
                            selectHtml += `<li class="option-item default-background default-select-color" data-type="`+SELECT_DATA.type+`" data-sickBed-code="`+SELECT_DATA.list[i].sickBedCode+`"  data-custom-type="`+CUSTOM_TYPE+`"  >`+SELECT_DATA.list[i].sickBed+`</li>`;
                        }
                        if(SELECT_DATA.list[i].sickBedCode == MY_CODE){
                            $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[i].sickBed);
                            $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[i].sickBedCode);
                        }
                    }
                }
            }
            $(SELECT_DATA.setSelectBoxID).children(".option-list").html("");
            $(SELECT_DATA.setSelectBoxID).children(".option-list").html(selectHtml);
        }

        if (afterProcess !== null) {
            afterProcess(ALL_CHECK, SELECT_DATA, _l);
        }
    },
    /**
     * @description 기관 분류 SELECT BOX 생성
     *
     */
    SELECT_BOX_ORGAN : function (selectBoxId = null , searchAll = false) {
        let selectParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode": GBL.ACCOUNT.INFO.organizationCode,
            "pageNumber": 1,
            "count": 100
        }
        let selectBoxHTML = "";
        let selectResult = custom.request.api("/Manager/SelectOrganizationSimplePage", selectParams);
        if (searchAll === true) {
            selectBoxHTML += `<li class="option-item" data-code="all">전체 조회</li>`;
        }
        if (selectResult.result === true) {
            for (let i = 0; i < selectResult.organizationSimpleList.length; i++) {
                selectBoxHTML += `<li class="option-item" data-code="${selectResult.organizationSimpleList[i].organizationCode}">${selectResult.organizationSimpleList[i].organizationName}</li>`;
            }
            $(`#${selectBoxId}`).children(".option-list").html(selectBoxHTML);
        } else {
            $(`#${selectBoxId}`).children(".option-list").html("");
        }
    }
}