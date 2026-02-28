"use strict";


const promise = async() => {
    const {CONST: CONST} = await import(`/js/custom/constant/admin-setting.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/mypage.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const ignoreAuthAction = [];
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    let modUserCode = null;
    let backPage = null;
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/mypage.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_MYPAGE': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/mypage.css`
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
    const _preDesign = function() {
        // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
        // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
        $(".nav").hide();
        if(action === "index"){
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, _afterForHeader);
        }

    }
    const setAddEvent = function(content ="index") {
        if (content === "index"){
            CUSTOM.EVENT.HTML.push(`#my-page-data-form`);
            $(`#my-page-data-form`).off("keyupdown").on("keydown", function (e) {
                let charCode = (typeof e.which == "number") ? e.which : e.keyCode;
                if(charCode === 13) { //enter
                    updateAccountUser();
                }
            });
            $(".add-complete-btn").attr("disabled" , true);

            CUSTOM.EVENT.HTML.push(`.add-cancel-btn`);
            $(`.add-cancel-btn`).off("click").on("click", function () {
                console.log("-------이전 페이지 이동??----------");
                etc.move(backPage);
            });
            CUSTOM.EVENT.HTML.push(`.password-reset-btn`);
            $(`.password-reset-btn`).off("click").on("click", function () {
                updateAccountUser();
            });
            CUSTOM.EVENT.HTML.push(`.my-page .info-input-div .input`);
            $(`.my-page .info-input-div .input`).off("keyup").on("keyup", function (e) {
                etc.stopBubbling(e);
                let msg = "";
                if($(this).attr("id") === "modPassword"){
                    if($(this).val().length < 8){
                        msg = _language.ADMIN_MYPAGE.SETTING.PASSWORD_ALPHABETS_NUMBER;
                    }
                    else if(!passwordCheck($(this).val())){
                        msg = _language.ADMIN_MYPAGE.SETTING.PASSWORD_ALPHABETS_OR_NUMBER;
                    }
                    else{
                        msg = "";
                    }
                }
                if($(this).attr("id") === "passwordCheck"){
                    if($(this).val() !== $("#modPassword").val()){
                        msg = _language.ADMIN_MYPAGE.SETTING.PASSWORD_INCORRECT;
                    }
                    else if(!$(this).val()){
                        msg = "";
                    }
                }
                if(msg !==""){
                    if($(this).parents(".info-input-div .input-cont").children(".invalidFeedback").length <= 0 ){
                        $(this).addClass("isInvalid");
                        $(this).parents(".info-input-div .input-cont").append(`<div class="fr invalidFeedback ">${msg}</div>`);
                    }
                }
                else{
                    $(this).parents(".info-input-div .input-cont").children(".invalidFeedback").remove();
                    $(this).removeClass("isInvalid");
                }
                let insertParams = {
                    "name" : $("#accountName").val(),
                    "email" : $("#accountEmail").val(),
                    "modPassword" : $("#modPassword").val(),
                    "password" : $("#password").val(),
                }
                if(checkUpdateAccountInfo(insertParams , false)){
                    $(".btn-list .add-complete-btn").addClass("selected");
                    $(".btn-list .add-complete-btn").prop("disabled",false);
                }
                else{
                    $(".btn-list .add-complete-btn").removeClass("selected");
                    $(".btn-list .add-complete-btn").prop("disabled",true);
                }
            });

        }
    }
    const passwordCheck = function (password = null) {
        let passwordCheck = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,20}$/;
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            passwordCheck = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,20}$/;
        }
        return password.match(passwordCheck);
    }
    const checkUpdateAccountInfo = function(param = null , msgView = true){
        if(!param){
            return false;
        }
        let errMsg = "";
        if(param.name !== $("#accountName").data("original") || param.email !== $("#accountEmail").data("original")){
            return true
        }
        if(param.modPassword !== $("#passwordCheck").val()){
            errMsg = _language.ADMIN_MYPAGE.MESSAGE.INCORRECT_REPEAT_PASSWORD
        }
        if(errMsg ===""){
            return true;
        }
        else{
            if(msgView === true){
                let passingParameter = {
                    time : 3000,
                    heading : _language.ADMIN_MYPAGE.MESSAGE.ACCOUNT_ERROR,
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
        if(etc.formCheck("my-page-data-form") === true) {
            let updateResult,updateResultAccount, errMsg, passingParameter;
            if (String.isNullOrWhitespace($("#password").val().trim()) === false) {
                if (custom.etc.processMemberPassword() !== $("#password").val().trim()) {
                    custom.etc.customToastForError("'현재 비밀번호'가 일치하지 않습니다.");
                    return false;
                }
                if($("#password").val().trim() === $("#modPassword").val().trim()){
                    custom.etc.customToastForError(_language.ADMIN_MYPAGE.MESSAGE.PASSWORD_SAME_AS_CURRENT);
                    // passingParameter = {
                    //     time : 3000,
                    //     heading : _language.ADMIN_MYPAGE.MESSAGE.ACCOUNT_ERROR,
                    //     text : errMsg,
                    //     icon : "error",
                    //     loader:false
                    // }
                    // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    return false;
                }
                if($("#modPassword").val().trim() !== $("#passwordCheck").val().trim()){
                    custom.etc.customToastForError(_language.ADMIN_MYPAGE.MESSAGE.PASSWORD_CONFIRM_MISMATCH);
                    return false;
                }
                else if(!passwordCheck($("#modPassword").val().trim())){
                    custom.etc.customToastForError(_language.ADMIN_MYPAGE.MESSAGE.INPUT_PASSWORD_AGAIN);
                    return false;
                }
                else{
                    passingParameter = {
                        "requester" : GBL.ACCOUNT.INFO.userCode,
                        "userCode" : modUserCode,
                        "password" : $("#password").val().trim(),
                        "newPassword" :  $("#modPassword").val().trim(),
                    };
                    updateResult = custom.request.api("/Account/UpdatePassword", passingParameter);
                }
            }
            let updateParamAccount = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "userCode": modUserCode,
                "wardCode": $("#accountWard").data("ward-code"),
                "name" : $("#accountName").val(),
                "email" : $("#accountEmail").val(),
                "level": parseInt($("input[name=accountLevel]:checked").val()),
            }
            if (updateResult !== undefined) {
                updateParamAccount['lastUpdatePwDateTime'] = new Date().toString("yyyy-MM-dd HH:mm:ss");
                // updateParamAccount['lastUpdatePwDateTime'] = `2025-01-01 00:00:00`;
            }
            updateResultAccount = custom.request.api("/Account/UpdateAccount", updateParamAccount);

            if(updateResult === undefined && updateResultAccount === undefined){
                // let passingParameter = {
                //     time : 3000,
                //     bg : 'bgRed',
                //     // text : _language.ADMIN_MYPAGE.MESSAGE.FAILED_PASSWORD_EDIT,
                //     text : _language.ADMIN_MYPAGE.MESSAGE.FAILED_ACCOUNT_EDIT,
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForError(_language.ADMIN_MYPAGE.MESSAGE.FAILED_ACCOUNT_EDIT);
            }
            else{
                // let passingParameter = {
                //     time : 3000,
                //     bg : 'bgBlue',
                //     // text : _language.ADMIN_MYPAGE.MESSAGE.PASSWORD_EDIT,
                //     text : _language.ADMIN_MYPAGE.MESSAGE.ACCOUNT_EDITED,
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);

                custom.etc.customToastForError(_language.ADMIN_MYPAGE.MESSAGE.ACCOUNT_EDITED);
                custom.etc.processMemberPassword(`set`, $("#modPassword").val().trim());
                // 이메일, 닉네임 변경
                GBL.ACCOUNT.INFO = JSON.parse(CookieHelper.get('userAccount'));
                GBL.ACCOUNT.INFO.name = $("#accountName").val();
                GBL.ACCOUNT.INFO.email = $("#accountEmail").val();
                CookieHelper.set('userAccount', JSON.stringify(GBL.ACCOUNT.INFO), null);
                $(`.header-info-color.span.info-member-name`).text(GBL.ACCOUNT.INFO.name);
                index();
            }
            // console.log(updateResult);
        }

    }



    const index = function(param = null) {
        _preDesign();
        backPage = `/`;
        if(param != null){
            backPage = param.backPage;
        }
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html("");
        let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        let selectData ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#wardSelectBoxButton"
        }
        let selectParam = {
            "requester": GBL.ACCOUNT.INFO.userCode,
            "organizationCode": GBL.ACCOUNT.INFO.organizationCode,
            "id" : GBL.ACCOUNT.INFO.id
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
        GBL.CONSTANTS.set(`CONSTANTS`, Array.deepCopy(_l), true);
        let selectDetail = custom.request.api("/Account/SelectAccountSimple",selectParam);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index , selectDetail.userAccountSimple);
        if(selectDetail.userAccountSimple){
            modUserCode = selectDetail.userAccountSimple.userCode;
        }

        setAddEvent(action);
        custom.etc.removeLoading();
    }
    return {
        pre: pre,
        index : index
    };
};
export { promise }