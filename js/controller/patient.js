`use strict`;
/**
 * @file 환자관리 처리 파일
 * @version 0.0.2
 * @updateData 2023.04.19 10:10
 * @description 환자관리 메뉴 처리 파일
 * @author teo
 */

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: DATE_UTIL} = await import(`/js/custom/constant/util/date.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: DEVICE_UTIL} = await import(`/js/custom/constant/util/device.js${ver_string}`);
    const {UTIL: PATIENT_UTIL} = await import(`/js/custom/constant/util/patient/list.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {EVENT: DRAG_DROP_EVENT} = await import(`/js/custom/constant/event/drag-drop.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/patient.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: SELECT_WARD_BOX_UTIL} = await import(`/js/custom/constant/util/select-ward-box.js${ver_string}`);
    const {UTIL: SELECT_ETC_BOX_UTIL} = await import(`/js/custom/constant/util/select-etc-box.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/patient.js${ver_string}`);
    const modal_html = await import(`/template/${GBL.DESIGN.THEME}/content/modal/modal.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/patient.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'PATIENT': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    const ignoreAuthAction = [];
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const _selectedInfo = {
        wardCode: null,
        sickBedDatas: null
    }
    let initParams = null;
    let measurementInfo = null;
    // 전남화순 또는 로칼에서는 측정기간 30일로(임시로 추가함, 나중에 ui 추가하면 이부분 제거)
    if (GBL.API.BASE_URL.indexOf(`8080`) !== -1) {
        MEASUREMENT_CONST.DURATION = 1 * 24 * 30;
    }
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).CHANGE_PATIENT_DURATION.IS_USE === true) {
        MEASUREMENT_CONST.DURATION = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).CHANGE_PATIENT_DURATION.VALUE;
    }
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                Handlebars.registerHelper('parsingRoom', function(value) {
                    if (/^\d+$/.test(value)) {
                        return Number(value); // 숫자로 변환 (앞 0 제거 효과)
                    }
                    return value;
                });
                resolve(true);
            }
            let options = {
                files: [
                    `/js/util/jquery/jquery-3.5.1.min.js${ver_string}`,
                    `/js/util/jquery/jquery.ui-1.12.1.min.js${ver_string}`,
                    `/js/util/jquery/jquery-ui.css${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.js${ver_string}`,
                    `/js/util/jquery/jquery-ui-timepicker-addon.css${ver_string}`,
                    `/assets/css/theme/thync/jquery-ui-timepicker-addon.css${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient-with-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/patient-with-ring-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal-with-blood-pressure.css${ver_string}`);
            options.files.push(`/assets/css/theme/${GBL.DESIGN.THEME}/modal-with-ring-blood-pressure.css${ver_string}`);
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const _getFailedMessage = function(patient, info = null) {
        let message = _language.PATIENT.MESSAGE.REGISTER_FAIL2.replace(`{{PATIENT_NAME}}`, patient);
        if (String.isNullOrWhitespace(info) === false) {
            message = _language.PATIENT.MESSAGE.ALREADY_REGISTERED_BY_PATIENT.replace(`{{PATIENT_NAME}}`, patient);
            message = message.replace(`{{WARD}}`, info.ward);
            message = message.replace(`{{SICK_ROOM}}`, info.sickRoom);
            message = message.replace(`{{SICK_BED}}`, info.sickBed);
        }
        return message;
    }
    // 0: none, 1: adult, 2: pediatric(소아), 3: neonatal(신생아)
    // 1: 만 19세 이상(6935일), 3: ~ 28일, 2: 1/2제외
    const _getAgeGroupType = function(birthday = null) {
        if (birthday === null) {
            return 0;
        }
        const now = new Date();
        const birthdayDateObject = new Date(birthday);
        const diffInMs = now - birthdayDateObject;
        const ageInDay = Math.ceil(new Date(diffInMs).getTime() / 1000 / 86400);
        if (ageInDay <= 28) {
            return 3;
        }
        if (ageInDay >= 6935) {
            return 1;
        }
        return 2;
    }
    const measurementEndCheck = async function(params = null) {
        const _m = GBL.CONSTANTS.get(`PATIENT.MEASUREMENT_END_FOR_CHOICE`);
        if (_m === null) {
            if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
                _selectedInfo.wardCode = params.wardCode;
            }
            else {
                _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
            }
            const {CONST: LAYOUT_CONST} = await import(`/js/module/layout/constant.js${ver_string}`);
            LAYOUT_CONST.EVENT.HEADER_SETTING(`.gnb_list`, `leftMenu`);
            selectSickBedListForNew(false, true);
        }
        else {
            if (_m.datas.length > _m.processPt) {
                measurementEndForProcessChoice();
            }
            else {
                $(`.customAlertButtonForOk`).removeClass(`disabled`);
                $(`.customAlertButtonForOk`).prop(`disabled`, false);
                $(`.customAlertButtonForOk span`).html(`${_language.BASE.BUTTON.OK}`);
                Seers.Loader.directControllerLoadForNonePre(`patient`, `indexForRefresh`, {loading: false, wardCode: $(`#wardSelectBoxButton .check`).val()});
                // 합성 이후 처리 방식때 로딩 이미지가 노출되서 그냥 처리
                if ($(`#contents-loading-parent`).length > 0) {
                    const _m = GBL.CONSTANTS.get(`PATIENT.MEASUREMENT_END_FOR_CHOICE`);
                    $(`.customAlertText`).html(`총 ${_m.total}명 환자의 측정을 정상적으로 종료됐습니다.`);
                    custom.etc.removeLoading();
                }
            }
        }
    }
    const _makeWardSelectBoxForIndex = function() {
        $(`#wardSelectBoxButton`).remove();
        SELECT_WARD_BOX_UTIL._MAKE_SELECT_BOX(_selectedInfo, {
            'parent': `.ward-select-box-button`,
            'box': `.select-ward-box`,
            'option-list': `.option-list`,
            'option-item': `.option-item`,
            'label': `.label`,
            'selected-class': `selected`,
            'box-id': 'wardSelectBoxButton'
        }, {
            'width': `width: 160px;`,
            'height': `height: 32px;`,
            'margin-left': `margin-left: 20px;`,
        }, selectBoxCallback);
        setWardMonitoringInfo(WARD_UTIL.SET_MY_WARD2(GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`)));
    }
    const _existMeasurementForPatientCode = function(patientCode, patientName = null, patientInfo = null, mode = `simple`) {
        const resultInfo = {
            result: false,
            info: {
                ward: null,
                sickBed: null,
                sickRoom: null,
                patientName: null,
                patientCode: null,
                patientInfo: null
            }
        }
        const passingParamss = {
            measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
            search: patientCode,
        }
        let result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParamss);
        if (result.measurementInfoSimpleList === null || (result.measurementInfoSimpleList !== null && result.measurementInfoSimpleList.length === 0)) {
            return mode === `simple` ? resultInfo.result : resultInfo;
        }
        else {
            resultInfo.result = false;
            resultInfo.info.ward = null;
            resultInfo.info.sickBed = null;
            resultInfo.info.sickRoom = null;
            resultInfo.info.patientCode = null;
            resultInfo.info.patientName = null;
            resultInfo.info.patientInfo = null;
            for(let i = 0; i < result.measurementInfoSimpleList.length; i++){
                if(result.measurementInfoSimpleList[i].patientCode === patientCode && result.measurementInfoSimpleList[i].measurementStatus <= 2){
                    resultInfo.result = true;
                    resultInfo.info.ward = result.measurementInfoSimpleList[i].ward;
                    resultInfo.info.sickBed = result.measurementInfoSimpleList[i].sickBed;
                    resultInfo.info.sickRoom = result.measurementInfoSimpleList[i].sickRoom;
                    resultInfo.info.patientCode = result.measurementInfoSimpleList[i].patientCode;
                    resultInfo.info.patientName = patientName === null ? result.measurementInfoSimpleList[i].patientName : patientName;
                    resultInfo.info.patientInfo = patientInfo;
                }
            }
            return mode === `simple` ? resultInfo.result : resultInfo;
        }
    }
    /**
     * 레프트메뉴 처리 후 필요한 처리 함수
     * @description 레프트메뉴 처리 후 혹시 필요할지 모르는 후 처리를 기술한다.
     * @returns {void}
     */
    const _afterForLeft = function() {
        console.log("_afterForLeft");
    }
    /**
     * 헤더메뉴 처리 후 필요한 처리 함수
     * @description 헤더메뉴 처리 후 혹시 필요할지 모르는 후 처리를 기술한다.
     * @returns {void}
     */
    const _afterForHeader = function() {
        console.log("_afterForHeader");
        if (action === `index`) {

            // let wardList = [];
            // let _w =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            // // 병실이 등록된 병동만 보여준다.
            // if(!_w){
            //     return false;
            // }
            // for (let i = 0; i < _w.length; i++) {
            //     if (_w[i].wardTotalSickBed > 0) {
            //         wardList.push(_w[i]);
            //     }
            // }
            // let wardInfo = WARD_UTIL.SET_MY_WARD(wardList);
            // let selectData ={
            //     list : wardList,
            //     type : "ward",
            //     setSelectBoxID : "#wardSelectBoxButton"
            // }
            // if(GBL.ACCOUNT.INFO.wardSimple){
            //     SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , GBL.ACCOUNT.INFO.wardSimple.wardCode);
            // }else{
            //     SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
            // }
            // setWardMonitoringInfo(wardInfo);
            _makeWardSelectBoxForIndex();
        }
        else if(action === "register") {
            // let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            let wardList = GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`);
            let selectData ={
                list : wardList,
                type : "ward",
                setSelectBoxID : "#wardSelectBox"
            }
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , initParams.wardCode);
            if(initParams !== null) {
                let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST((initParams.wardCode ?? GBL.ACCOUNT.INFO.wardSimple.wardCode), true , `list` ,false);
                if (sickRoomList === null) {
                    custom.etc.customToastForError(_language.PATIENT.MESSAGE.ROOM_HAS_NOT_BEEN_CREATED);
                    etc.move(`/patient/index?wardCode=${initParams.wardCode ?? GBL.ACCOUNT.INFO.wardSimple.wardCode}`);
                    return;
                }
                sickRoomList.unshift({'sickRoom': '선택', 'sickRoomCode': ''});
                let sickBedList =  WARD_UTIL.SYNC_GET_BED_LIST((initParams.sickRoomCode ?? null) , `list` ,false);
                if (sickBedList === null) {
                    sickBedList = [];
                }
                sickBedList.unshift({'sickBed': '선택', 'sickBedCode': ''});
                _selectedInfo.sickBedDatas = sickBedList;
                selectData ={
                    list : sickRoomList,
                    type : "sickRoom",
                    setSelectBoxID : "#sickRoomSelectBox"
                }
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , initParams.sickRoomCode);
                selectData ={
                    list : sickBedList,
                    type : "sickBed",
                    setSelectBoxID : "#sickBedSelectBox"
                }
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , initParams.sickBedCode);
            }
            setAddEvent(action);
        }
        else if(action === "history") {

        }

        // 검색 초기화 버튼
        etc.formSubmitForInit({
            'parent': `.common-search-input-index`,
            'input': `.search-input-enter-index`
        }, function() {
            if ($(`.search-input-enter`).attr(`data-type`) === "header" || $(`.search-input-enter`).attr(`data-type`) === "reRegister") {
                $(`.common-search-input`).removeClass(`result`);
                $(`.search-result-list`).html(``);
            }
        });
    }
    /**
     * 각 컨트롤러의 헤더/좌측 메뉴 처리 함수
     * @description 각 컨트롤러별 헤더/좌측메뉴가 달라, 맞게 처리하는 함수
     * @returns {void}
     */
    const _preDesign = function() {
        // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
        // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
        if (action === `index`) {
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.defaultHeader, _afterForHeader);
        }
        else if(action === "history"){
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.historyHeader, _afterForHeader);
        }
        else if(action === "register"){
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.subHeader, _afterForHeader);
        }
        // 레프트 세팅
        PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
    }
    const _changeShowButtonLeadAdd = function(lead = 1, type = `show`) {
        $(`.button-lead-add`).each(function(index, item) {
            if (Number($(item).attr(`data-lead-type`)) === lead) {
                $(item)[type]();
            }
        });
    }
    const _initDeviceInfoAttr = function(selectObj) {
        selectObj.children(".check").removeAttr("data-device-type");
        selectObj.children(".check").removeAttr("data-device-code");
        selectObj.children(".check").removeAttr("data-serial-number");
        selectObj.children(".check").removeAttr("data-mac-address");
        selectObj.children(".check").removeAttr("data-lead-type");
        selectObj.children(".check").removeAttr("data-measurement-code");
        selectObj.children(".label").text(`select device`);
    }
    const _getDeviceId = function(selectObj) {
        let deviceInfoId = null;
        if (measurementInfo.deviceInfoList != null) {
            for (let i = 0 ; i < measurementInfo.deviceInfoList.length; i++) {
                if (measurementInfo.deviceInfoList[i].deviceType === Number(selectObj.children(".check").attr("data-device-type"))){
                    if (measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
                        if (measurementInfo.deviceInfoList[i].lead === Number(selectObj.children(".check").attr(`data-lead-type`))) {
                            deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
                        }
                    }
                    else {
                        deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
                    }
                }
            }
        }
        return deviceInfoId
    }
    const _isExistLead = function() {
        let isExist = false;
        $(".device-set").each(function() {
            let selectObj = $(this).children(".select-box");
            if(Number(selectObj.children(".check").attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.ECG) {
                if (Number(selectObj.children(".check").attr("data-lead-type")) === 1 || Number(selectObj.children(".check").attr("data-lead-type")) === 3) {
                    isExist = true;
                    return false;
                }
            }
        });
        return isExist;
    }
    const _createLead = function (leadType = null) {
        $(`.add-lead`).show();
        let isExist = false;
        if (leadType !== null) {
            $(`.add-lead`).find(`.device-set`).each(function (index, item) {
                if (Number($(item).find(`.select-box.MC200M.device-select-box`).attr(`data-lead-type`)) === leadType) {
                    isExist = true;
                }
            })
        }
        if (isExist === false) {
            if ($(`.add-lead`).find(`.device-set`).length < 2) {
                let lead = {
                    name: leadType === null ? `${_language.PATIENT.DEVICE.ECG}1` : `${_language.PATIENT.DEVICE.ECG}${leadType}`,
                    type: leadType === null ? 1 : leadType,
                }
                if (leadType === null) {
                    if ($(`.add-lead`).find(`.label-select-box-add-lead`).text().trim() === `${_language.PATIENT.DEVICE.ECG}1`) {
                        lead.name = `${_language.PATIENT.DEVICE.ECG}3`;
                        lead.type = 3;
                    }
                }
                $(`.add-lead`).append(etc.setHtmlParsing(null, html.addLead, {lead: lead, measurementInfo: measurementInfo}, false));
                if ($(`.add-lead`).find(`.device-set`).length === 1) {
                    _setLeadSelectEvent(`on`);
                }
                if ($(`.add-lead`).find(`.device-set`).length === 2) {
                    _setLeadSelectEvent(`off`);
                }
                _setLeadDeleteEvent();
                _setDeviceSearchEvent();
                _setDeviceModifyEvent();
                _setDeviceDeleteEvent();
                _setThumbtackEvent();
            }
            else {
                custom.etc.customToastForColor(_language.PATIENT.MESSAGE.LEAD_CANNOT_MORE_ADD);
            }
        }
    }
    const setHistoryWardSelectBox = function () {
        // let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        let wardList = GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`);
        let selectData ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#wardSelectBox"
        }

        // 계정 level 5(의사) 이상 일때만 측정이력 병동선택 select-box all 추가
        if (GBL.ACCOUNT.INFO.level >= USER_CONST.LEVEL.CODE.DOCTOR){
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData, null, true);
        }
        else{
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData, (GBL.ACCOUNT.INFO.wardSimple.wardCode !== undefined ? GBL.ACCOUNT.INFO.wardSimple.wardCode : null));
        }
        let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST($("#wardSelectBox").children(".check").val(), true , `list` ,false);
        selectData ={
            list : sickRoomList,
            type : "sickRoom",
            setSelectBoxID : "#sickRoomSelectBox"
        }
        SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , true);
        setAddEvent(action);
    }
    const _selectBoxAfterProcess = function(ALL_CHECK, SELECT_DATA, _l) {
        // 하위 셀렉트 박스의 초기화 시기는 부분
        // 상위 셀렉트 박스가 바뀌면, 하위 선택된 부분이 초기화가 돼야 한다.
        // 환자관리 > 측정이력에서만 처리
        if(SELECT_DATA.list !== null && SELECT_DATA.list.length > 0) {
            if(ALL_CHECK === true) {
                $(SELECT_DATA.setSelectBoxID).children(".label").text(_l.BASE.WORD.ALL);
                $(SELECT_DATA.setSelectBoxID).children(".check").val(null);
            }
            else {
                if(SELECT_DATA.type === "sickRoom") {
                    $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[0].sickRoom);
                    $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[0].sickRoomCode);
                }
                else if(SELECT_DATA.type === "sickBed") {
                    $(SELECT_DATA.setSelectBoxID).children(".label").text(SELECT_DATA.list[0].sickBed);
                    $(SELECT_DATA.setSelectBoxID).children(".check").val(SELECT_DATA.list[0].sickBedCode);
                }
            }
        }
        else {
            $(SELECT_DATA.setSelectBoxID).children(".label").text(_l.BASE.WORD.NO_DATA);
            $(SELECT_DATA.setSelectBoxID).children(".check").val(null);
        }
    }
    const selectBoxCallback = function (choiceBox) {
        console.log("========selectBoxCallback=========");
        let selectData = "";
        let selectObj = $(choiceBox).parent().parent();
        if ($(choiceBox).data("type") === "ward") {
            selectObj.children(".check").val($(choiceBox).data("wardCode"));
            // PATIENT_UTIL.SET_GLOBAL_PATIENT_INFO($(choiceBox).data("wardCode")); 헤더 병동 변경시 환자 정보 다시 셋팅 개발중이라 일단 주석처리 2023.10.12 Teo
            let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST(($(choiceBox).data("wardCode") ?? null), true , `list` ,false);
            selectData = {
                list: sickRoomList,
                type: "sickRoom",
                setSelectBoxID: "#sickRoomSelectBox"
            }
            if (action === "history") {
                // 병실 셀렉트 박스를 만들고, 병상 셀렉트 박스는 초기화(정보없음으로, 전체가 선택돼 질테니)
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , true, null, false, _selectBoxAfterProcess);
                SELECT_UTIL.SET_WARD_SELECT_BOX({
                    list : null,
                    type : "sickBed",
                    setSelectBoxID : "#sickBedSelectBox"
                } , null , true, null, false, _selectBoxAfterProcess);
            }
            else {
                if (action === "index"){
                    // 페이지 새로고침으로 대신함 2024.05.14 by zaid
                    // // selectSickBedList(); > 측정 조회 안하는 버전으로 교체
                    // selectSickBedListForNew(true, true);
                    // let wardInfo = WARD_UTIL.SYNC_GET_DETAIL($(choiceBox).data("wardCode"));
                    // if(wardInfo.result === true){
                    //     setWardMonitoringInfo(wardInfo.ward);
                    // }
                }
                else if (action === "register") {
                    setRightPatientList("register");
                }
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
            }
        }
        else if ($(choiceBox).data("type") === "sickRoom") {
            selectObj.children(".check").val($(choiceBox).data("sickroomCode"));
            if (action === "register" || action === "history") {
                let sickBedList =  WARD_UTIL.SYNC_GET_BED_LIST(($(choiceBox).data("sickroomCode") ?? null) , `list` ,false);
                if (action === "register") {
                    sickBedList.unshift({'sickBed': '선택', 'sickBedCode': ''});
                }
                _selectedInfo.sickBedDatas = sickBedList;
                selectData ={
                    list : sickBedList,
                    type : "sickBed",
                    setSelectBoxID : "#sickBedSelectBox"
                }
                if (action === "history") {
                    SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , true, null, false, _selectBoxAfterProcess);
                }
                else {
                    SELECT_UTIL.SET_WARD_SELECT_BOX(selectData, ``);
                }

                if (action === "register") {
                    setRightPatientList("register");
                }
            }
        }
        else if ($(choiceBox).data("type") === "sickBed") {
            if ($(choiceBox).hasClass("disabled") === false) {
                selectObj.children(".check").val($(choiceBox).data("sickbedCode"));
                if(initParams){
                    if ($(choiceBox).data("sickbed-code") !== initParams.sickBedCode) {
                        $(`.option-item[data-type="sickBed"][data-sickbed-code=${initParams.sickBedCode}]`).removeClass("selected disabled");
                    }
                }
            }
            // 고정 사용하는 경우 병실 바뀌면 해당 병상의 정보로 변경해준다.
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                // 먼저 3개의 장비를 초기화 하고 다시 세팅
                _thumbtackDeviceInit();
                let thumbtackDeviceInfo = null;
                if (_selectedInfo.sickBedDatas !== null && _selectedInfo.sickBedDatas.length > 0) {
                    for (let i = 0; i < _selectedInfo.sickBedDatas.length; i++) {
                        if (_selectedInfo.sickBedDatas[i].sickBedCode === $(`#sickBedSelectBox .check`).val()) {
                            thumbtackDeviceInfo = _selectedInfo.sickBedDatas[i].deviceList;
                        }
                    }
                }
                _thumbtackDeviceCheck(thumbtackDeviceInfo, true);
                if (measurementInfo !== null) {
                    custom.etc.customToastForColor(`의료기기 정보가 선택한 병상의 의료기기로 변경됐습니다. <br/>반드시 "수정" 버튼을 눌러야 최종 반영이 됩니다.`)
                }
            }
            // return false;
        }
        else if ($(choiceBox).data("type") ==="YEAR" || $(choiceBox).data("type") ==="MONTH" || $(choiceBox).data("type") ==="DATE"){
            selectObj.children(".birth-info").val($(choiceBox).data("value"));
            if (action === "register"){
                if ($(choiceBox).data("type") ==="YEAR") {
                    $(`.birthday.month`).find(`button`).prop(`disabled`, false);
                    $(`.birthday.month`).css(`background-color`, `var(--white)`);
                }
                if ($(choiceBox).data("type") ==="MONTH") {
                    $(`.birthday.date`).find(`button`).prop(`disabled`, false);
                    $(`.birthday.date`).css(`background-color`, `var(--white)`);
                }
                if($("[name='patientBirthYear']").val() && $("[name='patientBirthMonth']").val()){
                    $("#birthDay").html("");
                    $("#birthDay").html(SELECT_UTIL.SET_DATE_SELECT_BOX("DATE", { START_INFO : 1 , END_INFO : DATE_UTIL.MONTH_LAST_DATE($("[name='patientBirthYear']").val(),$("[name='patientBirthMonth']").val())}));
                }
            }
        }
        else if ($(choiceBox).parents(".select-box").attr("id") ==="selectPatientType"){
            selectPatientList("HIS");
        }
        else if ($(choiceBox).parents(".select-box").attr("id") ==="selectListCount"){
            selectObj.children(".check").val($(choiceBox).data("value"));
            setHistoryPage(1 , true)
        }
        else if ($(choiceBox).attr(`data-mode`) === "add-lead") {
            const parent = $(choiceBox).closest(`.parent-lead`);
            parent.find(`.device-select-box`).attr(`data-lead-type`, Number($(choiceBox).attr(`data-type`)));
            parent.find(`.device-search-btn`).attr(`data-lead-type`, Number($(choiceBox).attr(`data-type`)));
            parent.find(`.button-lead-delete2`).attr(`data-lead-type`, Number($(choiceBox).attr(`data-type`)));
            parent.find(`.use-device-check`).attr(`data-lead-type`, Number($(choiceBox).attr(`data-type`)));
        }
        else if ($(choiceBox).parents(".select-box").attr("id") ==="sendEmrIntervalInfo"){
            selectObj.children(".send-emr-interval-info").val($(choiceBox).data("value"));
        }
        else {
            let _s = selectObj;
            selectObj.each(function(index, item) {
                if ($(item).attr("data-lead-type") === $(choiceBox).attr("data-lead-type")) {
                    _s = $(item);
                    return false;
                }
            });
            _s.children(".check").attr("data-serial-number",$(choiceBox).attr("data-serial-number"));
            _s.children(".check").attr("data-device-type",$(choiceBox).attr("data-device-type"));
            _s.children(".check").attr("data-mac-address",$(choiceBox).attr("data-mac-address"));
            _s.children(".check").attr("data-device-code",$(choiceBox).attr("data-device-code"));
            _s.children(".check").attr("data-lead-type",$(choiceBox).attr("data-lead-type"));
        }
        if(action ==="history" && ($(choiceBox).data("type") ==="ward" || $(choiceBox).data("type") ==="sickRoom" ||$(choiceBox).data("type") ==="sickBed")){
            setHistoryPage(1 , true);
        }
        setAddEvent(action);
    }
    const dragDropProcess = function (dragItem = null, dropItem = null){
        console.log("===========dragDropProcess============");
        const cancelBtnCallback = function (param) {
            modal.globalClose(param);
        }
        const okBtnCallback = async function (param) {
            console.log("===========okBtnCallback============");
            let dragPatient = null;
            let dropPatient = null;
            let updateParams =[];
            let response = null;
            let message = `정상적으로 병상이 변경됐습니다.`;
            if (dragItem.data().measurementCode) {
                dragPatient = await MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(dragItem.data().measurementCode);
                updateParams.push({
                    "apiRoute"  : dragPatient.measurementInfo.apiRoute,
                    "measurementCode" : dragPatient.measurementInfo.measurementCode,
                    "measurementStatus" : dragPatient.measurementInfo.measurementStatus,
                    "wardCode" : dropItem.data().wardCode,

                    "sickRoomCode" : dropItem.data().sickRoomCode,
                    "sickBedCode" : dropItem.data().sickBedCode,
                    "startDateTime" : dragPatient.measurementInfo.startDateTime,
                    "patientCode" : dragPatient.measurementInfo.patientCode,

                    "patientStatus" : dragPatient.measurementInfo.patientStatus,
                    'name': dragPatient.measurementInfo.name,
                    'gender': dragPatient.measurementInfo.gender,
                    "duration" : dragPatient.measurementInfo.duration
                })
            }
            if (dropItem.data().measurementCode) {
                dropPatient = await MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(dropItem.data().measurementCode);
                updateParams.push({
                    "apiRoute"  : dropPatient.measurementInfo.apiRoute,
                    "measurementCode" : dropPatient.measurementInfo.measurementCode,
                    "measurementStatus" : dropPatient.measurementInfo.measurementStatus,
                    "wardCode" : dragItem.data().wardCode,

                    "sickRoomCode" : dragItem.data().sickRoomCode,
                    "sickBedCode" : dragItem.data().sickBedCode,
                    "startDateTime" : dropPatient.measurementInfo.startDateTime,
                    "patientCode" : dropPatient.measurementInfo.patientCode,

                    "patientStatus" : dropPatient.measurementInfo.patientStatus,
                    'name': dropPatient.measurementInfo.name,
                    'gender': dropPatient.measurementInfo.gender,
                    "duration" : dropPatient.measurementInfo.duration
                });
            }
            for(let i = 0; i < updateParams.length;i++){
                response = await MEASUREMENT_UTIL.UPDATE_MEASUREMENT_INFO_FOR_MOUSE_MOVE(updateParams[i])
            }
            modal.globalClose(param.modalId);
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                message = `정상적으로 의료기기와 병상이 변경됐습니다.`;
            }
            custom.etc.customToastForColor(message);
            // selectSickBedList(); > 측정 조회 안하는 버전으로 교체(측정 관련 변화 모듈에서 처리하도록)
        }
        // 같은 화면에서 드래그 앤 드랍
        if(dropItem.data("type") === dragItem.data("type")){
            if(dragItem.data().measurementCode === dropItem.data().measurementCode){
                return false;
            }
            if(dropItem.data("type") === "sickbedList"){
                //병실 화면에서의 이동
                let msg = ``;
                if(dragItem.data().measurementCode && dropItem.data().measurementCode){ // dragItem(이동할 측정), dropItem(변경할 빈병상)
                    custom.etc.customToastForError(_language.PATIENT.MESSAGE.CAN_NOT_SWAP_BED_CHANGE);
                    return false
                }
                else if(dragItem.data().measurementCode && !dropItem.data().measurementCode) {
                    msg = _language.PATIENT.MESSAGE.WILL_BE_EMPTY_BED.replace(`{{PATIENT_NAME}}`, dragItem.data().patientText);
                    msg = msg.replace(`{{TO_BED_INFO}}`, dropItem.data().roomText);
                    msg = msg.replace(`{{FROM_BED_INFO}}`, dragItem.data().roomText);
                }
                // else if(!dragItem.data().measurementCode || !dropItem.data().measurementCode){
                //     if(!dragItem.data().measurementCode  && !dropItem.data().measurementCode){
                //         return false
                //     }
                //     if(!dragItem.data().measurementCode){
                //         // msg = `${dropItem.data().patientText}님을 ${dragItem.data().roomText} 에 배정하시겠습니까?<br>${dropItem.data().roomText} 은 빈 병상으로 변경됩니다.`;
                //         msg = _language.PATIENT.MESSAGE.WILL_BE_EMPTY_BED.replace(`{{PATIENT_NAME}}`, dragItem.data().patientText);
                //         msg = msg.replace(`{{TO_BED_INFO}}`, dragItem.data().roomText);
                //         msg = msg.replace(`{{FROM_BED_INFO}}`, dropItem.data().roomText);
                //     }
                //     else if(!dropItem.data().measurementCode ){
                //         // msg = `${dragItem.data().patientText}님을 ${dropItem.data().roomText} 에 배정하시겠습니까?<br>${dragItem.data().roomText} 은 빈 병상으로 변경됩니다.`;
                //         msg = _language.PATIENT.MESSAGE.WILL_BE_EMPTY_BED.replace(`{{PATIENT_NAME}}`, dragItem.data().patientText);
                //         msg = msg.replace(`{{TO_BED_INFO}}`, dropItem.data().roomText);
                //         msg = msg.replace(`{{FROM_BED_INFO}}`, dragItem.data().roomText);
                //     }
                // }
                // else {
                //     // msg = `${dragItem.data().patientText}님을 ${dropItem.data().roomText} 에 배정하시겠습니까?<br>${dropItem.data().patientText}님을 ${dragItem.data().roomText} 으로 변경됩니다.`;
                //     msg = _language.PATIENT.MESSAGE.WILL_BE_EMPTY_BED.replace(`{{PATIENT_NAME}}`, dragItem.data().patientText);
                //     msg = msg.replace(`{{TO_BED_INFO}}`, dragItem.data().roomText);
                //     msg = msg.replace(`{{FROM_BED_INFO}}`, dropItem.data().roomText);
                //
                //     msg = _language.PATIENT.MESSAGE.WILL_BE_MEASUREMENT_EDIT.replaceAll(`{{FROM_PATIENT_NAME}}`, dragItem.data().patientText);
                //     msg = _language.PATIENT.MESSAGE.WILL_BE_MEASUREMENT_EDIT.replaceAll(`{{TO_PATIENT_NAME}}`, dropItem.data().patientText);
                //     msg = msg.replace(`{{TO_BED_INFO}}`, dropItem.data().roomText);
                // }
                let modalId = "patientMove";
                let initParameter = {
                    msg: `<p class="customAlertText">${msg}</p>`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel customAlertButtonForCancelFull patient-register confirm-cancel"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
            <span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                            isUse: true,
                            callback :[{ name : cancelBtnCallback , params : [modalId]}]
                        },
                        ok : {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForOk measuremenet-move confirm-ok" >
<p class="p"></p>
<span class="span">${_language.PATIENT.BUTTON.MEASUREMENT_EDIT_OK}</span></button>`,
                            callback :[{ name : okBtnCallback , params : [{"dragItem" : dragItem , "dropItem" : dropItem , "modalId" : modalId}]}]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
            }
            else  if(dropItem.data("type") === "searchPatient"){
                //검색된 환자끼리 이동
                console.log("===========검색된 환자끼리 이동==========");
            }
        }else{

            if(dragItem.data("type") === "searchPatient" && dropItem.hasClass("no-patient") === true){
                //병실에서 검색 리스트로 이동은 불가
                let genderText = "-";
                if(dragItem.data("info").gender === 1){
                    genderText = "M";
                }else{
                    genderText = "F";
                }
                let setInsertParam = {
                    requestUserCode: GBL.ACCOUNT.INFO.userCode,
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    wardCode: dropItem.data().wardCode,
                    sickRoomCode:dropItem.data().sickRoomCode,

                    sickBedCode: dropItem.data().sickBedCode,
                    patientCode: dragItem.data("info").patientCode,
                    name: dragItem.data("info").name,
                    gender: dragItem.data("info").gender,

                    age: dragItem.data("info").age,
                    birthday: dragItem.data("info").birthday ,
                    startDateTime: DATE_UTIL.TO_DATE("yyyy-MM-dd HH:mm:ss"),
                    measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,

                    measurementStatus: CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,
                    patientStatus: CONST.PATIENT.STATUS.TYPE.CODE.READY,
                    duration : MEASUREMENT_CONST.DURATION,
                    infoText : `${dropItem.data().roomText},${dragItem.data("info").name} (${genderText},${dragItem.data("info").age})님`,
                    sendInterval: GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT // backend(난영님)에서 예외처리하기로, 그래서 아래쪽은 주석,,, ui 에서도 1로 고정
                };
                if (_existMeasurementForPatientCode(dragItem.data("info").patientCode) === true) {
                    custom.etc.customToastForError(_language.PATIENT.MESSAGE.MRN_ALREADY);
                    return;
                }
                // if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL === true) {
                //     setInsertParam.sendInterval = 1;
                // }
                measurementAdd(setInsertParam);
            }
        }
    }
    const insertPatinetList = function () {
        if (String.isNullOrWhitespace($("#sickRoomSelectBox").children(".check").val()) === true) {
            let passingParameter = {
                time : 3000,
                //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                text : `병실을 선택해주세요.`,
                loader:false,
                bg : "bgRed",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let setRoomObj = $(`#roomCard_${$("#sickRoomSelectBox").children(".check").val()}`);
            if (setRoomObj.find(".no-patient").length < $(".patient-list .li.selected").length) {
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    // text : `병실에 남아있는 병상이 선택한 환자 수 보다 부족합니다.`,
                    text : _language.PATIENT.MESSAGE.PATIENT_COUNT_BIGGER,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            else {
                //리스트 등록 페이지!!
                let passingParams = [];
                let roomParams = [];
                setRoomObj.find(".no-patient").each(function (index , items) {
                    let roomInfo = {
                        "wardCode" : $(items).data().wardCode,
                        "sickRoomCode" : $(items).data().sickRoomCode,
                        "sickBedCode"  : $(items).data().sickBedCode,
                        "roomText" :  $(items).data().roomText
                    };
                    roomParams.push(roomInfo);
                });
                $(".patient-list .li.selected").each(function (index , items) {
                    let genderText = "-";
                    if ($(items).data("info").age === 1) {
                        genderText = "M";
                    }
                    else {
                        genderText = "F";
                    }
                    let patientData = {
                        requestUserCode: GBL.ACCOUNT.INFO.userCode,
                        organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                        wardCode: roomParams[index].wardCode,
                        sickRoomCode:roomParams[index].sickRoomCode,

                        sickBedCode: roomParams[index].sickBedCode,
                        patientCode: $(items).data("info").patientCode,
                        name: $(items).data("info").name,
                        gender: $(items).data("info").gender,

                        age: $(items).data("info").age,
                        birthday: $(items).data("info").birthday ,
                        startDateTime: DATE_UTIL.TO_DATE("yyyy-MM-dd HH:mm:ss"),
                        measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,

                        measurementStatus: CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,
                        patientStatus: CONST.PATIENT.STATUS.TYPE.CODE.READY,

                        duration : MEASUREMENT_CONST.DURATION,
                        infoText : `${roomParams[index].roomText},${$(items).data("info").name} (${genderText},${$(items).data("info").age})님`
                    }
                    passingParams.push(patientData);
                })
                if (passingParams.length <= 0) {
                    let passingParameter = {
                        time : 3000,
                        icon:"warning",
                        // heading : "시스템 알림",
                        heading : _language.BASE.WORD.ALERT_SYSTEM,
                        backgroundColor : "red",
                        text : _language.PATIENT.MESSAGE.SELECT_PATIENT,
                        loader: false,
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    return;
                }
                measurementListAdd(passingParams);
            }
        }
    }
    const deviceModalSelect = function (params = null) {
        let pageNumber = 1;
        let pageCount = 10;
        if($(`${params.pageId}_currentPage`).length > 0) {
            pageNumber = Number($(`${params.pageId}_currentPage`).val());
            pageCount = Number($(`${params.pageId}_pageCount`).val());
        }
        if($(".device-search .device-search").val() !== $(".device-search .device-search").data("origin")){
            pageNumber = 1;
        }
        let selectParams = {
            "deviceType" : params.deviceType,
            "pageNumber" : pageNumber,
            "count" : pageCount,
            "includeUseInfo" : params.includeUseInfo,
            "wardCode" : $("#wardSelectBox").children(".check").val(),
            "search" : $(".device-search .device-search").val()
        }
        // if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
        //     if (String.isNullOrWhitespace($(`#sickBedSelectBox .check`).val()) === false) {
        //         selectParams.sickBedCode = $(`#sickBedSelectBox .check`).val();
        //     }
        // }
        let selectResult = DEVICE_UTIL.SELECT_UNUSED_DEVICE_PAGE(selectParams);
        $(params.pageId).html("");
        etc.setHtmlParsing( $(params.pageId) , modal_html.deviceListModalLi , selectResult);
        let pagingParameter = {
            prefix: params.pageId.toString().replaceAll("#",""),
            divName: `${params.pageId}-pagination`,
            totalData: selectResult.totalCount,
            callback: deviceModalSelect,
            callbackRun: false,
            pageCount: 10,
            dataPerPage : 10,
            baseParameter : {
                deviceType : params.deviceType ,
                pageId : params.pageId,
                pageNumber : pageNumber
            }
        }
        if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
            if($(".device-search .device-search").val() !== $(".device-search .device-search").data("origin")){
                pagingParameter.currentPage = pageNumber;
                pagingParameter.dataPerPage = 10;
                pagingParameter.pageCount = 10;
            }
            else{
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
        }
        Seers.Loader.moduleLoad("paging", "index", pagingParameter);
        $(".device-search .device-search").data("origin" , $(".device-search .device-search").val());
        // setAddEvent(action);
        _setAddEventForFindModal();
    }
    const selectInfoCheck = function () {
        let errorMsg = ""
        if(!$("#wardSelectBox").children(".check").val()){
            // errorMsg = "병동을 선택해주세요.";
            errorMsg = _language.PATIENT.MESSAGE.ALERT_EMPTY_WARD;
        }
        else if(!$("#sickRoomSelectBox").children(".check").val()){
            // errorMsg = "병실을 선택해주세요.";
            errorMsg = _language.PATIENT.MESSAGE.ALERT_EMPTY_ROOM;
        }
        else if(!$("#sickBedSelectBox").children(".check").val()){
            // errorMsg = "병상을 선택해주세요.";
            errorMsg = _language.PATIENT.MESSAGE.ALERT_EMPTY_BED;
        }
        if(errorMsg !== ""){
            let passingParameter = {
                time : 3000,
                icon:"warning",
                // heading : "시스템 알림",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                backgroundColor : "red",
                text : errorMsg,
                loader:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return false;
        }
        else{
            return true;
        }

    }
    const _setDeviceModifyEvent = function () {
        CUSTOM.EVENT.HTML.push(".mod-btn-list .device-mod-btn");
        $(".mod-btn-list .device-mod-btn").off(`click`).click(function (e) {
            etc.stopBubbling(e);
            if(measurementInfo !== null){
                let selectObj = $(this).parents(".device-set").children(".select-box");
                let deviceInfoId = _getDeviceId(selectObj);
                // if(measurementInfo.deviceInfoList){
                //     for(let i = 0 ; i < measurementInfo.deviceInfoList.length; i++){
                //         if(measurementInfo.deviceInfoList[i].deviceType === selectObj.children(".check").data("deviceType")){
                //             if (measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
                //                 if (measurementInfo.deviceInfoList[i].lead === Number(selectObj.children(".check").attr(`data-lead-type`))) {
                //                     deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
                //                 }
                //             }
                //             else {
                //                 deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
                //             }
                //         }
                //     }
                // }
                /** 장치를 신규로 등록
                 * */
                if (deviceInfoId === null) {
                    let _d = {
                        deviceType: selectObj.children(".check").attr("data-device-type"),
                        deviceCode: selectObj.children(".check").attr("data-device-code"),
                        serialNumber:  selectObj.children(".check").attr("data-serial-number"),
                        macAddress: selectObj.children(".check").attr("data-mac-address"),
                        lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null,
                        sickBedCode: null,
                        sickRoomCode: null
                    }
                    if ($(this).parents(".device-set").find(".checkbox-thumbtack").length > 0 && $(this).parents(".device-set").find(".checkbox-thumbtack").is(`:checked`) === true) {
                        _d.sickBedCode = $(`#sickBedSelectBox`).children(".check").val();
                        _d.sickRoomCode = $(`#sickRoomSelectBox`).children(".check").val();
                    }
                    let passingParams = {
                        measurementCode: measurementInfo.measurementCode,
                        deviceInfoList: [_d],
                    }
                    let passingParameter = {
                        time: 3000,
                        //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                        // text: `장치가 변경 되었습니다.`,
                        text: _language.PATIENT.MESSAGE.DEVICE_CHANGED,
                        loader: false,
                        bg: "bgBlue",
                    }
                    if (selectObj.children(".check").attr("data-serial-number") !== undefined) {
                        let result =  MEASUREMENT_UTIL.INSERT_DEVICE_INFO(passingParams);
                        if (result.result === true) {
                            setMeasurementInfo(measurementInfo.measurementCode);
                        }
                        else {
                            // passingParameter.text = `장치 변경에 실패하였습니다.`;
                            passingParameter.text = _language.PATIENT.MESSAGE.DEVICE_CHANGED_FAIL;
                            passingParameter.bg = `bgRed`;
                        }
                    }
                    else {
                        // passingParameter.text = `장치를 선택해주세요.`;
                        passingParameter.text = _language.PATIENT.MESSAGE.DEVICE_CHOICE;
                        passingParameter.bg = `bgRed`;
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
                else {
                    /** 장치를 변경
                     * */
                    let passingParams = {
                        measurementCode : measurementInfo.measurementCode,
                        deviceInfoId : deviceInfoId,
                        deviceType : selectObj.children(".check").attr("data-device-type"),
                        deviceCode : selectObj.children(".check").attr("data-device-code"),
                        serialNumber :  selectObj.children(".check").attr("data-serial-number"),
                        macAddress : selectObj.children(".check").attr("data-mac-address"),
                        lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null,
                        sickBedCode: null,
                        sickRoomCode: null
                    }
                    if (selectObj.attr("data-lead-type") !== "") {
                        passingParams.measurementCode = selectObj.children(".check").attr("data-measurement-code");
                    }
                    if ($(this).parents(".device-set").find(".checkbox-thumbtack").length > 0 && $(this).parents(".device-set").find(".checkbox-thumbtack").is(`:checked`) === true) {
                        passingParams.sickBedCode = $(`#sickBedSelectBox`).children(".check").val();
                        passingParams.sickRoomCode = $(`#sickRoomSelectBox`).children(".check").val();
                    }
                    let result =  MEASUREMENT_UTIL.UPDATE_DEVICE_INFO(passingParams);
                    if (result.result === true) {
                        let passingParameter = {
                            time : 3000,
                            // text : `${measurementInfo.name}님의 장치가 변경 되었습니다.`,
                            text : _language.PATIENT.MESSAGE.PATIENT_DEVICE_CHANGED.replace(`{{PATIENT_NAME}}`, measurementInfo.name),
                            loader:false,
                            bg : "bgRed",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    }
                    else {
                        let passingParameter = {
                            time : 3000,
                            // text : `${measurementInfo.name}님의 장치 변경에 실패하였습니다.`,
                            text : _language.PATIENT.MESSAGE.PATIENT_DEVICE_CHANGED_FAIL.replace(`{{PATIENT_NAME}}`, measurementInfo.name),
                            loader:false,
                            bg : "bgRed",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    }
                }
            }
            setMeasurementInfo(measurementInfo.measurementCode);
        });
    }
    const _setDeviceDeleteEvent = function () {
        CUSTOM.EVENT.HTML.push(".mod-btn-list .device-del-btn");
        $(".mod-btn-list .device-del-btn").off(`click`).click(function (e) {
            etc.stopBubbling(e);
            let choiceLeadType = null;
            let selectObj = $(this).parents(".device-set").children(".select-box");
            let deviceInfoIdList = null
            if (measurementInfo !== null) {
                if (_getDeviceId(selectObj) !== null) {
                    deviceInfoIdList = [_getDeviceId(selectObj)];

                    // for(let i = 0 ; i < measurementInfo.deviceInfoList.length; i++){
                    //     if(measurementInfo.deviceInfoList[i].deviceType === selectObj.children(".check").data("deviceType")){
                    //         deviceInfoIdList = [measurementInfo.deviceInfoList[i].deviceInfoId];
                    //     }
                    // }
                    let passingParams = {
                        measurementCode : measurementInfo.measurementCode,
                        deviceInfoIdList : deviceInfoIdList,
                    }
                    if (selectObj.attr("data-lead-type") !== "" && selectObj.attr("data-lead-type") !== undefined) {
                        choiceLeadType = Number(selectObj.attr("data-lead-type"));
                        passingParams.measurementCode = selectObj.children(".check").attr("data-measurement-code");
                    }
                    if (_isExistLead() === true && choiceLeadType === 2) {
                        // custom.etc.customToastForError(`하위 리드 심전도를 먼저 삭제하셔야, 기본 심전도를 삭제 가능합니다.`);
                        custom.etc.customToastForError(_language.PATIENT.MESSAGE.ADDITIONAL_LEAD_DELETE_TO_BASE_LEAD);
                        return false;
                    }

                    let result =  MEASUREMENT_UTIL.DELETE_DEVICE_INFO(passingParams);
                    if(result.result === true){
                        let passingParameter = {
                            time : 3000,
                            // text : `${measurementInfo.name}님의 장치가 삭제 되었습니다.`,
                            text : _language.PATIENT.MESSAGE.PATIENT_DEVICE_DELETED.replace(`{{PATIENT_NAME}}`, measurementInfo.name),
                            loader:false,
                            bg : "bgBlue",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    }
                    else {
                        let passingParameter = {
                            time : 3000,
                            // text : `${measurementInfo.name}님의 장치 삭제에 실패하였습니다.`,
                            text : _language.PATIENT.MESSAGE.PATIENT_DEVICE_DELETED_FAIL.replace(`{{PATIENT_NAME}}`, measurementInfo.name),
                            loader:false,
                            bg : "bgRed",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    }
                    setMeasurementInfo(measurementInfo.measurementCode);
                }
                else {
                    custom.etc.customToastForError(_language.PATIENT.MESSAGE.DEVICE_CHOICE);
                }
            }
            _initDeviceInfoAttr(selectObj);
        });
    }
    const _setDeviceSearchEvent = function () {
        CUSTOM.EVENT.HTML.push(".device-search-btn");
        $('.device-search-btn').off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            let modalObj = null;
            let templateValue = {
                "id": "deviceHistoryModal",
                "deviceType" : Number($(this).attr("data-device-type")),
                "leadType" : $(this).attr("data-lead-type"),
                "isBackgroundClickForClose": true,
                "modalEventCallback": null
            }
            let passingParams = {
                "deviceType" : Number($(this).data("deviceType")),
                "pageId" : "#deviceModalList"
            }
            modalObj = new modal(templateValue);
            modalObj.open(modal_html.deviceListModal, templateValue ,[{ name : deviceModalSelect , params : [passingParams]}]);
        });
    }
    const _setLeadSelectEvent = function(type = `on`) { // on/ off
        if (type === `on`) {
            SELECT_BOX_EVENT.ON_CLICK(".select-box-add-lead",".option-list",".option-item",".label","selected", selectBoxCallback, function(selectedObj) {
                return true;
            });
        }
        else {
            $(`.select-box-add-lead`).off(`click`).off(`click`);
            $(`.select-box-add-lead .option-item`).off(`click`).off(`click`);
        }
    }
    const _setLeadDeleteEvent = function () {
        CUSTOM.EVENT.HTML.push(".button-lead-delete2");
        $('.button-lead-delete2').off(`click`).on(`click`, function(e){
            if ($(this).siblings(`.MC200M`).find(`.check`).attr(`data-measurement-code`) !== undefined) {
                let passingParameter = {
                    time: 3000,
                    // text: `장비를 먼저 제거 후 리드를 제거하세요`,
                    text: _language.PATIENT.MESSAGE.FIRST_DELETE_LEAD_TO_DEVICE,
                    loader: false,
                    icon: "error",
                    bg: "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            else {
                $(this).parent(`.parent-lead`).remove();
                if ($(`.add-lead`).find(`.device-set`).length === 1) {
                    _setLeadSelectEvent(`on`);
                }
                if ($(`.add-lead`).text().trim() === ``) {
                    $(`.add-lead`).hide();
                }
            }
        });
    }
    const _setSelectBoxEvent = function () {
        SELECT_BOX_EVENT.ON_CLICK(".select-box", ".option-list", ".option-item", ".label", "selected", selectBoxCallback, function(selectedObj) {
            if (selectedObj.hasClass(`device-select-box`) === false) {
                return true;
            }
            return false;
        });
    }
    const _isBedAllCheck = function (sickRoomCode = null) {
        let response = true;
        $('.check-for-bed').each(function(index, item) {
            if (sickRoomCode === null) {
                if ($(item).is(`:checked`) === false) {
                    response = false;
                    return false;
                }
            }
            else {
                if (sickRoomCode === $(item).attr(`data-sick-room-code`) && $(item).is(`:checked`) === false) {
                    response = false;
                    return false;
                }
            }
        });
        return response;
    }
    const _setThumbtackEvent = function () {
        CUSTOM.EVENT.HTML.push(`.checkbox-thumbtack`);
        $(`.checkbox-thumbtack`).off(`change`).on(`change`, function(e) {
            const _o = $(this);
            const _s = function(selector, isDisabled = true, useClass = `disabled`) {
                const _s = selector.split(` `);
                let _m = `addClass`;
                if (isDisabled === false) {
                    _m = `removeClass`;
                }
                if (_s.length === 1) {
                    _o.closest(`.button-regular-group`).prevAll(selector)[_m](useClass);
                    _o.closest(`.button-regular-group`).prevAll(selector).prop(`disabled`, isDisabled);
                }
                else {
                    _o.closest(`.button-regular-group`).prevAll(_s[0]).find(_s[1])[_m](useClass);
                    _o.closest(`.button-regular-group`).prevAll(_s[0]).find(_s[1]).prop(`disabled`, isDisabled);
                }
            }
            _s(`.device-search-btn`, $(this).is(`:checked`));
            _s(`.mod-btn-list .device-mod-btn`, $(this).is(`:checked`));
            _s(`.mod-btn-list .device-del-btn`, $(this).is(`:checked`));
        });
    }
    // 고정 디바이스 체크
    const _runThumbtackDeviceCheck = function (force = false) {
        _setThumbtackEvent();
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
            let thumbtackDeviceInfo = null;
            if (_selectedInfo.sickBedDatas !== null && _selectedInfo.sickBedDatas.length > 0) {
                for (let i = 0; i < _selectedInfo.sickBedDatas.length; i++) {
                    if (_selectedInfo.sickBedDatas[i].sickBedCode === $(`#sickBedSelectBox .check`).val()) {
                        thumbtackDeviceInfo = _selectedInfo.sickBedDatas[i].deviceList;
                    }
                }
            }
            _thumbtackDeviceCheck(thumbtackDeviceInfo, force);
        }
    }
    const _runThumbtackTrigger = function (item, isChecked = true) {
        $(item).parent().find(`.checkbox-thumbtack`).prop(`checked`, isChecked);
        $(item).parent().find(`.checkbox-thumbtack`).trigger(`change`);
    }
    // 기존 장비를 삭제하고, 초기화를 시킨다.
    const _thumbtackDeviceInit = function () {
        let response = {
            result: true
        }
        const passingParams = {
            measurementCode : null,
            deviceInfoIdList : [],
        }
        if (measurementInfo !== null) {
            passingParams.measurementCode = measurementInfo.measurementCode;
            // 삭제할 의료기기 정보 모으고, 완료 응답받고, 초기화 하고, 그리고 고정 on/off 트리거 시키키
            $(`.device-set .select-box`).each(function(index, item) {
                if (_getDeviceId($(item)) !== null) {
                    passingParams.deviceInfoIdList.push(_getDeviceId($(item)));
                }
            });
            if (passingParams.deviceInfoIdList.length > 0) {
                response = MEASUREMENT_UTIL.DELETE_DEVICE_INFO(passingParams);
            }
        }
        if (response.result === true) {
            $(`.device-set .select-box`).each(function(index, item) {
                _initDeviceInfoAttr($(item));
                _runThumbtackTrigger(item, false);
            });

            if (measurementInfo !== null && passingParams.deviceInfoIdList.length > 0) {
                const _r = MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(measurementInfo.measurementCode);
                measurementInfo = _r.measurementInfo;
            }
        }
    }
    const _thumbtackDeviceCheck = function (deviceInfo = null, force = false) {
        const _setDeviceInfo = function (item, deviceInfo) {
            _deviceSelected({
                'serialNumber': deviceInfo.serialNumber,
                'deviceType': deviceInfo.deviceType,
                'macAddress': deviceInfo.macAddress,
                'deviceCode': deviceInfo.deviceCode,
                'leadType': $(item).parent().find(`.device-search-btn`).attr(`data-lead-type`) !== undefined ? Number($(item).parent().find(`.device-search-btn`).attr(`data-lead-type`)) : "",
            }, item);
        }
        const _isDeviceCheckEnd = [];
        if (deviceInfo === null) {
            return false;
        }
        // for (let i = 0; i < deviceInfo.length; i++) {
        //     $(`.device-set .select-box`).each(function(index, item) {
        //         if (_isDeviceCheckEnd.indexOf(Number($(item).attr(`data-type`))) === -1) {
        //             if ($(item).find(`.check`).attr(`data-device-type`) === undefined || force === true) {
        //                 console.log("deviceInfo[i].deviceType:::", deviceInfo[i].deviceType);
        //                 if (deviceInfo[i].deviceType === Number($(item).attr(`data-type`))) {
        //                     console.log("deviceInfo[i]::::", deviceInfo[i]);
        //                     _setDeviceInfo(item, deviceInfo[i]);
        //                     _isDeviceCheckEnd.push(Number($(item).attr(`data-type`)));
        //                     _runThumbtackTrigger(item, true);
        //                     return false;
        //                 }
        //             }
        //             else {
        //                 _runThumbtackTrigger(item, false);
        //                 if (deviceInfo[i].deviceType === Number($(item).find(`.check`).attr(`data-device-type`))) {
        //                     if (deviceInfo[i].serialNumber === $(item).find(`.check`).attr(`data-serial-number`)) {
        //                         _isDeviceCheckEnd.push(Number($(item).attr(`data-type`)));
        //                         _runThumbtackTrigger(item, true);
        //                         return false;
        //                     }
        //                 }
        //             }
        //             _isDeviceCheckEnd.push(Number($(item).attr(`data-type`)));
        //         }
        //     });
        // }

        $(`.device-set .select-box`).each(function(index, item) {
            for (let i = 0; i < deviceInfo.length; i++) {
                if (deviceInfo[i].deviceType === Number($(item).attr(`data-type`))) {
                    if ($(item).find(`.check`).attr(`data-device-type`) === undefined || force === true) {
                        _setDeviceInfo(item, deviceInfo[i]);
                        _isDeviceCheckEnd.push(Number($(item).attr(`data-type`)));
                        _runThumbtackTrigger(item, true);
                    }
                    else {
                        _runThumbtackTrigger(item, false);
                        if (deviceInfo[i].serialNumber === $(item).find(`.check`).attr(`data-serial-number`)) {
                            _isDeviceCheckEnd.push(Number($(item).attr(`data-type`)));
                            _runThumbtackTrigger(item, true);
                        }
                    }
                    break;
                }
            }
        });
    }
    const _deviceSelected = function(selectInfo, items) {
        let isSet = false;
        if (selectInfo.deviceType === Number($(items).attr(`data-type`))) {
            if (selectInfo.leadType === "") {
                isSet = true;
            }
            else if (selectInfo.leadType === Number($(items).attr(`data-lead-type`))) {
                isSet = true;
            }
            if (isSet === true) {
                $(items).children(".check").attr("data-serial-number", selectInfo.serialNumber);
                $(items).children(".check").attr("data-device-type", selectInfo.deviceType);
                $(items).children(".check").attr("data-mac-address", selectInfo.macAddress);
                $(items).children(".check").attr("data-device-code", selectInfo.deviceCode);
                $(items).children(".check").attr("data-lead-type", selectInfo.leadType);
                if (selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`MC200M serial No ${selectInfo.serialNumber}`);
                }
                else if(selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`MT100D serial No ${selectInfo.serialNumber}`);
                }
                else if(selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2 && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`MP100W serial No ${selectInfo.serialNumber}`);
                }
                else if(selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`MBP100U serial No ${selectInfo.serialNumber}`);
                }
                else if(selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`serial No ${selectInfo.serialNumber}`);
                }
                else if(selectInfo.deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE && String.isNullOrWhitespace(selectInfo.serialNumber) === false) {
                    $(items).children(".label").text(`serial No ${selectInfo.serialNumber}`);
                }
                else {
                    $(items).children(".label").text("");
                }
            }
        }
        return true;
    }
    const _setAddEventForFindModal = function() {
        CUSTOM.EVENT.HTML.push(`.modal-close-btn`);
        $(`.modal-close-btn`).off(`click`).on(`click`, function(e){
            modal.globalClose("deviceHistoryModal");
        });

        // 장비 검색 > 모달창 > row 영역 click event
        CUSTOM.EVENT.HTML.push(".device-list-ul .device-list-data");
        $('.device-list-ul .device-list-data').off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            let selectObj = $(this);
            $(".device-set .select-box").each(function (index , items) {
                // if(selectObj.data().deviceType === $(items).data().type){
                //     $(items).children(".check").data("serialNumber",selectObj.data("serialNumber"));
                //     $(items).children(".check").data("deviceType",selectObj.data("deviceType"));
                //     $(items).children(".check").data("macAddress",selectObj.data("macAddress"));
                //     $(items).children(".check").data("deviceCode",selectObj.data("deviceCode"));
                //     if(selectObj.data().deviceType === 1){
                //         $(items).children(".label").text("MC200M " + selectObj.data("serialNumber"));
                //     }
                //     else if(selectObj.data().deviceType === 2){
                //         $(items).children(".label").text("MT100D " + selectObj.data("serialNumber"));
                //     }
                //     else if(selectObj.data().deviceType === 3){
                //         $(items).children(".label").text("MP100W " + selectObj.data("serialNumber"));
                //     }
                //
                // }
                _deviceSelected({
                    'serialNumber': selectObj.attr(`data-serial-number`),
                    'deviceType': Number(selectObj.attr(`data-device-type`)),
                    'macAddress': selectObj.attr(`data-mac-address`),
                    'deviceCode': selectObj.attr(`data-device-code`),
                    'leadType': $(`#modal-lead-type`).val() === "" ? "" : Number($(`#modal-lead-type`).val()),
                }, items);
            })
            modal.globalClose("deviceHistoryModal");
        });

        // 장비 검색 > 모달창 > 장비선택 click event
        CUSTOM.EVENT.HTML.push(".choice-device-btn");
        $('.choice-device-btn').off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            let selectObj = $(this).parent(".device-list-data");
            $(".device-set .select-box").each(function (index , items) {
                // if(selectObj.data().deviceType === $(items).data().type){
                //     $(items).children(".check").data("serialNumber",selectObj.data("serialNumber"));
                //     $(items).children(".check").data("deviceType",selectObj.data("deviceType"));
                //     $(items).children(".check").data("macAddress",selectObj.data("macAddress"));
                //     $(items).children(".check").data("deviceCode",selectObj.data("deviceCode"));
                //     if(selectObj.data().deviceType === 1){
                //         $(items).children(".label").text("MC200M " + selectObj.data("serialNumber"));
                //     }
                //     else if(selectObj.data().deviceType === 2){
                //         $(items).children(".label").text("MT100D " + selectObj.data("serialNumber"));
                //     }
                //     else if(selectObj.data().deviceType === 3){
                //         $(items).children(".label").text("MP100W " + selectObj.data("serialNumber"));
                //     }
                // }
                _deviceSelected({
                    'serialNumber': selectObj.attr(`data-serial-number`),
                    'deviceType': Number(selectObj.attr(`data-device-type`)),
                    'macAddress': selectObj.attr(`data-mac-address`),
                    'deviceCode': selectObj.attr(`data-device-code`),
                    'leadType': $(`#modal-lead-type`).val() === "" ? "" : Number($(`#modal-lead-type`).val()),
                }, items);
            })
            modal.globalClose("deviceHistoryModal");
        });
        // CUSTOM.EVENT.HTML.push(".device-search-btn");
        // $('.device-search-btn').off(`click`).on(`click`, function(e){
        //     etc.stopBubbling(e);
        //     let modalObj = null;
        //     let templateValue = {
        //         "id": "deviceHistoryModal",
        //         "deviceType" : $(this).attr("data-device-type"),
        //         "leadType" : $(this).attr("data-lead-type"),
        //         "isBackgroundClickForClose": true,
        //         "modalEventCallback": null
        //     }
        //     let passingParams = {
        //         "deviceType" : $(this).data("deviceType"),
        //         "pageId" : "#deviceModalList"
        //     }
        //     modalObj = new modal(templateValue);
        //     modalObj.open(modal_html.deviceListModal, templateValue ,[{ name : deviceModalSelect , params : [passingParams]}]);
        //
        // });

        CUSTOM.EVENT.HTML.push(".device-list-modal .common-search-input .search-input-enter");
        $(".device-list-modal .common-search-input .search-input-enter").off("keydown").keydown(function(e) {
            if (e.keyCode === 13) {
                let passingParams = {
                    "deviceType": $(this).data("deviceType"),
                    "pageId": "#deviceModalList"
                }
                deviceModalSelect(passingParams);
            }
        });

        CUSTOM.EVENT.HTML.push("#deviceModalSearchBtn");
        $('#deviceModalSearchBtn').off(`click`).on(`click`, function(e){
            let passingParams = {
                "deviceType" : $(this).data("deviceType"),
                "pageId" : "#deviceModalList"
            }
            deviceModalSelect(passingParams);
        });
    }
    const _setAddEventForChoiceEnd = function() {
        // 선택 종료 처리를 위한 `전체 선택` 체크박스
        CUSTOM.EVENT.HTML.push(`#all-check-for-all-text`);
        $('#all-check-for-all-text').off(`click`).on(`click`, function(e) {
            $('.all-check-for-all').trigger(`click`);
        });
        CUSTOM.EVENT.HTML.push(`.all-check-for-all`);
        $('.all-check-for-all').off(`change`).on('change', function(e) {
            let parent = this;
            $('.all-check-for-room').each(function(index, item) {
                $(item).prop(`checked`, $(parent).is(`:checked`));
                $(item).trigger(`change`);
            });
        });
        // 선택 종료 처리를 위한 `병실 선택` 체크박스
        CUSTOM.EVENT.HTML.push(`.all-check-for-room`);
        $('.all-check-for-room').off(`change click`).on({
            change: function (e) {
                let parent = this;
                let sickRoomCode = $(this).attr(`data-sick-room-code`);
                $(`.check-for-bed`).each(function(index, item) {
                    if ($(item).attr(`data-sick-room-code`) === sickRoomCode) {
                        $(item).prop(`checked`, $(parent).is(`:checked`));
                    }
                });
            },
            click: function (e) {
                setTimeout(function() {
                    $(`.all-check-for-all`).prop(`checked`, _isBedAllCheck());
                }, 5);
            }
        });
        CUSTOM.EVENT.HTML.push(`.check-for-bed`);
        $('.check-for-bed').off(`click`).on(`click`, function(e) {
            let parent = $(this);
            setTimeout(function() {
                $(`#all-check-for-room-${parent.attr("data-sick-room-code")}`).prop(`checked`, _isBedAllCheck(parent.attr("data-sick-room-code")));
                $(`.all-check-for-all`).prop(`checked`, _isBedAllCheck());
            }, 5);
        });
        CUSTOM.EVENT.HTML.push(`.button-delete-for-choice`);
        $('.button-delete-for-choice').off(`click`).on(`click`, function(e) {
            etc.stopBubbling(e);
            const _m = {
                datas: new Array(),
                ok: 0,
                fail: 0,
                total: 0,
                processPt: 0
            }
            const _t = {};
            $('.check-for-bed').each(function(index, item) {
                if ($(item).is(`:checked`) === true) {
                    _m.datas.push({
                        measurementCode: $(item).attr(`data-measurement-code`),
                        measurementStatus: Number($(item).attr(`data-measurement-status`)),
                        apiRoute: $(item).attr(`data-measurement-api-route`),
                    });
                }
            });
            if (_m.datas.length > 0) {
                _m.total = _m.datas.length;
                _t.message = `총 ${_m.total}명 환자의 측정을 종료하시겠습니까?<br>선택된 환자의 모든 정보가 모니터링 화면에서 제거됩니다.`;
                let passingParam = {
                    msg: _t.message,
                    modalId: `measurementEndAlertForChoice`,
                    type: 3, //1 기존, 2 합성, 3 full 합성
                }
                measurementEndForPreChoice(passingParam);
                GBL.CONSTANTS.set(`PATIENT.MEASUREMENT_END_FOR_CHOICE`, _m, true);
            }
            else {
                custom.etc.customToastForError(`종료하려는 측정을 선택하세요!`);
            }
        });
    }
    const setAddEvent = function(content ="index") {
        setButtonDisabled();
        DRAG_DROP_EVENT.SET_DRAG_EVENT(".drag-drop" , dragDropProcess);
        _setSelectBoxEvent();

        $('.calendar_btn').on(`click`, function() {
            $($(this).data("type")).timepicker('show');
        });

        // module > layout > constant > POST_PROCESS > index 로 공통 이동
        // CUSTOM.EVENT.HTML.push("#wrap");
        // $('#wrap').off(`click`).on(`click`, function(e){
        //     // etc.stopBubbling(e);
        //     // if($(e.target).attr("class")){
        //     //     if($(e.target).attr("class").indexOf("fc") == -1){
        //     //         $('.fc-media-screen').hide();
        //     //         $(".select-box").removeClass("selected");
        //     //     }
        //     // }else{
        //     //     $('.fc-media-screen').hide();
        //     // }
        //     if($(e.target).attr("class")){
        //         $(".select-box").removeClass("selected");
        //         $(".select-box").children(".option-list").hide();
        //         $(".common-search-input.result").removeClass("result");
        //         $(".common-search-input").children("search-result-list").hide();
        //
        //         modal.globalClose("deviceHistoryModal");
        //     }
        // });
        /*
         *  추후 공통 처리 부분으로 수정 하면 좋을듯 (환자 조회 , 측정 환자 조회)
         * */
        CUSTOM.EVENT.HTML.push(".common-search-input .search-input-enter");
        $('.common-search-input .search-input-enter').off("focus").on('focus', function(e){
            $(this).parent(".common-search-input").addClass("selected");
            if (action === "history") {
                $(".patient-search-btn").addClass("selected");
            }
        });
        CUSTOM.EVENT.HTML.push(".common-search-input .search-input-enter");
        $('.common-search-input .search-input-enter').off("blur").on('blur', function(e){
            $(this).parent(".common-search-input").removeClass("selected");
            if($(this).data().type === "measurementList" && $(this).val().toString().length <= 0){
                $("#mesurementSearchBtn").removeClass("selected");
            }
            if(action === "history"){
                if($(this).val().toString().length <= 0){
                    $(".patient-search-btn").removeClass("selected");
                }
            }
        });

        CUSTOM.EVENT.HTML.push(".patient-search .search-btn");
        $(".patient-search .search-btn").off(`click`).on(`click`, function(e) {
            etc.stopBubbling(e);
            selectPatientList();
        });


        CUSTOM.EVENT.HTML.push(".common-search-input .search-input-enter");
        $(".common-search-input .search-input-enter").off("keyup").keyup(function() {
            if ($(this).data().type === "measurementList" && $(this).val().toString().length > 0) {
                $("#mesurementSearchBtn").addClass("selected");
                setButtonDisabled(["#mesurementSearchBtn"] ,true);
            }
        })
        $(".common-search-input .search-input-enter").off("keydown").keydown(function(e) {
            if (e.keyCode === 13) {
                e.preventDefault();
                if ($(this).data("type") === "header") {
                    selectPatientList();
                }
                else if ($(this).data("type") === "patientList") {
                    selectPatientList("HIS");
                }
                else if ($(this).data("type") === "measurementList") {
                    setHistoryPage();
                }
                else if ($(this).data("type") === "reRegister") {
                    selectRePatientList();
                }

                // 따로 뺌
                // else if ($(this).data("type") === "deviceSearch") {
                //     console.log("======deviceSearch========");
                //     let passingParams = {
                //         "deviceType" : $(this).data("deviceType"),
                //         "pageId" : "#deviceModalList"
                //     }
                //     deviceModalSelect(passingParams);
                // }
            }
        });
        CUSTOM.EVENT.HTML.push(".common-search-input .search-result-list .li");
        $(".common-search-input .search-result-list .li").off(`click`).click(function(e) {
            if(action === "index"){
                let param = `?wardCode=${$(this).attr("data-ward-code")}&sickRoomCode=${$(this).attr("data-sick-room-code")}&sickBedCode=${$(this).attr("data-sick-bed-code")}&measurementCode=${$(this).attr("data-measurement-code")}`;
                etc.move(`/patient/register${param}`);
            }
            else if(action === "register"){
                setMeasurementInfo($(this).data().measurementCode);
            }
        });

        if(content === "index") {
            CUSTOM.EVENT.HTML.push(".device-add-btn");
            $('.device-add-btn').off(`click`).on(`click`, function(e){
                let param = "";
                let selectObj = $(this).parent(".device-info").parent(".card-cont-list");
                param = "?wardCode="+selectObj.data("wardCode")+"&sickRoomCode="+selectObj.data("sickRoomCode")+"&sickBedCode="+selectObj.data("sickBedCode");
                if(selectObj.data("measurementCode")){
                    param += "&measurementCode="+selectObj.data("measurementCode");
                }
                etc.move("/patient/register"+param);
            });
            CUSTOM.EVENT.HTML.push(".move-register");
            $('.move-register').off(`click`).on(`click`, function(e){
                let param = "";
                let selectObj = $(this).parents(".card-cont-list");
                param = "?wardCode="+selectObj.data("wardCode")+"&sickRoomCode="+selectObj.data("sickRoomCode")+"&sickBedCode="+selectObj.data("sickBedCode");
                if(selectObj.data("measurementCode")){
                    param += "&measurementCode="+selectObj.data("measurementCode");
                }
                etc.move("/patient/register"+param);
            });
            CUSTOM.EVENT.HTML.push(".card-cont-list.no-patient");
            $('.card-cont-list.no-patient').off(`click`).on(`click`, function(e){
                let param = "";
                let selectObj = $(this);
                param = "?wardCode="+selectObj.data("wardCode")+"&sickRoomCode="+selectObj.data("sickRoomCode")+"&sickBedCode="+selectObj.data("sickBedCode");
                if(selectObj.data("measurementCode")){
                    param += "&measurementCode="+selectObj.data("measurementCode");
                }
                etc.move("/patient/register"+param);
            });
            CUSTOM.EVENT.HTML.push(".measuring-end");
            $('.measuring-end').off(`click`).on(`click`, async function(e){
                etc.stopBubbling(e);
                let infoObj = $(this).parent(".card-cont-list");
                let selectMeasurement = await MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT($(this).parent(".card-cont-list").data().measurementCode);
                if(selectMeasurement.result === true) {
                    let alertMsg = _language.PATIENT.MESSAGE.MEASUREMENT_END.replace(`{{PATIENT_NAME}}`, infoObj.data().patientText);
                    alertMsg = alertMsg.replace(`{{PATIENT_INFO}}`, `${infoObj.data().roomText}, ${infoObj.data().patientText}`);
                    // let alertMsg = `${infoObj.data().patientText}님의 측정을 종료하시겠습니까?\n<br>${infoObj.data().roomText}, ${infoObj.data().patientText}님의 모든 정보가 삭제됩니다.`;
                    let passingParam = {
                        measurementCode : selectMeasurement.measurementInfo.measurementCode,
                        msg : alertMsg,
                        infoMsg : infoObj.data().patientText,
                        measurementStatus : selectMeasurement.measurementInfo.measurementStatus,
                        apiRoute : selectMeasurement.measurementInfo.apiRoute,
                        patientInfo : `${infoObj.data().patientText}`
                    }
                    measurementEnd(passingParam);
                }
            });
            CUSTOM.EVENT.HTML.push(".patient-add-btn");
            $('.patient-add-btn').off(`click`).on(`click`, function(e){
                etc.move(`/patient/register?wardCode=${$("#wardSelectBoxButton").children(".check").val()}`);
            });
            CUSTOM.EVENT.HTML.push(".patient-list .li");
            $('.patient-list .li').off(`click`).on(`click`, function(e){
                let selectObj = $(this).children(".patient-check").children(".check-box");

                if(selectObj.is(":checked")){
                    selectObj.prop('checked',false);
                    $(this).removeClass("selected")
                }else{
                    selectObj.prop('checked',true);
                    $(this).addClass("selected")
                }

                let count = checkListCount(".patient-check .check-box");
                console.log("count : " + count);
                $("#selectPatientCount").text(count);
                if(count > 0){
                    $(".patient-set-btn").addClass("selected");
                }else{
                    $(".patient-set-btn").removeClass("selected");
                }
                setButtonDisabled([".patient-set-btn"] , !$(".patient-set-btn").hasClass("selected"));
            });
            CUSTOM.EVENT.HTML.push(".check-box");
            $('.check-box').off(`click`).on(`click`, function(e){
                if($(this).is(":checked")){
                    $(this).prop('checked',false);
                    $(this).parents(`.li`).removeClass("selected")
                }else{
                    $(this).prop('checked',true);
                    $(this).parents(`.li`).addClass("selected")
                }
                let count = 0;
                $('.patient-check .check-box').each(function (index , items) {
                    if($(items).is(":checked")){
                        count ++;
                    }
                })
                $("#selectPatientCount").text(count);
            });
            CUSTOM.EVENT.HTML.push(".patient-set-btn");
            $('.patient-set-btn').off(`click`).on(`click`, function(e){
                insertPatinetList();
            });


            // 상태 마우스 오버, 측정중/스탠바이 상태 변경
            CUSTOM.EVENT.HTML.push(".device-info-text");
            // $('.display-flex.device-info').off("mouseover").on('mouseover', function(e){
            //     // if (Number($(this).find(".device-info-text").attr(`data-responding-status`)) === SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY) {
            //     //     $(this).find(".device-info-text").text(`측정재시작`);
            //     // }
            //     // else {
            //     //     // $(this).find(".device-info-text").text(SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE[SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY]);
            //     // }
            // });
            // $('.display-flex.device-info').off("mouseout").on('mouseout', function(e){
            //     $(this).find(".device-info-text").text($(this).find(".device-info-text").attr(`data-responding-string`));
            // });
            if(Number($(".device-info-text").attr(`data-responding-status`)) === 5){
                $(".device-info-text").siblings(".device-info-cont").find(".img").addClass("standby").removeClass("on");
            }
            else{
                $(this).siblings(".device-info-cont").find(".img").removeClass("standby").addClass("on");
            }
            $('.hover-standby-btn, .hover-default-btn').off(`click`).on(`click`, function(e){
                let changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY;
                if (Number($(this).siblings(".device-info-text").attr(`data-responding-status`)) === SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY) {
                    $(this).siblings(".device-info-cont").find(".img").removeClass("standby").addClass("on");
                    changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END;
                }
                const response = SOCKET_MEASUREMENT_UTIL.RUN_UPDATE_RESPONSE(changeRespondingStatus, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${$(this).closest(`.card-cont-list`).attr(`data-measurement-code`)}`));
                if (response.result === true) {
                    selectSickBedListForNew(false, false);
                }
            });
        }
        else if(content === "register") {
            // emr 연동시 > 환자 정보 입력 오타를 줄이기 위해 환자 정보 처리 부분 read only 처리
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.EMR.HIS.PATIENT_INFO_READONLY === true) {
                $(`.select-box.birthday.year`).off("click");
                $(`.select-box.birthday.month`).off("click");
                $(`.select-box.birthday.date`).off("click");
            }

            // 리드 추가 삭제 관련
            CUSTOM.EVENT.HTML.push(".button-lead-add");
            $('.button-lead-add').off(`click`).on(`click`, function(e){
                if ($(`#mc200m-lead${$(this).attr(`data-lead-type`)}`).css(`display`) === "none") {
                    $(`#mc200m-lead${$(this).attr(`data-lead-type`)}`).show();
                    _changeShowButtonLeadAdd(Number($(this).attr(`data-lead-type`)), `hide`);
                }
            });
            CUSTOM.EVENT.HTML.push(".button-lead-delete");
            $('.button-lead-delete').off(`click`).on(`click`, function(e){
                if ($(this).siblings(`.MC200M`).find(`.check`).attr(`data-measurement-code`) !== undefined) {
                    let passingParameter = {
                        time: 3000,
                        // text: `장비를 먼저 제거 후 리드를 제거하세요`,
                        text: _language.PATIENT.MESSAGE.PATIENT_DEVICE_DELETED_FAIL,
                        loader: false,
                        icon: "error",
                        bg: "bgRed",
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
                else {
                    $(`#mc200m-lead${$(this).attr(`data-lead-type`)}`).hide();
                    _changeShowButtonLeadAdd(Number($(this).attr(`data-lead-type`)), `show`);
                }
            });
            CUSTOM.EVENT.HTML.push(".button-lead-add2");
            $('.button-lead-add2').off(`click`).on(`click`, function(e){
                // lead2 등록 여부 확인
                let inputCheckLead2 = false;
                $(`.select-box.MC200M.device-select-box`).each(function(index, item) {
                    if (Number($(item).attr(`data-lead-type`)) === 2) {
                        let isDeviceIdCheck = true;
                        if (initParams.hasOwnProperty("measurementCode") === true) {
                            if (_getDeviceId($(item)) === null) {
                                isDeviceIdCheck = false;
                            }
                        }
                        if ($(item).find(`.check`).attr(`data-serial-number`) !== undefined && $(item).find(`.check`).attr(`data-serial-number`).trim() !== `` && isDeviceIdCheck === true) {
                            inputCheckLead2 = true;
                        }
                    }
                });
                if (inputCheckLead2 === true) {
                    _createLead();
                }
                else {
                    // custom.etc.customToastForColor(`추가 Lead를 등록하기 위해서는 Lead2를 먼저 등록하셔야 합니다.`, `bgRed`);
                    custom.etc.customToastForColor(_language.PATIENT.MESSAGE.FIRST_ADDITIONAL_LEAD_TO_BASE_LEAD.replaceAll(`{{ECG}}`, _language.PATIENT.DEVICE.ECG), `bgRed`);
                }
            });

            $('.barcode-hidden-input').off("keydown").on('keydown', function(e){
                console.log("========barcode-hidden-input===========");
                if(e.keyCode === 13){
                    let deviceCheck =  deviceSerialCheck($(this).val());
                    if(deviceCheck.result === false){
                        let passingParameter = {
                            time : 3000,
                            text : deviceCheck.msg,
                            loader:false,
                            icon : "error",
                            bg : "bgRed",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    }
                    else{
                        let selectParams = {
                            wardCode : $("#wardSelectBox").children(".check").val(),
                            pageNumber : 1,
                            count : 1,
                            includeUseInfo :  true,
                            deviceType : deviceCheck.deviceType,
                            search : deviceCheck.serialNumber
                        };
                        let selectResult = DEVICE_UTIL.SELECT_DEVICE_PAGE(selectParams);
                        if(!selectResult.deviceRegisterList){
                            let passingParameter = {
                                time : 3000,
                                //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                                // text : `serial Number ${deviceCheck.serialNumber}장치가 등록되어있지 않습니다.`,
                                text : _language.PATIENT.MESSAGE.SERIAL_NUMBER_NOT_REGISTERED.replace(`{{DEVICE}}`, deviceCheck.serialNumber),
                                loader:false,
                                icon : "info"
                            }
                            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                        }
                        else{
                            let parentsObj = $(this).parents( ".device-set").children(".select-box");
                            parentsObj.children(".check").data("serialNumber",selectResult.deviceRegisterList[0].serialNumber
                            );
                            parentsObj.children(".check").data("deviceType",selectResult.deviceRegisterList[0].deviceType);
                            parentsObj.children(".check").data("macAddress",selectResult.deviceRegisterList[0].macAddress);
                            parentsObj.children(".check").data("deviceCode",selectResult.deviceRegisterList[0].deviceCode);
                            if(selectResult.deviceRegisterList[0].deviceType === 1){
                                parentsObj.children(".label").text(`MC200M serial No ${selectResult.deviceRegisterList[0].serialNumber}`);
                            }
                            else if(selectResult.deviceRegisterList[0].deviceType === 2){
                                parentsObj.children(".label").text(`MT100D serial No ${selectResult.deviceRegisterList[0].serialNumber}`);
                            }
                            else if(selectResult.deviceRegisterList[0].deviceType === 3){
                                parentsObj.children(".label").text(`MP100W serial No ${selectResult.deviceRegisterList[0].serialNumber}`);
                            }
                        }


                    }
                }
            });
            CUSTOM.EVENT.HTML.push(".barcode-btn");
            $('.barcode-btn').off(`click`).on(`click`, function(e){
                $(this).parent(".device-set").children(".barcode-hidden-input").focus();
                $(this).parent(".device-set").children(".barcode-hidden-input").val("");
                $(this).parent(".device-set").children(".barcode-hidden-input").addClass("selected");
            });
            _setDeviceSearchEvent();

            CUSTOM.EVENT.HTML.push(".patient-list .patient-select-btn");
            $('.patient-list .patient-select-btn').off(`click`).on(`click`, function(e){
                const formObj = $("#pateintRegisterInfo");
                const _birthday = {
                    original: $(this).parent(`.li`).attr(`data-birth-day`),
                    patternCheck: true,
                    alertMsg: null
                };
                formObj.find(`.patient-name`).val($(this).parent(`.li`).data("name"));
                formObj.find(`.mrn-code`).val($(this).parent(`.li`).data("mrnCode"));
                if ($(this).parent(`.li`).attr(`data-gender`) === `M`) {
                    $("#radioMan").prop("checked",true);
                }
                else if ($(this).parent(`.li`).attr(`data-gender`) === "F") {
                    $("#radioMale").prop("checked",true);
                }
                [_birthday.patternCheck, _birthday.alertMsg] = etc.validate.birthday(_birthday.original);
                console.log("_birthday.patternCheck ::::", _birthday.patternCheck );
                if (_birthday.patternCheck === false) {
                    $(`.select-box.birthday.year`).find(`.birth-info`).val(_birthday.original.substr(0, 4));
                    $(`.select-box.birthday.year`).find(`.label`).text(_birthday.original.substr(0, 4));
                    $(`.select-box.birthday.month`).find(`.birth-info`).val(_birthday.original.substr(5, 2));
                    $(`.select-box.birthday.month`).find(`.label`).text(_birthday.original.substr(5, 2));
                    $(`.select-box.birthday.date`).find(`.birth-info`).val(_birthday.original.substr(8, 2));
                    $(`.select-box.birthday.date`).find(`.label`).text(_birthday.original.substr(8, 2));
                }
            });
            CUSTOM.EVENT.HTML.push(".register-radio");
            $('.register-radio').off("change").on('change', function(e){
                if ($(this).children("input[type=radio]").attr("id") === "reRegister") {
                    $("#reRegisterSearch").removeClass("disabled");
                    $("#reRegisterSearch").children(".search-input-enter").attr("disabled",false);
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                        $(`.re-register`).focus();
                    }
                }
                else {
                    $("#reRegisterSearch").addClass("disabled");
                    $("#reRegisterSearch").children(".search-input-enter").attr("disabled",true);
                }
            });
            // CUSTOM.EVENT.HTML.push(".device-set .select-box");
            // $(".device-set .select-box").off(`click`).on(`click`, function(e){
            //     etc.stopBubbling(e);
            //     if($(this).hasClass("selected")){
            //         $(".device-set .select-box").each(function (index , items) {
            //             $(items).removeClass("selected");
            //             $(items).children(".option-list").hide();
            //         })
            //     }else{
            //         let params = {
            //             deviceType : $(this).data("type"),
            //             deviceName : $(this).data("name"),
            //             deviceLeadType: $(this).attr(`data-lead-type`),
            //             wardCode : $("#wardSelectBox").children(".check").val(),
            //             pageNumber : 1,
            //             count : 9999,
            //             includeUseInfo :  true,
            //         };
            //         $(this).children(".option-list").html("");
            //         $(this).children(".option-list").html(SELECT_UTIL.SET_DEVICE_SELECT_BOX($(this).data("type"),params));
            //         $(".device-set .select-box").each(function (index , items) {
            //             $(items).removeClass("selected");
            //             $(items).children(".option-list").hide();
            //         })
            //         $(this).addClass("selected");
            //         $(this).children(".option-list").css("top",-3);
            //         $(this).children(".option-list").width($(this).width());
            //         $(this).children(".option-list").show();
            //     }
            //     setAddEvent("register");
            // });
            CUSTOM.EVENT.HTML.push(".check");
            $(".check").off("keyup").keyup(function (e) {
                if($(this).hasClass("isInvalid")){
                    if($(this).val() != "" && $(this).val() != null){
                        let alertView = $("."+$(this).data("warning"));
                        $(this).removeClass("isInvalid");
                        $(alertView).children(".invalidFeedback").remove();
                        $(this).prev(".p.check-p").removeClass("check-p");
                    }
                }
                else{
                    if($(this).val() !== "" && $(this).val() !== null){
                        $(this).prev(".p.check-p").removeClass("check-p");
                    }
                    else {
                        $(this).prev(".p").addClass("check-p");
                    }
                }
            });

            // if($('.patient-name').val() !== ""){
            //     $('.patient-name').prev(".p.check-p").removeClass("check-p")
            // }
            //
            // if($('.mrn-code').val() !== ""){
            //     $('.mrn-code').prev(".p.check-p").removeClass("check-p")
            // }
            //
            // if($(".select-box.birthday.year .birth-info").val() !== "" && $(".select-box.birthday.month .birth-info").val() !== "" && $(".select-box.birthday.date .birth-info").val()!== ""){
            //     $(".select-box.birthday.year").prev(".p.check-p").removeClass("check-p");
            // }
            //
            // $(".select-box.birthday .option-item").on(`click`, function(){
            //     if($(".birth-info[name='patientBirthYear']").val() !== "" && $(".birth-info[name='patientBirthMonth']") !== "" && $(".birth-info[name='patientBirthDate']").val() !== ""){
            //         $(".select-box.birthday.year").prev(".p.check-p").removeClass("check-p");
            //     }
            // })

            // let defaultPatientMrnCode = $(".mrn-code").val();
            CUSTOM.EVENT.HTML.push(".complete-btn");
            $('.complete-btn').off(`click`).on(`click`, function(e){
                let defaultPatientMrnCode = null;
                if (measurementInfo !== null) {
                    defaultPatientMrnCode = measurementInfo.patientCode;
                }
                const _mrnDuplicateForCustomAlert = function() {
                    let modalId = "customAlertForMRNDuplicate";
                    const okBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                        etc.move("/patient/index");
                    }

                    let initParameter = {
                        // msg: `<p class="customAlertText">현재 측정중인 환자의 MRN입니다.<br>확인 후 다시 시도해 주세요.</p>`,
                        msg: _language.PATIENT.MESSAGE.MRN_ALREADY,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel" style="width: 290px;"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png">
<span class="span">${_language.PATIENT.BUTTON.NO_MOVE}</span></button>`,
                                isUse: true,
                                callback :[{ name : cancelBtnCallback , params : [modalId]}]
                            },
                            ok : {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 80px;">
<img class="img" src="/assets/images/theme/thync/icon/check-blue.png">
<span class="span">${_language.BASE.BUTTON.OK2}</span></button>`,
                                callback :[{ name : okBtnCallback , params : [modalId]}]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
                const _deviceCheckForMC200M = function() {
                    // 심전도 장비 체크
                    // 1, 3은 2를 선택해야지만, 등록할 수 있게 체크 한다.
                    let existLeadTwo = false;
                    let existLeadEtc = false;
                    let duplicateMc200m = false;
                    let _d = {};
                    $(".device-set .select-box").each(function (index , items) {
                        let selectObj = $(items).children(".check");
                        if((selectObj.attr("data-device-type") !== null && selectObj.attr("data-device-type") !== undefined) || (selectObj.attr("data-serial-number") !== null &&  selectObj.attr("data-serial-number") !== undefined)|| (selectObj.attr("data-mac-address") !== null &&  selectObj.attr("data-mac-address") !== undefined)){
                            if (CUSTOM.DEVICE.TYPE.CODE.ECG === Number(selectObj.attr("data-device-type"))) {
                                if (selectObj.attr("data-serial-number") !== undefined) {
                                    if (_d.hasOwnProperty(selectObj.attr("data-serial-number")) === true) {
                                        duplicateMc200m = true;
                                    }
                                    _d[selectObj.attr("data-serial-number")] = selectObj.attr("data-serial-number");
                                    if (Number(selectObj.attr(`data-lead-type`)) === 2) {
                                        existLeadTwo = true;
                                    }
                                    else {
                                        existLeadEtc = true;
                                    }
                                }
                            }
                            let deviceInfoParam = {
                                deviceType: selectObj.attr("data-device-type"),
                                serialNumber: selectObj.attr("data-serial-number"),
                                macAddress: selectObj.attr("data-mac-address"),
                                lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null,
                                sickBedCode: null,
                                sickRoomCode: null,
                                // 이하 혈압계에서만 필요한 항목
                                autoMode: 0,
                                autoTimeValue: 0,
                                autoTimeValueEtc: 0,
                                autoTimeValueType: 0
                            }
                            if (Number(selectObj.attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                                deviceInfoParam.autoMode = 1; // 무조건 자동
                                deviceInfoParam.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                deviceInfoParam.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                deviceInfoParam.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                            }
                            if (Number(selectObj.attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                                deviceInfoParam.autoMode = Number($(`.term-search-btn-auto-mode`).val());
                                deviceInfoParam.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                deviceInfoParam.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                deviceInfoParam.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                            }
                            deviceInfoList.push(deviceInfoParam);
                        }
                    });
                    const passingParameter = {
                        time: 3000,
                        // text: `같은 심전도를 중복해서 등록할 수 없습니다`,
                        text: _language.PATIENT.MESSAGE.CANNOT_SAME_REGISTER,
                        loader: false,
                        bg: "bgRed",
                    }
                    if (duplicateMc200m === true) {
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                        return false;
                    }
                    if (existLeadTwo === false && existLeadEtc === true) {
                        // passingParameter.text = `심전도 Lead II 를 등록하셔야 Lead I, III 을 등록 가능합니다.`;
                        passingParameter.text = _language.PATIENT.MESSAGE.FIRST_RESISTER_LEAD2;
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                        return false;
                    }
                }
                let selectCheck = selectInfoCheck();
                if(!selectCheck){
                    return false;
                }
                let deviceInfoList =[];
                let formData = etc.formParser("pateintRegisterInfo");
                let radioInfo = {
                    "genderText" : "-" ,
                    "paced" : 0,
                    "dnr" : 0,
                    "ageGroupType" : 0,
                    "age" : "",
                    "birthday" :"",
                    'fallUseInfo': 0
                }
                // 소아구분이 명확하지 않아, 장비기준으로 10kg 미만 영아로 변경, 사용자가 선택하게끔 ui 복원
                // 25.06.02 마산 서울아동병원 적용 위해
                // radioInfo.ageGroupType = parseInt($(".patient-age-radio[type=radio]:checked").val());
                radioInfo.ageGroupType = $(`#radioPediatric`).is(`:checked`) === true ? parseInt($(`#radioPediatric`).val()) : 0;
                if($(".patient-sex-radio:checked").val() === 1){
                    radioInfo.genderText = "M";
                }
                else{
                    radioInfo.genderText = "F";
                }
                if($("#checkDnr").is(":checked")){
                    radioInfo.dnr = 1;
                }
                if($("#checkPaced").is(":checked")){
                    radioInfo.paced = 1;
                }

                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.FIELD_RULES.REQUIRED.indexOf(`birthday`) !== -1) {
                    if(formData.patientBirthYear === null || formData.patientBirthMonth === null || formData.patientBirthDate === null){
                        radioInfo.birthday = null;
                        radioInfo.age = 0;
                    }
                    else{
                        radioInfo.birthday = formData.patientBirthYear  +"-"+formData.patientBirthMonth +"-"+formData.patientBirthDate;
                        radioInfo.age = MEASUREMENT_UTIL.GET_AGE(formData.patientBirthYear,formData.patientBirthMonth,formData.patientBirthDate);
                    }
                    if (radioInfo.birthday === null) {
                        // custom.etc.customToastForError(`생년월일을 정확히 입력하세요!`);
                        custom.etc.customToastForError(_language.PATIENT.MESSAGE.CORRECT_BIRTH);
                        return;
                    }
                }
                else {
                    radioInfo.birthday = null;
                    radioInfo.age = 0;
                }
                // radioInfo.ageGroupType = _getAgeGroupType(radioInfo.birthday);
                if($("#radioFallBed1").is(":checked")){
                    radioInfo.fallUseInfo = 1;
                }
                if(measurementInfo){
                    // 환자 코드가 변경됐을 경우 먼저 검사한다.
                    // 장비 정보를 업데이트 후 변경이 안되면 문제가 생긴다.
                    if (defaultPatientMrnCode !== formData.patientMrnCode) {
                        if (_existMeasurementForPatientCode(formData.patientMrnCode) === true) {
                            _mrnDuplicateForCustomAlert();
                            return;
                        }
                    }

                    console.log("==========등록된 환자 수정!");
                    let updateParams = {
                        "wardCode": $("#wardSelectBox").children(".check").val(),
                        "sickRoomCode":$("#sickRoomSelectBox").children(".check").val(),

                        "sickBedCode": $("#sickBedSelectBox").children(".check").val(),
                        "patientCode": formData.patientMrnCode,
                        "name": formData.patientName,
                        'gender': $(".patient-sex-radio:checked").val(),

                        "age": radioInfo.age,
                        "birthday": radioInfo.birthday ,
                        "startDateTime": measurementInfo.startDateTime,
                        "measurementType" : measurementInfo.measurementType,

                        "measurementStatus": measurementInfo.measurementStatus,
                        "patientStatus": measurementInfo.patientStatus,
                        "patientPaced" : radioInfo.paced,
                        "dnr" : radioInfo.dnr,
                        "ageGroupType" : radioInfo.ageGroupType,

                        "measurementCode" : measurementInfo.measurementCode,
                        "duration" : (initParams.hasOwnProperty(`duration`) === true && String.isNullOrWhitespace(initParams.duration) === false) ? Number(initParams.duration) : measurementInfo.duration,
                        "apiRoute" : measurementInfo.apiRoute,
                        "etc" : $(".etc-info").find(".text-area").val(),
                        'fallUseInfo': radioInfo.fallUseInfo,
                        'sendInterval': Number($(".emr-info").find(".send-emr-interval-info").val())
                    }
                    $(".device-set").each(function() {
                        let selectObj = $(this).children(".select-box");
                        let deviceInfoId = _getDeviceId(selectObj);
                        let passingParams;
                        if (selectObj.children(".check").attr("data-serial-number") !== undefined) {
                            if (deviceInfoId === null) {
                                const _d = {
                                    deviceType: selectObj.children(".check").attr("data-device-type"),
                                    deviceCode: selectObj.children(".check").attr("data-device-code"),
                                    serialNumber:  selectObj.children(".check").attr("data-serial-number"),
                                    macAddress: selectObj.children(".check").attr("data-mac-address"),
                                    lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null,
                                    sickBedCode: null,
                                    sickRoomCode: null,
                                    // 이하 혈압계에서만 필요한 항목
                                    autoMode: 0,
                                    autoTimeValue: 0,
                                    autoTimeValueEtc: 0,
                                    autoTimeValueType: 0
                                }
                                if ($(this).find(".checkbox-thumbtack").length > 0 && $(this).find(".checkbox-thumbtack").is(`:checked`) === true) {
                                    _d.sickBedCode = $(`#sickBedSelectBox`).children(".check").val();
                                    _d.sickRoomCode = $(`#sickRoomSelectBox`).children(".check").val();
                                }
                                if (Number(selectObj.children(".check").attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                                    _d.autoMode = 1; // 무조건 자동
                                    _d.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                    _d.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                    _d.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                                }
                                if (Number(selectObj.children(".check").attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                                    _d.autoMode = Number($(`.term-search-btn-auto-mode`).val());
                                    _d.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                    _d.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                    _d.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                                }
                                passingParams = {
                                    measurementCode: measurementInfo.measurementCode,
                                    deviceInfoList: [_d],
                                }
                                if (selectObj.children(".check").attr("data-serial-number") !== undefined) {
                                    let result =  MEASUREMENT_UTIL.INSERT_DEVICE_INFO(passingParams);
                                    // if (result.result === true) {
                                    //     setMeasurementInfo(measurementInfo.measurementCode);
                                    // }
                                }
                            }
                            else {
                                passingParams = {
                                    measurementCode : measurementInfo.measurementCode,
                                    deviceInfoId : deviceInfoId,
                                    deviceType : selectObj.children(".check").attr("data-device-type"),
                                    deviceCode : selectObj.children(".check").attr("data-device-code") === "" ? null : selectObj.children(".check").attr("data-device-code"),
                                    serialNumber :  selectObj.children(".check").attr("data-serial-number"),
                                    macAddress : selectObj.children(".check").attr("data-mac-address"),
                                    lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null,
                                    sickBedCode: null,
                                    sickRoomCode: null,
                                    // 이하 혈압계에서만 필요한 항목
                                    autoMode: 0,
                                    autoTimeValue: 0,
                                    autoTimeValueEtc: 0,
                                    autoTimeValueType: 0
                                }
                                if (selectObj.attr("data-lead-type") !== "") {
                                    passingParams.measurementCode = selectObj.children(".check").attr("data-measurement-code");
                                }
                                if ($(this).find(".checkbox-thumbtack").length > 0 && $(this).find(".checkbox-thumbtack").is(`:checked`) === true) {
                                    passingParams.sickBedCode = $(`#sickBedSelectBox`).children(".check").val();
                                    passingParams.sickRoomCode = $(`#sickRoomSelectBox`).children(".check").val();
                                }
                                if (Number(selectObj.children(".check").attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                                    passingParams.autoMode = 1; // 무조건 자동
                                    passingParams.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                    passingParams.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                    passingParams.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                                }
                                if (Number(selectObj.children(".check").attr("data-device-type")) === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                                    passingParams.autoMode = Number($(`.term-search-btn-auto-mode`).val());
                                    passingParams.autoTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                                    passingParams.autoTimeValueEtc = Number($(`.term-search-btn-auto-time-value-etc`).val());
                                    passingParams.autoTimeValueType = Number($(`.term-search-btn-auto-time-value-etc-type`).val());
                                }
                                let result =  MEASUREMENT_UTIL.UPDATE_DEVICE_INFO(passingParams);
                                // if (result.result === true) {
                                //     setMeasurementInfo(measurementInfo.measurementCode);
                                // }
                            }
                        }
                    })
                    setMeasurementInfo(measurementInfo.measurementCode);
                    updateMeasurementInfo(updateParams);
                    etc.moveBack(1, `/patient/index`);

                    // if(result.measurementInfoSimpleList === null){
                    //     updateMeasurementInfo(updateParams);
                    //     etc.moveBack(1, `/patient/index`);
                    // } else {
                    //     if(defaultPatientMrnCode !== $(".mrn-code").val()){
                    //         let passingParameter = {
                    //             time : 3000,
                    //             text : `MRN이 중복됩니다. 변경해주세요.`,
                    //             loader:false,
                    //             bg : "bgRed",
                    //         }
                    //         Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    //     }
                    // }
                }
                else {
                    console.log("============신규 등록!!");
                    if (_deviceCheckForMC200M() === false) {
                        return false;
                    }
                    if(CONST.UTIL.customFormCheck("#pateintRegisterInfo")){
                        let params = {
                            "requestUserCode": GBL.ACCOUNT.INFO.userCode,
                            "organizationCode": GBL.ACCOUNT.INFO.organizationCode,
                            "wardCode": $("#wardSelectBox").children(".check").val(),
                            "sickRoomCode":$("#sickRoomSelectBox").children(".check").val(),

                            "sickBedCode": $("#sickBedSelectBox").children(".check").val(),
                            "patientCode": formData.patientMrnCode,
                            "name": formData.patientName,
                            'gender': $(".patient-sex-radio:checked").val(),

                            // "age": MEASUREMENT_UTIL.GET_AGE(formData.patientBirthYear,formData.patientBirthMonth,formData.patientBirthDate),
                            // "birthday": formData.patientBirthYear  +"-"+formData.patientBirthMonth +"-"+formData.patientBirthDate ,
                            "birthday": radioInfo.birthday,
                            "age": radioInfo.age,
                            "startDateTime": DATE_UTIL.TO_DATE("yyyy-MM-dd HH:mm:ss"),
                            "deviceInfoList": deviceInfoList,
                            "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,

                            "measurementStatus": CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,
                            "patientStatus": CONST.PATIENT.STATUS.TYPE.CODE.READY,
                            "patientPaced" : radioInfo.paced,
                            "dnr" : radioInfo.dnr,
                            "ageGroupType" : radioInfo.ageGroupType,

                            "duration" : (initParams.hasOwnProperty(`duration`) === true && String.isNullOrWhitespace(initParams.duration) === false) ? Number(initParams.duration) : MEASUREMENT_CONST.DURATION,
                            "etc" : $(".etc-info").find(".text-area").val(),
                            "infoText" : `${$("#sickRoomSelectBox").children(".label").text()} bed ${$("#sickBedSelectBox").children(".label").text()},${formData.patientName} (${radioInfo.genderText},${MEASUREMENT_UTIL.GET_AGE(formData.patientBirthYear,formData.patientBirthMonth,formData.patientBirthDate)})님`,
                            'fallUseInfo': radioInfo.fallUseInfo,
                            'sendInterval': Number($(".emr-info").find(".send-emr-interval-info").val())
                        }
                        if(formData.patientBirthYear === null || formData.patientBirthMonth === null || formData.patientBirthDate === null){
                            params.birthday = null;
                            params.age = 0;
                        }

                        // const passingParamss = {
                        //     measurementType : params.measurementType,
                        //     search: params.patientCode,
                        // }
                        // let result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParamss);

                        if (_existMeasurementForPatientCode(formData.patientMrnCode) === true) {
                            _mrnDuplicateForCustomAlert();
                            return;
                            // custom.etc.customToastForError(`MRN이 중복됩니다. 변경해주세요.`);
                            // return;
                        }
                        $(".device-set").each(function() {
                            let selectObj = $(this).children(".select-box");
                            let passingParams;
                            if (selectObj.children(".check").attr("data-serial-number") !== undefined) {
                                passingParams = {
                                    deviceType : selectObj.children(".check").attr("data-device-type"),
                                    deviceCode : selectObj.children(".check").attr("data-device-code") === "" ? null : selectObj.children(".check").attr("data-device-code"),
                                    serialNumber :  selectObj.children(".check").attr("data-serial-number"),
                                    macAddress : selectObj.children(".check").attr("data-mac-address"),
                                    sickBedCode: null,
                                    sickRoomCode: null
                                }
                                if ($(this).find(".checkbox-thumbtack").length > 0 && $(this).find(".checkbox-thumbtack").is(`:checked`) === true) {
                                    passingParams.sickBedCode = $(`#sickBedSelectBox`).children(".check").val();
                                    passingParams.sickRoomCode = $(`#sickRoomSelectBox`).children(".check").val();
                                }
                                let result =  MEASUREMENT_UTIL.UPDATE_DEVICE_INFO_FOR_SELF(passingParams);
                            }
                        })
                        measurementAdd(params);
                        // etc.moveBack(1, `/patient/index`);
                        // if(result.measurementInfoSimpleList === null){
                        //     measurementAdd(params);
                        // } else {
                        //     let passingParameter = {
                        //         time : 3000,
                        //         text : `MRN이 중복됩니다. 변경해주세요.`,
                        //         loader:false,
                        //         bg : "bgRed",
                        //     }
                        //     Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                        // }
                    }
                }
            });
            CUSTOM.EVENT.HTML.push(".header-detail-register .cancel-btn");
            $(".header-detail-register .cancel-btn").off(`click`).click(function (e) {
                let modalId = "customAlert";
                const okBtnCallback = function (param) {
                    modal.globalClose(param);
                    etc.move("/patient/index");
                }
                const cancelBtnCallback = function (param) {
                    modal.globalClose(param);
                }
                let initParameter = {
                    // msg: `<p class="customAlertText">입력된 내용을 저장하지 않고 페이지를 이동 하시겠습니까?<br>입력된 내용이 모두 취소됩니다.</p>`,
                    msg: _language.PATIENT.MESSAGE.NOT_SAVE_MOVE,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel customAlertButtonForCancelFull patient-register confirm-cancel"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
            <span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                            isUse: true,
                            callback :[{ name : cancelBtnCallback , params : [modalId]}]
                        },
                        ok : {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForOk patient-register confirm-ok">
<img class="img" src="/assets/images/theme/thync/icon/check-blue.png">
<span class="span">${_language.PATIENT.BUTTON.YES_MOVE}</span></button>`,
                            callback :[{ name : okBtnCallback , params : [modalId]}]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
            });
            CUSTOM.EVENT.HTML.push(".header-detail-register .measuring-end-btn");
            $(".header-detail-register .measuring-end-btn").off(`click`).click(function (e) {
                if(measurementInfo !== null){
                    // let alertMsg = `${measurementInfo.name} (${measurementInfo.gender},${measurementInfo.age})님의 측정을 종료하시겠습니까?\n<br>${measurementInfo.sickRoom} ${measurementInfo.sickBed}병실, ${measurementInfo.name} (${measurementInfo.gender},${measurementInfo.age})님의 모든 정보가 삭제됩니다.`;
                    let alertMsg = _language.PATIENT.MESSAGE.NOT_SAVE_MOVE.replace(`{{PATIENT_NAME}}`, `${measurementInfo.name} (${measurementInfo.gender},${measurementInfo.age})`);
                    alertMsg = alertMsg.replace(`{{PATIENT_ROOM_INFO}}`, `${measurementInfo.sickRoom} ${measurementInfo.sickBed}`);
                    alertMsg = alertMsg.replace(`{{PATIENT_NAME2}}`, `${measurementInfo.name} (${measurementInfo.gender},${measurementInfo.age})`);
                    let passingParam = {
                        measurementCode : measurementInfo.measurementCode,
                        measurementStatus : measurementInfo.measurementStatus,
                        msg : alertMsg,
                        apiRoute : measurementInfo.apiRoute,
                        patientInfo : `${measurementInfo.name} (${measurementInfo.gender},${measurementInfo.age})`
                    }
                    measurementEnd(passingParam);
                }
            });
            // CUSTOM.EVENT.HTML.push(".mod-btn-list .device-mod-btn");
            // $(".mod-btn-list .device-mod-btn").off(`click`).click(function (e) {
            //     etc.stopBubbling(e);
            //     if(measurementInfo !== null){
            //         let selectObj = $(this).parents(".device-set").children(".select-box");
            //         let deviceInfoId = _getDeviceId(selectObj);
            //         // if(measurementInfo.deviceInfoList){
            //         //     for(let i = 0 ; i < measurementInfo.deviceInfoList.length; i++){
            //         //         if(measurementInfo.deviceInfoList[i].deviceType === selectObj.children(".check").data("deviceType")){
            //         //             if (measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
            //         //                 if (measurementInfo.deviceInfoList[i].lead === Number(selectObj.children(".check").attr(`data-lead-type`))) {
            //         //                     deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
            //         //                 }
            //         //             }
            //         //             else {
            //         //                 deviceInfoId = measurementInfo.deviceInfoList[i].deviceInfoId;
            //         //             }
            //         //         }
            //         //     }
            //         // }
            //         /** 장치를 신규로 등록
            //          * */
            //         if(deviceInfoId === null){
            //             let passingParams = {
            //                 measurementCode: measurementInfo.measurementCode,
            //                 deviceInfoList: [{
            //                     deviceType: selectObj.children(".check").attr("data-device-type"),
            //                     deviceCode: selectObj.children(".check").attr("data-device-code"),
            //                     serialNumber:  selectObj.children(".check").attr("data-serial-number"),
            //                     macAddress: selectObj.children(".check").attr("data-mac-address"),
            //                     lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null
            //                 }],
            //             }
            //             let passingParameter = {
            //                 time: 3000,
            //                 //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
            //                 text: `장치가 변경 되었습니다.`,
            //                 loader: false,
            //                 bg: "bgBlue",
            //             }
            //             if (selectObj.children(".check").attr("data-serial-number") !== undefined) {
            //                 let result =  MEASUREMENT_UTIL.INSERT_DEVICE_INFO(passingParams);
            //                 if (result.result === true) {
            //                     console.log(result)
            //                     setMeasurementInfo(measurementInfo.measurementCode);
            //                 }
            //                 else {
            //                     passingParameter.text = `장치 변경에 실패하였습니다.`;
            //                     passingParameter.bg = `bgRed`;
            //                 }
            //             }
            //             else {
            //                 passingParameter.text = `장치를 선택해주세요.`;
            //                 passingParameter.bg = `bgRed`;
            //             }
            //             Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //         }
            //         else {
            //             /** 장치를 변경
            //              * */
            //             let passingParams = {
            //                 measurementCode : measurementInfo.measurementCode,
            //                 deviceInfoId : deviceInfoId,
            //                 deviceType : selectObj.children(".check").attr("data-device-type"),
            //                 deviceCode : selectObj.children(".check").attr("data-device-code"),
            //                 serialNumber :  selectObj.children(".check").attr("data-serial-number"),
            //                 macAddress : selectObj.children(".check").attr("data-mac-address"),
            //                 lead: selectObj.attr("data-lead-type") !== "" ? Number(selectObj.attr("data-lead-type")) : null
            //             }
            //             if (selectObj.attr("data-lead-type") !== "") {
            //                 passingParams.measurementCode = selectObj.children(".check").attr("data-measurement-code");
            //             }
            //             let result =  MEASUREMENT_UTIL.UPDATE_DEVICE_INFO(passingParams);
            //             if(result.result === true){
            //                 let passingParameter = {
            //                     time : 3000,
            //                     text : `${measurementInfo.name}님의 장치가 변경 되었습니다.`,
            //                     loader:false,
            //                     bg : "bgRed",
            //                 }
            //                 Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //             }else{
            //                 let passingParameter = {
            //                     time : 3000,
            //                     text : `${measurementInfo.name}님의 장치 변경에 실패하였습니다.`,
            //                     loader:false,
            //                     bg : "bgRed",
            //                 }
            //                 Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //             }
            //         }
            //     }
            //     setMeasurementInfo(measurementInfo.measurementCode);
            // });
            _setDeviceModifyEvent();
            // CUSTOM.EVENT.HTML.push(".mod-btn-list .device-del-btn");
            // $(".mod-btn-list .device-del-btn").off(`click`).click(function (e) {
            //     etc.stopBubbling(e);
            //     if(measurementInfo !== null){
            //         let choiceLeadType = null;
            //         let selectObj = $(this).parents(".device-set").children(".select-box")
            //         let deviceInfoIdList = [_getDeviceId(selectObj)];
            //         // for(let i = 0 ; i < measurementInfo.deviceInfoList.length; i++){
            //         //     if(measurementInfo.deviceInfoList[i].deviceType === selectObj.children(".check").data("deviceType")){
            //         //         deviceInfoIdList = [measurementInfo.deviceInfoList[i].deviceInfoId];
            //         //     }
            //         // }
            //         let passingParams = {
            //             measurementCode : measurementInfo.measurementCode,
            //             deviceInfoIdList : deviceInfoIdList,
            //         }
            //         if (selectObj.attr("data-lead-type") !== "" && selectObj.attr("data-lead-type") !== undefined) {
            //             choiceLeadType = Number(selectObj.attr("data-lead-type"));
            //             passingParams.measurementCode = selectObj.children(".check").attr("data-measurement-code");
            //         }
            //         if (_isExistLead() === true && choiceLeadType === 2) {
            //             custom.etc.customToastForError(`하위 리드 심전도를 먼저 삭제하셔야, 기본 심전도를 삭제 가능합니다.`);
            //             return false;
            //         }
            //
            //         let result =  MEASUREMENT_UTIL.DELETE_DEVICE_INFO(passingParams);
            //         if(result.result === true){
            //             let passingParameter = {
            //                 time : 3000,
            //                 text : `${measurementInfo.name}님의 장치가 삭제 되었습니다.`,
            //                 loader:false,
            //                 bg : "bgBlue",
            //             }
            //             Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //             _initDeviceInfoAttr(selectObj);
            //         }
            //         else {
            //             let passingParameter = {
            //                 time : 3000,
            //                 text : `${measurementInfo.name}님의 장치 삭제에 실패하였습니다.`,
            //                 loader:false,
            //                 bg : "bgRed",
            //             }
            //             Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            //         }
            //     }else{
            //
            //     }
            //     setMeasurementInfo(measurementInfo.measurementCode);
            // });
            _setDeviceDeleteEvent();

            CUSTOM.EVENT.HTML.push(".patient-add .device-info .update-responding-status");
            $(".patient-add .device-info .update-responding-status").off(`click`).click(function (e) {
                if(measurementInfo !== null){
                    let changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY;
                    let modeString = `Stand by`;
                    if (Number($(this).attr(`data-responding-status`)) === SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY) {
                        changeRespondingStatus = SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.END;
                        // modeString = `측정중`;
                        modeString = _language.PATIENT.MEASUREMENT_STATUS.RECODING_START;
                    }

                    let passingParams = {
                        measurementCode : measurementInfo.measurementCode,
                        respondingStatus : changeRespondingStatus,
                        apiRoute : measurementInfo.apiRoute
                    }
                    let result = MEASUREMENT_UTIL.UPDATE_MEASUREMENT_RESPONSE_STATUS(passingParams);
                    if(result.result === true){
                        let _msg = _language.PATIENT.MESSAGE.MEASUREMENT_CHANGE_STATUS.replace(`{{PATIENT_NAME}}`, measurementInfo.name);
                        _msg = _msg.replace(`{{STATUS}}`, modeString);
                        let passingParameter = {
                            time : 3000,
                            // text : `${measurementInfo.name}님이 ${modeString} 모드로 전환되었습니다.`,
                            text : _msg,
                            loader:false,
                            bg : "bgGray",
                        }
                        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                        measurementInfo.respondingStatus = changeRespondingStatus;
                        _setRespondButtonDisplay(measurementInfo);
                    }
                }

            });

            CUSTOM.EVENT.HTML.push(".term-search-btn");
            $('.term-search-btn').off(`click`).on(`click`, function(e) {
                let _after = function(templateValue) {
                    let _disabled = function(disabled = true) {
                        let backgroundcolor = `var(--disabled)`;
                        let fontcolor = `var(--default)`;
                        let _disabled = true;
                        if (disabled === false) {
                            backgroundcolor = `var(--white)`;
                            fontcolor = `var(--select)`;
                            _disabled = false;
                        }
                        else {
                            $(`input[name='termTimeValueEtc']`).val(null);
                            $(`.select-term-value-type-box`).children(`.label`).text(_language.BASE.WORD.MIN);
                            $(`.select-term-value-type-box`).children(".check").val(0);
                        }
                        $(`input[name='termTimeValueEtc']`).css({'background-color': `${backgroundcolor}`}).prop(`disabled`, _disabled);
                        $(`.select-term-value-type-box`).find(`button`).prop(`disabled`, _disabled).css({'color': fontcolor});
                        $(`.select-term-value-type-box`).css({'background-color': backgroundcolor});
                    }
                    SELECT_ETC_BOX_UTIL._MAKE_SELECT_BOX(_selectedInfo, {
                        'parent': `.term-time-value-etc-type`,
                        'box': `.select-term-value-type-box`,
                        'option-list': `.option-list`,
                        'option-item': `.option-item`,
                        'label': `.label`,
                        'selected-class': `selected`,
                    }, {
                        'width': `width: 130px;`,
                        'height': `height: 32px;`,
                        'margin-left': `margin-left: 10px;`,
                    }, null, templateValue.auto.termTimeValueEtcType);
                    if ($(`#radioTermTimeValueEtc`).is(":checked") === false) {
                        _disabled();
                    }
                    CUSTOM.EVENT.HTML.push("input[name='termTimeValue']");
                    $(`input[name='termTimeValue']`).off(`change`).on(`change`, function(e) {
                        if ($(this).val() === `etc`) {
                            _disabled(false);
                        }
                        else {
                            _disabled();
                        }
                    });

                    CUSTOM.EVENT.HTML.push(".blood-pressure-term-choice-modal .section .view .button-list .cancel-btn");
                    $(".blood-pressure-term-choice-modal .section .view .button-list .cancel-btn").off(`click`).on("click", function (e) {
                        etc.stopBubbling(e);
                        modal.globalClose(`bloodPressureTermChoiceModal`);
                    });
                    CUSTOM.EVENT.HTML.push(".blood-pressure-term-choice-modal .blood-pressure-term-choice-header .modal-close-btn");
                    $(".blood-pressure-term-choice-modal .blood-pressure-term-choice-header .modal-close-btn").off(`click`).on("click", function (e) {
                        etc.stopBubbling(e);
                        modal.globalClose(`bloodPressureTermChoiceModal`);
                    });
                    CUSTOM.EVENT.HTML.push(".blood-pressure-term-choice-modal .section .view .button-list .complete-btn");
                    $(".blood-pressure-term-choice-modal .section .view .button-list .complete-btn").off(`click`).on("click", function (e) {
                        if ($(`input[name='termTimeValue']:checked`).val() !== `etc`) {
                            $(`.term-search-btn-auto-mode`).val(1);
                            $(`.term-search-btn-auto-time-value-etc`).val(0);
                            $(`.term-search-btn-auto-time-value-etc-type`).val(0); // 상관없지만, 기본값으로 그냥 세팅
                            $(`.term-search-btn-auto-time-value`).val($(`input[name='termTimeValue']:checked`).val());
                            $(`.term-search-btn`).text(`${Number($(`input[name='termTimeValue']:checked`).val()) <= 30 ? $(`input[name='termTimeValue']:checked`).val() : Number($(`input[name='termTimeValue']:checked`).val()) / 60}${Number($(`input[name='termTimeValue']:checked`).val()) > 30 ? _language.BASE.WORD.HOUR : _language.BASE.WORD.MIN}`);
                        }
                        else {
                            if ($(`input[name='termTimeValueEtc']`).val() === null || $(`input[name='termTimeValueEtc']`).val() === 0 || $(`input[name='etcTermTimeValue']`).val() === "" || String.isNullOrWhitespace($(`input[name='termTimeValueEtc']`).val()) === true) {
                                custom.etc.customToastForError(`정확한 주기를 입력하세요!`);
                                return;
                            }
                            $(`.term-search-btn-auto-mode`).val(0);
                            $(`.term-search-btn-auto-time-value-etc`).val(1);
                            $(`.term-search-btn-auto-time-value`).val($(`input[name='termTimeValueEtc']`).val());
                            if (Number($(`.select-term-value-type-box`).children(".check").val()) === 1) {
                                $(`.term-search-btn-auto-time-value`).val(Number($(`.term-search-btn-auto-time-value`).val()) * 60);
                            }
                            $(`.term-search-btn-auto-time-value-etc-type`).val($(`.select-term-value-type-box`).children(".check").val());

                            if (Number($(`.term-search-btn-auto-time-value`).val()) > 0) {
                                $(`.term-search-btn`).text(`${$(`input[name='termTimeValueEtc']`).val()}${Number($('.select-term-value-type-box').children(".check").val()) === 1 ? _language.BASE.WORD.HOUR : _language.BASE.WORD.MIN}`);
                            }
                            else {
                                $(`.term-search-btn`).text(`${_language.PATIENT.WORD.MANUAL}`);
                            }
                        }
                        modal.globalClose(`bloodPressureTermChoiceModal`);
                    });
                    CUSTOM.EVENT.HTML.push("input[name='etcTermTimeValue']");
                    $(`input[name='etcTermTimeValue']`).on("input",function(e){
                        e.preventDefault();
                        let inputValue = $(this).val();
                        const regex = /[^0-9]/g;
                        let inputNumber = inputValue.replace(regex, "");
                        let inputValueOnlyNumber = inputNumber.replace(/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g, '');
                        let inputValueOnlyNumber2 = inputValueOnlyNumber.replace(/^0+/, '');
                        $(this).val(inputValueOnlyNumber2);
                        // const inputElement = this;
                        // setTimeout(function() {
                        //     inputElement.selectionStart = inputElement.selectionEnd = inputValueOnlyNumber2.length;
                        // });
                    })

                }
                etc.stopBubbling(e);
                let modalObj = null;
                let templateValue = {
                    "id": "bloodPressureTermChoiceModal",
                    "auto": {
                        'mode': 1,
                        'termTimeValue': 30,
                        // 'timeValueEtc': 0, // 모달에서는 필요없다.
                        'termTimeValueEtc': null,
                        'termTimeValueEtcType': 0,
                    }
                }
                // automode 설정
                templateValue.auto.mode = Number($(`.term-search-btn-auto-mode`).val());

                // timeValue 설정
                if (Number($(`.term-search-btn-auto-time-value-etc`).val()) === 0) {
                    templateValue.auto.termTimeValue = Number($(`.term-search-btn-auto-time-value`).val());
                }
                else {
                    templateValue.auto.termTimeValue = `etc`;
                    templateValue.auto.termTimeValueEtc = Number($(`.term-search-btn-auto-time-value`).val());
                    templateValue.auto.termTimeValueEtcType = 0;
                    if (Number($(`.term-search-btn-auto-time-value-etc-type`).val()) === 1) {
                        templateValue.auto.termTimeValueEtc = Number($(`.term-search-btn-auto-time-value`).val()) / 60;
                        templateValue.auto.termTimeValueEtcType = 1;
                    }
                }
                // measurementInfo 에서 장비 찾아서 기본값 설정
                modalObj = new modal(templateValue);
                modalObj.open(modal_html.bloodPressureTermChoiceModal, templateValue, [{name: _after, params: [templateValue]}]);
            });
        }
        else if(action === "history"){
            CUSTOM.EVENT.HTML.push("#mesurementSearchBtn");
            $("#mesurementSearchBtn").off(`click`).on("click", function (e) {
                setHistoryPage();
            });
            CUSTOM.EVENT.HTML.push(".search-init-button");
            $(".search-init-button").off(`click`).on("click", function (e) {
                // 검색어 비우기, 날짜 초기화, 권한에 따라 병동 또는 병실 선택 트리거
                $(".search-input-enter.measuremenet-search").val(``);
                $(`.common-search-input .btn-clear`).removeClass(`active`);
                setButtonDisabled(["#mesurementSearchBtn"] ,true);
                $(`#endDate`).val(new Date().toString(`yyyy-MM-dd`));
                $(`#startDate`).val(new Date().addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.VIEW * -1).toString(`yyyy-MM-dd`));

                if (custom.etc.isNurseForReal() === true) {
                    $(`.select-box.room-select-box .option-list .option-item`).first().trigger(`click`);
                }
                else {
                    $(`.select-box.ward-select-box .option-list .option-item`).first().trigger(`click`);
                }
            });
            CUSTOM.EVENT.HTML.push(".history-list .li");
            $(".history-list .li").off(`click`).click(function (e) {
                if (!$(this).data("measurementCode")) {
                    return;
                }
                else {
                    if (new Date() <= new Date($(this).attr(`data-end-date-time`)).addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.MONITORING)) {
                        etc.move(`/monitoring/vital?measurementCode=${$(this).data("measurementCode")}`)
                    }
                    else {
                        custom.etc.customToastForColor(_language.PATIENT.MESSAGE.HISTORY_MONITORING_VIEW.replace(`{{DAY}}`, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.MONITORING), `bgRed`);
                    }
                }
            });

            // 검색 초기화 버튼
            etc.formSubmitForInit({
                'parent': `.common-search-input`,
                'input': `.search-input-enter`
            }, function() {
                if ($(`.search-input-enter`).attr(`data-type`) === "measurementList") {
                    setHistoryPage();
                }
                $("#mesurementSearchBtn").removeClass("selected");
            });
        }
    }
    const updateMeasurementInfo = function (params = null) {
        if(params.measurementCode){
            let updateResult = MEASUREMENT_UTIL.UPDATE_MEASUREMENT_INFO(params);
            if(updateResult.result === true){
                let passingParameter = {
                    time : 3000,
                    // text : `변경이 완료 되었습니다.`,
                    text : _language.PATIENT.MESSAGE.EDIT_OK,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            else{
                let passingParameter = {
                    time : 3000,
                    // text : `변경에 실패 하였습니다.`,
                    text : _language.PATIENT.MESSAGE.EDIT_FAIL,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setMeasurementInfo(params.measurementCode);
        }
        else{
            let passingParameter = {
                time : 3000,
                icon:"warning",
                // heading : "시스템 알림",
                heading : _language.BASE.ALERT_SYSTEM,
                backgroundColor : "red",
                // text : "측정 정보가 없습니다.<br>환자 리스트에서 환자를 다신 선택해주세요",
                text : _language.PATIENT.MESSAGE.EXIST_MEASUREMENT,
                loader:false,
                hideAfter:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    const measurementEnd = function (info = null) {
        if(info === null){
            return true;
        }
        let modalId = "measurementEndAlert";
        /*
         *  측정 종료
         * */
        const okBtnCallback = function () {
            let passingParams = {
                requester : GBL.ACCOUNT.INFO.userCode,
                measurementCode : info.measurementCode,
                measurementStatus : CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,
                dateTime : DATE_UTIL.TO_DATE("yyyy-MM-dd HH:mm:ss"),
                apiRoute : info.apiRoute,
            }
            let response = null;
            if(info.measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.WAITING){
                response = MEASUREMENT_UTIL.DELETE_MEASUREMENT_INFO(passingParams);
            }else{
                response = MEASUREMENT_UTIL.UPDATE_MEASUREMENT_STATUS(passingParams);
            }
            if(response.result === true){
                let passingParameter = {
                    time : 3000,
                    // text : `${info.patientInfo}님의 측정이 종료 되었습니다.`,
                    text : _language.PATIENT.MESSAGE.MEASUREMENT_END_OK.replace(`{{PATIENT_NAME}}`, info.patientInfo),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    // heading : "시스템 오류",
                    heading : _language.BASE.WORD.ALERT_SYSTEM,
                    // text : `${info.patientInfo}님의 측정이 종료에 실패하였습니다.`,
                    text : _language.PATIENT.MESSAGE.MEASUREMENT_END_FAIL.replace(`{{PATIENT_NAME}}`, info.patientInfo),
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            modal.globalClose(modalId);
            if (action ==="register") {
                etc.move(`/patient/index?wardCode=${_selectedInfo.wardCode}`);
                // 모미터링 > 상세보기 > 환자수정으로 올 수 있어, 뒤로가기는 안되고 다시 원복한다.(2024.09.05 zaid)
                // etc.moveBack(1, `/patient/index`);
            }
            else {
                // selectSickBedList(); > 측정 조회 안하는 버전으로 교체(측정 관련 변화 모듈에서 처리하도록)
                // etc.move(`/patient/index?wardCode=${_selectedInfo.wardCode}`);
            }

        }
        const cancelBtnCallback = function (param) {
            modal.globalClose(param);
        }
        let msg = info.msg;
        let initParameter = {
            msg: `<p class="customAlertText">${msg}</p>`,
            id: modalId,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
            <span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                    isUse: true,
                    callback :[{ name : cancelBtnCallback , params : [modalId]}]
                },
                ok : {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="padding: 3px 8px;">
<img class="img" src="/assets/images/theme/thync/icon/end-white.png">
<span class="span">${_language.PATIENT.BUTTON.MEASUREMENT_END}</span></button>`,
                    callback :[{ name : okBtnCallback , params : [modalId]}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const measurementEndForProcessChoice = function () {
        const _m = GBL.CONSTANTS.get(`PATIENT.MEASUREMENT_END_FOR_CHOICE`);
        let pt = _m.processPt;
        let passingParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            measurementCode : _m.datas[pt].measurementCode,
            measurementStatus : CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,
            dateTime : DATE_UTIL.TO_DATE("yyyy-MM-dd HH:mm:ss"),
            apiRoute : _m.datas[pt].apiRoute,
        }
        let response = null;
        if (_m.datas[pt].measurementStatus === CUSTOM.MEASUREMENT.STATUS.CODE.WAITING) {
            response = MEASUREMENT_UTIL.DELETE_MEASUREMENT_INFO(passingParams);
        }
        else {
            response = MEASUREMENT_UTIL.UPDATE_MEASUREMENT_STATUS(passingParams);
        }
        if (response.result === true) {
            _m.ok++;
            $(`#measurement-end-choice-ok`).text(_m.ok);
        }
        else {
            _m.fail++;
            $(`#measurement-end-choice-fail`).text(_m.fail);
        }
        _m.processPt++;
        GBL.CONSTANTS.set(`PATIENT.MEASUREMENT_END_FOR_CHOICE`, _m, true);
        // setTimeout(function() {
        //     _selectedInfo.measurementInfoEndForChoice.ok++;
        //     $(`#measurement-end-choice-ok`).text(_selectedInfo.measurementInfoEndForChoice.ok);
        //     _selectedInfo.measurementInfoEndForChoice.processPt++;
        //     if (_selectedInfo.measurementInfoEndForChoice.datas.length > _selectedInfo.measurementInfoEndForChoice.processPt) {
        //         measurementEndForProcessChoice();
        //     }
        //     else {
        //         _measurementEndCheck();
        //     }
        // }, 1000);
    }
    const measurementEndForPostChoice = function (info = null) {
        const _m = GBL.CONSTANTS.get(`PATIENT.MEASUREMENT_END_FOR_CHOICE`);
        if(info === null){
            return true;
        }
        let msg = `
            전체: <span id="measurement-end-choice-total" style="display: inline-block; width: 20px; text-align: right">${_m.total}</span><Br>
            성공: <span id="measurement-end-choice-ok" style="display: inline-block; width: 20px; text-align: right">${_m.ok}</span><Br>
            실패: <span id="measurement-end-choice-fail" style="display: inline-block; width: 20px; text-align: right">${_m.fail}</span><Br>
        `;
        let initParameter = {
            msg: `<p class="customAlertText">${msg}</p>`,
            id: `${info.modalId}Post`,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    isUse: false
                },
                ok : {
                    buttonObj: `
                        <style>
                        .customAlertButtonForOk.disabled {
                            background: #BBBBBB;
                            color: #888888;
                        }
                        .rotate-img {animation: rotate_image 2s linear infinite;transform-origin: 50% 50%;}
                        #contents-loading-child {
                            width: 20px; height: 20px;
                        }
                        #contents-loading-child img {
                            width: 20px;
                        }
                        @keyframes rotate_image{
                            100% {
                                transform: rotate(360deg);
                            }
                        }
                        </style>
                        <button type="button" class="custom-button customAlertButtonForOk disabled" disabled> 
                            <span class="span" style="display: flex; align-items: center;">
                            처리 중..
                            <div id="contents-loading-child" style="margin-left: 10px;">
                                <img src="/assets/images/progress-blue.png" class="rotate-img">    
                            </div>   
                            </span>
                        </button>
                    `,
                    callback :[{ name : function(param) {
                            modal.globalClose(param);
                        }, params : [`${info.modalId}Post`]}]
                },
                del: {
                    isUse: false
                }
            },
            modalEventCallback: [
                {
                    name: measurementEndForProcessChoice,
                    params: [null]
                }
            ],
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const measurementEndForPostChoice2 = function (info = null) {
        const _m = GBL.CONSTANTS.get(`PATIENT.MEASUREMENT_END_FOR_CHOICE`);
        if(info === null){
            return true;
        }
        let msg = `
            <span class="span">
            처리 중(<p class="span" id="measurement-end-choice-total" style="display: inline-block; width: 20px; text-align: right">${_m.total}</p>/<p id="measurement-end-choice-ok" style="display: inline-block; width: 20px; text-align: right">${_m.ok}</p>)
            <p id="measurement-end-choice-fail" style="display: none; width: 20px; text-align: right">${_m.fail}</p>
            </span>
        `;
        $(`.customAlertButtonForOk`).addClass(`disabled`);
        $(`.customAlertButtonForOk`).prop(`disabled`, true);
        $(`.customAlertButtonForOk`).html(`${_language.BASE.BUTTON.OK}`);
        $(`.customAlertButtonForCancel`).remove();
        CUSTOM.EVENT.HTML.push(".customAlertButtonForOk");
        $('.customAlertButtonForOk').off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            modal.globalClose(`${info.modalId}Pre`);
        });

        if (info.type === 3) {
            $(`.customAlertButtonForOk`).html(msg);
        }
        custom.etc.showLoading(GBL.DESIGN.MAIN_DIV_NAME);
        measurementEndForProcessChoice();
    }
    const measurementEndForPreChoice = function (info = null) {
        if(info === null){
            return true;
        }

        const okBtnCallback = function () {
            if (info.type === 1) {
                modal.globalClose(`${info.modalId}Pre`);
                measurementEndForPostChoice(info);
            }
            else {
                measurementEndForPostChoice2(info);
            }
        }

        let initParameter = {
            msg: `<p class="customAlertText">${info.msg}</p>`,
            id: `${info.modalId}Pre`,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
            <span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                    isUse: true,
                    callback :[{ name : function(param) {
                            modal.globalClose(param);
                        }, params : [`${info.modalId}Pre`]}]
                },
                ok : {
                    buttonObj: `
                        <style>
                        .customAlertButtonForOk.disabled {
                            background: #BBBBBB;
                            color: #888888;
                        }
                        </style>
                        <button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="padding: 3px 8px;">
                            <img class="img" src="/assets/images/theme/thync/icon/end-white.png">
                        <span class="span">${_language.PATIENT.BUTTON.MEASUREMENT_END}</span></button>`,
                    callback :[{ name : okBtnCallback , params : []}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const selectPatientList = function (type = null) {
        if (type === null) {
            let callParam = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                wardCode: $("#wardSelectBoxButton").children(".check").val() ,
                measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
                measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING , CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
                search : $("#headerPtientSearch").val()
            }
            let result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(callParam);
            if (result.measurementInfoSimpleList) {
                if (result.measurementInfoSimpleList.length === 0) {

                }
                else {
                    $(".header-detail-ward .common-search-input").addClass("result");
                    $(".header-detail-ward .search-result-list").html("");
                    etc.setHtmlParsing($(".header-detail-ward .search-result-list"), html.hearderSearchResult, result);
                }
            }
            else {
                $(".header-detail-ward .common-search-input").removeClass("result");
            }
        }
        else if (type === "HIS") {
            let params = "";
            if (action === "index") {
                params = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    wardCode: $("#wardSelectBoxButton").children(".check").val(),
                    // sickRoomCode : $("#sickRoomSelectBox").children(".check").val(),
                    search :  $("#searchHISPatient").children(".search-input-enter").val()
                }
            }
            else if(action === "register"){
                params = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    wardCode: $("#wardSelectBoxButton").children(".check").val(),
                    sickRoomCode : $("#sickRoomSelectBox").children(".check").val(),
                    search :  $("#searchHISPatient").children(".search-input-enter").val()
                }
            }
            let response = "";

            if(CUSTOM.CONNECT_HIS === 0){
                response = {};
            }
            else{
                response = MEASUREMENT_UTIL.GET_PATIENT_LIST(params);
            }
            $(".patient-right-cont .search-list .patient-list").html("");
            etc.setHtmlParsing($(".patient-right-cont .search-list .patient-list"),html.patientList,response);
        }
        setAddEvent(action);
    }
    const selectRePatientList = function (type = null) {
        let selectParam = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            measurementType: CUSTOM.MEASUREMENT.TYPE.MONITORING,
            measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED],
            search : $(".search-input-enter.re-register").val()
        }
        let result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(selectParam);
        if(result.measurementInfoSimpleList){
            if(result.measurementInfoSimpleList.length === 0){

            }else{
                $("#reRegisterSearch").addClass("result");
                $("#reRegisterSearch").children(".search-result-list").html("");
                etc.setHtmlParsing( $("#reRegisterSearch").children(".search-result-list"),html.hearderSearchResult,result);
            }
        }
        else{
            $(".header-detail-register .common-search-input").removeClass("result");
        }
        setAddEvent(action);
    }
    const checkListCount = function (listId = null) {
        let count = 0;
        if(listId === null){
            count = 0;
        }
        else{
            $(listId).each(function (index , items) {
                if($(items).is(":checked")){
                    count ++;
                }
            });
        }
        return count;
    }
    const setButtonDisabled = function (disabledBtnList = [] , disabled = true) {
        if(disabledBtnList.length <= 0) {
            if (action === "index") {
                disabledBtnList = [".patient-set-btn"];
            } else if (action === "register") {
                disabledBtnList = [".patient-load-btn"];
            }
        }
        for(let i = 0; i < disabledBtnList.length; i++){
            if(disabledBtnList[i] === ".patient-set-btn"){
                let count =  checkListCount(".patient-check .check-box");
                if(count <= 0){
                    $(disabledBtnList[i]).attr("disabled",true);
                    $(disabledBtnList[i]).removeClass("selected");
                }
                else{
                    $(disabledBtnList[i]).attr("disabled",false);
                    $(disabledBtnList[i]).addClass("selected");
                }
            }else{
                $(disabledBtnList[i]).attr("disabled",disabled);
                if(!disabled){
                    $(disabledBtnList[i]).addClass("selected");
                }
                else{
                    $(disabledBtnList[i]).removeClass("selected");
                }
            }

        }
    }
    const measurementListAdd = async function (params = null) {
        const successListFunction =  function (response = null) {
            if(response.result){
                for(let i = 0; i < response.result.length ; i++){
                    if(response.result[i].result === true){
                        response.count ++;
                    }
                    else {
                        if (response.failedMessage === ``) {
                            response.failedMessage = _getFailedMessage(response.result[i].info.patientInfo, response.result[i].info);
                        }
                        else {
                            response.failedMessage = `${response.failedMessage}<br>${_getFailedMessage(response.result[i].info.patientInfo, response.result[i].info)}`;
                        }
                    }
                }
                let passingParameter = {
                    time : 3000,
                    // text : `${response.count}명의 환자가 등록 되었습니다.`,
                    text : _language.PATIENT.MESSAGE.COUNT_PATIENT_REGISTERED.replace(`{{COUNT}}`, response.count),
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                $(".patient-list").find(".check-box").prop("checked",false);
                $(".patient-list").find(`.li`).removeClass(`selected`);


                // 실패 내용
                if (response.failedMessage !== ``) {
                    passingParameter = {
                        time : 3000,
                        // heading : "시스템 오류",
                        heading : _language.BASE.WORD.ALERT_SYSTEM,
                        // text : "측정 등록에 실패하였습니다.",
                        text : response.failedMessage,
                        icon : "error",
                        loader:false
                    };
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }


                setButtonDisabled([".patient-set-btn"] , false);

            }else{
                let passingParameter = {
                    time : 3000,
                    // heading : "시스템 오류",
                    heading : _language.BASE.WORD.ALERT_SYSTEM,
                    // text : "측정 등록에 실패하였습니다.",
                    text : _language.PATIENT.MESSAGE.REGISTER_FAIL,
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            // selectSickBedList(); > 측정 조회 안하는 버전으로 교체(측정 관련 변화 모듈에서 처리하도록)

        }
        if(params !== null){
            let passingParameter = {
                time : 3000,
                // heading : "시스템 알림",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                // text : "측정 등록중입니다. <br> 잠시만 기다려주세요.",
                text : _language.PATIENT.MESSAGE.REGISTER_ING,
                icon : "info",
                loader:false
            }
            await Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            let resultInfo = {
                "count" : 0,
                "result" : [],
                "failedMessage": ``
            }
            for(let i = 0 ; i < params.length; i++){
                let _r = _existMeasurementForPatientCode(params[i].patientCode, params[i].name, params[i].infoText, `detail`);
                if (_r.result === true) {
                    resultInfo.result[i] = {
                        result: false,
                        info: _r.info
                    };
                }
                else {
                    resultInfo.result.push(custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_INFO, params[i]));
                }
            }
            if(params.length > 1){
                successListFunction(resultInfo)
            }
            else {
                if(resultInfo.result[0].result === true){
                    let passingParameter = {
                        time : 3000,
                        // text : `${params[0].infoText}이 등록 되었습니다.`,
                        text : _language.PATIENT.MESSAGE.PATIENT_NAME_REGISTERED.replace(`{{PATIENT_NAME}}`, params[0].infoText),
                        loader:false,
                        bg : "bgBlue",
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    $(".patient-list").find(".check-box").prop("checked",false);
                    $(".patient-list").find(`.li`).removeClass(`selected`);
                }else{
                    let passingParameter = {
                        time : 3000,
                        // heading : "시스템 오류",
                        heading : _language.BASE.WORD.ALERT_SYSTEM,
                        // text : "측정 등록에 실패하였습니다.",
                        text : _getFailedMessage(params[0].infoText, resultInfo.result[0].info),
                        icon : "error",
                        loader:false
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
                // selectSickBedList(); > 측정 조회 안하는 버전으로 교체(측정 관련 변화 모듈에서 처리하도록)
            }
        }
    }
    const measurementAdd = function (params = null) {
        const successFunction =  function (response, obj, passingParameter = null) {
            if(response.result === true){
                let passingParameter = {
                    time : 3000,
                    // text : `${params[0].infoText}이 등록 되었습니다.`,
                    text : _language.PATIENT.MESSAGE.PATIENT_NAME_REGISTERED.replace(`{{PATIENT_NAME}}`, params.name),
                    loader:false,
                    bg : "bgBlue",

                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let message = _language.PATIENT.MESSAGE.REGISTER_FAIL;
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                    if (response.error === 2001) {
                        message = _language.PATIENT.MESSAGE.INSERT_FAIL_RING_BLOOD_PRESSURE.API;
                    }
                    if (response.error === 2002) {
                        message = _language.PATIENT.MESSAGE.INSERT_FAIL_RING_BLOOD_PRESSURE.LIMIT_EXCEED;
                    }
                }
                let passingParameter = {
                    time : 3000,
                    // heading : "시스템 오류",
                    heading : _language.BASE.WORD.ALERT_SYSTEM,
                    // text : "측정 등록에 실패하였습니다.",
                    text : message,
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            if(action === "register"){
                etc.move(`/patient/index?wardCode=${params.wardCode}`);
            }
            else if(action === "index"){
                // selectSickBedList(); > 측정 조회 안하는 버전으로 교체(측정 관련 변화 모듈에서 처리하도록)
            }
        }
        if(params !== null){
            let passingParameter = {
                time : 3000,
                // heading : "시스템 알림",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                // text : "측정 등록중입니다. <br> 잠시만 기다려주세요.",
                text : _language.PATIENT.MESSAGE.REGISTER_ING,
                icon : "info",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_INFO, params, successFunction);
        }
    }

    const selectSickBedListForNew = function(loading = false, eventRun = true) {
        // 여기서 이벤트를 실행하는것으로 처리
        console.log("==========selectSickBedList========");
        const _run = function() {
            $(".patient-cont .ward-cont .sick-room").html(``);
            if(passingParam.sickroomList !== null){
                etc.setHtmlParsing($(".patient-cont .ward-cont .sick-room"), html.wardCardView, passingParam);
            }
            else {
                $(".patient-cont .ward-cont .sick-room").html(`
                    <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                        <span style="font-size: 20px; font-weight: 500;">${_language.PATIENT.MESSAGE.ROOM_HAS_NOT_BEEN_CREATED}</span>
                    </div>
                `);
            }
            if (eventRun === true) {
                // 선택 종료 관련
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                    _setAddEventForChoiceEnd();
                }
                setAddEvent("index");
                // 상단의 병동 셀렉트 박스는 지우고 다시 생성한다.
                _makeWardSelectBoxForIndex();
            }
            custom.etc.removeLoading();
        }
        // let sickroomList = WARD_UTIL.SYNC_GET_ROOM_LIST($("#wardSelectBoxButton").children(".check").val() , true , `list` ,false);
        let sickroomList = WARD_UTIL.SYNC_GET_ROOM_LIST(_selectedInfo.wardCode, true , `list` ,false);
        // if(!sickroomList){
        //     return false;
        // }
        if(sickroomList){
            for (let j = 0; j < sickroomList.length; j++) {
                let _m = sickroomList[j].sickBedList;
                if (_m !== null) {
                    for (let i = 0; i < _m.length; i++) {
                        _m[i].measurement = null;
                        if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                            // let __m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                            // // 측정이력에서 완료된 측정을 선택하여, 상세보기로 갔을때, 해당 정보가 전역변수에 세팅되서 문제발생
                            // // 현재 측정중이라면, 종료된 측정으로 바뀔것이고, 측정이 없다면, 종료된 측정이 보이게 된다.
                            // 방식을 변경(2024.08.16)
                            // bed_code 에 직접 업데이트를 하지 않고, GLOBAL.HISTORY.MEASUREMENT.SICK_BED 에 업데이트를 하고, 측정정보는 기존 방식으로 한다.
                            // 기존 데이타를 접속할 수 있는 모니터링, 환자관리에서 직접 지우게 처리를 변경한다.
                            // if (__m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || __m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
                            //     SOCKET_MEASUREMENT_UTIL.CHANGE_MEASUREMENT_INFO(__m);
                            // }
                            _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                        }
                        if (GBL.CONSTANTS.has(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                            let __m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                            SOCKET_MEASUREMENT_UTIL.DELETE_HISTORY_MEASUREMENT_INFO(__m);
                        }
                    }
                }
            }
        }
        let passingParam = {
            "sickroomList" : sickroomList,
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST
        }
        let htmlForLoading = null;
        if (loading === true) {
            htmlForLoading = htmlForUnit.loading;
        }
        $(".patient-cont .ward-cont .sick-room").html(htmlForLoading);
        if (htmlForLoading !== null) {
            setTimeout(function() {
                _run();
            }, 80);
        }
        else {
            _run();
        }
    }
    const selectSickBedList = function() {
        console.log("==========selectSickBedList========");
        let sickroomList = WARD_UTIL.SYNC_GET_ROOM_LIST($("#wardSelectBoxButton").children(".check").val() , true , `list` ,false);
        let searchParams = {
            "wardCode" : $("#wardSelectBoxButton").children(".check").val(),
            "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,
            "measurementStatusList" : [CUSTOM.MEASUREMENT.STATUS.CODE.NONE,CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            "includeDeviceStatus" : true
        }
        let measurementList = MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(searchParams)
        let passingParam = {
            "sickroomList" : sickroomList ,
            "measurementList" : measurementList.measurementInfoSimpleList
        }
        $(".patient-cont .ward-cont .sick-room").html("");
        etc.setHtmlParsing($(".patient-cont .ward-cont .sick-room"),html.wardCardView , passingParam);

        setRightPatientList();
    }
    const _setRespondButtonDisplay = function(measurementInfo) {
        // 스탠바이/ 측정중 처리
        if (measurementInfo.respondingStatus === SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY) {
            $(".recording-start-btn").show();
            $(".recording-start-btn").attr(`data-responding-status`, measurementInfo.respondingStatus);
            $(".standby-btn").hide();
            $(".standby-btn").attr(`data-responding-status`, measurementInfo.measurementStatus);
        }
        else {
            $(".standby-btn").show();
            $(".standby-btn").attr(`data-responding-status`, measurementInfo.measurementStatus);
            $(".recording-start-btn").hide();
            $(".recording-start-btn").attr(`data-responding-status`, measurementInfo.respondingStatus);
        }
    }
    const setMeasurementInfo = function(measurementCode = null) {
        let result = false;
        let wardList = null;
        let sickRoomList = null;
        let sickBedList = null;
        if (measurementCode !== null) {
            result = MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(measurementCode);
        }
        if (result.result === true) {
            if(initParams.hasOwnProperty("measurementCode")){
                measurementInfo = result.measurementInfo;
                initParams.wardCode = result.measurementInfo.wardCode;
                initParams.sickRoomCode = result.measurementInfo.sickRoomCode;
                initParams.sickBedCode = result.measurementInfo.sickBedCode;
            }
            // wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            // sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST((initParams.wardCode ?? null), true , `list` ,false);
            // sickBedList =  WARD_UTIL.SYNC_GET_BED_LIST((initParams.sickRoomCode ?? null) , `list` ,false);
            // _selectedInfo.sickBedDatas = sickBedList;
            // let selectData = {
            //     list : wardList,
            //     type : "ward",
            //     setSelectBoxID : "#wardSelectBox"
            // }
            // SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , initParams.wardCode);
            // selectData = {
            //     list : sickRoomList,
            //     type : "sickRoom",
            //     setSelectBoxID : "#sickRoomSelectBox"
            // }
            // SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , initParams.sickRoomCode );
            // selectData = {
            //     list : sickBedList,
            //     type : "sickBed",
            //     setSelectBoxID : "#sickBedSelectBox"
            // }
            // SELECT_UTIL.SET_WARD_SELECT_BOX(selectData );

        }
        else {
            measurementInfo = null;
            return;
        }
        $("#pateintRegisterInfo").find(".patient-name").val(result.measurementInfo.name);
        $("#pateintRegisterInfo").find(".mrn-code").val(result.measurementInfo.patientCode);

        $(`.measurement-info`).find(`.measurement-start-time`).text(result.measurementInfo.dateTime);
        $(`.measurement-info`).find(`.measurement-elapsed-time`).text(Date.elapsedTime(`D_H_M`, result.measurementInfo.dateTime, new Date().toString('yyyy-MM-dd HH:mm:ss')));
        $(".measurement-info").show();

        //성별 체크
        if(result.measurementInfo.gender === 2){
            $("#radioMale").prop('checked',true);
        }
        else{
            $("#radioMan").prop('checked',true);
        }
        //dnr 체크
        if(result.measurementInfo.dnr === 1){
            $("#checkDnr").prop('checked',true);
        }
        //나이 종류 체크
        if(result.measurementInfo.ageGroupType === 1){
            $("#radioAdult").prop('checked',true);
        }
        else if(result.measurementInfo.ageGroupType === 2){
            $("#radioPediatric").prop('checked',true);
        }
        else if(result.measurementInfo.ageGroupType === 3){
            $("#radioNeonatal").prop('checked',true);
        }
        //페이스 메이커 체크
        if(result.measurementInfo.patientPaced === 1){
            $("#checkPaced").prop('checked',true);
        }
        //낙상
        if(result.measurementInfo.fallUseInfo === 1){
            $("#radioFallBed1").prop('checked',true);
        }
        else {
            $("#radioFallBed0").prop('checked',true);
        }
        //생년월일 체크
        if(result.measurementInfo.birthday !== null){
            let birthday = result.measurementInfo.birthday.split("-");
            $(".select-box.birthday.year").children(".birth-info").val(birthday[0]);
            $(".select-box.birthday.month").children(".birth-info").val(birthday[1]);
            $(".select-box.birthday.date").children(".birth-info").val(birthday[2]);

            $(".select-box.birthday.year").children("[type=button]").text(birthday[0]);
            $(".select-box.birthday.month").children("[type=button]").text(birthday[1]);
            $(".select-box.birthday.date").children("[type=button]").text(birthday[2]);
        }

        // 디바이스 체크
        if (initParams.hasOwnProperty("measurementCode") === true) {
            $(".use-device-check").show();

            // 스탠바이/ 측정중 처리
            _setRespondButtonDisplay(result.measurementInfo);
            if (result.measurementInfo.deviceInfoList !== null) {
                const _setDeviceInfo = function (item, info, typeStr = `MC200M serial No`) {
                    $(item).children(".check").attr("data-device-type", info.deviceType);
                    $(item).children(".check").attr("data-serial-number", info.serialNumber);
                    $(item).children(".check").attr("data-mac-address", info.macAddress);
                    $(item).children(".check").attr("data-lead-type", info.lead);
                    $(item).children(".check").attr("data-measurement-code", info.measurementCode);
                    $(item).children("[type=button]").text(info.serialNumber ? `${typeStr} ${info.serialNumber}` : msg);
                }
                let msg = "select device";
                $(".device-set .select-box").children(".check").attr("data-device-type",null);
                $(".device-set .select-box").children(".check").attr("data-serial-number",null);
                $(".device-set .select-box").children(".check").attr("data-mac-address",null);
                $(".device-set .select-box").children(".check").attr(`data-lead-type`, null);
                if ($(".device-set .select-box").children("[type=button]").hasClass(`label-select-box-add-lead`) === false) {
                    $(".device-set .select-box").children("[type=button]").text(msg);
                }
                for (let i = 0 ; i < result.measurementInfo.deviceInfoList.length; i++) {
                    if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.ECG) {
                        if (result.measurementInfo.deviceInfoList[i].lead !== 2) {
                            _createLead(result.measurementInfo.deviceInfoList[i].lead);
                        }
                        $(".device-set .MC200M").each(function(index, item) {
                            if (Number($(item).attr(`data-lead-type`)) === result.measurementInfo.deviceInfoList[i].lead) {
                                _setDeviceInfo(item, result.measurementInfo.deviceInfoList[i], `MC200M serial No`);
                                _setLeadSelectEvent(`off`);
                            }
                        });
                        // $(".device-set .MC200M").each(function(index, item) {
                        //     if (Number($(item).attr(`data-lead-type`)) === result.measurementInfo.deviceInfoList[i].lead) {
                        //         _setDeviceInfo(item, result.measurementInfo.deviceInfoList[i], `MC200M serial No`);
                        //         // $(item).children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        //         // $(item).children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        //         // $(item).children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        //         // $(item).children(".check").attr("data-lead-type",result.measurementInfo.deviceInfoList[i].lead);
                        //         // $(item).children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        //         // $(item).children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? "MC200M serial No "+result.measurementInfo.deviceInfoList[i].serialNumber : msg);
                        //         // if (result.measurementInfo.deviceInfoList[i].lead === 1 || result.measurementInfo.deviceInfoList[i].lead === 3) {
                        //         //     $(`#mc200m-lead${result.measurementInfo.deviceInfoList[i].lead}`).show();
                        //         //     $(`.button-lead-add`).each(function(index, item) {
                        //         //         if (Number($(item).attr(`data-lead-type`)) === result.measurementInfo.deviceInfoList[i].lead) {
                        //         //             _changeShowButtonLeadAdd(Number($(this).attr(`data-lead-type`)), `hide`);
                        //         //         }
                        //         //     });
                        //         // }
                        //     }
                        // });
                    }
                    else if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE) {
                        $(".device-set .MT100D").children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        $(".device-set .MT100D").children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        $(".device-set .MT100D").children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        $(".device-set .MT100D").children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        $(".device-set .MT100D").children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? ("MT100D serial No "+ result.measurementInfo.deviceInfoList[i].serialNumber) : msg);
                    }
                    else if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.SPO2) {
                        $(".device-set .MP100W").children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        $(".device-set .MP100W").children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        $(".device-set .MP100W").children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        $(".device-set .MP100W").children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        $(".device-set .MP100W").children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? ("MP100W serial No "+ result.measurementInfo.deviceInfoList[i].serialNumber) : msg);
                    }
                    else if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                        $(".device-set .MBP100U").children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        $(".device-set .MBP100U").children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        $(".device-set .MBP100U").children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        $(".device-set .MBP100U").children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        $(".device-set .MBP100U").children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? ("MBP100U serial No "+ result.measurementInfo.deviceInfoList[i].serialNumber) : msg);
                        // 측정 주기 관련 처리
                        $(".device-set .MBP100U").siblings(`.term-search-btn-auto-mode`).val(result.measurementInfo.deviceInfoList[i].autoMode);
                        $(".device-set .MBP100U").siblings(`.term-search-btn-auto-time-value`).val(result.measurementInfo.deviceInfoList[i].autoTimeValue);
                        $(".device-set .MBP100U").siblings(`.term-search-btn-auto-time-value-etc`).val(result.measurementInfo.deviceInfoList[i].autoTimeValueEtc);
                        $(".device-set .MBP100U").siblings(`.term-search-btn-auto-time-value-etc-type`).val(result.measurementInfo.deviceInfoList[i].autoTimeValueType);
                        if (result.measurementInfo.deviceInfoList[i].autoTimeValueEtc !== 1) {
                            $(`.term-search-btn`).text(result.measurementInfo.deviceInfoList[i].autoTimeValue > 30 ? `${result.measurementInfo.deviceInfoList[i].autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${result.measurementInfo.deviceInfoList[i].autoTimeValue}${_language.BASE.WORD.MIN}`);
                        }
                        else {
                            $(`.term-search-btn`).text(result.measurementInfo.deviceInfoList[i].autoTimeValueType === 1 ? `${result.measurementInfo.deviceInfoList[i].autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${result.measurementInfo.deviceInfoList[i].autoTimeValue}${_language.BASE.WORD.MIN}`);
                        }
                    }
                    else if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                        $(".device-set .MBP100X").children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        $(".device-set .MBP100X").children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        $(".device-set .MBP100X").children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        $(".device-set .MBP100X").children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        $(".device-set .MBP100X").children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? ("serial No "+ result.measurementInfo.deviceInfoList[i].serialNumber) : msg);
                    }
                    else if (result.measurementInfo.deviceInfoList[i].deviceType === CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE) {
                        $(".device-set .MBP100Y").children(".check").attr("data-device-type",result.measurementInfo.deviceInfoList[i].deviceType);
                        $(".device-set .MBP100Y").children(".check").attr("data-serial-number",result.measurementInfo.deviceInfoList[i].serialNumber);
                        $(".device-set .MBP100Y").children(".check").attr("data-mac-address",result.measurementInfo.deviceInfoList[i].macAddress);
                        $(".device-set .MBP100Y").children(".check").attr("data-measurement-code",result.measurementInfo.deviceInfoList[i].measurementCode);
                        $(".device-set .MBP100Y").children("[type=button]").text(result.measurementInfo.deviceInfoList[i].serialNumber  ? ("serial No "+ result.measurementInfo.deviceInfoList[i].serialNumber) : msg);
                        // 측정 주기 관련 처리
                        $(".device-set .MBP100Y").siblings(`.term-search-btn-auto-mode`).val(result.measurementInfo.deviceInfoList[i].autoMode);
                        $(".device-set .MBP100Y").siblings(`.term-search-btn-auto-time-value`).val(result.measurementInfo.deviceInfoList[i].autoTimeValue);
                        $(".device-set .MBP100Y").siblings(`.term-search-btn-auto-time-value-etc`).val(result.measurementInfo.deviceInfoList[i].autoTimeValueEtc);
                        $(".device-set .MBP100Y").siblings(`.term-search-btn-auto-time-value-etc-type`).val(result.measurementInfo.deviceInfoList[i].autoTimeValueType);
                        if (result.measurementInfo.deviceInfoList[i].autoTimeValue === 0) {
                            $(`.term-search-btn`).text(_language.PATIENT.WORD.MANUAL);
                        }
                        else {
                            if (result.measurementInfo.deviceInfoList[i].autoTimeValueEtc !== 1) {
                                $(`.term-search-btn`).text(result.measurementInfo.deviceInfoList[i].autoTimeValue > 30 ? `${result.measurementInfo.deviceInfoList[i].autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${result.measurementInfo.deviceInfoList[i].autoTimeValue}${_language.BASE.WORD.MIN}`);
                            }
                            else {
                                $(`.term-search-btn`).text(result.measurementInfo.deviceInfoList[i].autoTimeValueType === 1 ? `${result.measurementInfo.deviceInfoList[i].autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${result.measurementInfo.deviceInfoList[i].autoTimeValue}${_language.BASE.WORD.MIN}`);
                            }
                        }
                    }
                }
            }
            else {
                $(".device-set").each(function (index,items) {
                    $(items).find(".check").attr("data-device-type", null);
                    $(items).find(".check").attr("data-serial-number",null);
                    $(items).find(".check").attr("data-mac-address",null);
                    if ($(items).find("[type=button]").hasClass(`label-select-box-add-lead`) === false) {
                        $(items).find("[type=button]").text("select device");
                    }
                })
            }
            if(result.measurementInfo.etc){
                $(".etc-info").find(".text-area").val(result.measurementInfo.etc);
            }
            $(".header-detail-register .button-list .complete-btn .span").text(_language.PATIENT.BUTTON.EDIT);
        }

        // emr 연동 체크
        $(".emr-info").find(".send-emr-interval-info").val(result.measurementInfo.sendInterval);
        $(".emr-info").find(".label").text(`${result.measurementInfo.sendInterval}${_language.PATIENT.WORD.MIN}`);
        if (result.measurementInfo.sendInterval === 0) {
            $(".emr-info").find(".label").text(_language.PATIENT.WORD.UNUSED);
        }
    }

    const setRightPatientList = function (pageInfo = "index") {
        console.log("=========setRightPatientList==========");
        if(CUSTOM.CONNECT_HIS === 1){
            if(pageInfo === "index"){

                let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST(($("#wardSelectBoxButton").children(".check").val() ?? null), true , `list` ,false);
                let selectData ={
                    list : sickRoomList,
                    type : "sickRoom",
                    setSelectBoxID : "#sickRoomSelectBox"
                }
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
                selectPatientList("HIS");



                // 검색 초기화 버튼
                etc.formSubmitForInit({
                    'parent': `.common-search-input2`,
                    'input': `.search-input-enter2`
                }, function() {
                    selectPatientList("HIS");
                });

            }
            else if(pageInfo === "register" && initParams !== {}) {
                let wardCode = null;
                let sickRoomCode = null;
                if (String.isNullOrWhitespace($("#wardSelectBox").children(".check").val()) === false) {
                    wardCode = $("#wardSelectBox").children(".check").val();
                }
                if (String.isNullOrWhitespace($("#sickRoomSelectBox").children(".check").val()) === false) {
                    sickRoomCode = $("#sickRoomSelectBox").children(".check").val();
                }
                let params = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    wardCode: wardCode,
                    sickRoomCode : sickRoomCode
                }
                let response = MEASUREMENT_UTIL.GET_PATIENT_LIST(params);
                $(".patient-right-cont .info-load-list .patient-list").html("");
                etc.setHtmlParsing($(".patient-right-cont .info-load-list .patient-list"),html.registerPatientList , response);
            }
            setAddEvent(pageInfo);
        }


    }
    const setHistoryPage = function(setPageNumber = 1 , reset = false) {
        console.log("=======setHistoryPage=========");
        let pageNumber = setPageNumber;
        let pageCount = parseInt($("#selectListCount").children(".check").val());
        if($(`#measuremenetHistoryList_currentPage`).length > 0 &&  reset === false) {
            pageNumber = Number($(`#measuremenetHistoryList_currentPage`).val());
        }
        if($("#startDate").val() > $("#endDate").val()){
            let passingParameter = {
                time : 3000,
                icon:"warning",
                // heading : "시스템 알림",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                backgroundColor : "bgRed",
                // text : "측정 시작일이 측정 종료일 보다 큽니다. <br> 검색 날짜를 확인해주세요.",
                text : _language.PATIENT.MESSAGE.NOT_CORRECT_DATE,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);

            return false;
        }
        if($(".search-input-enter.measuremenet-search").val() !== $(".search-input-enter.measuremenet-search").data("origin")){
            pageNumber = 1;
        }
        // .search-input-enter > 문자없고 띄어쓰기 있을시 "" 처리
        if($(".common-search-input .search-input-enter").val().trim().length === 0){
            $(".common-search-input .search-input-enter").val("");
        }
        else {
            // .search-input-enter > 앞뒤 공백 제거
            $(".common-search-input .search-input-enter").val($(".common-search-input .search-input-enter").val().trim())
        }
        let passingParams = {
            "wardCode" : $("#wardSelectBox").children(".check").val(),
            "sickRoomCode" : $("#sickRoomSelectBox").children(".check").val(),
            "sickBedCode" : $("#sickBedSelectBox").children(".check").val(),
            "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,
            "measurementStatusList" : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED],
            "search" : $(".common-search-input .search-input-enter").val(),
            "completedStartDateTime" : $("#startDate").val()+" 00:00:00",
            "completedEndDateTime" : $("#endDate").val()+" 23:59:59",
            "pageNumber" : pageNumber,
            "count" : pageCount,
            "orderType": 1 // 0: 병상/병실/측정생성시간정렬(Default), 1: 측정 종료 시간 내림차순
        }
        let result = MEASUREMENT_UTIL.GET_MEASUREMENT_LIST_PAGE(passingParams);
        if(result.result === true){
            $("#measuremenetHistoryList").html("");
            if(result.measurementInfoSimpleList){
                if(result.measurementInfoSimpleList.length > 15 ){
                    $(".measuremenet-history").css("overflow-y","scroll");
                }
                else{
                    $(".measuremenet-history").css("overflow-y","hidden");
                }
                etc.setHtmlParsing( $("#measuremenetHistoryList") , html.historyListLi , result);
                $("#measuremenetHistoryList-pagination").show();
            }else{
                let style = { style : "padding: 42px;  font-size: 20px;"};
                etc.setHtmlParsing( $("#measuremenetHistoryList") , html.not_found , style);
                $("#measuremenetHistoryList-pagination").hide();
            }
        }
        let pagingParameter = {
            prefix: "measuremenetHistoryList",
            divName: `#measuremenetHistoryList-pagination`,
            totalData: result.totalCount,
            callback: setHistoryPage,
            callbackRun: false,
            pageCount : pageCount,
            dataPerPage : pageCount,
            baseParameter : {
                pageNumber : pageNumber
            }
        }
        if($(`#${pagingParameter.prefix}_currentPage`).length > 0 && reset === false) {
            if($(".search-input-enter.measuremenet-search").val() !== $(".search-input-enter.measuremenet-search").data("origin")){
                pagingParameter.currentPage = pageNumber;
                pagingParameter.dataPerPage = pageCount;
                pagingParameter.pageCount = pageCount;
            }
            else{
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
        }
        $(".search-input-enter.measuremenet-search").data("origin" , $(".search-input-enter.measuremenet-search").val());
        Seers.Loader.moduleLoad("paging", "index", pagingParameter);
        setAddEvent(action);
    }
    const setWardMonitoringInfo = function (wardInfo = null) {
        console.log("==========setWardMonitoringInfo==========");
        if (wardInfo !== null) {
            // 환자 등록 후 병동의 정보를 다시 불러오지 않으므로, ui 로 판단해서 처리하게 edit by zaid 2025.06.17
            let count = 0;
            const _setStatus = function() {
                count++;
                if ($(`.card-cont-list`).length > 0) {
                    const wardEmptyPatientCount = $(`.card-cont-list.no-patient`).length;
                    wardInfo.wardTotalSickBed = $(`.card-cont-list`).length;
                    wardInfo.wardPatientCount = wardInfo.wardTotalSickBed - wardEmptyPatientCount;
                    const usePercent = wardInfo.wardTotalSickBed === 0 ? 0 : parseInt((wardInfo.wardPatientCount / wardInfo.wardTotalSickBed) * 100);
                    $(".header-detail-ward .monitor-status .monitor-data").css("width" , usePercent);
                    $(".header-detail-ward .monitor-status .bar-chart-text").text(`${usePercent}%`);
                    $("#monitoringUseCount").text(wardInfo.wardPatientCount);
                    $("#monitoringTotalCount").text(wardInfo.wardTotalSickBed);
                }
                else {
                    if (count < 100) {
                        setTimeout(function() {
                            _setStatus();
                        }, 100);
                    }
                }
            }
            _setStatus();
        }
    }
    const indexForRefresh = async function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }
        const {CONST: LAYOUT_CONST} = await import(`/js/module/layout/constant.js${ver_string}`);
        LAYOUT_CONST.EVENT.HEADER_SETTING(`.gnb_list`, `leftMenu`);
        selectSickBedListForNew(false, true);
    }
    const index = function(params = null) {
        // 기존에 선택한 병동이 유지되게. edit by zaid 2025.04.25
        initParams = params;
        if(initParams === null || initParams.hasOwnProperty("wardCode") === false) {
            if ($("#wardSelectBox").length > 0) {
                initParams.wardCode =  $("#wardSelectBox").children(".check").val();
            }
        }
        if(initParams === null || initParams.hasOwnProperty("wardCode") === false || String.isNullOrWhitespace(initParams.wardCode) === true) {
            if (GBL.ACCOUNT.INFO.wardSimple.wardCode !== undefined) {
                initParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
            }
        }
        if (initParams.hasOwnProperty(`wardCode`) === true && initParams.wardCode !== null) {
            _selectedInfo.wardCode = initParams.wardCode;
        }
        //
        //
        // if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
        //     _selectedInfo.wardCode = params.wardCode;
        // }
        // else {
        //     _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        // }
        _preDesign();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {CONNECT_HIS: CUSTOM.CONNECT_HIS});
        setTimeout(function() {
            // selectSickBedList(); > 측정 조회 안하는 버전으로 교체
            selectSickBedListForNew(false, false);
            setRightPatientList("index");
            // 선택 종료 관련
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                _setAddEventForChoiceEnd();
            }
            setAddEvent("index");
        }, 100);
    }
    const deviceSerialCheck = function (data = null) {
        let passingParams = null;
        if(!data){
            passingParams = {
                result: false,
                // msg : `유효하지 않은 시리얼번호 입니다.<br>알파벳 A,C,P 와 숫자6자리로 구성된 시리얼 번호를 확인해주세요`
                msg : _language.PATIENT.MESSAGE.NOT_CORRECT_SERIAL_NUMBER
            }
            return passingParams;
        }
        else{
            let checkDeviceType = /A|P|C/g;
            let checkDeviceNum = /\d/g;
            let checkDeviceKor = /[ㄱ-ㅎㅏ-ㅣ]/g;
            data = data.replaceAll(checkDeviceKor,"");
            let checkType = data.match(checkDeviceType);
            let checkNum = data.match(checkDeviceNum);

            if(checkNum.length < 6){
                console.log("숫자 자릿수 에러 6자리 이상");
                passingParams = {
                    result: false,
                    // msg : `유효하지 않은 시리얼번호 입니다.<br>알파벳 A,C,P 와 숫자6자리로 구성된 시리얼 번호를 확인해주세요`
                    msg : _language.PATIENT.MESSAGE.NOT_CORRECT_SERIAL_NUMBER
                }
            }
                // else if(!checkType){
                //     console.log("디바이스 타입 오류");
                //     passingParams = {
                //         result: true,
                //     }
            // }
            else{
                passingParams = {
                    "result": true,
                    "deviceTypeName" : checkType ?? checkType[0],
                    "deviceType" : checkType ?? (checkType[0] === "A" ) ? 1 : (checkType[0] === "P" ) ? 3 : (checkType[0] === "C" ) ? 2 : 0,
                    "serialNumber" : data.replaceAll(checkDeviceType,"")
                }
                //시리얼 번호다 - 포함 AAA0000-A000000 일떄
                if(data.indexOf("-") !== -1){
                    let splitNumber = data.split("-");
                    passingParams.serialNumber = splitNumber[1].replaceAll(checkDeviceType,"");
                }
                else{
                    passingParams.serialNumber = data.replaceAll(checkDeviceType,"");
                }

            }
            return passingParams
        }
    }

    const register = function(params = null) {
        // emr 연동주기 관리 버전
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_MENU === true) {
            const emr = custom.request.api(GBL.API.URL.MANAGER.EMR.SELECT, {});
            if (emr.result === true) {
                let _e = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`)
                _e.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT = emr.period;
                GBL.CONSTANTS.set(`GLOBAL.FUNCTION_ENVIRONMENT`, _e);
            }
        }
        // 기존에 선택한 병동이 유지되게. edit by zaid 2025.04.25
        initParams = params;
        if(initParams === null || initParams.hasOwnProperty("wardCode") === false) {
            if ($("#wardSelectBoxButton").length > 0) {
                initParams.wardCode =  $("#wardSelectBoxButton").children(".check").val();
            }
        }
        if(initParams === null || initParams.hasOwnProperty("wardCode") === false) {
            if (GBL.ACCOUNT.INFO.wardSimple.wardCode !== undefined) {
                initParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
            }
        }
        if (initParams.hasOwnProperty(`wardCode`) === true && initParams.wardCode !== null) {
            _selectedInfo.wardCode = initParams.wardCode;
        }

        _preDesign();
        let htmlParams = {
            "DEVICE_MANAGEMENT"  : CUSTOM.DEVICE_MANAGEMENT,
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
            CONNECT_HIS: CUSTOM.CONNECT_HIS,
            fallUseInfo: GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.MEASUREMENT_ADD.DEFAULT
        }
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.register , htmlParams);
        $(".use-device-check").hide();

        let date = new Date();
        $("#birthYear").html("");
        $("#birthYear").html(SELECT_UTIL.SET_DATE_SELECT_BOX("YEAR", { START_INFO : 1900 , END_INFO : date.getFullYear()}, "DESC") );
        $("#birthMonth").html("");
        $("#birthMonth").html(SELECT_UTIL.SET_DATE_SELECT_BOX("MONTH", { START_INFO : 1 , END_INFO : 12}));
        $("#birthDay").html("");
        $("#birthDay").html(SELECT_UTIL.SET_DATE_SELECT_BOX("DATE", { START_INFO : 1 , END_INFO : DATE_UTIL.MONTH_LAST_DATE(DATE_UTIL.TO_YEAR(),DATE_UTIL.TO_MONTH())}));
        // $("#birthDay").html(SELECT_UTIL.SET_DATE_SELECT_BOX("DATE", { START_INFO : 1 , END_INFO : 31}));
        if (initParams.hasOwnProperty("measurementCode") === false) {
            $(`.birthday.month`).find(`button`).prop(`disabled`, true);
            $(`.birthday.month`).css(`background-color`, `var(--disabled)`);
            $(`.birthday.date`).find(`button`).prop(`disabled`, true);
            $(`.birthday.date`).css(`background-color`, `var(--disabled)`);
        }
        setRightPatientList("register");

        let thumbtack = false;
        if(params.hasOwnProperty("measurementCode")){
            setMeasurementInfo(params.measurementCode);
        }
        else{
            $(".measuring-end-btn").hide();
            thumbtack = true;
        }
        _runThumbtackDeviceCheck(thumbtack);

        setAddEvent("register");
        custom.etc.removeLoading();
    }
    const _dateSelected = function(choice, obj) {
        $(`#${obj.id}`).val(choice.substr(0, 10));
    }
    const history = function() {
        _preDesign();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.history);
        setHistoryWardSelectBox();
        let nowDate = new Date();
        let parsingDateTime = new Date().toString(`yyyy-MM-dd`); //현재 표시할 값 설정
        let parsingMinDateTime = new Date().addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.VIEW * -1).toString(`yyyy-MM-dd`); //현재 표시할 값 설정
        let pickerOptions = {
            controlType: 'select',
            dateFormat: 'yy-mm-dd', // 일 표시 형식
            yearRange: `1990:${nowDate.getFullYear()}`,
            // dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
            // monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
            // monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
            // yearSuffix: `년`,
            dayNamesMin: _language.PATIENT.WORD.ARRAY_DAYS,
            monthNamesShort: _language.PATIENT.WORD.ARRAY_MONTHS,
            monthNames: _language.PATIENT.WORD.ARRAY_MONTHS,
            yearSuffix: _language.PATIENT.WORD.YEAR,
            minDate: parsingMinDateTime, // 선택 제한을 둘 경우 표시(시작 날짜)
            maxDate: parsingDateTime, // 선택 제한을 둘 경우 표시(종료 날짜)
            showButtonPanel: false,
            onSelect: _dateSelected // 이 부분 설정시 callback 처리 가능함.
        }
        $(`#endDate`).val(nowDate.toString(`yyyy-MM-dd`));
        $(`#endDate`).datetimepicker(pickerOptions);
        $(`#startDate`).val(nowDate.addDays(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.HISTORY.TERM.VIEW * -1).toString(`yyyy-MM-dd`));
        $(`#startDate`).datetimepicker(pickerOptions);

        setHistoryPage(1 , true);
        setAddEvent("history");
        custom.etc.removeLoading();
    }

    // 레포트 자동 다운로드용/ 일반 사용자에게는 노출이 안되는 페이지
    const history2 = function(params = null) {
        _preDesign();
        const find_term = {
            value: null,
            type: null
        }
        if (params.hasOwnProperty(`find_term`) === true && params.find_term !== null) {
            find_term.value = Number(params.find_term);
        }
        if (params.hasOwnProperty(`find_term_type`) === true && params.find_term_type !== null) { // hour/ minutes
            find_term.type = params.find_term_type;
        }
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.history2, {});
        if (find_term.type !== null && find_term.value !== null) {
            let startDate = new Date().toString(`yyyy-MM-dd HH:mm:59`);
            $(`#endDate`).val(startDate);
            if (find_term.type === `hour`) {
                $(`#startDate`).val(new Date(startDate).add({hours: find_term.value * -1}).addSeconds(1).toString(`yyyy-MM-dd HH:mm:00`));
            }
            else if (find_term.type === `minute`) {
                $(`#startDate`).val(new Date(startDate).add({minutes: find_term.value * -1}).addSeconds(1).toString(`yyyy-MM-dd HH:mm:00`));
            }
            let passingParams = {
                "wardCode" : GBL.ACCOUNT.INFO.wardSimple.wardCode,
                "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,
                "measurementStatusList" : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END,CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED],
                "completedStartDateTime" : $("#startDate").val(),
                "completedEndDateTime" : $("#endDate").val(),
                "orderType": 1
            }
            let result = MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParams);
            etc.setHtmlParsing( $("#measuremenetHistoryList") , html.historyListLi , result);
        }
        $(`.measuremenet-history`).addClass(`rendering-done`);
        custom.etc.removeLoading();
    }
    return {
        index: index,
        indexForRefresh: indexForRefresh,
        measurementEndCheck: measurementEndCheck,
        register: register,
        history: history,
        history2: history2,
        pre: pre
    };
};

export { promise }