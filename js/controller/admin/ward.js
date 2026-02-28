"use strict";

let promise = null;
if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
    promise = async() => {
        const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
        const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward-for-admin.js${ver_string}`);
        const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/ward-setting.js${ver_string}`);
        const ignoreAuthAction = [];
        const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
        const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/ward-setting.js${ver_string}${String.generateRandom(6)}`);
        GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_WARD': LANGUAGE}, true);
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);
        let _first = true;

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
            Handlebars.registerHelper('changeFrontAndBackForSickRoomParsing', function(sickRoom) {
                const _l = GBL.CONSTANTS.get(`LANGUAGE`);
                return _l.ADMIN_WARD.SETTING.ROOM.replace(`{{sickRoom}}`, sickRoom);
            });

            // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
            // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, _afterForHeader);
            // 레프트 세팅
            PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
        }
        const insertWard = function(param = null) {
            let nickCheck = param ? $(".ward-list").length : 1;
            // let nickCheck = 1;
            $(".ward-list").each(function (index,items) {
                if($(items).data().nickName === "noUpdate"){
                    nickCheck = $(items).data().orderNumber+1;
                }
                if($(items).data().ward === (_language.ADMIN_WARD.SETTING.NEW_WARD + nickCheck)){
                    nickCheck++;
                }
            })
            let passingParam ={
                ward : _language.ADMIN_WARD.SETTING.NEW_WARD + nickCheck ,
                nickname : "noUpdate",
                orderNumber : $(".ward-list").length,
                etc : ""
            }
            let insertReusult = WARD_UTIL.INSERT_WARD(passingParam);
            if(insertReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : `${passingParam.ward} ${_language.ADMIN_WARD.MESSAGE.REGISTERED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_REGISTER.replace(`{{passingParam.ward}}`, passingParam.ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const deleteWard = function(wardCode = null , ward = null) {
            let passingParam ={
                wardCode : wardCode ,
            }
            let deleteReusult = WARD_UTIL.DELETE_WARD(passingParam);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : `${ward} ${_language.ADMIN_WARD.MESSAGE.WARD_DELETED}`,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_DELETED.replace(`{{ward}}`, ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateWard = function(selectObj = null , updateWard = null) {
            let passingParam = {
                "wardCode" : selectObj.data().wardCode,
                "ward" : updateWard,
                "orderNumber" : selectObj.data().orderNumber,
                "nickname" : "update"
            }
            let updateReusult = WARD_UTIL.UPDATE_WARD(passingParam);
            if(updateReusult.result === true){
                let _msg = _language.ADMIN_WARD.MESSAGE.WARD_EDITED.replace(`{{selectObj.data().ward}}`, selectObj.data().ward);
                _msg = _msg.replace(`{{updateWard}}`, updateWard);
                let passingParameter = {
                    time : 3000,
                    // text : `${selectObj.data().ward} 병동이 ${updateWard}로 수정 되었습니다.`,
                    text : _msg,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_WARD_EDITED.replace(`{{selectObj.data().ward}}`, selectObj.data().ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const insertSickRoom = function(param = null) {
            let selectObj = param.parents(".sick-room-list").children(".sick-room-card");
            let nickCheck = param ? selectObj.length : 1;

            selectObj.each(function (index,items) {
                if($(items).data().nickName === "noUpdate"){
                    // nickCheck = $(items).data().orderNumber + 1;
                }
                if($(items).data().ward === (_language.ADMIN_WARD.SETTING.NEW_BED+nickCheck)){
                    nickCheck++;
                }
            })

            let maxData, sickRoomDatas;
            if(WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list") !== null){
                sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list").map(x => Number(x.sickRoom.slice(4)));
                maxData = sickRoomDatas.reduce(function (previous, current) {
                    return previous > current ? previous:current;
                });
                sickRoomDatas.filter(x => {
                    if(x === nickCheck) {
                        nickCheck = maxData +1
                    }
                })
            }


            let passingParam ={
                "wardCode" : param.parents(".ward-data-list").data().wardCode,
                "sickRoom" : _language.ADMIN_WARD.SETTING.NEW_BED + nickCheck ,
                "numberPatientRoom" : 6,
                "nickname" : "noUpdate",
                "orderNumber" : nickCheck ? nickCheck : selectObj.length,
                etc : ""
            }

            let insertResult = WARD_UTIL.INSERT_SICKROOM(passingParam);
            if(insertResult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${passingParam.sickRoom} ${_language.ADMIN_WARD.MESSAGE.BEDS_REGISTERED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_BEDS_REGISTER.replace(`{{passingParam.sickRoom}}`, passingParam.sickRoom),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const deleteSickRoom = function(params) {
            let passingParam ={
                "wardCode" : params.wardCode ,
                "sickRoomCode" : params.sickRoomCode ,
            }
            let deleteReusult = WARD_UTIL.DELETE_SICKROOM(passingParam);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${params.ward} ${params.sickRoom} ${_language.ADMIN_WARD.MESSAGE.DELETED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let _msg = _language.ADMIN_WARD.MESSAGE.FAILED_DELETE.replace(`{{params.ward}}`, params.ward);
                _msg = _msg.replace(`{{params.sickRoom}}`, params.sickRoom);
                let passingParameter = {
                    time : 3000,
                    text : _msg,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateSickRoom = function(params = null) {
            let deleteReusult = WARD_UTIL.UPDATE_SICKROOM(params);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.SUCCESS_EDITED,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_EDIT,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateSickBed = function(params = null){
            let selectObj = params.parents(".sick-room-card");
            let passingParam = {
                "nickname" : "update",
                "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                "sickRoomCode" : selectObj.data().code,
                "sickRoom" : selectObj.children(".card-header-info").children(".sick-room-name").children(".input").val(),
                "orderNumber" : selectObj.data().orderNumber,
                "numberPatientRoom" : params.parents(".select-box").children(".check").val(params.data().code).val()
            }
            if (params.parents(".select-box").children(".check").val() !== params.parents(".select-box").children(".check").attr("name")) {
                const checkObject = params.parents(".select-box").children(".check");
                const labelObject = params.parents(".select-box").children(".label");
                let message = `정상적으로 병상수가 수정됐습니다.`;
                let color = `bgBlue`;
                let updateResponse = WARD_UTIL.UPDATE_SICKROOM(passingParam);
                if (updateResponse.result === false) {
                    // message = `수정에 실패했습니다. 관리자에게 문의하세요.`;
                    message = `측정중인 병상수보다 적은 병상수로 변경할 수 없습니다.`;
                    color = `bgRed`;

                    // 원래 값으로 돌리기
                    checkObject.attr('name', checkObject.attr(`data-origin-code`));
                    checkObject.attr('value', checkObject.attr(`data-origin-code`));
                    labelObject.text(checkObject.attr(`data-origin-text`));
                    params.parents(".select-box").find(".option-item").each(function(index, item) {
                        $(item).removeClass(`selected`);
                    });
                }
                else {
                    checkObject.attr('name', passingParam.numberPatientRoom);
                    checkObject.attr('value', passingParam.numberPatientRoom);
                    checkObject.attr('data-origin-code', passingParam.numberPatientRoom);
                    checkObject.attr('data-origin-text', selectObj.text());
                }
                custom.etc.customToastForColor(message, color);
            }
        }
        const selectBoxCallback = function (param){
            // param.parents(".select-box").children(".check").val(param.data().code).val()
            updateSickBed(param);
        }
        const setAddEvent = function(content ="index") {
            SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);

            // 운용/ 비운용 처리
            const _changeDeactivate = function(selectObj) {
                const activateColor = `#00FF00`;
                const deactivateColor = `#8d8c8c`;
                const selectObjDot = $(selectObj.find(`span`)[0]);
                const selectObjText = $(selectObj.find(`span`)[1]);
                const wardObj = selectObj.closest(`.ward-data-list`)
                const deactivate = Number(selectObjDot.attr(`data-deactivate`));
                const changeDeactivate = deactivate === 0 ? 1 : 0;
                const passingParam = {
                    "wardCode": wardObj.attr(`data-ward-code`),
                    "ward": wardObj.attr(`data-ward`),
                    "orderNumber": Number(wardObj.attr(`data-order-number`)),
                    "nickname": "update",
                    'deactivate': changeDeactivate
                }
                const response = WARD_UTIL.UPDATE_WARD(passingParam);
                if (response.result === true) {
                    if (changeDeactivate === 1) {
                        selectObjDot.css(`background-color`, deactivateColor);
                        selectObjText.text(LANGUAGE.SETTING.OUT_OF_OPERATION);
                    }
                    else {
                        selectObjDot.css(`background-color`, activateColor);
                        selectObjText.text(LANGUAGE.SETTING.OPERATION);
                    }
                    selectObjDot.attr(`data-deactivate`, changeDeactivate);
                    selectObjText.attr(`data-deactivate`, changeDeactivate);
                }
            }
            CUSTOM.EVENT.HTML.push(".change-deactivate");
            $(".change-deactivate").off("click").click(function(e) {
                _changeDeactivate($(this));
            });


            CUSTOM.EVENT.HTML.push(".update-ward-cancel");
            $(".update-ward-cancel").off("click").click(function(e) {
                $(this).parents(".ward-name-setting").toggleClass("selected");
            });
            CUSTOM.EVENT.HTML.push(".ward-name-setting .ward-name-input .input");
            $(".ward-name-setting .ward-name-input .input").off("keyup").keyup(function(e) {
                etc.stopBubbling(e)
                let selectObj = $(this).parents(".ward-name-setting");
                let wardDatas = WARD_UTIL.SYNC_GET_LIST(false , false , `list`,true).map(x => x.ward); // 병동명만 따로 빼서 배열
                const overlapWard = wardDatas.filter(list => list === selectObj.children(".ward-name-input").children(".input").val()); // 병동 중복 검사
                if(e.keyCode === 13){ //enter
                    if(selectObj.hasClass("selected")){
                        if(selectObj.children(".ward-name-input").children(".input").val() !== selectObj.parents(".ward-data-list").data().ward){
                            if(overlapWard.length < 1){
                                updateWard(selectObj.parents(".ward-data-list") , selectObj.children(".ward-name-input").children(".input").val());
                            }
                            else {
                                custom.etc.customToastForError(`병동명이 중복됩니다.`);
                                selectObj.children(".ward-name-input").children(".input").val(selectObj.parents(".ward-data-list").attr(`data-ward`));
                            }
                        }
                    }
                    selectObj.toggleClass("selected");
                }
                else if(e.keyCode === 27){ //esc
                    selectObj.toggleClass("selected");
                }
            });
            CUSTOM.EVENT.HTML.push(".update-sickroom-cancel");
            $(".update-sickroom-cancel").off("click").click(function(e) {
                $(this).parents(".card-header-info").toggleClass("selected");
                $(".room-name-mod").text(LANGUAGE.BUTTON.NAME);
            });
            CUSTOM.EVENT.HTML.push(".card-header-info .sick-room-name .input");
            $(".card-header-info .sick-room-name .input").off("keyup").keyup(function(e) {
                etc.stopBubbling(e)
                if(e.keyCode === 13){ //enter
                    let selectObj = $(this).parents(".card-header-info");
                    const sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list").map(x => x.sickRoom); // 병실만 배열로 빼기
                    const overlapSickRoom = sickRoomDatas.filter(list => list === selectObj.children(".sick-room-name").children(".input").val()) // 병실 중복 검사
                    if(selectObj.hasClass("selected")){
                        if(selectObj.children(".sick-room-name").children(".input").val() !== selectObj.parents(".sick-room-card").data().name){
                            let params = {
                                "nickname" : "update" ,
                                "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                                "sickRoomCode" : selectObj.parents(".sick-room-card").data().code,
                                "sickRoom" : selectObj.children(".sick-room-name").children(".input").val(),
                                "orderNumber" : selectObj.parents(".sick-room-card").data().orderNumber,
                                "numberPatientRoom" : parseInt(selectObj.parents(".sick-room-card").find(".select-box .check").val())
                            }
                            if(overlapSickRoom.length < 1) {
                                updateSickRoom(params);
                            }
                            else{
                                custom.etc.customToastForError(`병실명이 중복됩니다.`);
                                selectObj.children(".sick-room-name").children(".input").val((selectObj.parents(".sick-room-card").attr(`data-name`)));
                            }
                        }
                    }
                    $(this).parents(".card-header-info").toggleClass("selected");
                }
                else if(e.keyCode === 27){ //esc
                    $(this).parents(".card-header-info").toggleClass("selected");
                }

            });

            CUSTOM.EVENT.HTML.push(".room-name-mod");
            $(".room-name-mod").off("click").click(function(e) {
                let selectObj = $(this).parents(".card-header-info");
                if (selectObj.hasClass("selected")) {
                    const _r = selectObj.children(".sick-room-name").children(".input").val();
                    const sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), true, "list").map(x => x.sickRoom); // 병실만 배열로 빼기
                    const overlapSickRoom = sickRoomDatas.filter(list => list === _r) // 병실 중복 검사
                    // jquery data()를 사용하면, attr에 숫자만 있을 경우 자동으로 형 변환이 이뤄진다.
                    // 그래서 숫자만 입력시 !== 타입까지 검사를 하면 다른값으로 인식하게 된다.
                    // attr로 검사
                    if(_r !== selectObj.parents(".sick-room-card").attr(`data-name`)) {
                        if (String.isNullOrWhitespace(_r) === true) {
                            custom.etc.customToastForError(_language.ADMIN_WARD.MESSAGE.INPUT_ROOM_NAME);
                            return;
                        }
                        $(this).text(LANGUAGE.BUTTON.NAME);
                        let params = {
                            "nickname" : "update" ,
                            "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                            "sickRoomCode" : selectObj.parents(".sick-room-card").data().code,
                            "sickRoom" : selectObj.children(".sick-room-name").children(".input").val(),
                            "orderNumber" : selectObj.parents(".sick-room-card").data().orderNumber,
                            "numberPatientRoom" : parseInt(selectObj.parents(".sick-room-card").find(".select-box .check").val())
                        }
                        if(overlapSickRoom.length < 1){
                            updateSickRoom(params);
                        }
                        else{
                            custom.etc.customToastForError(`병실명이 중복됩니다.`);
                            selectObj.children(".sick-room-name").children(".input").val(selectObj.parents(".sick-room-card").attr(`data-name`))
                        }
                    }
                    $(this).text(LANGUAGE.BUTTON.NAME);
                }
                else {
                    $(this).text(LANGUAGE.BUTTON.SAVE);
                }
                $(this).parents(".card-header-info").toggleClass("selected");
            });
            CUSTOM.EVENT.HTML.push(".sick-room-del");
            $(".sick-room-del").off("click").click(async function(e) {
                etc.stopBubbling(e);
                const exist = await _existMeasurement(null, $(this).parents(".sick-room-card").attr(`data-code`));
                if (exist === false) {
                    let modalId = "sickRoomDeleteAlert";
                    const okBtnCallback = function (params = null) {
                        deleteSickRoom(params);
                        modal.globalClose(params.modalId);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    let msg = _language.ADMIN_WARD.MESSAGE.ASK_BED_DELETE;
                    let deleteParams = {
                        "wardCode" :  $(this).parents(".ward-list").data().wardCode ,
                        "ward" :  $(this).parents(".ward-list").data().ward ,
                        "sickRoomCode" : $(this).parents(".sick-room-card").data().code,
                        "sickRoom" : $(this).parents(".sick-room-card").data().name,
                        "modalId" : modalId
                    }
                    let initParameter = {
                        msg: `<p class="customAlertText" style="margin-bottom: -10px; margin-top: -10px;">${msg}</p>`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ADMIN_WARD.MESSAGE.NO}</span></button>`,
                                isUse: true,
                                callback :[{ name : cancelBtnCallback , params : [modalId]}]
                            },
                            ok : {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.ADMIN_WARD.MESSAGE.YES_DELETED}</span></button>`,
                                callback :[{ name : okBtnCallback , params :  [deleteParams]}]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
            });
            CUSTOM.EVENT.HTML.push(".sick-room-card.add");
            $(".sick-room-card.add").off("click").click(function(e) {
                insertSickRoom($(this))
            });
            CUSTOM.EVENT.HTML.push(".name-mod-btn");
            $(".name-mod-btn").off("click").click(function(e) {
                let selectObj = $(this).parents(".ward-name-setting");
                let wardDatas = WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true).map(x => x.ward); // 병동명만 따로 빼서 배열
                const overlapWard = wardDatas.filter(list => list === selectObj.children(".ward-name-input").children(".input").val()); // 병동 중복 검사
                if (selectObj.hasClass("selected")) {
                    const _w = selectObj.children(".ward-name-input").children(".input").val();
                    // jquery data()를 사용하면, attr에 숫자만 있을 경우 자동으로 형 변환이 이뤄진다.
                    // 그래서 숫자만 입력시 !== 타입까지 검사를 하면 다른값으로 인식하게 된다.
                    // attr로 검사
                    if (_w !== selectObj.parents(".ward-data-list").attr(`data-ward`)) {
                        if (String.isNullOrWhitespace(_w) === true) {
                            custom.etc.customToastForError(_language.ADMIN_WARD.MESSAGE.INPUT_WARD_NAME);
                            return;
                        }
                        $(this).text(LANGUAGE.BUTTON.CHANGE_NAME);
                        if(overlapWard.length < 1){
                            updateWard(selectObj.parents(".ward-data-list"), selectObj.children(".ward-name-input").children(".input").val());
                        }
                        else {
                            custom.etc.customToastForError(`병동명이 중복됩니다.`);
                            selectObj.children(".ward-name-input").children(".input").val(selectObj.parents(".ward-data-list").attr(`data-ward`));
                        }
                    }
                }
                else {
                    $(this).text(LANGUAGE.BUTTON.SAVE);
                }
                selectObj.toggleClass("selected")
            });
            CUSTOM.EVENT.HTML.push(".ward-add-btn");
            $(".ward-add-btn").off("click").click(function(e) {
                insertWard($(this));
            });

            CUSTOM.EVENT.HTML.push(".ward-status-info .ward-save-btn");
            $(".ward-status-info .ward-save-btn").off("click").click(function(e) {
                console.log("===========.ward-status-info .ward-save-btn==========");
            });

            CUSTOM.EVENT.HTML.push(".ward-status-info .ward-del-btn");
            $(".ward-status-info .ward-del-btn").off("click").click(async function(e) {
                console.log("===========.ward-status-info .ward-del-btn==========");
                etc.stopBubbling(e);
                const exist = await _existMeasurement($(this).parents(".ward-list").attr(`data-ward-code`));
                if (exist === false) {
                    let modalId = "wardDeleteAlert";
                    const okBtnCallback = function (params = null) {
                        deleteWard(params.wardCode , params.ward);
                        modal.globalClose(params.modalId);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    let msg =  _language.ADMIN_WARD.MESSAGE.ASK_WARD_DELETE;
                    let deleteParams = {
                        "ward" :  $(this).parents(".ward-list").data().ward ,
                        "wardCode" : $(this).parents(".ward-list").data().wardCode,
                        "modalId" : modalId
                    }
                    let initParameter = {
                        msg: `<p class="customAlertText" style="margin-bottom: -10px; margin-top: -10px;">${msg}</p>`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${ _language.ADMIN_WARD.MESSAGE.NO}</span></button>`,
                                isUse: true,
                                callback :[{ name : cancelBtnCallback , params : [modalId]}]
                            },
                            ok : {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${ _language.ADMIN_WARD.MESSAGE.YES_DELETED}</span></button>`,
                                callback :[{ name : okBtnCallback , params : [deleteParams]}]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
            });

            CUSTOM.EVENT.HTML.push(".ward-info-cont .ward-data-list .toggle-button");
            $('.ward-info-cont .ward-data-list .toggle-button').off("click").on('click', function(e){
                etc.stopBubbling(e);
                _toggleForVisible($(this));
                _setWardForVisible();
            });
            $('.ward-info-cont .ward-data-list .toggle-button').each(function(index, item) {
                if (GBL.CONSTANTS.get(`ADMIN.WARD.VISIBLE.WARD_CODE`).indexOf($(item).parent().attr(`data-ward-code`)) !== -1 && $(item).siblings(".sick-room-list").is(":visible") === false) {
                    _toggleForVisible($(item));
                }
            });
        }
        const _existMeasurement = async function(wardCode = null, sickRoomCode = null) {
            const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement-for-admin.js${ver_string}`);
            // 병동일 경우, 하위 병실, 그 안에 병상을 모두 돌면서 측정이 있는지 확인한다.
            // 병실일 경우 그 안에 병상을...(이후 상동)
            let msg = _language.ADMIN_WARD.MESSAGE.NOT_WARD_DELETE;
            const passingParams = {
                measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
                measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            }
            if (wardCode !== null) {
                passingParams.wardCode = wardCode;
            }
            else if (sickRoomCode !== null) {
                passingParams.sickRoomCode = sickRoomCode;
                msg = _language.ADMIN_WARD.MESSAGE.NOT_ROOM_DELETE;
            }
            const result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParams);
            if (result.measurementInfoSimpleList === null || (result.measurementInfoSimpleList !== null && result.measurementInfoSimpleList.length === 0)) {
                return false;
            }
            else {
                custom.etc.customToastForError(msg);
                return true;
            }
        }
        const _toggleForVisible = function(object) {
            object.parent().toggleClass("selected");
            object.siblings(".sick-room-list").toggle();
        }
        const _setWardForVisible = function() {
            let _v = [];
            let _c = null;
            let _o = null;
            let _visibleForExist = false;
            $('.ward-info-cont .ward-data-list .toggle-button').each(function(index, item) {
                if ($(item).siblings(".sick-room-list").is(":visible") === true) {
                    _v.push($(item).parent().attr(`data-ward-code`));
                    _visibleForExist = true;
                }
            });
            if (_first === true) {
                _o = $('.ward-info-cont .ward-data-list .toggle-button');
                _c = $(_o[0]).parent().attr(`data-ward-code`);
                _v.push(_c);
            }
            GBL.CONSTANTS.set(`ADMIN.WARD.VISIBLE.WARD_CODE`, _v, true);
            _first = false;
        }

        const setWardListPage = function () {
            let wardList =  WARD_UTIL.SYNC_GET_LIST(true , false , 'list' , true , false);
            let passingParam = {
                "wardList" : wardList
            }
            $(`.ward-info-cont`).html(``);
            etc.setHtmlParsing($(`.ward-info-cont`), html.wardList , passingParam);
            if (_first === true) {
                _setWardForVisible();
            }
            setAddEvent();
        }
        const index = function() {
            _preDesign();
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
            setWardListPage();
            custom.etc.removeLoading();
        }
        return {
            pre: pre,
            index : index,
        };
    };
}
else {
    promise = async() => {
        const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
        const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
        const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/ward-setting.js${ver_string}`);
        const ignoreAuthAction = [];
        const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
        const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/ward-setting.js${ver_string}${String.generateRandom(6)}`);
        GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_WARD': LANGUAGE}, true);
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);
        let _first = true;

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
            Handlebars.registerHelper('changeFrontAndBackForSickRoomParsing', function(sickRoom) {
                const _l = GBL.CONSTANTS.get(`LANGUAGE`);
                return _l.ADMIN_WARD.SETTING.ROOM.replace(`{{sickRoom}}`, sickRoom);
            });

            // 사용시에는 공통함수 이용, 사용이 필요없을 경우에는 dom자체를 삭제
            // 해당 내용은 layout 구조의 header에 들어가 있다. 각 controller에 있으면 좋을 것 같은데.
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, _afterForHeader);
            // 레프트 세팅
            PRE_DESIGN_UTIL.LEFT.set(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`, _afterForLeft);
        }
        const insertWard = function(param = null) {
            let nickCheck = param ? $(".ward-list").length : 1;
            // let nickCheck = 1;
            $(".ward-list").each(function (index,items) {
                if($(items).data().nickName === "noUpdate"){
                    nickCheck = $(items).data().orderNumber+1;
                }
                if($(items).data().ward === (_language.ADMIN_WARD.SETTING.NEW_WARD + nickCheck)){
                    nickCheck++;
                }
            })
            let passingParam ={
                ward : _language.ADMIN_WARD.SETTING.NEW_WARD + nickCheck ,
                nickname : "noUpdate",
                orderNumber : $(".ward-list").length,
                etc : ""
            }
            let insertReusult = WARD_UTIL.INSERT_WARD(passingParam);
            if(insertReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : `${passingParam.ward} ${_language.ADMIN_WARD.MESSAGE.REGISTERED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_REGISTER.replace(`{{passingParam.ward}}`, passingParam.ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const deleteWard = function(wardCode = null , ward = null) {
            let passingParam ={
                wardCode : wardCode ,
            }
            let deleteReusult = WARD_UTIL.DELETE_WARD(passingParam);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : `${ward} ${_language.ADMIN_WARD.MESSAGE.WARD_DELETED}`,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    //text : `${measurementInfo.name}님의 장치가 등록 되었습니다.`,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_DELETED.replace(`{{ward}}`, ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateWard = function(selectObj = null , updateWard = null) {
            let passingParam = {
                "wardCode" : selectObj.data().wardCode,
                "ward" : updateWard,
                "orderNumber" : selectObj.data().orderNumber,
                "nickname" : "update"
            }
            let updateReusult = WARD_UTIL.UPDATE_WARD(passingParam);
            if(updateReusult.result === true){
                let _msg = _language.ADMIN_WARD.MESSAGE.WARD_EDITED.replace(`{{selectObj.data().ward}}`, selectObj.data().ward);
                _msg = _msg.replace(`{{updateWard}}`, updateWard);
                let passingParameter = {
                    time : 3000,
                    // text : `${selectObj.data().ward} 병동이 ${updateWard}로 수정 되었습니다.`,
                    text : _msg,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_WARD_EDITED.replace(`{{selectObj.data().ward}}`, selectObj.data().ward),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const insertSickRoom = function(param = null) {
            let selectObj = param.parents(".sick-room-list").children(".sick-room-card");
            let nickCheck = param ? selectObj.length : 1;

            selectObj.each(function (index,items) {
                if($(items).data().nickName === "noUpdate"){
                    // nickCheck = $(items).data().orderNumber + 1;
                }
                if($(items).data().ward === (_language.ADMIN_WARD.SETTING.NEW_BED+nickCheck)){
                    nickCheck++;
                }
            })

            let maxData, sickRoomDatas;
            if(WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list") !== null){
                sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list").map(x => Number(x.sickRoom.slice(4)));
                maxData = sickRoomDatas.reduce(function (previous, current) {
                    return previous > current ? previous:current;
                });
                sickRoomDatas.filter(x => {
                    if(x === nickCheck) {
                        nickCheck = maxData +1
                    }
                })
            }


            let passingParam ={
                "wardCode" : param.parents(".ward-data-list").data().wardCode,
                "sickRoom" : _language.ADMIN_WARD.SETTING.NEW_BED + nickCheck ,
                "numberPatientRoom" : 6,
                "nickname" : "noUpdate",
                "orderNumber" : nickCheck ? nickCheck : selectObj.length,
                etc : ""
            }

            let insertResult = WARD_UTIL.INSERT_SICKROOM(passingParam);
            if(insertResult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${passingParam.sickRoom} ${_language.ADMIN_WARD.MESSAGE.BEDS_REGISTERED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_BEDS_REGISTER.replace(`{{passingParam.sickRoom}}`, passingParam.sickRoom),
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const deleteSickRoom = function(params) {
            let passingParam ={
                "wardCode" : params.wardCode ,
                "sickRoomCode" : params.sickRoomCode ,
            }
            let deleteReusult = WARD_UTIL.DELETE_SICKROOM(passingParam);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : `${params.ward} ${params.sickRoom} ${_language.ADMIN_WARD.MESSAGE.DELETED}`,
                    loader:false,
                    bg : "bgBlue",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let _msg = _language.ADMIN_WARD.MESSAGE.FAILED_DELETE.replace(`{{params.ward}}`, params.ward);
                _msg = _msg.replace(`{{params.sickRoom}}`, params.sickRoom);
                let passingParameter = {
                    time : 3000,
                    text : _msg,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateSickRoom = function(params = null) {
            let deleteReusult = WARD_UTIL.UPDATE_SICKROOM(params);
            if(deleteReusult.result === true){
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.SUCCESS_EDITED,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }else{
                let passingParameter = {
                    time : 3000,
                    text : _language.ADMIN_WARD.MESSAGE.FAILED_EDIT,
                    loader:false,
                    bg : "bgRed",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            }
            setWardListPage();
        }
        const updateSickBed = function(params = null){
            let selectObj = params.parents(".sick-room-card");
            let passingParam = {
                "nickname" : "update",
                "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                "sickRoomCode" : selectObj.data().code,
                "sickRoom" : selectObj.children(".card-header-info").children(".sick-room-name").children(".input").val(),
                "orderNumber" : selectObj.data().orderNumber,
                "numberPatientRoom" : params.parents(".select-box").children(".check").val(params.data().code).val()
            }
            if (params.parents(".select-box").children(".check").val() !== params.parents(".select-box").children(".check").attr("name")) {
                const checkObject = params.parents(".select-box").children(".check");
                const labelObject = params.parents(".select-box").children(".label");
                let message = `정상적으로 병상수가 수정됐습니다.`;
                let color = `bgBlue`;
                let updateResponse = WARD_UTIL.UPDATE_SICKROOM(passingParam);
                if (updateResponse.result === false) {
                    // message = `수정에 실패했습니다. 관리자에게 문의하세요.`;
                    message = `측정중인 병상수보다 적은 병상수로 변경할 수 없습니다.`;
                    color = `bgRed`;

                    // 원래 값으로 돌리기
                    checkObject.attr('name', checkObject.attr(`data-origin-code`));
                    checkObject.attr('value', checkObject.attr(`data-origin-code`));
                    labelObject.text(checkObject.attr(`data-origin-text`));
                    params.parents(".select-box").find(".option-item").each(function(index, item) {
                        $(item).removeClass(`selected`);
                    });
                }
                else {
                    checkObject.attr('name', passingParam.numberPatientRoom);
                    checkObject.attr('value', passingParam.numberPatientRoom);
                    checkObject.attr('data-origin-code', passingParam.numberPatientRoom);
                    checkObject.attr('data-origin-text', selectObj.text());
                }
                custom.etc.customToastForColor(message, color);
            }
        }
        const selectBoxCallback = function (param){
            // param.parents(".select-box").children(".check").val(param.data().code).val()
            updateSickBed(param);
        }
        const setAddEvent = function(content ="index") {
            SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected",selectBoxCallback);

            // 운용/ 비운용 처리
            const _changeDeactivate = function(selectObj) {
                const activateColor = `#00FF00`;
                const deactivateColor = `#8d8c8c`;
                const selectObjDot = $(selectObj.find(`span`)[0]);
                const selectObjText = $(selectObj.find(`span`)[1]);
                const wardObj = selectObj.closest(`.ward-data-list`)
                const deactivate = Number(selectObjDot.attr(`data-deactivate`));
                const changeDeactivate = deactivate === 0 ? 1 : 0;
                const passingParam = {
                    "wardCode": wardObj.attr(`data-ward-code`),
                    "ward": wardObj.attr(`data-ward`),
                    "orderNumber": Number(wardObj.attr(`data-order-number`)),
                    "nickname": "update",
                    'deactivate': changeDeactivate
                }
                const response = WARD_UTIL.UPDATE_WARD(passingParam);
                if (response.result === true) {
                    if (changeDeactivate === 1) {
                        selectObjDot.css(`background-color`, deactivateColor);
                        selectObjText.text(LANGUAGE.SETTING.OUT_OF_OPERATION);
                    }
                    else {
                        selectObjDot.css(`background-color`, activateColor);
                        selectObjText.text(LANGUAGE.SETTING.OPERATION);
                    }
                    selectObjDot.attr(`data-deactivate`, changeDeactivate);
                    selectObjText.attr(`data-deactivate`, changeDeactivate);
                }
            }
            CUSTOM.EVENT.HTML.push(".change-deactivate");
            $(".change-deactivate").off("click").click(function(e) {
                _changeDeactivate($(this));
            });


            CUSTOM.EVENT.HTML.push(".update-ward-cancel");
            $(".update-ward-cancel").off("click").click(function(e) {
                $(this).parents(".ward-name-setting").toggleClass("selected");
            });
            CUSTOM.EVENT.HTML.push(".ward-name-setting .ward-name-input .input");
            $(".ward-name-setting .ward-name-input .input").off("keyup").keyup(function(e) {
                etc.stopBubbling(e)
                let selectObj = $(this).parents(".ward-name-setting");
                let wardDatas = WARD_UTIL.SYNC_GET_LIST(false , false , `list`,true).map(x => x.ward); // 병동명만 따로 빼서 배열
                const overlapWard = wardDatas.filter(list => list === selectObj.children(".ward-name-input").children(".input").val()); // 병동 중복 검사
                if(e.keyCode === 13){ //enter
                    if(selectObj.hasClass("selected")){
                        if(selectObj.children(".ward-name-input").children(".input").val() !== selectObj.parents(".ward-data-list").data().ward){
                            if(overlapWard.length < 1){
                                updateWard(selectObj.parents(".ward-data-list") , selectObj.children(".ward-name-input").children(".input").val());
                            }
                            else {
                                custom.etc.customToastForError(`병동명이 중복됩니다.`);
                                selectObj.children(".ward-name-input").children(".input").val(selectObj.parents(".ward-data-list").attr(`data-ward`));
                            }
                        }
                    }
                    selectObj.toggleClass("selected");
                }
                else if(e.keyCode === 27){ //esc
                    selectObj.toggleClass("selected");
                }
            });
            CUSTOM.EVENT.HTML.push(".update-sickroom-cancel");
            $(".update-sickroom-cancel").off("click").click(function(e) {
                $(this).parents(".card-header-info").toggleClass("selected");
                $(".room-name-mod").text(LANGUAGE.BUTTON.NAME);
            });
            CUSTOM.EVENT.HTML.push(".card-header-info .sick-room-name .input");
            $(".card-header-info .sick-room-name .input").off("keyup").keyup(function(e) {
                etc.stopBubbling(e)
                if(e.keyCode === 13){ //enter
                    let selectObj = $(this).parents(".card-header-info");
                    const sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), false, "list").map(x => x.sickRoom); // 병실만 배열로 빼기
                    const overlapSickRoom = sickRoomDatas.filter(list => list === selectObj.children(".sick-room-name").children(".input").val()) // 병실 중복 검사
                    if(selectObj.hasClass("selected")){
                        if(selectObj.children(".sick-room-name").children(".input").val() !== selectObj.parents(".sick-room-card").data().name){
                            let params = {
                                "nickname" : "update" ,
                                "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                                "sickRoomCode" : selectObj.parents(".sick-room-card").data().code,
                                "sickRoom" : selectObj.children(".sick-room-name").children(".input").val(),
                                "orderNumber" : selectObj.parents(".sick-room-card").data().orderNumber,
                                "numberPatientRoom" : parseInt(selectObj.parents(".sick-room-card").find(".select-box .check").val())
                            }
                            if(overlapSickRoom.length < 1) {
                                updateSickRoom(params);
                            }
                            else{
                                custom.etc.customToastForError(`병실명이 중복됩니다.`);
                                selectObj.children(".sick-room-name").children(".input").val((selectObj.parents(".sick-room-card").attr(`data-name`)));
                            }
                        }
                    }
                    $(this).parents(".card-header-info").toggleClass("selected");
                }
                else if(e.keyCode === 27){ //esc
                    $(this).parents(".card-header-info").toggleClass("selected");
                }

            });

            CUSTOM.EVENT.HTML.push(".room-name-mod");
            $(".room-name-mod").off("click").click(function(e) {
                let selectObj = $(this).parents(".card-header-info");
                if (selectObj.hasClass("selected")) {
                    const _r = selectObj.children(".sick-room-name").children(".input").val();
                    const sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(selectObj.parents(".ward-data-list").attr(`data-ward-code`), true, "list").map(x => x.sickRoom); // 병실만 배열로 빼기
                    const overlapSickRoom = sickRoomDatas.filter(list => list === _r) // 병실 중복 검사
                    // jquery data()를 사용하면, attr에 숫자만 있을 경우 자동으로 형 변환이 이뤄진다.
                    // 그래서 숫자만 입력시 !== 타입까지 검사를 하면 다른값으로 인식하게 된다.
                    // attr로 검사
                    if(_r !== selectObj.parents(".sick-room-card").attr(`data-name`)) {
                        if (String.isNullOrWhitespace(_r) === true) {
                            custom.etc.customToastForError(_language.ADMIN_WARD.MESSAGE.INPUT_ROOM_NAME);
                            return;
                        }
                        $(this).text(LANGUAGE.BUTTON.NAME);
                        let params = {
                            "nickname" : "update" ,
                            "wardCode" : selectObj.parents(".ward-data-list").data().wardCode,
                            "sickRoomCode" : selectObj.parents(".sick-room-card").data().code,
                            "sickRoom" : selectObj.children(".sick-room-name").children(".input").val(),
                            "orderNumber" : selectObj.parents(".sick-room-card").data().orderNumber,
                            "numberPatientRoom" : parseInt(selectObj.parents(".sick-room-card").find(".select-box .check").val())
                        }
                        if(overlapSickRoom.length < 1){
                            updateSickRoom(params);
                        }
                        else{
                            custom.etc.customToastForError(`병실명이 중복됩니다.`);
                            selectObj.children(".sick-room-name").children(".input").val(selectObj.parents(".sick-room-card").attr(`data-name`))
                        }
                    }
                    $(this).text(LANGUAGE.BUTTON.NAME);
                }
                else {
                    $(this).text(LANGUAGE.BUTTON.SAVE);
                }
                $(this).parents(".card-header-info").toggleClass("selected");
            });
            CUSTOM.EVENT.HTML.push(".sick-room-del");
            $(".sick-room-del").off("click").click(async function(e) {
                etc.stopBubbling(e);
                const exist = await _existMeasurement(null, $(this).parents(".sick-room-card").attr(`data-code`));
                if (exist === false) {
                    let modalId = "sickRoomDeleteAlert";
                    const okBtnCallback = function (params = null) {
                        deleteSickRoom(params);
                        modal.globalClose(params.modalId);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    let msg = _language.ADMIN_WARD.MESSAGE.ASK_BED_DELETE;
                    let deleteParams = {
                        "wardCode" :  $(this).parents(".ward-list").data().wardCode ,
                        "ward" :  $(this).parents(".ward-list").data().ward ,
                        "sickRoomCode" : $(this).parents(".sick-room-card").data().code,
                        "sickRoom" : $(this).parents(".sick-room-card").data().name,
                        "modalId" : modalId
                    }
                    let initParameter = {
                        msg: `<p class="customAlertText" style="margin-bottom: -10px; margin-top: -10px;">${msg}</p>`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ADMIN_WARD.MESSAGE.NO}</span></button>`,
                                isUse: true,
                                callback :[{ name : cancelBtnCallback , params : [modalId]}]
                            },
                            ok : {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.ADMIN_WARD.MESSAGE.YES_DELETED}</span></button>`,
                                callback :[{ name : okBtnCallback , params :  [deleteParams]}]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
            });
            CUSTOM.EVENT.HTML.push(".sick-room-card.add");
            $(".sick-room-card.add").off("click").click(function(e) {
                insertSickRoom($(this))
            });
            CUSTOM.EVENT.HTML.push(".name-mod-btn");
            $(".name-mod-btn").off("click").click(function(e) {
                let selectObj = $(this).parents(".ward-name-setting");
                let wardDatas = WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true).map(x => x.ward); // 병동명만 따로 빼서 배열
                const overlapWard = wardDatas.filter(list => list === selectObj.children(".ward-name-input").children(".input").val()); // 병동 중복 검사
                if (selectObj.hasClass("selected")) {
                    const _w = selectObj.children(".ward-name-input").children(".input").val();
                    // jquery data()를 사용하면, attr에 숫자만 있을 경우 자동으로 형 변환이 이뤄진다.
                    // 그래서 숫자만 입력시 !== 타입까지 검사를 하면 다른값으로 인식하게 된다.
                    // attr로 검사
                    if (_w !== selectObj.parents(".ward-data-list").attr(`data-ward`)) {
                        if (String.isNullOrWhitespace(_w) === true) {
                            custom.etc.customToastForError(_language.ADMIN_WARD.MESSAGE.INPUT_WARD_NAME);
                            return;
                        }
                        $(this).text(LANGUAGE.BUTTON.CHANGE_NAME);
                        if(overlapWard.length < 1){
                            updateWard(selectObj.parents(".ward-data-list"), selectObj.children(".ward-name-input").children(".input").val());
                        }
                        else {
                            custom.etc.customToastForError(`병동명이 중복됩니다.`);
                            selectObj.children(".ward-name-input").children(".input").val(selectObj.parents(".ward-data-list").attr(`data-ward`));
                        }
                    }
                }
                else {
                    $(this).text(LANGUAGE.BUTTON.SAVE);
                }
                selectObj.toggleClass("selected")
            });
            CUSTOM.EVENT.HTML.push(".ward-add-btn");
            $(".ward-add-btn").off("click").click(function(e) {
                insertWard($(this));
            });

            CUSTOM.EVENT.HTML.push(".ward-status-info .ward-save-btn");
            $(".ward-status-info .ward-save-btn").off("click").click(function(e) {
                console.log("===========.ward-status-info .ward-save-btn==========");
            });

            CUSTOM.EVENT.HTML.push(".ward-status-info .ward-del-btn");
            $(".ward-status-info .ward-del-btn").off("click").click(async function(e) {
                console.log("===========.ward-status-info .ward-del-btn==========");
                etc.stopBubbling(e);
                const exist = await _existMeasurement($(this).parents(".ward-list").attr(`data-ward-code`));
                if (exist === false) {
                    let modalId = "wardDeleteAlert";
                    const okBtnCallback = function (params = null) {
                        deleteWard(params.wardCode , params.ward);
                        modal.globalClose(params.modalId);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    let msg =  _language.ADMIN_WARD.MESSAGE.ASK_WARD_DELETE;
                    let deleteParams = {
                        "ward" :  $(this).parents(".ward-list").data().ward ,
                        "wardCode" : $(this).parents(".ward-list").data().wardCode,
                        "modalId" : modalId
                    }
                    let initParameter = {
                        msg: `<p class="customAlertText" style="margin-bottom: -10px; margin-top: -10px;">${msg}</p>`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${ _language.ADMIN_WARD.MESSAGE.NO}</span></button>`,
                                isUse: true,
                                callback :[{ name : cancelBtnCallback , params : [modalId]}]
                            },
                            ok : {
                                buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${ _language.ADMIN_WARD.MESSAGE.YES_DELETED}</span></button>`,
                                callback :[{ name : okBtnCallback , params : [deleteParams]}]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
            });

            CUSTOM.EVENT.HTML.push(".ward-info-cont .ward-data-list .toggle-button");
            $('.ward-info-cont .ward-data-list .toggle-button').off("click").on('click', function(e){
                etc.stopBubbling(e);
                _toggleForVisible($(this));
                _setWardForVisible();
            });
            $('.ward-info-cont .ward-data-list .toggle-button').each(function(index, item) {
                if (GBL.CONSTANTS.get(`ADMIN.WARD.VISIBLE.WARD_CODE`).indexOf($(item).parent().attr(`data-ward-code`)) !== -1 && $(item).siblings(".sick-room-list").is(":visible") === false) {
                    _toggleForVisible($(item));
                }
            });
        }
        const _existMeasurement = async function(wardCode = null, sickRoomCode = null) {
            const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
            // 병동일 경우, 하위 병실, 그 안에 병상을 모두 돌면서 측정이 있는지 확인한다.
            // 병실일 경우 그 안에 병상을...(이후 상동)
            let msg = _language.ADMIN_WARD.MESSAGE.NOT_WARD_DELETE;
            const passingParams = {
                measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
                measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
            }
            if (wardCode !== null) {
                passingParams.wardCode = wardCode;
            }
            else if (sickRoomCode !== null) {
                passingParams.sickRoomCode = sickRoomCode;
                msg = _language.ADMIN_WARD.MESSAGE.NOT_ROOM_DELETE;
            }
            const result =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(passingParams);
            if (result.measurementInfoSimpleList === null || (result.measurementInfoSimpleList !== null && result.measurementInfoSimpleList.length === 0)) {
                return false;
            }
            else {
                custom.etc.customToastForError(msg);
                return true;
            }
        }
        const _toggleForVisible = function(object) {
            object.parent().toggleClass("selected");
            object.siblings(".sick-room-list").toggle();
        }
        const _setWardForVisible = function() {
            let _v = [];
            let _c = null;
            let _o = null;
            let _visibleForExist = false;
            $('.ward-info-cont .ward-data-list .toggle-button').each(function(index, item) {
                if ($(item).siblings(".sick-room-list").is(":visible") === true) {
                    _v.push($(item).parent().attr(`data-ward-code`));
                    _visibleForExist = true;
                }
            });
            if (_first === true) {
                _o = $('.ward-info-cont .ward-data-list .toggle-button');
                _c = $(_o[0]).parent().attr(`data-ward-code`);
                _v.push(_c);
            }
            GBL.CONSTANTS.set(`ADMIN.WARD.VISIBLE.WARD_CODE`, _v, true);
            _first = false;
        }

        const setWardListPage = function () {
            let wardList =  WARD_UTIL.SYNC_GET_LIST(true , false , 'list' , true , false);
            let passingParam = {
                "wardList" : wardList
            }
            $(`.ward-info-cont`).html(``);
            etc.setHtmlParsing($(`.ward-info-cont`), html.wardList , passingParam);
            if (_first === true) {
                _setWardForVisible();
            }
            setAddEvent();
        }
        const index = function() {
            _preDesign();
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
            setWardListPage();
            custom.etc.removeLoading();
        }
        return {
            pre: pre,
            index : index,
        };
    };
}
export { promise }