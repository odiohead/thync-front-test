"use strict";

const promise = async() => {
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {API: DEVICE_API} = await import(`/js/custom/constant/data-init/api/device.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}`);
    const {UTIL: DEVICE_UTIL} = await import(`/js/custom/constant/util/device.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: SELECT_WARD_BOX_UTIL} = await import(`/js/custom/constant/util/select-ward-box.js${ver_string}`);
    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/device.js${ver_string}`);
    let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/device.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'WEARABLE_DEVICE': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);
    const _selectedInfo = {
        wardCode: null,
        roomBedData: null,
        selectedBedDatas: {}, // 이미 고정된 병상은 선택을 하면 안되니, 의료기기 종류별로 병상 데이타를 모아두는 변수
        deviceDataDomObjects: null,
        processThumbtack: {
            datas: new Array(),
            ok: 0,
            fail: 0,
            total: 0,
            processPt: 0
        },
        isFirst: true
    }

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/device-management.css`,
                    `/assets/css/theme/${GBL.DESIGN.THEME}/device-management-with-blood-pressure.css`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();

            Handlebars.registerHelper('showMeasurementInterval', function(deviceInfo) {
                if (deviceInfo.autoTimeValueEtc !== 1) {
                    return deviceInfo.autoTimeValue > 30 ? `${deviceInfo.autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${deviceInfo.autoTimeValue}${_language.BASE.WORD.MIN}`;
                }
                else {
                    return deviceInfo.autoTimeValueType === 1 ? `${deviceInfo.autoTimeValue / 60}${_language.BASE.WORD.HOUR}` : `${deviceInfo.autoTimeValue}${_language.BASE.WORD.MIN}`;
                }
            });
        });
    }
    const _preDesign = function() {
        // $(".nav").hide();
        PRE_DESIGN_UTIL.LEFT.set();
        if (action === `index`) {
            PRE_DESIGN_UTIL.HEADER.set(`${GBL.DESIGN.HEADER_DETAIL_NAME}`, html.header, null, true, {DEVICE_TYPE: CUSTOM.DEVICE.TYPE.CODE});

            // 병동 셀렉트 박스 추가
            if (custom.etc.isNurse(USER_CONST) === false) {
                SELECT_WARD_BOX_UTIL._MAKE_SELECT_BOX(_selectedInfo, {
                    'parent': `.ward-select-box-button`,
                    'box': `.select-ward-box`,
                    'option-list': `.option-list`,
                    'option-item': `.option-item`,
                    'label': `.label`,
                    'selected-class': `selected`,
                }, {
                    'width': `width: 216px;`,
                    'height': `height: 32px;`,
                    'margin-left': `margin-left: 20px;`,
                });
            }

            // 병실/ 병상 모두 조회
            _selectedInfo.roomBedData = WARD_UTIL.SYNC_GET_ROOM_LIST($(".ward-select-box-button .check").val() ?? GBL.ACCOUNT.INFO.wardSimple.wardCode, true , `list` ,false);
            setAddEvent("header");
        }
    }

    /**
     * 병실/ 병상 셀렉트 박스 생성시 option item을 생성
     * @param {string} type 병실/ 병상 구분(room:default/ bed)
     * @param {object} object 생성할 select box object
     * @param {Array} datas 추가하려는 option-item 데이타 array
     *                각 데이타는 Object
     * @description 병실/ 병상을 구분하여 키값/밸류값을 세팅한 html 을 요청한 객체에 추가한다.
     *              기본값인 `none/-`을 array 맨앞에 추가한다.
     * @returns {void}
     */
    const _setRoomBedSelectBoxForOptionItem = function(type = `room`, object, datas, choiceCode = null) {
        let _d = new Array();
        let _c = {};
        _d[`sick${type.charAt(0).toUpperCase()}${type.slice(1)}Code`] = `none`;
        _d[`sick${type.charAt(0).toUpperCase()}${type.slice(1)}`] = `-`;
        if (datas !== null) {
            datas.unshift(_d);
        }
        else {
            datas = new Array(_d);
        }
        for (let i = 0; i < datas.length; i++) {
            if (type === `room`) {
                _c.key = datas[i].sickRoomCode;
                _c.value = datas[i].sickRoom;
                _c.type = `room`;
                _c.disabled = ``;
            }
            else {
                _c.key = datas[i].sickBedCode;
                _c.value = datas[i].sickBed;
                _c.type = `bed`;
                _c.disabled = ``;
                if (_selectedInfo.selectedBedDatas[object.closest(`.device-data`).attr(`data-device-type`)].indexOf(datas[i].sickBedCode) !== -1 && datas[i].sickBedCode != choiceCode) {
                    _c.disabled = `disabled`;
                }
            }
            etc.setHtmlParsing(object.find(`.option-list`), html.roomBedSelectBoxForOptionItem, _c);
        }
        return void(0);
    }
    
    /**
     * 병실/ 병상 셀렉트 박스 생성(option item 제외)
     * @property {number} pt 장비 목록 중 생성을 하고자 하는 point(0 부터)
     * @description 생성된 장비 목록 객체의 처리 point를 파라미터로 받아서, 그 부분만 처리 후 다시 다음 포인트를 전달해,
     *              장비 목록 모두 생성한다.
     *              모두 생성후 셀렉트 박스 이벤트를 실행한다.
     * @returns {void}
     */
    const _createRoomBedSelectBox = function(pt) {
        // 생성
        if (_selectedInfo.deviceDataDomObjects.length > pt) {
            // 병실
            const roomObject = $(_selectedInfo.deviceDataDomObjects[pt]).find(`.parent-room-bed-select-box.room`);
            const bedObject = $(_selectedInfo.deviceDataDomObjects[pt]).find(`.parent-room-bed-select-box.bed`);
            const roomBedDefault = __getRoomBedInfo($(_selectedInfo.deviceDataDomObjects[pt]));
            const parsingValue = {
                type: `room`,
                default: roomBedDefault.room
            }
            roomObject.html(``);
            etc.setHtmlParsing(roomObject, html.roomBedSelectBoxForParent, parsingValue);
            // null 일 경우를 대비해서
            roomObject.closest(`.device-data`).attr(`data-sick-room-code`, roomBedDefault.room.key);
            roomObject.closest(`.room-bed-info`).attr(`data-sick-room-code`, roomBedDefault.room.key);
            // option-item 추가
            _setRoomBedSelectBoxForOptionItem(`room`, roomObject, Array.deepCopy(_selectedInfo.roomBedData));

            parsingValue.type = `bed`;
            parsingValue.default = roomBedDefault.bed;
            bedObject.html(``);
            etc.setHtmlParsing(bedObject, html.roomBedSelectBoxForParent, parsingValue);
            // null 일 경우를 대비해서
            bedObject.closest(`.device-data`).attr(`data-sick-bed-code`, roomBedDefault.bed.key);
            bedObject.closest(`.room-bed-info`).attr(`data-sick-bed-code`, roomBedDefault.bed.key);
            // option-item 추가
            _setRoomBedSelectBoxForOptionItem(`bed`, bedObject, Array.deepCopy(__getBedDatas(roomBedDefault.room.key)), roomBedDefault.bed.key);

            $(_selectedInfo.deviceDataDomObjects[pt]).find(`.room-bed-info`).removeClass(`processing`);
            $(_selectedInfo.deviceDataDomObjects[pt]).find(`.room-bed-info`).addClass(`processed`);

            // disabled 처리
            __setDisabledRoomBedSelectBox(roomObject, bedObject);

            pt++;
            _createRoomBedSelectBox(pt);
        }

        // 이벤트 처리
        else {
            _setEventRoomBedSelectBox();
        }
        return void(0);
    }
    const _setEventRoomBedSelectBox = function() {
        SELECT_BOX_EVENT.ON_CLICK(`.select-sick-room-bed-box`, `.option-list`, `.option-item`, `.label`, `selected`, __selectSickRoomBedCallBackEvent, function(selectedObj) {
            if (selectedObj.hasClass(`device-select-box`) === false) {
                return true;
            }
            return false;
        });
    }
    const __getBedDatas = function(sickRoomCode) {
        let response = null;
        for (let i = 0; i < _selectedInfo.roomBedData.length; i++) {
            if (_selectedInfo.roomBedData[i].sickRoomCode === sickRoomCode) {
                response = _selectedInfo.roomBedData[i].sickBedList;
                break;
            }
        }
        return response;
    }
    const __getRoomBedInfo = function(object) {
        const info = ___getRoomBedDefault();
        if (String.isNullOrWhitespace(object.attr(`data-sick-room-code`)) === false && String.isNullOrWhitespace(object.attr(`data-sick-bed-code`)) === false) {
            for (let i = 0; i < _selectedInfo.roomBedData.length; i++) {
                if (_selectedInfo.roomBedData[i].sickRoomCode === object.attr(`data-sick-room-code`)) {
                    info.room.key = object.attr(`data-sick-room-code`);
                    info.room.value = _selectedInfo.roomBedData[i].sickRoom;
                    for (let j = 0; j < _selectedInfo.roomBedData[i].sickBedList.length; j++) {
                        if (_selectedInfo.roomBedData[i].sickBedList[j].sickBedCode === object.attr(`data-sick-bed-code`)) {
                            info.bed.key = object.attr(`data-sick-bed-code`);
                            info.bed.value = _selectedInfo.roomBedData[i].sickBedList[j].sickBed;
                            break;
                        }
                    }
                    break;
                }
            }
        }
        return info;
    }
    const __setDisabledRoomBedSelectBox = function(roomObject, bedObject) {
        // if (roomObject.find(`.check`).val() !== `none` && roomObject.find(`.check`).val() === roomObject.closest(`.room-bed-info`).attr(`data-sick-room-code`) && bedObject.find(`.check`).val() === bedObject.closest(`.room-bed-info`).attr(`data-sick-bed-code`) && String.isNullOrWhitespace(bedObject.closest(`.device-data`).attr(`data-measurement-code`)) === false) {
        // 측정에 사용중이고, 고정이 안됐다면, 변경 못하게.
        // 아직 협의 되지 않았음..
        if (String.isNullOrWhitespace(bedObject.closest(`.device-data`).attr(`data-measurement-code`)) === false) {
            roomObject.find(`.select-sick-room-bed-box`).addClass(`disabled`);
            bedObject.find(`.select-sick-room-bed-box`).addClass(`disabled`);
        }
        else {
            roomObject.find(`.select-sick-room-bed-box`).removeClass(`disabled`);
            bedObject.find(`.select-sick-room-bed-box`).removeClass(`disabled`);
        }
    }
    const __selectSickRoomBedCallBackEvent = function(selectItem) {
        const selectObj = $(selectItem).parent().parent();
        const type = $(selectItem).attr(`data-type`);
        const selectCode = $(selectItem).attr(`data-sick-${type}-code`);
        selectObj.children(".check").val(selectCode);

        if (type === `room`) {
            selectObj.parent().next().find(".check").val(___getRoomBedDefault().bed.key);
            selectObj.parent().next().find(".label").text(___getRoomBedDefault().bed.value);
            // option-item 추가
            selectObj.parent().next().find(`.option-list`).html(``);
            _setRoomBedSelectBoxForOptionItem(`bed`, selectObj.parent().next(), Array.deepCopy(__getBedDatas(selectCode)));
            _setEventRoomBedSelectBox();
        }
        else if (type === `bed`) {
            // 선택값이 `none` 이 아니면 warning 제거
            if (selectCode !== `none`) {
                selectObj.removeClass(`warning`);
            }
        }
        _processButtonDisableCheck();
    }
    const __selectChangeSickRoomSelectBox = function(type, object, key) {
        object.trigger(`click`);
        $(object.find(`.option-item`)).each(function(index, item) {
            if($(item).attr(`data-sick-${type}-code`) === key) {
                $(item).trigger(`click`);
                return false;
            };
        });
    }
    const ___getRoomBedDefault = function() {
        return {
            room: {
                key: `none`,
                value: `-`
            },
            bed: {
                key: `none`,
                value: `-`
            }
        }
    }
    const _processButtonDisabledChange = function(isDisabled = false) {
        $(`.header-detail-device .btn-list .complete-btn`).prop(`disabled`, isDisabled);
        $(`.header-detail-device .btn-list .cancel-btn`).prop(`disabled`, isDisabled);
        $(`.header-detail-device .btn-list .complete-btn`).removeClass(`selected disabled`).addClass(`disabled`);
        $(`.header-detail-device .btn-list .cancel-btn`).removeClass(`selected disabled`).addClass(`disabled`);
        if (isDisabled === true) {
            $(`.header-detail-device .btn-list .complete-btn`).addClass(`disabled`);
            $(`.header-detail-device .btn-list .cancel-btn`).addClass(`disabled`);
        }
        else {
            $(`.header-detail-device .btn-list .complete-btn`).addClass(`selected`);
            $(`.header-detail-device .btn-list .cancel-btn`).addClass(`selected`);
        }
    }
    const _processButtonDisableCheck = function() {
        let isDisabled = true;
        $(`.device-data`).each(function(index, item) {
            if ($(item).find(`.select-sick-room-bed-box.room .check`).val() !== $(item).attr(`data-sick-room-code`) || $(item).find(`.select-sick-room-bed-box.bed .check`).val() !== $(item).attr(`data-sick-bed-code`)) {
                isDisabled = false;
                return false;
            }
        });
        _processButtonDisabledChange(isDisabled);
    }
    const _setEventProcessingButtonForCancel = function() {
        CUSTOM.EVENT.HTML.push(`.header-detail-device .btn-list .cancel-btn`);
        $(`.header-detail-device .btn-list .cancel-btn`).off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            let object = null;
            for (let i = 0; i < _selectedInfo.deviceDataDomObjects.length; i++) {
                for (let [key, value] of [`room`, `bed`].entries()) {
                    object = $(_selectedInfo.deviceDataDomObjects[i]);
                    if (object.find(`.select-sick-room-bed-box.${value}`).hasClass(`disabled`) === false && object.find(`.select-sick-room-bed-box.${value}`).find(`.check`).val() !== object.attr(`data-sick-${value}-code`)) {
                        __selectChangeSickRoomSelectBox(value, object.find(`.select-sick-room-bed-box.${value}`), object.attr(`data-sick-${value}-code`));
                    }
                }
            }
        });
        return void(0);
    }
    const _setEventProcessingButtonForOk = function() {
        CUSTOM.EVENT.HTML.push(`.header-detail-device .btn-list .complete-btn`);
        $(`.header-detail-device .btn-list .complete-btn`).off(`click`).on(`click`, function(e){
            etc.stopBubbling(e);
            let object = null;
            let code = null;
            let checkCode = null;
            let backType = null;
            let validation = false;
            let validationPt = new Array();
            let duplicateDatas = new Array();
            // 제대로 선택 했는지 확인(병실/병상은 모두 같이 선택이 필요, 따로따로 안됨),
            for (let i = 0; i < _selectedInfo.deviceDataDomObjects.length; i++) {
                object = $(_selectedInfo.deviceDataDomObjects[i]);
                object.find(`.select-sick-room-bed-box.bed`).removeClass(`warning`);
                if (object.find(`.select-sick-room-bed-box.room`).find(`.check`).val() !== `none` && object.find(`.select-sick-room-bed-box.bed`).find(`.check`).val() === `none`) {
                    validation = true;
                    if (validationPt.length === 0) {
                        validationPt.push(i);
                    }
                    object.find(`.select-sick-room-bed-box.bed`).addClass(`warning`);
                }
            }
            if (validation === true) {
                custom.etc.customToastForError(`고정하려는 병실/병상을 정확히 선택하세요!`);
                _selectedInfo.deviceDataDomObjects[validationPt[0]].focus();
                return;
            }

            // 제대로 선택 했는지 확인(같은 병상을 선택했는지.)
            validation = false;
            validationPt = new Array();
            for (let i = 0; i < _selectedInfo.deviceDataDomObjects.length; i++) {
                object = $(_selectedInfo.deviceDataDomObjects[i]);
                code = object.find(`.select-sick-room-bed-box.bed`).find(`.check`).val();
                checkCode = `${object.find(`.select-sick-room-bed-box.bed`).find(`.check`).val()}-${object.attr(`data-device-type`)}`;
                if (code !== `none` && object.find(`.select-sick-room-bed-box.bed`).hasClass(`disabled`) === false) {
                    if (duplicateDatas.length > 0) {
                        let _p1 = duplicateDatas.find(duplicateData => duplicateData.code === checkCode);
                        if (_p1 !== undefined) {
                            validationPt.push(_p1.pt);
                            validationPt.push(i);
                            validation = true;
                            break;
                        }
                    }
                    duplicateDatas.push({code: checkCode, pt: i});
                }
            }
            if (validation === true) {
                custom.etc.customToastForError(`고정하려는 병상이 중복됐습니다!`);
                _selectedInfo.deviceDataDomObjects[validationPt[0]].focus();
                $(_selectedInfo.deviceDataDomObjects[validationPt[0]]).find(`.select-sick-room-bed-box.bed`).addClass(`warning`);
                _selectedInfo.deviceDataDomObjects[validationPt[1]].focus();
                $(_selectedInfo.deviceDataDomObjects[validationPt[1]]).find(`.select-sick-room-bed-box.bed`).addClass(`warning`);
                return;
            }

            // // 총 몇개 변경이 필요한지 확인
            _selectedInfo.processThumbtack = {
                datas: new Array(),
                ok: 0,
                fail: 0,
                total: 0,
                processPt: 0
            }
            for (let i = 0; i < _selectedInfo.deviceDataDomObjects.length; i++) {
                object = $(_selectedInfo.deviceDataDomObjects[i]);
                code = object.find(`.select-sick-room-bed-box.bed`).find(`.check`).val();
                if (code !== object.attr(`data-sick-bed-code`)) {
                    _selectedInfo.processThumbtack.datas.push({
                        serialNumber: object.attr(`data-serial-number`),
                        macAddress: object.attr(`data-mac-address`),
                        deviceType: object.attr(`data-device-type`),
                        sickRoomCode: object.find(`.select-sick-room-bed-box.room`).find(`.check`).val() === "none" ? null : object.find(`.select-sick-room-bed-box.room`).find(`.check`).val(),
                        sickBedCode: code === "none" ? null : code,
                    })
                }
            }

            if (_selectedInfo.processThumbtack.datas.length > 0) {
                _selectedInfo.processThumbtack.total = _selectedInfo.processThumbtack.datas.length;
                let passingParam = {
                    msg: `총 ${_selectedInfo.processThumbtack.total}개의 의료기기의 고정 정보를 변경하시겠습니까?`,
                    modalId: `deviceThumbtackAlertForChange`,
                    type: 3, //1 기존, 2 합성, 3 full 합성
                }
                __deviceThumbtackForPreChoice(passingParam);
                GBL.CONSTANTS.set(`DEVICE.THUMBTACK_UPDATE_FOR_CHOICE`, _selectedInfo.processThumbtack, true);
            }
        });
        return void(0);
    }

    const __deviceThumbtackForPreChoice = function (info = null) {
        if(info === null){
            return true;
        }

        const okBtnCallback = function () {
            if (info.type === 1) {
                modal.globalClose(`${info.modalId}Pre`);
                ___deviceThumbtackForPostChoice(info);
            }
            else {
                ___deviceThumbtackForPostChoice2(info);
            }
        }

        let initParameter = {
            msg: `<p class="customAlertText">${info.msg}</p>`,
            id: `${info.modalId}Pre`,
            isBackgroundClickForClose: false,
            button: {
                cancel: {
                    buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel">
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
                            <span class="span">${_language.BASE.BUTTON.OK}</span>
                        </button>`,
                    callback :[{ name : okBtnCallback , params : []}]
                },
                del: {
                    isUse: false
                }
            }
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const ___deviceThumbtackForPostChoice = function (info = null) {
        if(info === null){
            return true;
        }
        let msg = `
            전체: <span id="device-thumbtack-total">${_selectedInfo.processThumbtack.total}</span><Br>
            성공: <span id="device-thumbtack-ok">${_selectedInfo.processThumbtack.ok}</span><Br>
            실패: <span id="device-thumbtack-fail">${_selectedInfo.processThumbtack.fail}</span><Br>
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
                        </style>
                        <button type="button" class="custom-button customAlertButtonForOk disabled" disabled> 
                            <span class="span">${_language.BASE.BUTTON.OK}</span>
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
                    name: ____deviceThumbtackForProcessChoice,
                    params: [null]
                }
            ],
        }
        Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
    }
    const ___deviceThumbtackForPostChoice2 = function (info = null) {
        const _d = GBL.CONSTANTS.get(`DEVICE.THUMBTACK_UPDATE_FOR_CHOICE`);
        if(info === null){
            return true;
        }
        let msg = `
            <span class="span">
            처리 중(<p class="span" id="device-thumbtack-total" style="display: inline-block; width: 20px; text-align: right">${_d.total}</p>/<p id="device-thumbtack-ok" style="display: inline-block; width: 20px; text-align: right">${_d.ok}</p>)
            <p id="device-thumbtack-fail" style="display: none; width: 20px; text-align: right">${_d.fail}</p>
            </span>
        `;
        $(`.customAlertButtonForOk`).addClass(`disabled`);
        $(`.customAlertButtonForOk`).prop(`disabled`, true);
        $(`.customAlertButtonForOk`).html(`${_language.BASE.BUTTON.OK}`);
        $(`.customAlertButtonForCancel`).remove();
        CUSTOM.EVENT.HTML.push(".customAlertButtonForOk");
        $('.customAlertButtonForOk').off("click").on('click', function(e){
            etc.stopBubbling(e);
            modal.globalClose(`${info.modalId}Pre`);
        });

        if (info.type === 3) {
            $(`.customAlertButtonForOk`).html(msg);
        }
        custom.etc.showLoading(GBL.DESIGN.MAIN_DIV_NAME);
        ____deviceThumbtackForProcessChoice();
    }
    const ____deviceThumbtackForProcessChoice = function () {
        if (_selectedInfo.processThumbtack.datas.length > _selectedInfo.processThumbtack.processPt) {
            let passingParams = {
                deviceType : _selectedInfo.processThumbtack.datas[_selectedInfo.processThumbtack.processPt].deviceType,
                serialNumber : _selectedInfo.processThumbtack.datas[_selectedInfo.processThumbtack.processPt].serialNumber,
                macAddress : _selectedInfo.processThumbtack.datas[_selectedInfo.processThumbtack.processPt].macAddress,
                sickBedCode: _selectedInfo.processThumbtack.datas[_selectedInfo.processThumbtack.processPt].sickBedCode,
                sickRoomCode: _selectedInfo.processThumbtack.datas[_selectedInfo.processThumbtack.processPt].sickRoomCode
            }
            let response = custom.request.api(DEVICE_API.UPDATE, passingParams);
            // let response = {
            //     result: true
            // }
            if (response.result === true) {
                _selectedInfo.processThumbtack.ok++;
                $(`#device-thumbtack-ok`).text(_selectedInfo.processThumbtack.ok);
            }
            else {
                _selectedInfo.processThumbtack.fail++;
                $(`#device-thumbtack-fail`).text(_selectedInfo.processThumbtack.fail);
            }
            _selectedInfo.processThumbtack.processPt++;
            setTimeout(function() {
                ____deviceThumbtackForProcessChoice();
            }, 10)
        }
        else {
            _selectedInfo.processThumbtack = {};
            $(`.customAlertButtonForOk`).removeClass(`disabled`);
            $(`.customAlertButtonForOk`).prop(`disabled`, false);
            $(`.customAlertButtonForOk span`).html(`${_language.BASE.BUTTON.OK}`);
            // 합성 이후 처리 방식때 로딩 이미지가 노출되서 그냥 처리
            if ($(`#contents-loading-parent`).length > 0) {
                const _d = GBL.CONSTANTS.get(`DEVICE.THUMBTACK_UPDATE_FOR_CHOICE`);
                $(`.customAlertText`).html(`총 ${_d.total}개의 의료기기의 고정 정보를 정상적으로 변경했습니다.`);
                custom.etc.removeLoading();
            }
            $(`.device-search-btn`).trigger(`click`);
        }
    }

    const setLayout = function(){
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
    }
    const setDeviceType = function(){
        let formData = etc.formParser("dataForm");
        let deviceType = [];
        deviceType.push(formData.mc200m, formData.mp100w, formData.mt100d);
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            deviceType.push(formData.mbp100u);
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            deviceType.push(formData.mbp100x);
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            deviceType.push(formData.mbp100y);
        }
        return deviceType;
    }
    const setAddEvent = function(content = "index") {
        if (content === `header`) {
            // 검색창 value 유/무 확인 후 input 창 활성화
            CUSTOM.EVENT.HTML.push(`.search-input-enter`);
            $(`.search-input-enter`).on('propertychange change keyup paste input', function(e){
                if($(this).val().length > 0){
                    $(`.common-search-input`).addClass("active");
                }
                else{
                    $(`.common-search-input`).removeClass("active");
                }
            });

            // 검색 조회 버튼 클릭
            CUSTOM.EVENT.HTML.push(".device-search-btn");
            $(`.device-search-btn`).off("click").on("click", function(e){
                e.preventDefault();
                SelectDeviceRegisterPage();
                setAddEvent("datas");
                // 아래는 setAddEvent > index 부분에서 실행되세 주석처리함
                // edit by zaid, 2023.09.01
                // searchUseList();
            })

            // 검색 초기화 버튼
            etc.formSubmitForInit({
                'parent': `.common-search-input`,
                'input': `.search-input-enter`
            }, SelectDeviceRegisterPage);

            // 고정 처리 버튼
            _setEventProcessingButtonForCancel();
            _setEventProcessingButtonForOk();
        }
        else if(content === "datas") {
            searchUseList();

            CUSTOM.EVENT.HTML.push(".toggle-list .toggle-button");
            $('.toggle-list .toggle-button').off("click").on('click', function(e){
                etc.stopBubbling(e);
                $(this).parent().toggleClass("selected");
                $(this).siblings(".option-list").toggle();
            });
            if (_selectedInfo.isFirst === true) {
                $('.toggle-list .toggle-button').trigger(`click`);
                _selectedInfo.isFirst = false;
            }

            $(`.patient-bed-info`).each(function (){
                $(this).text(String($(this).text()).padStart(2,"0"))
            });

            // // MC200M 체크박스 체크 심전도
            // CUSTOM.EVENT.HTML.push(`.checkbox-box[for="checkMc200m"]`)
            // $(`.checkbox-box[for="checkMc200m"]`).off("mouseup").on('mouseup', function(){
            //     if($(this).find("#checkMc200m").is(":checked")) {
            //         $(`#mc200m`).val(null);
            //     }else {
            //         $(`#mc200m`).val(1);
            //     }
            //     SelectDeviceRegisterPage();
            //     setAddEvent("index");
            // });
            // // MT100D 체크박스 체크 체온
            // CUSTOM.EVENT.HTML.push(`.checkbox-box[for="checkMt100d"]`)
            // $(`.checkbox-box[for="checkMt100d"]`).off("mouseup").on('mouseup', function(){
            //     if($(this).find("#checkMt100d").is(":checked")) {
            //         $(`#mt100d`).val(null);
            //     }else {
            //         $(`#mt100d`).val(2);
            //     }
            //     SelectDeviceRegisterPage();
            //     setAddEvent("index");
            // });
            // // MP100W 체크박스 체크 산소포화도
            // CUSTOM.EVENT.HTML.push(`.checkbox-box[for="checkMp100w"]`)
            // $(`.checkbox-box[for="checkMp100w"]`).off("mouseup").on('mouseup', function(){
            //     if($(this).find("#checkMp100w").is(":checked")) {
            //         $(`#mp100w`).val(null);
            //     }else {
            //         $(`#mp100w`).val(3);
            //     }
            //     SelectDeviceRegisterPage();
            //     setAddEvent("index");
            // });

            // 사용 안하는것으로 보임
            // SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected");

            // 각 디바이스별 병실/ 병상 셀렉트 박스 순차 생성
            // 고정 사용하는 경우 병실 바뀌면 해당 병상의 정보로 변경해준다.
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.PROCESS_SIMPLE === true) {
                _selectedInfo.deviceDataDomObjects = $(`.device-data`);
                _createRoomBedSelectBox(0);
            }
        }
    }

    const searchUseList = function(){
        // '사용이력조회' 버튼 클릭
        CUSTOM.EVENT.HTML.push(".use-time-search");
        $(`.use-time-search`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            let modalObj = null;

            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                serialNumber: $(this).parents(".device-list").attr('data-serial-number'),
                pageNumber: 1,
                count: 9999,
            }

            let response = custom.request.api(DEVICE_API.SELECT_DEVICE_USAGE_LIST, passingParams);
            // console.log(response)
            let totalUseTime = response.totalUseTime;
            // 총 사용시간을 총 사용 이력 시간의 합으로 할때
            /*let totalUseTime = 0;
            if(response.deviceUsageList !== null){
                for(let i=0; i<response.deviceUsageList.length; i++){
                    totalUseTime = totalUseTime + response.deviceUsageList[i].useTime;
                }
            }*/

            let templateValue = {
                id: "deviceHistoryModal",
                isBackgroundClickForClose : true,
                modalEventCallback : null,
                serialNumber : $(this).parents(".device-list").attr('data-serial-number'),
                deviceType : $(this).parents(".device-list").attr('data-device-type'),
                totalUseTime : totalUseTime,
                premium: Number($(this).parents(".device-list").attr('data-premium')),
            }

            const _response = function() {
                etc.setHtmlParsing($(`.device-history-list`), html.deviceHistoryList, response);

                $(`.each-patient-bed-info`).each(function (){
                    if($(this).text() !== ''){
                        $(this).text(String($(this).text()).padStart(2,"0"))
                    }
                });

                if(response.deviceUsageList === null){
                    etc.setHtmlParsing($(`.device-history-list`), html.not_found);
                }
            }

            modalObj = new modal(templateValue)
            modalObj.open(html.deviceHistory, templateValue, _response);

            CUSTOM.EVENT.HTML.push(`.confirm-btn`);
            $(`.confirm-btn`).off("click").on("click", function(e){
                e.preventDefault();
                modalObj.close();
            })
        });
    }

    const setMatchedPatient = function(){
        // 환자 측정 정보 리스트 조회 데이터 호출
        let params = {
            measurementType : CUSTOM.MEASUREMENT.TYPE.MONITORING,
            measurementStatusList : [CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START,CUSTOM.MEASUREMENT.STATUS.CODE.WAITING],
            includeDeviceStatus: true,
        }
        let measurementList =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(params);
        if(measurementList.result===true){
            return measurementList.measurementInfoSimpleList
        }
    }

    const parsingMathcedPatient = function(type){
        // deviceType 과 일치하는 데이터 조회 후 객체 생성
        // 미리 조회하고 저장하고 있는 global 변수로 처리
        // edit by zaid, 2023.09.01
        let newSetMatchedPatient = setMatchedPatient();
        let setDeviceMatchPatient =[];

        for(let i=0; i<newSetMatchedPatient.length; i++){
            if(newSetMatchedPatient[i].deviceInfoList !== null){
                for(let j=0; j<newSetMatchedPatient[i].deviceInfoList.length; j++){
                    if(newSetMatchedPatient[i].deviceInfoList[j].deviceType===type){
                        setDeviceMatchPatient.push({
                            measurementCode: newSetMatchedPatient[i].measurementCode,
                            sickRoom: newSetMatchedPatient[i].sickRoom,
                            sickRoomCode: newSetMatchedPatient[i].sickRoomCode,
                            sickBed: newSetMatchedPatient[i].sickBed,
                            sickBedCode: newSetMatchedPatient[i].sickBedCode,
                            name: newSetMatchedPatient[i].name,
                            gender: newSetMatchedPatient[i].gender,
                            age: newSetMatchedPatient[i].age,
                            serialNumber: newSetMatchedPatient[i].deviceInfoList[j].serialNumber,
                        })
                    }
                }
            }
        }
        return setDeviceMatchPatient;
    }

    const SelectDeviceRegisterPage = function() {
        // 아래는 속도 개선을 위해서, 로그인시 세팅한 측정 정보를 활용하기 위한 정보 세팅 함수
        // edit by zaid, 2023.09.01
        const _checkDeviceInfo = {};
        const _useDeviceInfo = function() {
            const _allM = GBL.CONSTANTS.getAllData();
            for (let key in _allM) {
                if (key.indexOf(`GLOBAL.MEASUREMENT`) !== -1 && (key.length === 40 || key.indexOf("KMU"))) {
                    if (_allM[key] !== null && _allM[key].hasOwnProperty(`deviceInfoList`) === true && _allM[key].deviceInfoList !== null) {
                        for(let j = 0; j < _allM[key].deviceInfoList.length; j++) {
                            if (_checkDeviceInfo.hasOwnProperty(_allM[key].deviceInfoList[j].deviceType) === false) {
                                _checkDeviceInfo[_allM[key].deviceInfoList[j].deviceType] = {};
                            }
                            _checkDeviceInfo[_allM[key].deviceInfoList[j].deviceType][_allM[key].deviceInfoList[j].serialNumber] = {
                                measurementCode: _allM[key].measurementCode,
                                sickRoom: _allM[key].sickRoom,
                                sickRoomCode: _allM[key].sickRoomCode,
                                sickBed: _allM[key].sickBed,
                                sickBedCode: _allM[key].sickBedCode,
                                name: _allM[key].name,
                                gender: _allM[key].gender,
                                age: _allM[key].age,
                                birthday: _allM[key].birthday,
                                serialNumber: _allM[key].deviceInfoList[j].serialNumber,
                                device: _allM[key].deviceInfoList[j]
                            }
                        }
                    }
                }
            }
        }
        _useDeviceInfo();
         // 호출 데이타 조회
        let passingAddParams = {
            html: html.deviceList,
            not_found_html: html.not_found,
            endCallback: setAddEvent,
            pagingCallback: SelectDeviceRegisterPage,
        };

        let searchData = null;
        if($(`.search-input-enter`).val() !== null){
            searchData = $(`.search-input-enter`).val()
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            deviceReturnStatus: CUSTOM.DEVICE.RETURN.STATUS.CODE.NORMAL,
            pageNumber: 1,
            count: 9999,
            search: searchData,
            orderParamMap: {
                "active": "DESC",
                "usageTime" : "DESC",
                "usageCount" : " DESC "
            },
            wardCode: _selectedInfo.wardCode
        }

        $(".toggle-list .toggle-button, .not-found").hide();
        $(`.toggle-list`).show();
        $(`#mc200mList`).html("");
        $(`#mt200dList`).html("");
        $(`#mp200wList`).html("");
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            $(`#mbp200uList`).html("");
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            $(`#mbp200xList`).html("");
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            $(`#mbp200yList`).html("");
        }

        let responseMC200M, responseMT100D, responseMP100W, responseMBP100U, responseMBP100X, responseMBP100Y;
        const eachHtmlParsing = (params = null, _deviceType = null) => {
            $(`.toggle-list.${params} .toggle-button`).show();
            passingParams = {...passingParams, ...{deviceType : _deviceType}};
            let response = DEVICE_UTIL.SELECT_DEVICE_PAGE(passingParams);
            // 이미 등록한 병상은 선택 못하게 하기 위해, 선택된 병상을 모아둔다.
            if (_selectedInfo.selectedBedDatas.hasOwnProperty(_deviceType) === false) {
                _selectedInfo.selectedBedDatas[_deviceType] = new Array();
            }
            if (response.deviceRegisterList !== null) {
                for (let i = 0; i < response.deviceRegisterList.length; i++) {
                    if (response.deviceRegisterList[i].sickBedCode !== null) {
                        _selectedInfo.selectedBedDatas[_deviceType].push(response.deviceRegisterList[i].sickBedCode);
                    }
                }
            }
            $(`.${params} .total-count .count-number`).html(response.totalCount);
            if(response.deviceRegisterList !== null){
                let usedResult = response.deviceRegisterList.filter(item => item.deviceUseStatus === 1);
                $(`.${params} .use-count .count-number`).html(usedResult.length);
                let unUsedResult = response.deviceRegisterList.filter(item => item.deviceUseStatus === 0);
                $(`.${params} .waiting-count .count-number`).html(unUsedResult.length);
            }
            else {
                $(`.${params} .use-count .count-number`).html("0");
                $(`.${params} .waiting-count .count-number`).html("0");
            }

            // 아래는 속도 개선을 위해서, 로그인시 세팅한 측정 정보를 활용
            // edit by zaid, 2023.09.01
            // let newSetMatchedPatient = parsingMathcedPatient(_deviceType);
            if (response.deviceRegisterList !== null) {
                for (let i = 0; i < response.deviceRegisterList.length; i++) {
                    if (_checkDeviceInfo.hasOwnProperty(_deviceType) === true && _checkDeviceInfo[_deviceType].hasOwnProperty(response.deviceRegisterList[i].serialNumber) === true) {
                        response.deviceRegisterList[i] = { ...response.deviceRegisterList[i], ...{info: _checkDeviceInfo[_deviceType][response.deviceRegisterList[i].serialNumber]}}
                    }
                    else {
                        response.deviceRegisterList[i] = { ...response.deviceRegisterList[i], ...{info: null}}
                    }

                    // for(let j=0; j<newSetMatchedPatient.length; j++){
                    //     if(response.deviceRegisterList[i].serialNumber === newSetMatchedPatient[j].serialNumber){
                    //         response.deviceRegisterList[i] = { ...response.deviceRegisterList[i], ...{info:newSetMatchedPatient[j]}}
                    //     }
                    // }
                }
            }
            return response;
        }
        if(setDeviceType().indexOf("1") >= 0){
            responseMC200M = {...eachHtmlParsing("MC200M",1)};
        }
        if(setDeviceType().indexOf("2") >= 0){
            responseMT100D = {...eachHtmlParsing("MT100D",2)};
        }
        if(setDeviceType().indexOf("3") >= 0){
            responseMP100W = {...eachHtmlParsing("MP100W",3)};
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            if(setDeviceType().indexOf("6") >= 0){
                responseMBP100U = {...eachHtmlParsing("MBP100U",6)};
            }
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            if(setDeviceType().indexOf("10") >= 0){
                responseMBP100X = {...eachHtmlParsing("MBP100X",10)};
            }
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            if(setDeviceType().indexOf("11") >= 0){
                responseMBP100Y = {...eachHtmlParsing("MBP100Y",11)};
            }
        }
        etc.setHtmlParsing($(`#mc200mList`), passingAddParams.html, responseMC200M);
        etc.setHtmlParsing($(`#mt200dList`), passingAddParams.html, responseMT100D);
        etc.setHtmlParsing($(`#mp200wList`), passingAddParams.html, responseMP100W);
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true) {
            etc.setHtmlParsing($(`#mbp200uList`), passingAddParams.html, responseMBP100U);
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
            etc.setHtmlParsing($(`#mbp200xList`), passingAddParams.html, responseMBP100X);
        }
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE === true) {
            etc.setHtmlParsing($(`#mbp200yList`), passingAddParams.html, responseMBP100Y);
        }

        if(setDeviceType().filter(item => item === null).length === 3){
            $(`.toggle-list`).hide();
            etc.setHtmlParsing($(`.device-list`), passingAddParams.not_found_html);
        }
        custom.etc.removeLoading();
        setAddEvent("datas");
    }

    const index = function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }
        _preDesign();
        setLayout();
        SelectDeviceRegisterPage();
        // setAddEvent("datas"); // 이건 SelectDeviceRegisterPage 여기서 실행하게 처리, 왜 따로 처리했을까?(2024.08.20 zaid)
        // 아래는 setAddEvent > index 부분에서 실행되세 주석처리함
        // edit by zaid, 2023.09.01
        // searchUseList();
    }
    return {
        pre: pre,
        index: index,
    };
};
export { promise }