"use strict";

const promise = async() => {
    const {CONST: CONST} = await import(`/js/custom/constant/admin-setting.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/theme-setting.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/theme-setting.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_THEME': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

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
    const _preDesign = function() {
        // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
        // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
        PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, _afterForHeader);
        // 레프트 세팅
        PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
    }
    const updateThemeSetting = function (type = "update") {
        let updateParams = {
            "requester" : GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
            "themeType" : $(".theme-radio:checked").val(),//0 기본 , 1 커스텀
            "userColor" : $("#themeTextColor").val(),
            "userGradient1" : $("#gradientStartColor").val(),
            "userGradient2" : $("#gradientEndColor").val()
        }
        if($(".theme-radio:checked").val() === 0 && type != "update"){
            updateParams.delete("userColor");
            updateParams.delete("userGradient1");
            updateParams.delete("userGradient2");
        }
        if(type === "reset"){
            updateParams = {
                "requester" : GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
                "themeType" : CONST.THEME.DEFAULT.CUSTOM_YN,
                "userColor" : CONST.THEME.DEFAULT.SUB_MENU_COLOR,
                "userGradient1" : CONST.THEME.DEFAULT.HEADER_GRADIENT_START,
                "userGradient2" : CONST.THEME.DEFAULT.HEADER_GRADIENT_END
            }
        }
        let updateResult = custom.request.api("/Manager/UpdateOrganization",updateParams);
        if(updateResult.result === true){
            let passingParameter = {
                time : 3000,
                // text : `테마 설정이 변경되었습니다. 잠시후 재시작 됩니다.`,
                text : _language.ADMIN_THEME.MESSAGE.CHANGED_OK,
                icon : "info",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            setTimeout(function(){
                location.reload();
            },2000);

        }else{
            let passingParameter = {
                time : 3000,
                // heading : "시스템 오류",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                // text : `테마 설정 변경에 실패하였습니다.`,
                text : _language.ADMIN_THEME.MESSAGE.CHANGED_FAIL,
                icon : "error",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    const setAddEvent = function(content ="index") {
        CUSTOM.EVENT.HTML.push(".theme-reset-btn");
        $(".theme-reset-btn").off("click").click(function(e) {
            updateThemeSetting("reset");
        });
        CUSTOM.EVENT.HTML.push(".complete-btn");
        $(".complete-btn").off("click").click(function(e) {
            if ($(this).hasClass(`selected`) === true) {
                updateThemeSetting("update");
            }
        });

        CUSTOM.EVENT.HTML.push(".theme-radio");
        $(".theme-radio").off("change").change(function(e) {
            if($(this).attr("id") === "baseTheme"){
                $(".theme-color-view").removeClass("selected");
                /*
                * 기본색 지정
                * */
                $("#themeTextColor").attr("disabled" , true);
                $("#gradientStartColor").attr("disabled" , true);
                $("#gradientEndColor").attr("disabled" , true);
                $("#themeTextColor").val(CONST.THEME.DISABLED.SELECT_COLOR);
                $("#gradientStartColor").val(CONST.THEME.DISABLED.SELECT_COLOR);
                $("#gradientEndColor").val(CONST.THEME.DISABLED.SELECT_COLOR);
                $(".gradient-view").css("background",`linear-gradient(90deg, ${CONST.THEME.DISABLED.GRADIENT_STAR} 0%, ${CONST.THEME.DISABLED.GRADIENT_END} 100%)`);
                $(".preview-view-haeder").css("background",`linear-gradient(90deg, ${CONST.THEME.DEFAULT.HEADER_GRADIENT_STAR} 0%, ${CONST.THEME.DEFAULT.HEADER_GRADIENT_END} 100%)`);
            }
            else{
                $(".theme-color-view").addClass("selected");
                $("#themeTextColor").attr("disabled" , false);
                $("#gradientStartColor").attr("disabled" , false);
                $("#gradientEndColor").attr("disabled" , false);
                $("#themeTextColor").val(CUSTOM.DESIGN.SUB_MENU_COLOR);
                $("#gradientStartColor").val(CUSTOM.DESIGN.HEADER_GRADIENT_START);
                $("#gradientEndColor").val(CUSTOM.DESIGN.HEADER_GRADIENT_END);
                $(".gradient-view").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
                $(".preview-view-haeder").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
            }
            // 이 부분은 공통함수로 처리, 다른 부분에서도 적용을 위해 계속 보완 필요
            // edit by zaid
            // if($(".theme-select-view .radio-box .check").val() !== $(".theme-radio:checked").val()){
            //     $(".complete-btn").addClass("selected")
            // }
            // else{
            //     $(".complete-btn").removeClass("selected");
            // }
        });
        CUSTOM.EVENT.HTML.push(".select-color");
        $(".select-color").off("change").change(function(e) {
            if($(this).attr("id") === "gradientStartColor"){
                $(".gradient-view").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
                $(".preview-view-haeder").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
            }
            else if($(this).attr("id") === "gradientEndColor"){
                $(".gradient-view").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
                $(".preview-view-haeder").css("background",`linear-gradient(90deg, ${$("#gradientStartColor").val()} 0%,  ${$("#gradientEndColor").val()} 100%)`);
            }
        });
        CUSTOM.EVENT.HTML.push(".theme-preview-view .preview-view-cont .preview-view-btn .button");
        $(".theme-preview-view .preview-view-cont .preview-view-btn .button").hover(function (){
            console.log($(".theme-radio:checked").val());
            if($(".theme-radio:checked").val() === "1"){
                $(this).css("background" ,  $("#themeTextColor").val());
            }
            else{
                $(this).css("background" , CONST.THEME.DEFAULT.SUB_MENU_COLOR);
            }
        }, function () {
            $(this).css("background" ,  "#d8d8d8");
        })
        CUSTOM.EVENT.HTML.push(".designation-color-btn");
        $(".designation-color-btn").off("click").click(function(e) {
            e.preventDefault();
            $("#themeTextColor").trigger("click");
        });
        CUSTOM.EVENT.HTML.push(".start-color-btn");
        $(".start-color-btn").off("click").click(function(e) {
            e.preventDefault();
            $("#gradientStartColor").trigger("click");
        });
        CUSTOM.EVENT.HTML.push(".end-color-btn");
        $(".end-color-btn").off("click").click(function(e) {
            e.preventDefault();
            $("#gradientEndColor").trigger("click");
        });

        etc.formSubmitCheckDisabled(`#form-theme`, `.complete-btn`, `update`, function(disabled) {
            if (disabled === true) {
                $(`.complete-btn`).removeClass(`selected`);
            }
            else if (disabled === false) {
                $(`.complete-btn`).addClass(`selected`);
            }
        } );
    }
    const selectOrganization = function () {
        let params = {
            "requester" : GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
        }
        let selectResult = custom.request.api("/Manager/SelectOrganization" , params);
        return selectResult;
    }
    const setPage = function () {
        let passingParam = selectOrganization();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index ,passingParam.organization);
        setAddEvent();
    }
    const index = function() {
        _preDesign();
        setPage();
        custom.etc.removeLoading();
    }
    return {
        index : index,
    };
};
export { promise }