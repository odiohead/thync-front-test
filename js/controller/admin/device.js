"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: DEVICE_UTIL} = await import(`/js/custom/constant/util/device.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {CONST: ADMIN_SETTIG} = await import(`/js/custom/constant/admin-setting.js${ver_string}`);
    let html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/device-setting.js${ver_string}`);
    const modal_html = await  import(`/template/${GBL.DESIGN.THEME}/content/modal/modal.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    let wardList = null;
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/device-setting.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_DEVICE': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
        html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/device-setting-with-blood-pressure.js${ver_string}`);
    }
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
        html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/device-setting-with-ring-blood-pressure.js${ver_string}`);
    }
    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
        html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/device-setting-with-blood-pressure-all.js${ver_string}`);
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
        if(action === `index`) {
        }
    }
    /**
     * 각 컨트롤러의 헤더/좌측 메뉴 처리 함수
     * @description 각 컨트롤러별 헤더/좌측메뉴가 달라, 맞게 처리하는 함수
     * @returns {void}
     */
    const _preDesign = function(type = "index") {
        // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
        // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
        if(type === "index"){
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, _afterForHeader);
        }
        else if(type === "register"){
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.registerHeader, _afterForHeader);
        }

        // 레프트 세팅
        PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
    }
    const setAddEvent = function(content ="index") {
        const selectBoxCallback = function (choiceBox) {
            let selectObj = $(choiceBox).parents(".select-box");
            if(choiceBox.data("type") === "ward"){
                selectObj.children(".check").val($(choiceBox).data("wardCode"));
                if(choiceBox.data("custom-type") === "ward"){
                    // 병동을 바꾸면 페이지가 1 로 되게 설정
                    $(`${ADMIN_SETTIG.DATA.DEVICE_PAGE[1]}_currentPage`).val(1);
                    setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
                    $(`${ADMIN_SETTIG.DATA.DEVICE_PAGE[3]}_currentPage`).val(1);
                    setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
                    $(`${ADMIN_SETTIG.DATA.DEVICE_PAGE[2]}_currentPage`).val(1);
                    setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                        $(`${ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]}_currentPage`).val(1);
                        setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
                    }
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                        $(`${ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]}_currentPage`).val(1);
                        setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
                    }
                }
            }
            else if(choiceBox.data("type") === "device"){
                selectObj.children(".check").val($(choiceBox).data("code"));
            }
        }
        SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);

        CUSTOM.EVENT.HTML.push(".check-ward-mod");
        $('.check-ward-mod').off("click").on('click', function(e){
            console.log("=========check-ward-mod=========");
            if(checkListCount($(this).parent(".list-status-info").data())){
                let deviceType = $(this).parent(".list-status-info").data("deviceType");
                let params = {
                    "deviceType" : deviceType,
                    "type" : "list",
                    "modalId" : "deviceWardMoveModal"
                }
                deviceWardMoveSelect(params);
            };

        });
        CUSTOM.EVENT.HTML.push(".check-time-reset");
        $('.check-time-reset').off("click").on('click', function(e){
            console.log("=========check-time-reset=========");
            if(checkListCount($(this).parent(".list-status-info").data())){
                let dataInfo = $(this).parent(".list-status-info").data();
                checkListData(dataInfo.deviceType ,"deviceReset" , "deviceResetAlert");
            }

        });
        CUSTOM.EVENT.HTML.push(".device-info-list.ready .device-refresh-btn");
        $('.device-info-list.ready .device-refresh-btn').off("click").on('click', function(e){
            let dataInfo = $(this).parent(".device-info-list").data();
            let msg = _language.ADMIN_DEVICE.MESSAGE.ASK_SELECTED_RESET_DEVICE.replace(`{{dataInfo.serialNumber}}`, dataInfo.serialNumber);
            dataInfo.msg = msg;
            dataInfo.modalId = `deviceResetAlert`;
            dataInfo.type = "single";
            deviceUseTimeReSetConfirm(dataInfo);
        });
        CUSTOM.EVENT.HTML.push(".close-icon");
        $('.close-icon').off("click").on('click', function(e){
            modal.globalClose($(this).data("modalId"));
        });
        CUSTOM.EVENT.HTML.push(".move-ward-ok");
        $('.move-ward-ok').off("click").on('click', function(e){
           // modal.globalClose($(this).data("modalId"));
            if($(this).data("type") === "single"){
                deviceWardInfoUpdate($(this).data());
            }else{
                console.log("리스트");
                checkListData($(this).data("deviceType") ,"wardMove" , $(this).data("modalId"));
            }
        });
        CUSTOM.EVENT.HTML.push(".move-ward-cancel");
        $('.move-ward-cancel').off("click").on('click', function(e){
            modal.globalClose($(this).data("modalId"));
        });

        CUSTOM.EVENT.HTML.push(".device-info-list.ready .ward-select-btn");
        $(".device-info-list.ready .ward-select-btn").off("click").click(function(e) {
            console.log("=============.ward-select-btn==========");
            let dataInfo = $(this).parent(".device-info-list").data();
            dataInfo.type = "single";
            dataInfo.modalId = "deviceWardMoveModal";
            deviceWardMoveSelect(dataInfo);
        });
        CUSTOM.EVENT.HTML.push(".common-search-input .search-input-enter.device-search");
        $(".common-search-input .search-input-enter").off("keyup").keyup(function(e) {
            if($(this).val().toString().length > 0){
                $(".device-search-btn").addClass("selected");
            }
            else{
                $(".device-search-btn").removeClass("selected");
            }
            if(e.keyCode === 13){
                e.preventDefault();
                let barcodeInfo = DEVICE_UTIL.DEVICE_SERIAL_CHECK($(this).val());
                if(barcodeInfo.result === true){
                    $(this).val(barcodeInfo.deviceTypeName+barcodeInfo.serialNumber);
                }
                setSearchInfo();
            }
        });
        CUSTOM.EVENT.HTML.push(".search-sort");
        $('.search-sort').off("click").on('click', function(e) {
            $('.search-sort').removeClass(`selected`);
            $(this).addClass(`selected`);
            if ($(this).attr("data-sort") === "ASC"){
                $(this).attr("data-sort", "DESC");
                $(this).children(".down-arrow-icon").removeClass("ASC");
            }
            else {
                $(this).attr("data-sort", "ASC");
                $(this).children(".down-arrow-icon").addClass("ASC");
            }
            setDeviceListPage({ deviceType : $(this).parents(".list-status-info").data("deviceType") , pageId : $(this).parents(".list-status-info").data("pageId")});
        });
        CUSTOM.EVENT.HTML.push(".check-delete-btn");
        $('.check-delete-btn').off("click").on('click', function(e){
            checkListData($(this).parents(".list-status-info").data("deviceType") ,"deleteDevice" , "deviceDeleteAlert");
        });
        CUSTOM.EVENT.HTML.push(".device-all-check");
        $('.device-all-check').off("click").on('click', function(e){
            let selectObj = $(this).parents(".device-list-view").children(".device-list-ul").find(".check-box");
            let checkValue = $(this).is(":checked");
            selectObj.each(function (index , items) {
                if($(items).hasClass("ready")) {
                    $(items).prop("checked", checkValue);
                }
            });
        });
        CUSTOM.EVENT.HTML.push(".check-box");
        $('.check-box').off("click").on('click', function(e){
            if($(this).hasClass("active")){
                $(this).prop("checked" , false);
            }
            else{
                if($(this).is(":checked")){
                    $(this).prop("checked" , true);
                }
                else{
                    $(this).prop("checked" , false);
                }
            }
        });

        CUSTOM.EVENT.HTML.push(".device-search-btn");
        $('.device-search-btn').off("click").on('click', function(e){
            setSearchInfo();
        });

        CUSTOM.EVENT.HTML.push(".add-cancel-btn.device-register-cancel");
        $('.add-cancel-btn.device-register-cancel').off("click").on('click', function(e){
            let allDeviceCount = 0;
            $(".device-register-list").find(".register-list").each(function (index , items) {
                allDeviceCount++;
            });
            if(allDeviceCount > 0){
                let modalId = "customAlert";
                const okBtnCallback = function (param) {
                    index();
                    modal.globalClose(param);
                }
                const cancelBtnCallback = function (param) {
                    modal.globalClose(param);
                }
                let msg = _language.ADMIN_DEVICE.MESSAGE.ASK_CANCEL;
                let initParameter = {
                    msg: `<p class="customAlertText">${msg}</p>`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ADMIN_DEVICE.MESSAGE.NO}</span></button>`,
                            isUse: true,
                            callback: [{name: cancelBtnCallback, params: [modalId]}]
                        },
                        ok: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForOk">
    <p class="p d-none"></p>
    <span class="span">${_language.ADMIN_DEVICE.MESSAGE.YES_CANCEL}</span></button>`,
                            callback: [{
                                name: okBtnCallback, params: [modalId]
                            }]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
            }
            else{
                index();
            }
        });
        CUSTOM.EVENT.HTML.push("#deviceAddComplete");
        $('#deviceAddComplete').off("click").on('click', function(e){
            insertDevicelist();
        });
        CUSTOM.EVENT.HTML.push(".register-list .device-del-btn");
        $('.register-list .device-del-btn').off("click").on('click', function(e){
            let deviceList = $(this).parents(".device-register-list");
           $(this).parent(".register-list").remove();
            addDeviceCount(deviceList);
        });
        CUSTOM.EVENT.HTML.push(".device-info-list.ready  .device-del-btn");
        $('.device-info-list.ready  .device-del-btn').off("click").on('click', function(e){
            let dataInfo = $(this).parent(".device-info-list").data("serialNumber");
            let _msg = _language.ADMIN_DEVICE.MESSAGE.ASK_DELETE_DEVICE.replace(`{{dataInfo}}`, dataInfo);
            let modalId = "deviceDeleteAlert";
            let deviceInfo = {
                "serialNumber" : $(this).parent(".device-info-list").data("serialNumber"),
                "deviceType" : $(this).parent(".device-info-list").data("deviceType"),
                "modalId" : modalId,
                "msg" : _msg,
                "type" : "single"
            }
            deviceDeleteConfirm(deviceInfo);

        });
        CUSTOM.EVENT.HTML.push(".device-add-btn");
        $('.device-add-btn').off("click").on('click', function(e){
            register();
        });
        CUSTOM.EVENT.HTML.push(".search-input-enter.device");
        $(".search-input-enter.device").off("keyup").keyup(function(e) {
            $(".device-register-btn").addClass("selected");
            if(e.keyCode === 13){
                e.preventDefault();
                let checkDeviceKor = /([a-zA-z][/d])/g;
                let checkType = $(this).val().match(checkDeviceKor);
                // console.log(checkType);

                let barcodeInfo = DEVICE_UTIL.DEVICE_SERIAL_CHECK($(this).val());
                if(barcodeInfo.result === true){
                    $(this).val("");
                    deviceAddList(barcodeInfo.deviceTypeName[0],barcodeInfo.serialFullNumber);
                }else{
                    let passingParameter = {
                        time : 3000,
                        heading : _language.ADMIN_DEVICE.MESSAGE.SERIAL_NUMBER_ERROR,
                        text : barcodeInfo.msg,
                        icon : "error",
                        loader:false
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
            }

        });
        CUSTOM.EVENT.HTML.push(".device-register-btn");
        $(".device-register-btn").off("click").click(function(e) {
            let serialNo = $(".search-input-enter.device").val();
            if(serialNo){
                let barcodeInfo = DEVICE_UTIL.DEVICE_SERIAL_CHECK(serialNo);
                if(barcodeInfo.result === true){
                    $(".search-input-enter.device").val("");
                    deviceAddList(barcodeInfo.deviceTypeName[0],barcodeInfo.serialFullNumber);
                }else{
                    $(this).val();
                    let passingParameter = {
                        time : 3000,
                        heading : _language.ADMIN_DEVICE.MESSAGE.SERIAL_NUMBER_ERROR,
                        text : barcodeInfo.msg,
                        icon : "error",
                        loader:false
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
            }
        });
    }
    const checkListCount = function (params = null) {
        console.log("=====checkListCount=====");
        let count = 0;
        $(`${params.pageId}`).find(".check-box.ready").each(function (index , items) {
            if($(items).is(":checked")){
                count++
            }
        });
        if(count > 0){
            return true;
        }
        else{
            let passingParameter = {
                time : 3000,
                icon : "info",
                text : _language.ADMIN_DEVICE.MESSAGE.SELECT_ONE_OR_MORE_DEVICE,
                loader:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return false;
        }

    }
    const deviceWardInfoListUpdate = async function (params = null) {
        console.log("---------------deviceWardInfoListUpdate----------");
        if(params === null || !params.dataList){
            return false;
        }
        const listWardInfoUpdate =   function (dataList = null) {
            let updateResult = [];
            for(let i = 0 ; i < dataList.length; i++){
                let updateParams = {
                    "serialNumber" : dataList[i].serialNumber,
                    "wardCode" : $("#wardMoveSelectBox").children(".check").val(),
                    "macAddress" : dataList[i].macAddress,
                    "deviceType" : dataList[i].deviceType,
                }
                updateResult.push(DEVICE_UTIL.UPDATE_DEVICE(updateParams));
            }
            return  new Promise(function (resolve  , reject) {
                resolve(updateResult);
            });
        }
        let resultInfo = await listWardInfoUpdate(params.dataList);
        let successCount = 0;
        for(let i = 0; i < resultInfo.length;i++){
            if(resultInfo[i].result === true){
                successCount++;
            }

        }
        let dataInfo = $("#wardMoveSelectBox").children(".label").text();
        let _msg = _language.ADMIN_DEVICE.MESSAGE.MOVE_COUNT_TO_WARD.replace(`{{successCount}}`, successCount);
        _msg = _msg.replace(`{{dataInfo}}`, dataInfo);

        let passingParameter = {
            time : 3000,
            text : _msg,
            loader:false,
            bg : "bgBlue",
        }
        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        modal.globalClose(params.modalId);
        setDeviceListPage({ deviceType : params.deviceType , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[params.deviceType]});

    }
    const checkListData = function (deviceType = null , eventType = null , modalId = null) {
        if(!deviceType || !eventType){
            return false;
        }
        let dataName = ['','mc200m','mt100d','mp100w'];
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            dataName = ['','mc200m','mt100d','mp100w','','','mbp100u'];
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            dataName = ['','mc200m','mt100d','mp100w','','','','','','','mbp100x'];
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            dataName = ['','mc200m','mt100d','mp100w','','','','','','','','mbp100Y'];
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            dataName = ['','mc200m','mt100d','mp100w','','','mbp100u','','','','mbp100x','mbp100Y'];
        }
        let count = 0;
        let readyData = [];
        $(`.device-list.${dataName[deviceType]}`).find(".device-info-list").each(function (index, items) {
            if($(items).hasClass("ready") && $(items).children(".patient-check").children(".check-box").is(":checked")){
                count++;
                readyData.push($(items).data());
            }
        });
        let passingParams = {
            "dataList" : readyData,
            "deviceType" : deviceType,
            "modalId" : modalId
        }
        if(eventType === "wardMove"){
            deviceWardInfoListUpdate(passingParams);
        }
        else if(eventType === "deviceReset"){
            passingParams.msg = _language.ADMIN_DEVICE.MESSAGE.ASK_SELECTED_RESET.replace(`{{count}}`, count);
            passingParams.type = "list";
            deviceUseTimeReSetConfirm(passingParams);
        }
        else if(eventType === "deleteDevice"){
            passingParams.msg = _language.ADMIN_DEVICE.MESSAGE.ASK_SELECTED_DELETE.replace(`{{count}}`, count);
            passingParams.type = "list";
            deviceDeleteConfirm(passingParams)
        }
    }
    const deviceUseTimeReSetConfirm =function (dataParams = null){
        console.log("=======deviceUseTimeReSetConfirm=============");
        if(dataParams === null){
            return true;
        }
        const cancelBtnCallback = function (params) {
            modal.globalClose(params)
        }
        const okBtnCallback = function (params) {
            console.log("okBtnCallback---------");
            if(params.type === "list"){
                deviceUseTimeListReSet(params);
            }
            else{
                deviceUseTimeReSet(params)
            }
        }
        let initParameter = {
            msg: `<p class="customAlertText">${dataParams.msg}</p>`,
            id: dataParams.modalId,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
            <span class="span">${_language.ADMIN_DEVICE.MESSAGE.NO}</span></button>`,
                    isUse: true,
                    callback :[{ name : cancelBtnCallback , params : [dataParams.modalId]}]
                },
                ok : {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForOk">
<p class="img d-none"></p>
<span class="span">${_language.ADMIN_DEVICE.MESSAGE.RESET_DEVICE}</span></button>`,
                    callback :[{ name : okBtnCallback , params : [dataParams]}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const deviceUseTimeListReSet = function (params = null) {
        console.log("=========deviceUseTimeListReSet========");
        let updateResult =[];
        for(let i = 0; i < params.dataList.length; i++){
            let updateParams = {
                "serialNumber" : params.dataList[i].serialNumber,
                "macAddress" : params.dataList[i].macAddress,
                "deviceType" : params.dataList[i].deviceType,
                "deviceUsageInfoReset" : true
            }
            updateResult.push(DEVICE_UTIL.UPDATE_DEVICE(updateParams));
        }
        let successCount = 0 ;
        for(let j = 0 ; j < updateResult.length; j++){
            if(updateResult[j].result === true){
                successCount++;
            }
        }
        let passingParameter = {
            time : 3000,
            text : _language.ADMIN_DEVICE.MESSAGE.SELECTED_COUNT_RESET_DEVICE.replace(`{{successCount}}`, successCount),
            loader:false,
            bg : "bgBlue",
        }
        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        modal.globalClose(params.modalId);
        setDeviceListPage({ deviceType : params.deviceType , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[params.deviceType]});

    }
    const deviceUseTimeReSet = function (params = null) {
        let updateParams = {
            "serialNumber" : params.serialNumber,
            "macAddress" : params.macAddress,
            "deviceType" : params.deviceType,
            "deviceUsageInfoReset" : true
        }
        let updateResult = DEVICE_UTIL.UPDATE_DEVICE(updateParams);
        if(updateResult.result === true){
            modal.globalClose(params.modalId);
            let passingParameter = {
                time : 3000,
                text : `SerialNo-${params.serialNumber} ${_language.ADMIN_DEVICE.MESSAGE.DEVICE_RESET}`,
                loader:false,
                bg : "bgBlue",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            setDeviceListPage({ deviceType : params.deviceType , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[params.deviceType]});
        }
        else{
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_DEVICE.MESSAGE.FAILED_RESET.replace(`{{params.serialNumber}}`, params.serialNumber),
                loader:false,
                bg : "bgBlue",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    const deviceWardInfoUpdate = function (params = null) {
        let updateParams = {
            "serialNumber" : params.serialNumber,
            "wardCode" : $("#wardMoveSelectBox").children(".check").val(),
            "macAddress" : params.macAddress,
            "deviceType" : params.deviceType,
        }
        let updateResult = DEVICE_UTIL.UPDATE_DEVICE(updateParams);
        if(updateResult.result === true){
            modal.globalClose(params.modalId);
            let dataInfo = $("#wardMoveSelectBox").children(".label").text();
            let _msg = _language.ADMIN_DEVICE.MESSAGE.MOVE_DEVICE_TO_WARD.replace(`{{params.serialNumber}}`, params.serialNumber);
            _msg = _msg.replace(`{{dataInfo}}`, dataInfo);
            let passingParameter = {
                time : 3000,
                text : _msg,
                loader:false,
                bg : "bgBlue",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            setDeviceListPage({ deviceType : params.deviceType , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[params.deviceType]});
        }
        else{
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_DEVICE.MESSAGE.FAILED_CHANGED.replace(`{{params.serialNumber}}`, params.serialNumber),
                loader:false,
                bg : "bgBlue",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    const deviceWardMoveSelect = function (params = null) {
        console.log("==============deviceWardMoveSelect=========");
        const setModalWardList = function (datainfo = null) {
            let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            let selectData ={
                list : wardList,
                type : "ward",
                setSelectBoxID : "#wardMoveSelectBox"
            }
            if(datainfo.wardCode){
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , datainfo.wardCode , false , "wardMove");
            }else{
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
            }
            setAddEvent("index");
        }
        let modalObj = null;
        let templateValue = {
            "id": params.modalId,
            "isBackgroundClickForClose": true,
            "modalEventCallback": null,
            "dataInfo" : params,
            "type" : params.type
        }
        modalObj = new modal(templateValue);
        modalObj.open(modal_html.deviceWardMove, templateValue ,[{ "name" : setModalWardList , "params" : [params]}]);
    }
    const deviceDeleteConfirm =function (dataParams = null){
        if(dataParams === null){
            return true;
        }
        const cancelBtnCallback = function (params) {
            modal.globalClose(params)
        }
        const okBtnCallback = function (params) {
            console.log("okBtnCallback---------");
            if(params.type === "list"){
                deleteDeviceList(params);
            }
            else if(params.type === "single"){
                deleteDevice(params.serialNumber , params.deviceType);
            }

            modal.globalClose(params.modalId)
        }
        let initParameter = {
            msg: `<p class="customAlertText">${dataParams.msg}</p>`,
            id: dataParams.modalId,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ADMIN_DEVICE.MESSAGE.NO}</span></button>`,
                    isUse: true,
                    callback :[{ name : cancelBtnCallback , params : [dataParams.modalId]}]
                },
                ok : {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.ADMIN_DEVICE.MESSAGE.DELETE_DEVICE}</span></button>`,
                    callback :[{ name : okBtnCallback , params : [dataParams]}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const setSearchInfo = function () {
        if($("#searchDeviceType").children(".check").val() === ""){
            setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
            setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
            setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
            }
        }
        else if($("#searchDeviceType").children(".check").val() === "1"){
            setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
        }
        else if($("#searchDeviceType").children(".check").val() === "2"){
            setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
        }
        else if($("#searchDeviceType").children(".check").val() === "3"){
            setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
        }
        else {
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                if(Number($("#searchDeviceType").children(".check").val()) === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE) {
                    setDeviceListPage({deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
                }
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                if(Number($("#searchDeviceType").children(".check").val()) === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE) {
                    setDeviceListPage({deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
                }
            }
        }
    }
    const deviceAddList = function (deviceType = null , serialNumber = null) {
        let deviceList = null;
        let passingParams = {
            serialNumber : serialNumber,
            wardCode : $("#wardSelectBoxButton").children(".check").val() ,
            deviceType : ""
        }
        if(deviceType === "A"){ //MC200M
            deviceList = $(".device-register-list.mc200m");
            passingParams.deviceType = 1;
        }
        else if(deviceType === "C"){//MT100D
            deviceList = $(".device-register-list.mt100d");
            passingParams.deviceType = 2;
        }
        else if(deviceType === "P"){//MP100W
            deviceList = $(".device-register-list.mp100w");
            passingParams.deviceType = 3;
        }
        else {
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                if(deviceType === "E"){//MBP100U
                    deviceList = $(".device-register-list.mbp100u");
                    passingParams.deviceType = 6;
                }
            }
        }
        if(deviceList.hasClass("no-device")){
            deviceList.removeClass("no-device");
            deviceList.children(".register-list-view").children(".register-ul").html("");
        }
        etc.setHtmlParsing(deviceList.children(".register-list-view").children(".register-ul"), html.registerList, passingParams);
        addDeviceCount(deviceList);
        setAddEvent();
    }
    const insertDevicelist = async function () {
        const _insertDevicelist =  function (dataLit = null) {
            let deviceInsertResult = [];
            for(let i = 0 ; i < dataLit.length ; i++ ){
                deviceInsertResult.push( DEVICE_UTIL.INSERT_DEVICE(dataLit[i]))
            }
            let successCount = 0;
            let failCount = 0;
            for(let i = 0 ; i < deviceInsertResult.length ; i++ ){
                if(deviceInsertResult[i].result === true){
                    successCount++;
                }else{
                    failCount++;
                }
            }

            return {successCount : successCount , failCount : failCount}
        }
        let deviceInsertList = [];

        $(".device-register-list").find(".register-list").each(function (index , items) {
            let checkSerialNumber = String($(items).data().serialNumber).replace("A", "").replace("C", "").replace("P", "").replace("E", "");
            let deviceData = {
                "wardCode" : $(items).data().wardCode,
                "serialNumber" : $(items).data().serialNumber,
                "deviceType" : $(items).data().deviceType,
                macAddress: custom.etc.getMacaddress($(items).data().deviceType, Number(checkSerialNumber)),
            }
            deviceInsertList.push(deviceData);
        });

        let insertResult = await _insertDevicelist(deviceInsertList);

        if(insertResult.successCount > 0){
            let passingParameter = {
                time : 3000,
                text : `${insertResult.successCount}${_language.ADMIN_DEVICE.MESSAGE.ADD_REGISTERED}`,
                loader:false,
                bg : "bgBlue",

            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            register();
        }
        if(insertResult.failCount > 0){
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_DEVICE.MESSAGE.FAILED_REGISTER.replace(`{{insertResult.failCount}}`, insertResult.failCount),
                loader:false,
                bg : "bgRed",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    const addDeviceCount = function (deviceList = null) {
        let deviceCount = 0;
        $(deviceList).find(".register-list").each(function (index , items) {
            deviceCount++;
        });
        $(deviceList).find(".add-device-count").text(`+ 신규장치 등록 : ${deviceCount}`);
        let allDeviceCount = 0;
        $(".device-register-list").find(".register-list").each(function (index , items) {
            allDeviceCount++;
        });
        if(deviceCount === 0){
            $(deviceList).addClass("no-device")
        }
        if(allDeviceCount > 0){
            $("#deviceAddComplete").addClass("selected");
            $("#deviceAddComplete").attr("disabled",false);
        }else{
            $("#deviceAddComplete").removeClass("selected");
            $("#deviceAddComplete").attr("disabled",true);
        }
    }
    const setDeviceListPage = function(params = {deviceType : 0 , pageId : null , includeUseInfo : true}) {
        console.log("=========setDeviceListPage==========");
        let customOrderCheck = false;
        let pageNumber = 1;
        let pageCount = 15;
        if($(`${params.pageId}_currentPage`).length > 0) {
            pageNumber = Number($(`${params.pageId}_currentPage`).val());
            pageCount = Number($(`${params.pageId}_pageCount`).val());
        }
        if($(".search-input-enter.device-search").val() !== $(".search-input-enter.device-search").data("origin")){
            pageNumber = 1;
        }
        let selectParams = {
            "deviceType" : params.deviceType,
            "pageNumber" : pageNumber,
            "count" : pageCount,
            "includeUseInfo" : params.includeUseInfo,
            "wardCode" : $("#wardSelectBox").children(".check").val(),
            // "orderParamMap" : {
            //     "active" : $(`${params.pageId}_sort_active`).data("sort") ?? "",
            //     "usageTime" : $(`${params.pageId}_sort_time`).data("sort") ?? "" ,
            //     "usageCount" : $(`${params.pageId}_sort_count`).data("sort") ?? ""
            // },
            "search" : $(".search-input-enter.device-search").val()
        }
        $('.search-sort').each(function(index, item) {
            if ($(item).hasClass(`selected`) === true) {
                customOrderCheck = $(item);
                return false;
            }
        });
        if (customOrderCheck !== false) {
            selectParams.orderParamMap = {};
            selectParams.orderParamMap[customOrderCheck.attr(`data-type`)] = customOrderCheck.attr("data-sort");
        }
        let selectTotalParams = {
            "deviceType" : params.deviceType,
            "wardCode" : $("#wardSelectBox").children(".check").val(),
            "pageNumber" : 1,
            "count" : 99999,
        }
        let selectResult = DEVICE_UTIL.SELECT_DEVICE_PAGE(selectParams);
        let deviceUseCount = 0;
        if( $(".search-input-enter.device-search").val() === ""){
            let selectTotalResult = DEVICE_UTIL.SELECT_DEVICE_PAGE(selectTotalParams);
            if(selectTotalResult.deviceRegisterList){
                selectTotalResult.deviceRegisterList.filter(function (items) {
                    if(items.deviceUseStatus === 1){
                        deviceUseCount++;
                    };
                })
            }

        }
        $(params.pageId).html("");
        if(selectResult.deviceRegisterList){
            selectResult.wardList = wardList;
            etc.setHtmlParsing( $(params.pageId) , html.deviceList , selectResult);
            let pagingParameter = {
                prefix: params.pageId.toString().replaceAll("#",""),
                divName: `${params.pageId}-pagination`,
                totalData: selectResult.totalCount,
                callback: setDeviceListPage,
                callbackRun: false,
                pageCount: 15,
                dataPerPage : 15,
                baseParameter : {
                    deviceType : params.deviceType ,
                    pageId : params.pageId,
                    pageNumber : pageNumber
                }
            }
            if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
                if($(".search-input-enter.device-search").val() !== $(".search-input-enter.device-search").data("origin")){
                    pagingParameter.currentPage = pageNumber;
                    pagingParameter.dataPerPage = 15;
                    pagingParameter.pageCount = 15;
                }
                else {
                    pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                    pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                    pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
                }
            }
            Seers.Loader.moduleLoad("paging", "index", pagingParameter);
            $(`${params.pageId}-pagination`).show();
        }
        else{
            $(`${params.pageId}-pagination`).hide();
            etc.setHtmlParsing( $(params.pageId) , html.deviceNotList );
        }

        $(".search-input-enter.device-search").data("origin" , $(".search-input-enter.device-search").val());

        $(`${params.pageId}_total`).html(`Total : ${selectResult.totalCount}`);
        $(`${params.pageId}_active`).html(`Active : ${deviceUseCount}`);
        $(`${params.pageId}_ready`).html(`Ready : ${selectResult.totalCount - deviceUseCount}`);
        $(`${params.pageId}`).parent(".device-list-view").find(".device-all-check").prop("checked",false);

        setAddEvent();
    }
    const deleteDeviceList = async function (dataInfo = null ) {
        console.log("===========deleteDeviceList===========");
        if(!dataInfo){
            return false;
        }
        const listDeviceDelete =  async function (dataList = null) {
            return  new Promise(function (resolve  , reject) {
                let deleteResultList = [];
                for(let i = 0 ; i < dataList.length; i++){
                    let updateParams = {
                        "serialNumber" : dataList[i].serialNumber,
                    }
                    deleteResultList.push(DEVICE_UTIL.DELETE_DEVICE(updateParams));
                }
                resolve(deleteResultList);
            });
        }
        let resultInfo = await listDeviceDelete(dataInfo.dataList);
        let successCount = 0;
        for(let i = 0; i < resultInfo.length;i++){
            if(resultInfo[i].result === true){
                successCount++;
            }
        }
        let passingParameter = {
            time : 3000,
            text : `${successCount}${_language.ADMIN_DEVICE.MESSAGE.COUNT_DELETED}`,
            loader:false,
            bg : "bgBlue",
        }
        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);

        setDeviceListPage({ deviceType : dataInfo.deviceType , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[dataInfo.deviceType]});
    }
    const deleteDevice = function (serialNumber = null , deviceType = null ) {
        console.log("===========deleteDevice===========");
        let deleteParams = {
            "serialNumber" : serialNumber,
        }
        let deleteResult =  DEVICE_UTIL.DELETE_DEVICE(deleteParams);
        if(deleteResult.result === true){
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_DEVICE.MESSAGE.DEVICE_DELETED,
                loader:false,
                bg : "bgBlue",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_DEVICE.MESSAGE.FAILED_DELETE,
                loader:false,
                bg : "bgRed",
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        if(!deviceType){
            setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
            setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
            setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
            }
        }
        else if(deviceType === 1){
            setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
        }
        else if(deviceType === 2){
            setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
        }
        else if(deviceType === 3){
            setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
        }
        else {
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
                if(deviceType === CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE){
                    setDeviceListPage({deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
                }
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                if(deviceType === CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE){
                    setDeviceListPage({deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
                }
            }
        }
    }
    const setIndexPage = async function () {
        wardList = await WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        let selectData ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#wardSelectBox"
        }
        if(GBL.ACCOUNT.INFO.wardSimple){
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , GBL.ACCOUNT.INFO.wardSimple.wardCode , false , "ward");
        }
        else {
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , false , "ward");
        }
        setDeviceListPage({ deviceType : 1 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[1]});
        setDeviceListPage({ deviceType : 2 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[2]});
        setDeviceListPage({ deviceType : 3 , pageId : ADMIN_SETTIG.DATA.DEVICE_PAGE[3]});
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE]});
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            setDeviceListPage({ deviceType: CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE, pageId: ADMIN_SETTIG.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE]});
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            OverlayScrollbars($(`#main-contents`), {
                overflowBehavior: {
                    x: 'scroll',
                    y: 'hidden'
                }
            });
        }
        setAddEvent();
    };
    const index = function() {
        _preDesign("index");
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
        setIndexPage();
        custom.etc.removeLoading();
    }
    const register = function() {
        _preDesign("register");
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.registerIndex);

        let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        let selectData ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#wardSelectBoxButton"
        }
        if(GBL.ACCOUNT.INFO.wardSimple){
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , GBL.ACCOUNT.INFO.wardSimple.wardCode);
        }else{
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
        }

        setAddEvent();
    }
    return {
        index : index,
    };
};
export { promise }