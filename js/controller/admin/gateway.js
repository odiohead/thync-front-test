"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: SELECT_BOX_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/gateway.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/gateway.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_GATEWAY': LANGUAGE}, true);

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
    const setAddEvent = function(content ="index") {
        const selectBoxCallback = function (choiceBox) {
            let selectObj = $(choiceBox).parents(".select-box");
            selectObj.children(".check").val($(choiceBox).data("code"));
            if(selectObj.attr("id") === "searchOrganSelectBox"){
                setListPage();
            }
        }
        SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);

        CUSTOM.EVENT.HTML.push(".gw-list-li");
        $('.gw-list-li').off("click").on('click', function(e){
            $('.gw-list-li').removeClass("selected");
            $(this).addClass("selected");
            setInfoPage($(this).children(".serial-number").text());
        });
        CUSTOM.EVENT.HTML.push("#gwDeleteBtn");
        $('#gwDeleteBtn').off("click").on('click', function(e){
            let deleteGwParams ={
                requestUserCode: GBL.ACCOUNT.INFO.userCode,
                serialNumber: $("#gwSerialNumber").val(),
            }
            let result =  custom.request.api(GBL.API.URL.MANAGER.GATEWAY.DELETE, deleteGwParams);
            console.log(result);
            if(result.result === true){
                let passingParameter = {
                    time : 3000,
                    text : LANGUAGE.MESSAGE.DELETE,
                    icon : "info"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : LANGUAGE.MESSAGE.FAIL_DELETE,
                    icon : "error"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
        });
        CUSTOM.EVENT.HTML.push("#gwResetBtn");
        $('#gwResetBtn').off("click").on('click', function(e){
            setInfoPage();
        });

        CUSTOM.EVENT.HTML.push("#gwInsertBtn");
        $('#gwInsertBtn').off("click").on('click', function(e){
            insertGateWay("insert")
        });
        CUSTOM.EVENT.HTML.push("#gwModBtn");
        $('#gwModBtn').off("click").on('click', function(e){
            insertGateWay("update")
        });
    }
    const insertGateWay = function (type = null) {
        let dataFormId = "gwDataForm";
        let form = etc.formParser(dataFormId);
        if(etc.formCheck(dataFormId) === true) {
            let insertGwParams ={
                requestUserCode: GBL.ACCOUNT.INFO.userCode,
                organizationCode: form.organizationCode,
                serialNumber: form.serialNumber,
                macAddress: form.macAddress,
                gatewayIp: form.gatewayIp,
                floor: form.floor,
                lcNumber: form.lcNumber,
                fwVersion: form.fwVersion,
                etc: form.etc,
            }
            let result =  custom.request.api(GBL.API.URL.MANAGER.GATEWAY.INSERT, insertGwParams);
            if(result.result === true){
                let passingParameter = {
                    time : 3000,
                    text : LANGUAGE.MESSAGE.REGISTER,
                    icon : "info"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : LANGUAGE.MESSAGE.FAIL_REGISTER,
                    icon : "error"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
        }
    }
    const setInfoPage = function(params = null) {
        console.log("==========setInfoPage",params)
        $("#gateWayInfoView").html(``);
        if(params !== null){
            //그냥 조회gateWayInfo
            let selectParams = {
                "requester" : GBL.ACCOUNT.INFO.userCode,
                "serialNumber" : params
            }
            let result = custom.request.api(GBL.API.URL.MANAGER.GATEWAY.DETAIL, selectParams);
            etc.setHtmlParsing($("#gateWayInfoView"), html.gateWayInfo ,result.gatewayInfo);
            SELECT_BOX_UTIL.SELECT_BOX_ORGAN("organSelectBox");
        }else{
            //리스트 선택
            etc.setHtmlParsing($("#gateWayInfoView"), html.gateWayInfo );
            SELECT_BOX_UTIL.SELECT_BOX_ORGAN("organSelectBox");

        }
        setAddEvent();
    }
    const setListPage = function() {
        let selectParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: $("#searchOrganSelectBox").children(".check").val() !== "" ? $("#searchOrganSelectBox").children(".check").val() : GBL.ACCOUNT.INFO.organizationCode,
            pageNumber: 1,
            count: 999,
        }
        let result = custom.request.api(GBL.API.URL.MANAGER.GATEWAY.SELECT, selectParams);
        console.log(result);
        $("#gateWayListUl").html(``);
        etc.setHtmlParsing($("#gateWayListUl"), html.gwListData ,result);
        setAddEvent();

    }
    const index = function() {
        _preDesign();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
        SELECT_BOX_UTIL.SELECT_BOX_ORGAN("searchOrganSelectBox");
        setInfoPage();
        setListPage();
        setAddEvent();
        custom.etc.removeLoading();

    }
    return {
        index : index,
        pre: pre
    };
};
export { promise }