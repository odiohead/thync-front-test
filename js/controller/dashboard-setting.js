"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}`);
    const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {UTIL: SELECT_WARD_BOX_UTIL} = await import(`/js/custom/constant/util/select-ward-box.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {EVENT: DRAG_DROP_EVENT} = await import(`/js/custom/constant/event/drag-drop.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
    const {CONST: DASHBOARD_DESIGN_CLASS_CONST} = await import(`/js/custom/constant/monitoring/dashboard.js${ver_string}`);
    const {CONST: DASHBOARD_DISPLAY_TYPE_CONST} = await import(`/js/custom/constant/dashboard-display-type.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/dashboard-setting.js${ver_string}`);
    const ignoreAuthAction = [];
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/dashboard-setting.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'DASHBOARD_SETTING': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    const _selectedInfo = {
        wardCode: null,
        choiceMonitor: null
    }
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/dashboard-setting.css${ver_string}`
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const _setSelectedMonitor = function() {
        if ($(".monitor-card.selected").length > 0) {
            _selectedInfo.choiceMonitor = Array.deepCopy(JSON.parse($(".monitor-card.selected").attr(`data-info`)));
        }
    }
    const _isLayoutChange = function() {
        // 현재 레이아웃을 변경하고 바로 환자를 등록하면 기존 레이아웃에 등록이 돼, 사용자가 버그로 인식한다.
        // 제한한다. by zaid 24.05.17
        let displayType = $(`#dashboard-auto`).is(`:checked`) === true ? Number($(`#dashboard-auto`).val()) : 0;
        if (_selectedInfo.choiceMonitor.monitorLayoutCode !== $(`.monitoring-type-btn`).attr(`data-code`) || Number(_selectedInfo.choiceMonitor.displayType) !== displayType) {
            custom.etc.customToastForError(`먼저 레이아웃을 변경하고, 환자를 등록하세요!`);
            return true;
        }
        return false;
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
        if (action === `index`) {
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header);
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
            //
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
            // 병동 셀렉트 박스 추가
            $(`#wardSelectBoxButton`).remove();
            SELECT_WARD_BOX_UTIL._MAKE_SELECT_BOX(_selectedInfo, {
                'parent': `.ward-select-box-button`,
                'box': `.select-ward-box`,
                'option-list': `.option-list`,
                'option-item': `.option-item`,
                'label': `.label`,
                'selected-class': `selected`,
                'box-id': 'wardSelectBoxButton',
            }, {
                'width': `width: 216px;`,
                'height': `height: 32px;`,
                'margin-left': `margin-left: 20px;`,
            });
        }
    }
    const selectPatientList = async function (type = null) {
       custom.etc.console.log("=============selectPatientList=========");
        let selectSickRoomParams = {
            wardCode : $("#wardSelectBoxButton").children(".check").val(), // 환자 검색쪽에 있는 부분은 필요없어서 주석처리
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode
        };
        if( $("#sickRoomSelectBox").children(".check").val() !== ""){
            selectSickRoomParams.sickRoomCode = $("#sickRoomSelectBox").children(".check").val();
        }
        let sickRoomList = await custom.request.api("/Manager/SelectSickBed", selectSickRoomParams);
        // 미리 조회하고 저장하고 있는 global 변수로 처리
        // edit by zaid, 2023.09.01
        // let selectMesurementParams = {
        //             wardCode : $("#wardSelectBox").children(".check").val(),
        //             sickRoomCode : $("#sickRoomSelectBox").children(".check").val(),
        //             measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
        //             measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START,CUSTOM.MEASUREMENT.STATUS.CODE.WAITING],
        //             search : $("#patientSearch").val()
        //         }
        // let measurementList =  await MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(selectMesurementParams);
        if(sickRoomList.sickBedList){
            for(let i = 0; i < sickRoomList.sickBedList.length ; i++){
                sickRoomList.sickBedList[i].viewCheck = true;
                $.each(sickRoomList.sickBedList[i].sickBedDisplayCodeList , function (index , items) {
                    if($(".monitor-card.selected").length > 0){
                        if(items.displayCode === $(".monitor-card.selected").data("info").displayCode){
                            sickRoomList.sickBedList[i].viewCheck = false;
                        }
                    }
                });
                if($("#alreadyListView").is(":checked")){
                    sickRoomList.sickBedList[i].viewCheck = true;
                }
                if(sickRoomList.sickBedList[i].measurementCode != null) {
                    // 미리 조회하고 저장하고 있는 global 변수로 처리
                    // edit by zaid, 2023.09.01
                    // for(let j = 0 ; j < measurementList.measurementInfoSimpleList
                    //     .length; j++){
                    //     if(sickRoomList.sickBedList[i].measurementCode === measurementList.measurementInfoSimpleList[j].measurementCode){
                    //         sickRoomList.sickBedList[i].patientName = measurementList.measurementInfoSimpleList[j].name;
                    //         sickRoomList.sickBedList[i].gender = measurementList.measurementInfoSimpleList[j].gender;
                    //         sickRoomList.sickBedList[i].age = measurementList.measurementInfoSimpleList[j].age;
                    //     }
                    // }
                    if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${sickRoomList.sickBedList[i].sickBedCode}`) === true) {
                        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${sickRoomList.sickBedList[i].sickBedCode}`)}`);
                        sickRoomList.sickBedList[i].patientName = _m.name;
                        sickRoomList.sickBedList[i].gender = _m.gender;
                        sickRoomList.sickBedList[i].age = _m.age;
                    }
                }
            }
        }
        let passingParam = {
            "measurementList" : sickRoomList.sickBedList
        }
        $(".right-cont-aside .search-list .patient-list").html("");
        etc.setHtmlParsing($(".right-cont-aside .search-list .patient-list"),html.rightPatientList,passingParam);
        setAddEvent(action);
    }
    // const selectPatientList_old = async function (type = null) {
    //    custom.etc.console.log("=============selectPatientList=========");
    //     let params = {
    //         wardCode : $("#wardSelectBox").children(".check").val(),
    //         sickRoomCode : $("#sickRoomSelectBox").children(".check").val(),
    //         measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
    //         measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START,CUSTOM.MEASUREMENT.STATUS.CODE.WAITING],
    //         search : $("#patientSearch").val()
    //     }
    //     let measurementList =  await MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(params);
    //     let dashBoardListData = await CONST.UTIL.SYNC_GET_DISPLAY_INFO( $(".monitor-card.selected").data("info").displayCode ,true );
    //
    //    custom.etc.console.log(measurementList , dashBoardListData);
    //     for(let i = 0 ; i < measurementList.measurementInfoSimpleList.length; i++){
    //         measurementList.measurementInfoSimpleList[i].viewCheck = true;
    //         if(dashBoardListData.sickBedDatas){
    //             for(let j = 0 ; j < dashBoardListData.sickBedDatas.length; j++){
    //                 if(measurementList.measurementInfoSimpleList[i].measurementCode === dashBoardListData.sickBedDatas[j].measurementCode){
    //                     measurementList.measurementInfoSimpleList[i].viewCheck = false;
    //                     if($("#alreadyListView").is(":checked")){
    //                         measurementList.measurementInfoSimpleList[i].viewCheck = true;
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     let passingParam = {
    //         "measurementList" : measurementList.measurementInfoSimpleList
    //     }
    //     $(".right-cont-aside .search-list .patient-list").html("");
    //     etc.setHtmlParsing($(".right-cont-aside .search-list .patient-list"),html.rightPatientList,passingParam);
    //     setAddEvent(action);
    // }
    const setSelectBoxEvent = function () {
        const selectBoxCallback = function (choiceBox) {
            let selectData = "";
            let selectObj = $(choiceBox).parent().parent();
            if(selectObj.attr("id") === "wardSelectBoxButton"){
                selectObj.children(".check").val($(choiceBox).data("wardCode"));
                setDashBoardList();
            }
            else if($(choiceBox).data("type") ==="ward"){
                selectObj.children(".check").val($(choiceBox).data("wardCode"));
                let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST(($(choiceBox).data("wardCode") ?? null), true , `list` ,false);
                selectData ={
                    list : sickRoomList,
                    type : "sickRoom",
                    setSelectBoxID : "#sickRoomSelectBox"
                }
                $(selectData.setSelectBoxID).children(".label").text("병실");
                $(selectData.setSelectBoxID).children(".check").val(null);
                SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , true);
                setSelectBoxEvent();
                selectPatientList();
            }else if($(choiceBox).data("type") ==="sickRoom") {
                selectObj.children(".check").val($(choiceBox).data("sickroomCode"));
                selectPatientList();
            }

        }
        SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);
    }
    const dragDropProcess = function (dragItem = null , dropItem = null) {
        custom.etc.console.log("==========dragDropProcess==========");
        if (dragItem.data().type !== "searchList") {
            custom.etc.console.log("======측정 리스트에서 드래그가 아님=========")
            return false;
        }
        else if(dropItem.data().type !== "dashBoardList" || dragItem.data().type === "dashBoardList") {
            custom.etc.console.log("======대시보드에서 옮김 아님=========")
            return false;
        }
        else {
            let passingParam = {
                "sickBedDisplayCodeList" : [{
                    "sickbedCode" : dragItem.data("sickBedCode"),
                    "displayCode" : $(".monitor-card.selected").data("info").displayCode,
                    "displayOrderNumber" : dropItem.data("orderNo"),
                    "connStatus" : 1
                }]
            }
            let result =  WARD_UTIL.UPDATE_SICKBED_DISPLAYCODE(passingParam);
            if (result.result === true) {
                // let passingParameter = {
                //     time : 3000,
                //     // text : `대시보드에 환자가 등록되었습니다.`,
                //     text : _language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_OK,
                //     icon : "info",
                //     loader:false
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForColor(_language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_OK);
                selectPatientList();
            }
            else {
                // let passingParameter = {
                //     time : 3000,
                //     // heading : "시스템 오류",
                //     heading : _language.BASE.WORD.ALERT_SYSTEM,
                //     // text : `환자 등록에 실패하였습니다.`,
                //     text : _language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_FAIL,
                //     icon : "error",
                //     loader:false
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForError(_language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_FAIL);
            }
            setDashBoardListData();
        }
    }
    const deleteDashBoard = function (selectObj = null) {
        let modalId = "dashBoardDeleteAlert";
       custom.etc.console.log("============deleteDashBoard===========");
        /*
         *  측정 종료
         * */
        const okBtnCallback = function () {
            let passingParam = {
                "displayCode" : selectObj.data("info").displayCode
            }
            let result = CONST.UTIL.DELETE_DASHBOARD(passingParam);
            if (result.result === true) {
                let passingParameter = {
                    time : 3000,
                    // text : `모니터가 제거 되었습니다.`,
                    text : _language.DASHBOARD_SETTING.MESSAGE.REMOVE_OK,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                _setSelectedMonitor();
                _initForCheckboxAndButton();
                setDashBoardList();
            }
            else {
                let passingParameter = {
                    time : 3000,
                    // heading : "시스템 오류",
                    heading : _language.BASE.WORD.ALERT_SYSTEM,
                    // text : `모니터 삭제에 실패하였습니다.`,
                    text : _language.DASHBOARD_SETTING.MESSAGE.REMOVE_FAIL,
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            modal.globalClose(modalId);
        }
        const cancelBtnCallback = function (param) {
            modal.globalClose(param);
        }
        // let msg = `현재 운용중인 모니터 입니다.${selectObj.data("info").displayViewNumber}번 모니터를 제거하시겠습니까?<br>${selectObj.data("info").displayViewNumber}번 모니터의 모든설정이 삭제됩니다.`;
        let msg = _language.DASHBOARD_SETTING.MESSAGE.WANT_DELETE.replaceAll(`{{MONITOR}}`, selectObj.data("info").displayViewNumber);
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
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull">
<img class="img" src="/assets/images/theme/thync/icon/delete.png">
<span class="span">${_language.DASHBOARD_SETTING.BUTTON.DELETE}</span></button>`,
                    callback :[{ name : okBtnCallback , params : [modalId]}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const _getDashboardAuto = function () {
        if ($(`#dashboard-auto`).length > 0) {
            return $(`#dashboard-auto`).is(":checked");
        }
        return false;
    }
    const __getCheckForPatientInDisplay = function() {
        let count = 0;
        $('.monitor-set-list .patient-set .patient-check .check-box').each(function (index , items) {
            if ($(items).is(`:checked`) === true) {
                count++;
            }
        });
        return count;
    }
    const _allCheckProcess = function (isForce = null) {
        let selectObj = $("#monitorAllcheck");
        if (selectObj.is(":checked") === true || isForce === false){
            selectObj.prop(`checked`,false);
            _setAddEventForButtonDisabled([`.select-del-btn`], true);
        }
        else {
            selectObj.prop('checked',true);
        }
        let listCount = 0;
        // setButtonDisabled([".select-del-btn"] , !$(".select-del-btn").hasClass("selected"));

        $('.monitor-set-list .patient-set .patient-check .check-box').prop(`checked`, selectObj.is(`:checked`));
        // $('.monitor-set-list .patient-set .patient-check .check-box').each(function (index , items) {
        //     if(selectObj.is(":checked")){
        //         $(items).prop('checked',true);
        //         listCount++;
        //     }else{
        //         $(items).prop('checked',false);
        //     }
        // });
        if (__getCheckForPatientInDisplay() > 0) {
            // $(".select-del-btn").addClass("selected");
            // setButtonDisabled([".select-del-btn"] , !$(".select-del-btn").hasClass("selected"));
            _setAddEventForButtonDisabled([`.select-del-btn`], false);
        }
    }
    const _initForCheckboxAndButton = function() {
        _setAddEventForButtonDisabled([`.patient-set-btn`, `.select-del-btn`, `.dashboard-complete-btn`, `.dashboard-cancel`], true);
        _allCheckProcess(false);
        if ($(`#dashboard-auto`).length > 0) {
            $(`#dashboard-auto`).prop(`checked`, false);
        }
        $("#selectPatientCount").text(0);
    }
    const _setAddEventForButtonDisabled = function(selectors, forceDisabledValue = false) {
        const mousePointer = forceDisabledValue === false ? `pointer` : `default`;
        for (let i = 0; i < selectors.length; i++) {
            $(selectors[i]).removeClass(`selected`);
            $(selectors[i]).prop(`disabled`, forceDisabledValue);
            $(selectors[i]).css(`cursor`, mousePointer);
            if (forceDisabledValue === false) {
                $(selectors[i]).addClass(`selected`);
            }
        }
    }
    const setAddEvent = function(content ="index") {
        // setButtonDisabled();
        setSelectBoxEvent();
        DRAG_DROP_EVENT.SET_DRAG_EVENT(".drag-drop" , dragDropProcess);

        // 레이아웃 애니메이션 관련 처리 부분, 주석 처리
        // CUSTOM.EVENT.HTML.push(".layout-check");
        // $(".layout-check").off("mouseenter").mouseenter(function(e){
        //     let passingParam = {
        //         width : $(this).data().width,
        //         height : $(this).data().height
        //     }
        //     $(this).html("");
        //     etc.setHtmlParsing($(this), html.dashBoardLayoutHover , passingParam);
        //
        //  });
        // CUSTOM.EVENT.HTML.push(".layout-check");
        // $(".layout-check").off("mouseleave").mouseleave(function(e){
        //
        // });
        CUSTOM.EVENT.HTML.push("#alreadyListView");
        $("#alreadyListView").off("click").click(function(e) {
            selectPatientList();
        });
        CUSTOM.EVENT.HTML.push(".monitor-list .monitor-card-delete");
        $(".monitor-list .monitor-card-delete").off("click").click(function(e) {
            let selectObj = $(`#${$(this).data().id}`);
            deleteDashBoard(selectObj);
           // selectPatientList();
        });
        CUSTOM.EVENT.HTML.push(".common-search-input .search-input-enter");
        $(".common-search-input .search-input-enter").off("keydown").keydown(function(e) {
            if(e.keyCode === 13){
                e.preventDefault();
                selectPatientList();
            }
        });
        CUSTOM.EVENT.HTML.push(".dashboard-type-select .radio-box .img-radio");
        $('.dashboard-type-select .radio-box .img-radio').off("click").on('click', function(e){
            let selectedObjInfo = JSON.parse($(".monitor-card.selected").attr(`data-info`));
            custom.etc.console.log("===========.dashboard-type-select .radio-box .img-radio=============");
            if(_getDashboardAuto() === false && $(".dashboard-monitoring-card.patient-set").length > ($(this).data().width * $(this).data().height)) {
                let passingParameter = {
                    hideAfter : 10000,
                    // text : `화면에 등록된 환자가 선택한 대쉬보드 레이아웃의 크기보다 많습니다. <br>등록된 환자수를 삭제후 다시 선택해주세요.`,
                    text : _language.DASHBOARD_SETTING.MESSAGE.IMPOSSIBLE_ADD_PATIENT,
                    icon : "error",
                    loader:false
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                return false;
            }
            else if($(this).attr(`data-type`) !== $("#dashBoardLayoutBtn").attr(`data-name`)){
                // $(".dashboard-setting .btn-list").addClass("selected");
                // setButtonDisabled([".header-detail-cont .btn-list"] ,false);
                _setAddEventForButtonDisabled([`.dashboard-complete-btn`, `.dashboard-cancel`], false);
                setDashBoardListData(($(this).data().width * $(this).data().height) , $(this).data().type ,$(this).data().code ,$(this).data().type , $(this).children("p").html());
                $(`#${$(this).attr(`data-type`)}`).prop(`checked`, true);

                // setDashBoardListData 함수에서 레이아웃 값을 다시 설정해서, 레이아웃 코드를 변경해놓는다.
                selectedObjInfo.monitorLayoutCode = $(this).attr(`data-code`);
                $(".monitor-card.selected").attr(`data-info`, JSON.stringify(selectedObjInfo));
                $(`#dashBoardLayoutList`).scrollLeft($(this).offset().left);
            }
            $(".dashboard-type-select").hide();
        });
        CUSTOM.EVENT.HTML.push(".sickbed-icon");
        $('.sickbed-icon').off("click").on('click', function(e){
            etc.move("/patient-management/index");
        });
        CUSTOM.EVENT.HTML.push(".patient-icon");
        $('.patient-icon').off("click").on('click', function(e){
            etc.move("/patient-management/register");
        });
        CUSTOM.EVENT.HTML.push(".patient-set-btn");
        $('.patient-set-btn').off("click").on('click', function(e) {
            etc.stopBubbling(e);
            if (_isLayoutChange() === false) {
                insertDashBoardPatient($(this).data("type"));
            }
        });
        /** 드래그 엔 드랍 샘플 소스 추후 적용 예정
         * */
        //대시보드 내부 병실 순서 변경
        $(`#contentsByTarget`).sortable({
            update: function(event, ui) {
                // 최종 Drop 이벤트
                // $(".dashboard-setting .btn-list").addClass("selected");
                // setButtonDisabled([".dashboard-complete-btn",".dashboard-cancel"] , !$(".dashboard-setting .btn-list").hasClass("selected"));
                _setAddEventForButtonDisabled([`.dashboard-complete-btn`, `.dashboard-cancel`], false);
            },
            items: ".sorttable", //items 지정된 요소만 정렬이 가능하게
            cancel: ".sorttable-disabled", //해당 위치에서 사용하는거는 정렬 방지
        });
        $(`.dashboard-setting-section`).disableSelection();

        if (content === "index") {
            CUSTOM.EVENT.HTML.push(".dashboard-complete-btn");
            $('.dashboard-complete-btn').off("click").on('click', function(e){
                if(!$(this).parent().is("[disabled=disabled]")){
                    custom.etc.console.log("===============dashboard-complete-btn============");
                    saveDisplaySetting();
                }
            });
            CUSTOM.EVENT.HTML.push(".dashboard-cancel");
            $('.dashboard-cancel').off("click").on('click', function(e){
                custom.etc.console.log("===============dashboard-cancel============");
                // setButtonDisabled([".header-detail-cont .btn-list"] , true);
                _setAddEventForButtonDisabled([`.dashboard-complete-btn`, `.dashboard-cancel`], true);
                setDashBoardListData();
                selectPatientList();
            });
            CUSTOM.EVENT.HTML.push(".monitor-add-btn");
            $('.monitor-add-btn').off("click").on('click', function(e) {
                etc.stopBubbling(e);
                let maxId = 0;
                if ($(".monitor-list .monitor-card").length > 0) {
                    $(".monitor-list .monitor-card").each(function (index , items) {
                        if(maxId < $(this).data("info").displayNumber){
                            maxId = $(this).data("info").displayNumber;
                        }
                    });
                }
                else {
                    maxId = 1;
                }
                let passingParam = {
                    "displayNumber" : Number(maxId) + 1 ,
                    "displayName" : Number(maxId) + 1,
                    // "monitorLayoutCode" :  $("#dashBoardLayoutBtn").attr(`data-code`), # 모니터 추가된 데이타가 없을 경우, undefined or null 로 저장된다.
                    "monitorLayoutCode" :  DASHBOARD_DESIGN_CLASS_CONST.GET_DASHBOARD_DEFAULT_CODE_BY_DESIGN_CLASS(),
                    "wardCode" : $("#wardSelectBoxButton").children(".check").val() ?? GBL.ACCOUNT.wardSimple.wardCode
                }
                let result =  CONST.UTIL.INSERT_DASHBOARD(passingParam);
                if (result.result === true) {
                    let passingParameter = {
                        time : 3000,
                        // text : `모니터가 추가 되었습니다.`,
                        text : _language.DASHBOARD_SETTING.MESSAGE.ADD_MONITOR_OK,
                        loader:false,
                        bg : "bgBlue",
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    // _setAddEventForButtonDisabled([`.patient-set-btn`, `.select-del-btn`, `.dashboard-complete-btn`, `.dashboard-cancel`], true);
                    // _allCheckProcess();
                    _initForCheckboxAndButton();
                    setDashBoardList(null, true);
                    _setSelectedMonitor();
                }
                else {
                    let passingParameter = {
                        time : 3000,
                        // heading : "시스템 오류",
                        heading : _language.BASE.WORD.ALERT_SYSTEM,
                        // text : `모니터 추가에 실패하였습니다.`,
                        text : _language.DASHBOARD_SETTING.MESSAGE.ADD_MONITOR_FAIL,
                        icon : "error",
                        loader:false
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                }
            });
            CUSTOM.EVENT.HTML.push(".monitor-del-btn");
            $('.monitor-del-btn').off("click").on('click', function(e){
                let selectObj = $(".monitor-card.selected")
                deleteDashBoard(selectObj);
                // _setSelectedMonitor();
            });
            CUSTOM.EVENT.HTML.push(".monitoring-type-btn");
            $('.monitoring-type-btn').off("click").on('click', function(e){
                etc.stopBubbling(e);
                $(".dashboard-type-select").toggle();
            });
            CUSTOM.EVENT.HTML.push(".dashboard-type-select .close-btn");
            $('.dashboard-type-select .close-btn').off("click").on('click', function(e){
                $(".dashboard-type-select").toggle();
            });
            CUSTOM.EVENT.HTML.push(".monitor-card");
            $('.monitor-card').off("click").on('click', function(e){
                $("#monitorAllcheck").removeClass("selected");
                $("#monitorAllcheck").prop("checked",false);
                $('.monitor-card').removeClass("selected");
                $(this).addClass("selected");
                let displayLength = $(this).data("info").width * $(this).data("info").height;
                $("#dashBoardLayoutBtn").attr("data-code" , $(this).data("info").monitorLayoutCode);
                $("#dashBoardLayoutBtn").attr("data-name" , $(this).data("info").monitorLayoutName);
                $("#dashBoardLayoutBtn").attr("data-width" , $(this).data("info").width);
                $("#dashBoardLayoutBtn").attr("data-height" , $(this).data("info").height);
                $("#dashBoardLayoutBtn").text(`${displayLength}인 모니터(${$(this).data("info").width}x${$(this).data("info").height})`);
                // setButtonDisabled([".header-detail-cont .btn-list"] , true);
                _initForCheckboxAndButton();
                _setSelectedMonitor();
                setDashBoardListData();
                selectPatientList();
            });
            CUSTOM.EVENT.HTML.push(".dashboard-view-btn");
            $('.dashboard-view-btn').off("click").on('click', function(e){
                let wardCode = $("#wardSelectBoxButton").children(".check").val();
                DASHBOARD_UTIL.OPEN_DASHBOARD($(".monitor-card.selected").data("info").displayCode, wardCode);
            });

            CUSTOM.EVENT.HTML.push(".search-patient-list");
            $('.search-patient-list').off("click").on('click', function(e){
                let selectObj = $(this).children(".patient-check").children("input[type=checkbox]");
                if($(e.target).hasClass("check-box")){
                    selectObj = $(this);
                }
                if(selectObj.is(":checked")){
                    selectObj.prop('checked',false);
                }else{
                    selectObj.prop('checked',true);
                }
                let count = 0;
                $('.search-list .patient-list .check-box').each(function (index , items) {
                    if($(items).is(":checked")){
                        count ++;
                    }
                })
                $("#selectPatientCount").text(count);

                if (count > 0) {
                    // $(".patient-set-btn").addClass("selected");
                    _setAddEventForButtonDisabled([`.patient-set-btn`], false);
                }
                else {
                    // $(".patient-set-btn").removeClass("selected");
                    _setAddEventForButtonDisabled([`.patient-set-btn`], true);
                }
                // setButtonDisabled([".patient-set-btn"] , !$(".patient-set-btn").hasClass("selected"));
            });
            CUSTOM.EVENT.HTML.push(".search-result-select .checkbox-box");
            $('.search-result-select .checkbox-box').off("click").on('click', function(e){
                etc.stopBubbling(e);
                let selectObj = $(this).children("#allCheck");
                if(selectObj.is(":checked")){
                    selectObj.prop('checked',false);
                }else{
                    selectObj.prop('checked',true);
                }
                let count = 0;
                $('.search-list .patient-list .check-box').each(function (index  , items) {
                    if(selectObj.is(":checked")){
                        $(items).prop('checked',true);
                    }else{
                        $(items).prop('checked',false);
                    }
                    if($(items).is(":checked")){
                        count ++;
                    }
                })
                $("#selectPatientCount").text(count);

                if (count > 0) {
                    // $(".patient-set-btn").addClass("selected");
                    _setAddEventForButtonDisabled([`.patient-set-btn`], false);
                }
                else {
                    // $(".patient-set-btn").removeClass("selected");
                    _setAddEventForButtonDisabled([`.patient-set-btn`], true);
                }
                // setButtonDisabled([".patient-set-btn"] , !$(".patient-set-btn").hasClass("selected"));
            });

            const customAlertUserDelete = function({deleteFunction}, passingParam =[], okCallback = null){
                let modalId = "customAlertForDashboardSickRoomBed";
                const okBtnCallback = function (params) {
                    deleteFunction(passingParam);
                    modal.globalClose(params);
                    if (okCallback !== null) {
                        okCallback();
                    }
                }
                const cancelBtnCallback = function (params) {
                    modal.globalClose(params);
                }
                let initParameter = {
                    // msg: `<p class="customAlertText">중앙모니터에서 병상을 삭제하시겠습니까?</p>`,
                    msg: `<p class="customAlertText">${_language.DASHBOARD_SETTING.MESSAGE.DELETE_PATIENT_FROM_DASHBOARD}</p>`,
                    id: modalId,
                    isBackgroundClickForClose: false,
                    button: {
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.BASE.BUTTON.CANCEL3}</span></button>`,
                            isUse: true,
                            callback :[{ name : cancelBtnCallback, params : [modalId] }]
                        },
                        ok : {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.BASE.BUTTON.DELETE}</span></button>`,
                            callback :[{ name : okBtnCallback , params : [modalId] }]
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
            }
            CUSTOM.EVENT.HTML.push(".dashboard-monitoring-card .patient-set-delete");
            $('.dashboard-monitoring-card .patient-set-delete').off("click").on('click', function(e){
                etc.stopBubbling(e);
                let param = [{
                    "sickbedCode": $(this).parents(".dashboard-monitoring-card.patient-set").data("info").sickBedCode,
                    "displayCode" : $(".monitor-card.selected").data("info").displayCode,
                    "connStatus" : 2
                }]
                let deleteFunction = deleteDashBoardPatient;
                customAlertUserDelete({deleteFunction}, param)
            });
            CUSTOM.EVENT.HTML.push(".monitor-set-header .select-del-btn");
            $('.monitor-set-header .select-del-btn').off("click").on('click', function(e){
                etc.stopBubbling(e);
                let sickBedDisplayCodeList = [];
                $(".dashboard-monitoring-card .patient-check .check-box").each(function (index , items) {
                    if($(items).is(":checked")){
                        let pushData = {
                            "sickbedCode": $(items).parents(".dashboard-monitoring-card.patient-set").data("info").sickBedCode,
                            "displayCode" : $(".monitor-card.selected").data("info").displayCode,
                            "connStatus" : 2
                        }
                        sickBedDisplayCodeList.push(pushData);
                    }
                })
                let deleteFunction = deleteDashBoardPatient;
                customAlertUserDelete({deleteFunction}, sickBedDisplayCodeList, triggerFunction);
                // 아래 함수를 상단에 넣기가 애매하여, 아래에 정의
                function triggerFunction() {
                    // $('.monitor-set-header .checkbox-box').grigger("click") // 이렇게 하니, $('.monitor-set-header .checkbox-box.dashboard-auto') 이 이벤트도 발생이 되서 왜 그런지 모르겟음 그냥 함수로 처리
                    selectPatientList();
                    if ($("#monitorAllcheck").is(`:checked`) === true) {
                        _allCheckProcess();
                    }
                }
            });
            CUSTOM.EVENT.HTML.push(".monitor-set-list .dashboard-monitoring-card");
            $('.monitor-set-list .dashboard-monitoring-card').off("click").on('click', function(e){
               custom.etc.console.log("==========.monitor-set-list .dashboard-monitoring-card=============");
                let selectObj = $(this).children(".patient-check").children(".check-box");
                if ($(e.target).hasClass("check-box")){
                    selectObj = $(this)
                }
                if (selectObj.is(":checked") === true) {
                    selectObj.prop('checked',false);
                }
                else {
                    selectObj.prop('checked',true);
                }
                let count = 0
                $('.monitor-set-list .patient-set .patient-check .check-box').each(function (index , items) {
                    if($(items).is(":checked")){
                        count ++;
                    }
                })

                if (count > 0) {
                    // $(".patient-set-btn").addClass("selected");
                    _setAddEventForButtonDisabled([`.select-del-btn`], false);
                }
                else {
                    // $(".patient-set-btn").removeClass("selected");
                    _setAddEventForButtonDisabled([`.select-del-btn`], true);
                }
                // setButtonDisabled([".select-del-btn"] , !$(".select-del-btn").hasClass("selected"));
            });

            CUSTOM.EVENT.HTML.push(".monitor-set-header .checkbox-box");
            $('.monitor-set-header .checkbox-box').off("click").on('click', function(e){
                etc.stopBubbling(e);
                _allCheckProcess();
            });

            CUSTOM.EVENT.HTML.push(".monitor-set-header .checkbox-box.dashboard-auto");
            $('.monitor-set-header .checkbox-box.dashboard-auto').off("click").on('click', function(e){
                if($(`#dashboard-auto`).is(":checked") === true && $(".dashboard-monitoring-card.patient-set").length > (Number($(`#dashBoardLayoutBtn`).attr(`data-width`)) * Number($(`#dashBoardLayoutBtn`).attr(`data-height`)))) {
                    // let passingParameter = {
                    //     hideAfter : 10000,
                    //     text : `화면에 등록된 환자가 선택한 대쉬보드 레이아웃의 크기보다 많습니다. <br>등록된 환자수를 삭제후 다시 해제하세요`,
                    //     // text : _language.DASHBOARD_SETTING.MESSAGE.IMPOSSIBLE_ADD_PATIENT,
                    //     icon : "error",
                    //     loader:false
                    // }
                    // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    custom.etc.customToastForError(`화면에 등록된 환자가 선택한 대쉬보드 레이아웃의 크기보다 많습니다. <br>등록된 환자수를 삭제후 다시 해제하세요`);
                    return false;
                }
                else {
                    _setAddEventForButtonDisabled([`.dashboard-complete-btn`, `.dashboard-cancel`], false);
                    // setButtonDisabled([".header-detail-cont .btn-list"] ,false);
                }
            });
        }
    }
    const deleteDashBoardPatient = function (param = null, tryType = `choice`) { //choice, one
        custom.etc.console.log("=====deleteDashBoardPatient========");
        if(param === null){
            return
        }
        if (_isLayoutChange() === false) {
            let passingParam ={
                "sickBedDisplayCodeList" : param
            }
            let result =  WARD_UTIL.UPDATE_SICKBED_DISPLAYCODE(passingParam);
            if(result.result === true){
                // let passingParameter = {
                //     time : 3000,
                //     // text : `대시보드에 환자가 삭제되었습니다.`,
                //     text : _language.DASHBOARD_SETTING.MESSAGE.DELETE_PATIENT_DASHBORD_OK,
                //     icon : "info",
                //     loader:false
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForColor(_language.DASHBOARD_SETTING.MESSAGE.DELETE_PATIENT_DASHBORD_OK);
                // setButtonDisabled([".select-del-btn"] , false);
                // _setAddEventForButtonDisabled([`.select-del-btn`], true);
                _initForCheckboxAndButton();
                selectPatientList();
                setDashBoardListData();
            }
            else {
                // let passingParameter = {
                //     time : 3000,
                //     // heading : "시스템 오류",1
                //     heading : _language.BASE.WORD.ALERT_SYSTEM,
                //     // text : `환자 삭제에 실패하였습니다.`,
                //     text : _language.DASHBOARD_SETTING.MESSAGE.DELETE_PATIENT_DASHBORD_FAIL,
                //     icon : "error",
                //     loader:false
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForError(_language.DASHBOARD_SETTING.MESSAGE.DELETE_PATIENT_DASHBORD_FAIL);
            }
        }
    }
    const dashBoardOrder = function (type = "vertical", auto = false) {
        let w = parseInt($(".monitor-card.selected").data("info").width);
        let h = auto === false ? parseInt($(".monitor-card.selected").data("info").height) : 100;
        let orderNo = [];
        let useOrderNo = [];
        $(".dashboard-monitoring-card.patient-set").each(function (index , items) {
            useOrderNo.push(Number($(items).attr(`data-order-no`)));
        })
        if(type === "vertical"){
            for(let i = 1 ; i <= w; i++){
                for(let j = i ; j <= (w * h) ;){
                    if(useOrderNo.indexOf(j) === -1){
                        orderNo.push(j);
                    }
                    j = j + w;
                }
            }
        }
        else {
            // 자동형이든 일반형이든 빈 병상에서 시작되게 처리
            // if (auto === false) {
            //     $(".dashboard-monitoring-card.empty").each(function (index , items) {
            //         orderNo.push($(items).data("orderNo"));
            //     })
            // }
            // else {
            //     for(let j = 1; j <= (w * h); j++){
            //         orderNo.push(j);
            //     }
            // }
            for(let j = 1; j <= (w * h); j++){
                if(useOrderNo.indexOf(j) === -1){
                    orderNo.push(j);
                }
            }
        }
        return orderNo;
    }
    /***
     * @name insertDashBoardPatient 대시보드 환자 등록 함수
     * @param type horizontal 가로정렬(default) , vertical 세로정렬
     */
    const insertDashBoardPatient = function (type = "horizontal"){
       custom.etc.console.log("=====insertDashBoardPatient========");
        let sickBedDisplayCodeList = [];
        let orderNo =  dashBoardOrder(type, $(`#dashboard-auto`).length > 0 ? $(`#dashboard-auto`).is(`:checked`) : false);
        $(".search-list .patient-check .check-box").each(function (index , items) {
            if($(items).is(":checked")){
                let pushData = {
                    "sickbedCode": $(items).parents(".li").data("sickBedCode"),
                    "displayCode": $(".monitor-card.selected").data("info").displayCode,
                    "displayOrderNumber" : "",
                    "connStatus" : 1
                }
                sickBedDisplayCodeList.push(pushData);
            }
        });
        if(_getDashboardAuto() === false && sickBedDisplayCodeList.length > orderNo.length){
            let passingParameter = {
                time : 3000,
                // heading : "등록오류",
                heading : _language.BASE.WORD.ALERT_SYSTEM,
                // text : `선택한 환자가 대시보드에 남은 칸보다 많습니다.(${sickBedDisplayCodeList.length}/${orderNo.length})`,
                text : `${_language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_MONITOR_OVER}(${sickBedDisplayCodeList.length}/${orderNo.length})`,
                icon : "info",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            return
        }
        // if(_getDashboardAuto() === false) {
        //     for(let i = 0 ; i < sickBedDisplayCodeList.length ; i++){
        //         sickBedDisplayCodeList[i].displayOrderNumber = orderNo[i];
        //     }
        // }
        // else {
        //     for(let i = 0 ; i < sickBedDisplayCodeList.length ; i++){
        //         sickBedDisplayCodeList[i].displayOrderNumber = i + 1;
        //     }
        // }
        for(let i = 0 ; i < sickBedDisplayCodeList.length ; i++){
            sickBedDisplayCodeList[i].displayOrderNumber = orderNo[i];
        }

        let passingParam ={
            "sickBedDisplayCodeList" : sickBedDisplayCodeList
        }
        let result =  WARD_UTIL.UPDATE_SICKBED_DISPLAYCODE(passingParam);
        if (result.result === true) {
            // let passingParameter = {
            //     time : 3000,
            //     // text : `대시보드에 환자가 등록되었습니다.`,
            //     text : _language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_OK,
            //     icon : "info",
            //     loader:false
            // }
            // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            custom.etc.customToastForColor(_language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_OK);
        }
        else {
            // let passingParameter = {
            //     time : 3000,
            //     // heading : "시스템 오류",
            //     heading : _language.BASE.WORD.ALERT_SYSTEM,
            //     // text : `환자 등록에 실패하였습니다.`,
            //     text : _language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_FAIL,
            //     icon : "error",
            //     loader:false
            // }
            // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            custom.etc.customToastForError(_language.DASHBOARD_SETTING.MESSAGE.ADD_PATIENT_DASHBORD_FAIL);
        }
        if ($("#allCheck").is(":checked") === true) {
            $("#allCheck").prop('checked',false);
        }
        _setAddEventForButtonDisabled([`.patient-set-btn`], true);
        selectPatientList();
        setDashBoardListData();
    }
    const setDashBoardListData = async function (setDisplayLength = null , setDisplayClass = null ,setDisplayCode  = null , setDisplayName = null , setDisplaySize = null) {
       custom.etc.console.log("==========setDashBoardListData==========");
        let selectObj = $(".monitor-card.selected");
        if(selectObj.length === 0){
            setAddEvent("index");
            $(".monitor-set-list").html("");
            return false;
        }
        let dashBoardListData = await CONST.UTIL.SYNC_GET_DISPLAY_INFO(JSON.parse(selectObj.attr(`data-info`)).displayCode ,true );
        // 미리 조회하고 저장하고 있는 global 변수로 처리
        // edit by zaid, 2023.09.01
        // let searchParam = {
        //     "measurementType" : CUSTOM.MEASUREMENT.TYPE.MONITORING,
        //     "measurementStatusList" : [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING,CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
        //     "sickBedCodeList" : []
        // }
        // if(dashBoardListData.sickBedDatas){
        //     for(let k = 0 ; k < dashBoardListData.sickBedDatas.length ; k++){
        //         searchParam.sickBedCodeList.push(dashBoardListData.sickBedDatas[k].sickBedCode);
        //     }
        // }
        // let patientInfoList = await MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(searchParam);
        let displayLength = setDisplayLength ?? parseInt(selectObj.data("info").width)  * parseInt(selectObj.data("info").height);
        let displayData = [];
        for(let i = 0; i < displayLength; i++){
            let setData = {
                displayOrderNumber : i+1 ,
            }
            displayData.push(setData);
        }
        if(dashBoardListData.sickBedDatas){
            for(let i = 0; i < dashBoardListData.sickBedDatas.length; i++){
                // 미리 조회하고 저장하고 있는 global 변수로 처리
                // edit by zaid, 2023.09.01
                // if(patientInfoList.measurementInfoSimpleList){
                //     for (let j = 0; j < patientInfoList.measurementInfoSimpleList.length;j++){
                //         if(dashBoardListData.sickBedDatas[i].measurementCode === patientInfoList.measurementInfoSimpleList[j].measurementCode){
                //             dashBoardListData.sickBedDatas[i].measurementInfo = patientInfoList.measurementInfoSimpleList[j]
                //         }
                //     }
                // }
                if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${dashBoardListData.sickBedDatas[i].sickBedCode}`) === true) {
                    dashBoardListData.sickBedDatas[i].measurementInfo = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${dashBoardListData.sickBedDatas[i].sickBedCode}`)}`);
                }
                displayData[(dashBoardListData.sickBedDatas[i].displayOrderNumber-1)] = dashBoardListData.sickBedDatas[i]
            }
        }
        /*
        * * 레이아웃 변경시 화면 넘어가는 부분 수정 20231116
        * */
        if(displayData.length !== displayLength){
            let checkDataLength = displayLength;
            for(let i = 0; i < displayLength; i++ ){
                if(!displayData[i].wardCode){
                    for(let j = checkDataLength; j < displayData.length; j++ ){
                        if(displayData[j]){
                            displayData[i] = displayData[j];
                            displayData[j] = null;
                            checkDataLength = j;
                            break;
                        }
                    }
                }
            }
        }
        let passingParam = {
            displayInfo : dashBoardListData.displayInfo,
            displayData : displayData
        }
        $(".monitor-set-list").html("");
        for(let i = 0 ; i < CONST.LAYOUT.TYPE.length; i++){
            $(".monitor-set-list").removeClass(CONST.LAYOUT.TYPE[i].CLASS);
        }
        $("#dashBoardLayoutBtn").attr("data-code" , setDisplayCode ?? selectObj.data("info").monitorLayoutCode);
        $("#dashBoardLayoutBtn").attr("data-name" , setDisplayName ?? selectObj.data("info").monitorLayoutName);
        $("#dashBoardLayoutBtn").attr("data-width" , selectObj.data("info").width);
        $("#dashBoardLayoutBtn").attr("data-height" , selectObj.data("info").height);
        $("#dashBoardLayoutBtn").html(setDisplaySize ?? `${displayLength}${LANGUAGE.ALIGNMENT.ITEMS}, ${selectObj.data("info").width}x<span style="font-size: 15px;">${selectObj.data("info").height}</span>`);

        $(".layout-check").each(function (index , items) {
            $(items).children(".radio").attr("checked" , false);
            if($(items).data("code").toString() === JSON.parse(selectObj.attr(`data-info`)).monitorLayoutCode.toString()){
                $(items).children(".radio").prop("checked" , true);
            }
        });
        $(".monitor-set-list").addClass(setDisplayClass ?? selectObj.data("info").monitorLayoutName);
        etc.setHtmlParsing($(".monitor-set-list"), html.dashBoardMonitoring , passingParam);

        // 자동형 체크박스 처리
        $('#dashboard-auto').prop(`checked`, Number(JSON.parse(selectObj.attr("data-info")).displayType) === DASHBOARD_DISPLAY_TYPE_CONST.TYPE.DYNAMIC ? true : false);

        // 가상 스크롤바 만들기
        if(_getDashboardAuto() === true) {
            $('.monitor-set-list').slimScroll({
                height: `565px`,
                width: `100%`,
                railVisible: true,
                railColor: '#222',
                railOpacity: 0.3,
                wheelStep: 5,
                allowPageScroll: false,
                disableFadeOut: false,
                size: `10px`
            });
        }

        setAddEvent("index");
    }
    const setDashBoardList = function (choiceDashBoard = null, addMonitor = null) {
        custom.etc.console.log("=======setDashBoardList========");
        let wardCode = $("#wardSelectBoxButton").children(".check").val();
        let dashBoardList = {
            displayList : CONST.UTIL.SYNC_GET_DISPLAY_LIST(wardCode),
            choiceDashBoard : choiceDashBoard
        };
        $("#dashBoardList").html("");
        etc.setHtmlParsing($("#dashBoardList"), html.dashBoardList , dashBoardList);

        if(addMonitor === true){
            $(".monitor-card").removeClass("selected");
            $(".monitor-card:last-child").addClass("selected")
        }

        setDashBoardListData();
        setRightView();//오른쪽 aside 화면 셋팅
    }
    const setRightView = function () {
        // let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
        // let selectData ={
        //     list : GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`),
        //     type : "ward",
        //     setSelectBoxID : "#wardSelectBox"
        // }
        // // if(GBL.ACCOUNT.INFO.wardSimple){
        // //     SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , GBL.ACCOUNT.INFO.wardSimple.wardCode ?? "" );
        // // }else{
        // //     SELECT_UTIL.SET_WARD_SELECT_BOX(selectData ,  "" );
        // // }
        // SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , _selectedInfo.wardCode);
        let sickRoomList =  WARD_UTIL.SYNC_GET_ROOM_LIST(($("#wardSelectBoxButton").children(".check").val() ?? null), true , `list` ,false);
        let selectData ={
            list : sickRoomList,
            type : "sickRoom",
            setSelectBoxID : "#sickRoomSelectBox"
        }
        SELECT_UTIL.SET_WARD_SELECT_BOX(selectData , null , true , null , true);
        selectPatientList();
        setAddEvent("index");
    }
    const saveDisplaySetting = function () {
        let passingParam = {
            sickBedDisplayCodeList : []
        }
        $(".monitor-set-list .dashboard-monitoring-card").each(function (index , items) {
            if($(items).data("info")){
                let setData = {
                    "sickbedCode" : $(items).data("info").sickBedCode ,
                    "displayOrderNumber" : (index+1),
                    "displayCode" : $(".monitor-card.selected").data("info").displayCode,
                    "connStatus" : 1
                }
                passingParam.sickBedDisplayCodeList.push(setData);
            }
        });
        let layoutUpdateParams = {
            "displayCode" : $(".monitor-card.selected").data("info").displayCode,
            "displayNumber" : $(".monitor-card.selected").data("info").displayNumber,
            "monitorLayoutCode" : $("#dashBoardLayoutBtn").attr("data-code")
        };
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD_DYNAMIC === true) {
            layoutUpdateParams.displayType = $("#dashboard-auto").is(":checked") === true ? DASHBOARD_DISPLAY_TYPE_CONST.TYPE.DYNAMIC : DASHBOARD_DISPLAY_TYPE_CONST.TYPE.DEFAULT;
        }
        let layoutResult =  CONST.UTIL.UPDATE_DASHBOARD(layoutUpdateParams);
        if (layoutResult.result === true) {
            if(passingParam.sickBedDisplayCodeList.length > 0) {
                let result =  WARD_UTIL.UPDATE_SICKBED_DISPLAYCODE(passingParam);
                if (result.result === true) {
                    // let passingParameter = {
                    //     time : 3000,
                    //     // text : `설정이 변경되었습니다.`,
                    //     text : _language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_OK,
                    //     icon : "info",
                    //     loader:false
                    // }
                    // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    custom.etc.customToastForColor(_language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_OK);
                }
                else {
                    // let passingParameter = {
                    //     time : 3000,
                    //     // heading : "시스템 오류",
                    //     heading : _language.BASE.WORD.ALERT_SYSTEM,
                    //     // text : `설정 변경에 실패하였습니다.`,
                    //     text : _language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_FAIL,
                    //     icon : "error",
                    //     loader:false
                    // }
                    // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    custom.etc.customToastForError(_language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_FAIL);
                }
            }
            else {
                // let passingParameter = {
                //     time : 3000,
                //     // text : `설정이 변경되었습니다.`,
                //     text : _language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_OK,
                //     icon : "info",
                //     loader:false
                // }
                // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                custom.etc.customToastForColor(_language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_OK);
            }
        }
        else {
            custom.etc.customToastForError(_language.DASHBOARD_SETTING.MESSAGE.CHANGE_SETTING_FAIL);
        }
        setTimeout(function() {
            // setButtonDisabled([".header-detail-cont .btn-list"] , true);
            _setAddEventForButtonDisabled([`.dashboard-complete-btn`, `.dashboard-cancel`], true);
            setDashBoardList($(".monitor-card.selected").data("info").displayCode);
            setDashBoardLayout();
            _setSelectedMonitor();
        }, 100);
    }
    const setDashBoardLayout = function () {
        let selectResult =  CONST.UTIL.SELECT_LAYOUT();
        $("#dashBoardLayoutList").html("");
        selectResult.imageSrc = CONST.LAYOUT.IMAGE;
        etc.setHtmlParsing( $("#dashBoardLayoutList"), html.dashBoardLayout ,selectResult);
    }
    const setButtonDisabled = function (disabledBtnList = [] , disabled = true) {
        if(disabledBtnList.length <= 0){
            disabledBtnList = [".patient-set-btn",".select-del-btn"]
        }
        for(let i = 0; i < disabledBtnList.length; i++){
            if(!$(disabledBtnList[i]).is(":disabled")){
                $(disabledBtnList[i]).attr("disabled",false);
            }
            else{
                $(disabledBtnList[i]).attr("disabled",true);
            }
            if(!disabled){
                if(disabledBtnList[i] === ".header-detail-cont .btn-list"){
                    $(disabledBtnList[i]).attr("disabled",false);
                }
                $(disabledBtnList[i]).addClass("selected");
            }
            else{
                $(disabledBtnList[i]).parent().attr("disabled",true);
                $(disabledBtnList[i]).removeClass("selected");
            }
        }
    }

    const index = function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }
        _preDesign();
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);

        $(".dashboard-setting-article").html("");
        etc.setHtmlParsing($(".dashboard-setting-article"), html.monitoringSetting)

        setDashBoardList(); //주화면 셋팅
        setDashBoardLayout();//모니터 레이아웃 설정 팝업 셋팅

        setAddEvent("index");
        _initForCheckboxAndButton();
        _setSelectedMonitor();

        // 검색 초기화 버튼
        etc.formSubmitForInit({
            'parent': `.common-search-input`,
            'input': `.search-input-enter`
        }, selectPatientList);
        custom.etc.removeLoading();
    }

    return {
        index: index,
        pre: pre
    };
};

export { promise }