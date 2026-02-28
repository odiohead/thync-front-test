"use strict";
const promise = async() => {
    const {CONST: CONST} = await import(`/js/custom/constant/admin-setting.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {UTIL: USER_UTIL} = await import(`/js/custom/constant/util/admin/user.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/user-setting.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const ignoreAuthAction = [];
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    let modUserCode = null;
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/user-setting.js${ver_string}${String.generateRandom(6)}`);
    LANGUAGE.INIT(USER_CONST);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_USER': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/admin-setting.css`
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const _afterForLeft = function() {
        console.log("_afterForLeft");
    }
    /**
     * 헤더메뉴 처리 후 필요한 처리 함수
     * @description 헤더메뉴 처리 후 혹시 필요할지 모르는 후 처리를 기술한다.
     * @returns {void}
     */
    const _afterForHeader = function() {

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
        else{
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.registerHeader, _afterForHeader);
        }
        // 레프트 세팅
        PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
    }
    const setAddEvent = function(content ="index") {
        if (content === "index") {
            CUSTOM.EVENT.HTML.push(`.common-search-input .search-input-enter`)
            $(`.common-search-input .search-input-enter`).off("keydown").on("keydown", function (e) {
                $(`.common-search-input .btn-clear`).addClass("active");
                if(e.keyCode === 13){
                    e.preventDefault();
                    SelectUserListPage();
                }
            });
            CUSTOM.EVENT.HTML.push(`.user-add-btn`)
            $(`.user-add-btn`).off("click").on("click", function () {
                register();
            });
            CUSTOM.EVENT.HTML.push(`.user-list .checkbox-box`)
            $(`.user-list .checkbox-box`).off("click").on("click", function () {
                allDeleteBtnCheck();
            });
            CUSTOM.EVENT.HTML.push(`#accountListAllCheck`)
            $(`#accountListAllCheck`).off("click").on("click", function () {
                let checkType = $(this).is(":checked");
                $("#user-list-section").find(".checkbox").each(function (index , items) {
                    $(items).prop("checked" , checkType);
                });
                allDeleteBtnCheck();
            });
            CUSTOM.EVENT.HTML.push(`.user-mod-btn`)
            $(`.user-mod-btn`).off("click").on("click", function () {
                register({"id" : $(this).parents(".user-list").data("id")});
            });

            CUSTOM.EVENT.HTML.push(`.common-search-input .btn-clear`);
            $(`.common-search-input .btn-clear`).off("click").on("click", function (e) {
                e.preventDefault();
                $(`.search-input-enter`).val("");
                SelectUserListPage();
                $(this).removeClass("active");
            });

            const customAlertUserDelete = function({deleteFunction, passingParam=null}){
                let modalId = "customAlertForAdminUserDelete";
                const okBtnCallback = function (params) {
                    deleteFunction(passingParam);
                    modal.globalClose(params);
                }
                const cancelBtnCallback = function (params) {
                    modal.globalClose(params);
                }

                let initParameter = {
                    msg: `<p class="customAlertText">${_language.ADMIN_USER.MESSAGE.DELETE_ACCOUNT}</p>`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ADMIN_USER.MESSAGE.NO}</span></button>`,
                            isUse: true,
                            callback :[{ name : cancelBtnCallback, params : [modalId] }]
                        },
                        ok : {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.ADMIN_USER.MESSAGE.YES_DELETE}</span></button>`,
                            callback :[{ name : okBtnCallback , params : [modalId] }]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
            }

            CUSTOM.EVENT.HTML.push(`.user-del-btn`)
            $(`.user-del-btn`).off("click").on("click", function () {
                let passingParam = {
                    "requester" : GBL.ACCOUNT.INFO.userCode,
                    "userCode" : $(this).parents(".user-list").data("userCode")
                }
                let deleteFunction = userDelete;
                customAlertUserDelete({deleteFunction, passingParam})
            });
            CUSTOM.EVENT.HTML.push(`.user-delete-btn`)
            $(`.user-delete-btn`).off("click").on("click", function () {
                let deleteFunction = userListDelete;
                customAlertUserDelete({deleteFunction})
            });


        }
        if (content === "register") {
            const selectBoxCallback = function (choiceBox) {
                let selectObj = $(choiceBox).parents(".select-box");
                if(choiceBox.data("type") === "ward"){
                    selectObj.children(".check").val($(choiceBox).data("wardCode"));
                    if($(".user-register ").hasClass("update")){
                        $(".add-complete-btn").addClass("selected")
                    }
                }
                else if(choiceBox.data("type") === "device"){
                    selectObj.children(".check").val($(choiceBox).data("code"));
                }

            }
            SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);
            CUSTOM.EVENT.HTML.push(`.add-cancel-btn`);
            $(`.add-cancel-btn`).off("click").on("click", function () {
                index();
            });
            CUSTOM.EVENT.HTML.push(`.add-complete-btn`);
            $(`.add-complete-btn`).off("click").on("click", function () {
                if($(".user-register").hasClass("update")){
                    updateAccountUser();
                }
                else{
                    insertAccountUser();
                }
            });

            const email_check = function(email) {
                var regex=/([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
                return (email != '' && email != 'undefined' && regex.test(email));
            }
            const idCheck = function(id) {
                const regex = /^[a-zA-Z][a-zA-Z0-9.]{4,14}$/;
                return regex.test(id);
            }
            CUSTOM.EVENT.HTML.push(`.user-register .info-input-div .input`);
            $(`.user-register .info-input-div .input`).off("keyup").on("keyup", function (e) {
                etc.stopBubbling(e);
                let msg = "";
                if ($(this).attr("id") === "accountId") {
                    if ($(this).val().length > 0) {
                        if(idCheck($(this).val()) === true) {
                            $(this).removeClass("invalid-feedback");
                            $(this).siblings(".invalid-txt").css("display", "none")
                        }
                        else {
                            $(this).siblings(".invalid-txt").css("display", "block");
                        }
                    }
                    else {
                        $(this).addClass("invalid-feedback")
                    }
                }
                if ($(this).attr("id") === "accountName") {
                    if ($(this).val().length > 0) {
                        $(this).removeClass("invalid-feedback")
                    }
                    else {
                        $(this).addClass("invalid-feedback")
                    }
                }
                if ($(this).attr("id") === "accountEmail") {
                    if ($(this).val().length > 0) {
                        if(!email_check($(this).val())) {
                            $(this).siblings(".invalid-txt").css("display","block")
                        }
                        else{
                            $(this).removeClass("invalid-feedback")
                            $(this).siblings(".invalid-txt").css("display","none")
                        }
                    }
                    else {
                        $(this).addClass("invalid-feedback")
                    }
                }
                if ($(this).attr("id") === "passwordCheck") {
                    if ($(this).val().length > 0) {
                        $(this).removeClass("invalid-feedback")
                    }
                    else{
                        $(this).addClass("invalid-feedback")
                    }
                }
                if ($(this).attr("id") === "password"){
                   if($(this).val().length < 8){
                       msg = `${LANGUAGE.SETTING.PASSWORD_NUMBER}`;
                   }
                   else if(!passwordCheck($(this).val())){
                        msg = `${LANGUAGE.SETTING.PASSWORD_ALPHABETS_NUMBER}`;
                   }
                }
                if($(this).attr("id") === "passwordCheck"){
                    if($(this).val() !== $("#password").val()){
                        msg = `${LANGUAGE.SETTING.PASSWORD_INCORRECT}`;
                    }
                    else if(!$(this).val()){
                        msg = "";
                    }
                }
                if(msg !== "") {
                    if($(this).parents(".info-input-div").children(".invalidFeedback").length <= 0 ){
                        $(this).addClass("isInvalid");
                        $(this).parents(".info-input-div").append(`<div class="fr invalidFeedback ">${msg}</div>`);
                    }
                    else {
                        $(this).parents(".info-input-div").find(`.invalidFeedback`).html(msg);
                    }
                }
                else{
                    $(this).parents(".info-input-div").children(".invalidFeedback").remove();
                    $(this).removeClass("isInvalid");
                }
                let insertParams = {
                    "id" : $("#accountId").val(),
                    "password" : $("#password").val(),
                    "wardCode" : $("#wardSelectBoxButton").children(".check").val(),
                    "email" : $("#accountEmail").val(),
                    "department" : $("#accountDepartment").val(),
                    "name" : $("#accountName").val(),
                    "level" : parseInt($("input[name=accountLevel]:checked").val()),
                }
                if(checkInsertAccountInfo(insertParams , false)){
                    $(".btn-list .add-complete-btn").addClass("selected");
                    $(".btn-list .add-complete-btn").prop("disabled",false);
                }
                else{
                    $(".btn-list .add-complete-btn").removeClass("selected");
                    $(".btn-list .add-complete-btn").prop("disabled",true);
                }
            });
            CUSTOM.EVENT.HTML.push(`.user-register.update .info-input-div .input`);
            $(`.user-register.update .info-input-div .input`).off("keyup").on("keyup", function (e) {
                etc.stopBubbling(e);
                if($(this).val() !== $(this).data("original")) {
                    console.log("수정 정보 확인");
                    $(".add-complete-btn").addClass("selected");
                }
            });
            CUSTOM.EVENT.HTML.push(`.password-reset-btn`);
            $(`.password-reset-btn`).off("click").on("click", function (e) {
                etc.stopBubbling(e);
                let params = {
                    "id" : $("#accountId").val(),
                    "email" : $("#accountEmail").data("original")
                }
                let result = custom.request.api("/AccountUtil/FoundAccountPassword" , params);
                console.log(result);
            });

        }
    }
    const userListDelete = async function () {
        let deleteList = [];
        $("#user-list-section").find(".checkbox").each(await function (index , items) {
            if($(items).is(":checked")){
                let params = {
                    "requester" : GBL.ACCOUNT.INFO.userCode,
                    "userCode" :  $(items).parents(".user-list").data("userCode")
                }
                let result = custom.request.api("/Account/DeleteAccount",params);
                deleteList.push(result);
            }
        });
        let passingParameter = {
            time : 3000,
            text : `${deleteList.length}${_language.ADMIN_USER.MESSAGE.ACCOUNTS_DELETED}`,
            icon : "info",
            loader:false
        }
        Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        SelectUserListPage();
    }
    const userDelete = function (params = null) {
        console.log("=========userDelete=======");
        if(!params){
            return
        }
        let result = custom.request.api("/Account/DeleteAccount",params);
        if(!result.result){
            let passingParameter = {
                time : 3000,
                heading : _language.ADMIN_USER.MESSAGE.DELETION_ERROR,
                text : _language.ADMIN_USER.MESSAGE.ACCOUNT_DELETION,
                icon : "error",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else{
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_USER.MESSAGE.ACCOUNT_DELETED,
                icon : "info",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            $(".user-check .user-delete-btn").removeClass("selected");
            $(".user-check .user-delete-btn").prop("disabled", true);
        }
        SelectUserListPage();
    }
    const allDeleteBtnCheck = function () {
        let count = 0;
        $("#user-list-section").find(".checkbox").each(function (index , items) {
           if($(items).is(":checked")){
               count++;
           }
        });
        if(count > 0){
            $(".user-check .user-delete-btn").removeAttr("disabled");
            $(".user-check .user-delete-btn").addClass("selected");
        }
        else{
            $(".user-check .user-delete-btn").removeClass("selected");
            $(".user-check .user-delete-btn").prop("disabled", true);
        }
    }
    const passwordCheck = function (password = null) {
        let passwordCheck = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,20}$/;
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            passwordCheck = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,20}$/;
        }
        return password.match(passwordCheck);
    }
    const checkInsertAccountInfo = function(param = null , msgView = true){
        if(!param){
            return false;
        }
        let errMsg = "";
        let emailCheck = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i;

        if(!param.id || param.id.length < 5){
            errMsg = _language.ADMIN_USER.MESSAGE.CHECK_ID
        }
        else if(!param.name){
            errMsg = _language.ADMIN_USER.MESSAGE.CHECK_ACCOUNT_NAME
        }
        else if(!param.email || !param.email.match(emailCheck)){
            errMsg = _language.ADMIN_USER.MESSAGE.CHECK_EMAIL
        }
        else if(!param.password){
            errMsg = _language.ADMIN_USER.MESSAGE.INPUT_PASSWORD
        }
        else if(!passwordCheck(param.password)){
            errMsg = _language.ADMIN_USER.MESSAGE.INPUT_PASSWORD_AGAIN
        }
        else if(param.password !== $("#passwordCheck").val()){
            errMsg = _language.ADMIN_USER.MESSAGE.INCORRECT_REPEAT_PASSWORD
        }
        if(errMsg ===""){
            return true;
        }
        else{
            if(msgView === true){
                let passingParameter = {
                    time : 3000,
                    heading : _language.ADMIN_USER.MESSAGE.ACCOUNT_ERROR,
                    text : errMsg,
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            return false;
        }
    }
    const updateAccountUser = function(){
        console.log("========updateAccountUser========");
        const dataFormId = "form-data";
        const form = etc.formParser(dataFormId);
        if(etc.formCheck(dataFormId) === true) {
            let updateResult = null;
            let updateParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "userCode": modUserCode,
                "wardCode": $("#wardSelectBoxButton").children(".check").val(),
                "email": $("#accountEmail").val(),
                "department": $("#accountDepartment").val(),
                "name": $("#accountName").val(),
                "level": parseInt($("input[name=accountLevel]:checked").val()),
            }
            // 개인정보강화
            // 현재 삼성병원만 해당
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
                updateParams['auditMemo'] = $("#auditMemo").val();
            }
            updateResult = custom.request.api("/Account/UpdateAccount", updateParams);
            if(updateResult.result === true){
                let passingParameter = {
                    time : 3000,
                    bg : 'bgBlue',
                    text : `'${$("#accountName").val()}'${_language.ADMIN_USER.MESSAGE.ACCOUNT_EDITED}`,
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                index();
            }
            else{
                let passingParameter = {
                    time : 3000,
                    bg : 'bgRed',
                    text : _language.ADMIN_USER.MESSAGE.FAILED_ACCOUNT_CREAT,
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            console.log(updateResult);
        }
    }
    const insertAccountUser = function(){
        console.log("========insertAccountUser========");
        let insertResult = null;
        let insertParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode": GBL.ACCOUNT.INFO.organizationCode,
            "id": $("#accountId").val(),
            "password": $("#password").val(),
            "wardCode": $("#wardSelectBoxButton").children(".check").val(),
            "email": $("#accountEmail").val(),
            "department": $("#accountDepartment").val(),
            "name": $("#accountName").val(),
            "level": parseInt($("input[name=accountLevel]:checked").val()),
        }
        // 개인정보강화
        // 현재 삼성병원만 해당
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            insertParams['auditMemo'] = $("#auditMemo").val();
        }
        custom.etc.console.log(["insertAccountUser" , insertParams]);
        if(checkInsertAccountInfo(insertParams)){
            insertResult =  custom.request.api("/Account/CreateAccount", insertParams);
            if(insertResult !== null && insertResult.result === true){
                let passingParameter = {
                    time : 3000,
                    bg : 'bgBlue',
                    text : `'${insertResult.userAccountSimple.name}'${_language.ADMIN_USER.MESSAGE.ACCOUNT_CREATED}`,
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                index();
            }
            else{
                let passingParameter = {
                    time : 3000,
                    bg : 'bgRed',
                    text : _language.ADMIN_USER.MESSAGE.FAILED_ACCOUNT_CREAT,
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
        }
        else{
            console.log("계정 정보 입력 오류");
        }
         console.log(insertResult);
    }
    const SelectUserListPage = function(){
        console.log("==========SelectUserListPage=========");
        let passingParams = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "levelList" : USER_UTIL.checkMyLimitedLevel(),
            "search" : $(".common-search-input .search-input-enter").val()
        }
        let response = custom.request.api(GBL.API.URL.ACCOUNT.SELECT_ACCOUNT_SIMPLE_LIST, passingParams);
        $(`#user-list-section`).html("");
        if(!response.userAccountSimpleList){
            $(`.toggle-list`).hide();
            etc.setHtmlParsing($(`#user-list-section`), html.not_found);
        }
        else{
            $(`#user-list-section`).css("overflow-y","scroll")
            if(response.userAccountSimpleList.length < 16){
                $(`#user-list-section`).css("overflow-y","hidden")
            }
            let parsingResponse = {
                userAccountSimpleList: []
            };
            for (let i = 0; i < response.userAccountSimpleList.length; i++) {
                if (USER_CONST.IGNORE_ID.indexOf(response.userAccountSimpleList[i].id.toLowerCase()) === -1) {
                    parsingResponse.userAccountSimpleList.push(response.userAccountSimpleList[i]);
                }
            }
            etc.setHtmlParsing($(`#user-list-section`), html.userList, parsingResponse);
        }
        setAddEvent("index");
    }
    const index = function() {
        _preDesign("index");
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html("");
        // let _l = Array.deepCopy(USER_CONST.LEVEL);
        let _l = Array.deepCopy(GBL.CONSTANTS.get(`APP.USER_CONST`).LEVEL);
        // 개인정보강화
        // 현재 삼성병원만 해당
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === false) {
            delete _l.STRING[_l.CODE.PATIENT];
            delete _l.CODE.PATIENT;
        }
        delete _l.STRING[_l.CODE.MANAGER];
        delete _l.CODE.MANAGER;
        GBL.CONSTANTS.set(`CONSTANTS`, Array.deepCopy(_l), true);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
        SelectUserListPage();
        custom.etc.removeLoading();
    }
    const register = function(param = null) {
        _preDesign("register");
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html("");
        let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        if(wardList.length < 1){
            const _process = function() {
                etc.move(`/admin-setting/ward`);
                modal.globalClose(modalId);
            }
            let modalId = "customAlertForEventDelete";
            let initParameter = {
                msg: `<p class="customAlertText">병동을 우선 생성해 주세요<br>병동설정 페이지로 이동하시겠습니까?</p>`,
                id: modalId,
                isBackgroundClickForClose: false,
                button: {
                    ok: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForOk"><span class="span">네, 이동합니다.</span></button>`,
                        callback: [
                            {
                                name: _process,
                                params: [null]
                            }
                        ]
                    },
                    del: {
                        isUse: false
                    },
                    cancel: {
                        isUse: false
                    }
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        }
        let selectData ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#wardSelectBoxButton"
        }
        // let _l = Array.deepCopy(USER_CONST.LEVEL);
        let _l = Array.deepCopy(GBL.CONSTANTS.get(`APP.USER_CONST`).LEVEL);
        // 개인정보강화
        // 현재 삼성병원만 해당
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === false) {
            delete _l.STRING[_l.CODE.PATIENT];
            delete _l.CODE.PATIENT;
        }
        delete _l.STRING[_l.CODE.MANAGER];
        delete _l.CODE.MANAGER;
        GBL.CONSTANTS.set(`CONSTANTS`, {USER_LEVEL: Array.deepCopy(_l)}, true);
        // console.log("GBL.CONSTANTS.get(`CONSTANTS`)::::", GBL.CONSTANTS.get(`CONSTANTS`));
        if(!param){
            modUserCode = null;
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.userRegister);
            if(GBL.ACCOUNT.INFO.wardSimple){
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , GBL.ACCOUNT.INFO.wardSimple.wardCode);
            }else{
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
            }
        }
        else{
            $(`#settingMenuTitle`).text(_language.ADMIN_USER.SETTING.EDIT_TITLE);
            let selectParam = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode": GBL.ACCOUNT.INFO.organizationCode,
                "id" : param.id
            }
            let selectDetail = custom.request.api("/Account/SelectAccountSimple",selectParam);
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.userModRegister , selectDetail.userAccountSimple);
            if(selectDetail.userAccountSimple){
                modUserCode = selectDetail.userAccountSimple.userCode;
            }
            if(selectDetail.userAccountSimple.ward !== null){
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , selectDetail.userAccountSimple.ward.wardCode);
            }else{
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData);
            }
        }
        setAddEvent("register");
    }
    return {
        pre: pre,
        index : index
    };
};
export { promise }