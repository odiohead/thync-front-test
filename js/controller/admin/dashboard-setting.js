"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {API: DASHBOARD_API} = await import(`/js/custom/constant/data-init/api/dashboard.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/dashboard-setting.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/dashboard-setting.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_DASHBOARD': LANGUAGE}, true);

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
            selectObj.children(".check").val($(choiceBox).data("wardCode"));
            if(selectObj.attr("id") === "dashBoardWardSelectBox"){
                setDashBoardStyleList();
            }
        }
        SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);

        CUSTOM.EVENT.HTML.push("#insertLayout");
        $('#insertLayout').off("click").on('click', function(e){
            let dataFormId = "layoutDataForm";
            let form = etc.formParser(dataFormId);
            if(etc.formCheck(dataFormId) === true) {
                let passingParam = {
                    "monitorLayoutName" : $("#monitorLayoutName").val(),
                    "monitorLayoutNumber" : $("#monitorLayoutNumber").val(),
                    // "wardCode" : $("#wardSelectBoxButton").children(".check").val(),
                    "width" : $("#width").val(),
                    "height" : $("#height").val(),
                    "sort" : $("#sort").val(),
                }
                let insertResult = CONST.UTIL.INSERT_LAYOUT(passingParam);
                if(insertResult.result === true){
                    let passingParameter = {
                        time : 3000,
                        text : `${$("#monitorLayoutName").val()} ${LANGUAGE.MESSAGE.REGISTER}`,
                        icon : "info"
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
                else{
                    let passingParameter = {
                        time : 3000,
                        text : `${$("#monitorLayoutName").val()} ${LANGUAGE.MESSAGE.FAIL}`,
                        icon : "info"
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
                console.log(insertResult);
            }

        });

        CUSTOM.EVENT.HTML.push("#baseLayoutInsert");
        $('#baseLayoutInsert').off("click").on('click', function(e){
            for(let i=0;i<CONST.LAYOUT.BASE_INFO.length;i++){
                CONST.LAYOUT.BASE_INFO[i].requester = GBL.ACCOUNT.INFO.userCode;
                CONST.LAYOUT.BASE_INFO[i].organizationCode = GBL.ACCOUNT.INFO.organizationCode;
                CONST.LAYOUT.BASE_INFO[i].wardCode = $("#wardSelectBoxButton").children(".check").val();
                let insertResult = CONST.UTIL.INSERT_LAYOUT(CONST.LAYOUT.BASE_INFO[i]);
            }
        });
        CUSTOM.EVENT.HTML.push(".layout-list-li");
        $('.layout-list-li').off("click").on('click', function(e){
            $('.layout-list-li').removeClass("selected");
            $(this).addClass("selected");
            setInfoPage($(this).children(".layout-code").text());
        });
        CUSTOM.EVENT.HTML.push("#layout-delete-btn");
        $('#layout-delete-btn').off("click").on('click', function(e){
            let deleteLayoutParams ={
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode : GBL.ACCOUNT.INFO.organizationCode,
                monitorLayoutCode: $("#monitorLayoutCode").val()
            }
            console.log(deleteLayoutParams);
            let result =  custom.request.api(DASHBOARD_API.LAYOUT_DELETE, deleteLayoutParams);
            if(result.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${LANGUAGE.MESSAGE.DELETE}`,
                    icon : "info"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                setInfoPage();
                setDashBoardStyleList();

            }else{
                let passingParameter = {
                    time : 3000,
                    text : `${LANGUAGE.MESSAGE.FAIL_DELETE}`,
                    icon : "error"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
        });
        CUSTOM.EVENT.HTML.push("#updateLayout");
        $('#updateLayout').off("click").on('click', function(e){
            let updateLayoutParams ={
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode : GBL.ACCOUNT.INFO.organizationCode,
                monitorLayoutCode: $("#monitorLayoutCode").val(),
                monitorLayoutName : $("#monitorLayoutName").val(),
                monitorLayoutNumber : $("#monitorLayoutNumber").val(),
                width : $("#width").val(),
                height : $("#height").val(),
                sort : $("#sort").val(),
            }
            let result =  custom.request.api(DASHBOARD_API.LAYOUT_UPDATE, updateLayoutParams);
            if(result.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${LANGUAGE.MESSAGE.EDIT}`,
                    icon : "info"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                setInfoPage();
                setDashBoardStyleList();

            }else{
                let passingParameter = {
                    time : 3000,
                    text : `${LANGUAGE.MESSAGE.FAIL_EDIT}`,
                    icon : "error"
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
        });
    }
    const setInfoPage = function(params = null) {
        $("#dashBoardBaseInfo").html(``);
        if(params !== null){
            let selectParams = {
                "requester" : GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
                "monitorLayoutCode" : params
            }
            let selectResult = custom.request.api(DASHBOARD_API.LAYOUT_SELECT_DETAIL, selectParams);
            etc.setHtmlParsing( $("#dashBoardBaseInfo") , html.dashboardInfo , selectResult.monitorLayout );
        }else{
            //리스트 선택
            etc.setHtmlParsing( $("#dashBoardBaseInfo") , html.dashboardInfo );
        }
        let wardList = [];
        let _w =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        // 병실이 등록된 병동만 보여준다.
        if(!_w){
            return false;
        }
        for (let i = 0; i < _w.length; i++) {
            if (_w[i].wardTotalSickBed > 0) {
                wardList.push(_w[i]);
            }
        }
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
    const setDashBoardStyleList = function () {
        let searchParams = {
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,

            pageNumber : 1,
            count : 9999,
        }
        let selectResult = custom.request.api(DASHBOARD_API.LAYOUT_SELECT, searchParams);
        custom.etc.console.log(selectResult);
        $("#dashBoardListUl").html(``);
        etc.setHtmlParsing($("#dashBoardListUl"), html.dashboardList , selectResult);

        setAddEvent();

    }
    const index = function() {
        _preDesign();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        let params = {};
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index , params);
        let wardList = [];
        let _w =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        // 병실이 등록된 병동만 보여준다.
        if(!_w){
            return false;
        }
        for (let i = 0; i < _w.length; i++) {
            if (_w[i].wardTotalSickBed > 0) {
                wardList.push(_w[i]);
            }
        }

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
        //대시보드 리스트 검색 병동 정보
        let selectData2 ={
            list : wardList,
            type : "ward",
            setSelectBoxID : "#dashBoardWardSelectBox"
        }
        if(GBL.ACCOUNT.INFO.wardSimple){
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData2 , GBL.ACCOUNT.INFO.wardSimple.wardCode);
        }else{
            SELECT_UTIL.SET_WARD_SELECT_BOX(selectData2);
        }
        setDashBoardStyleList();
        setInfoPage();
        setAddEvent();
        custom.etc.removeLoading();

    }
    return {
        index : index,
        pre: pre
    };
};
export { promise }