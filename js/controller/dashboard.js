"use strict";

const promise = async() => {

    const {CONST: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
    const {CONST: CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
    const model = await import(`/js/model/dashboard.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/dashboard.js${ver_string}`);
    const common_html = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const ignoreAuthAction = [];
    let displayDatas = null;
    let parsingDisplayDatas = null;
    let choiceDisplay = null;
    let processCheck = {
        addBed: false,
        deleteBed: false
    };
    let sickBed = {};
    let dashBoardWindow = {};
    let closeCheck = {};
    let allMeasurements = null;

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/nurse.css${ver_string}`
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const dataProcessForDisplay = function(mode = "insert", displayCode = null) {
        let passingAddParams = {
            callback: [
                {
                    name: SelectDisplay,
                    params: [null]
                }
            ]
        }
        let passingParams = {
            requestUserCode: GBL.ACCOUNT.INFO.userCode,
            organizationCode: GBL.ACCOUNT.INFO.organizationCode
        }
        if (custom.etc.isNurse() === true) {
            if (GBL.ACCOUNT.INFO.wardSimple !== null) {
                passingParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
            }
        }
        if(mode === "insert" || mode === "update") {
            passingParams['displayName'] = displayDatas !== null ? ((displayDatas.length + 1) + "번 화면") : "1번 화면";
            passingParams['displayNumber'] = displayDatas !== null ? (displayDatas.length + 1) : 1;
            passingParams['etc'] = null;
            passingParams['processType'] = "insert";
            if(mode === "insert") {
                custom.request.api(GBL.API.URL.MANAGER.DISPLAY.INSERT, passingParams, model.successProcess, passingAddParams);
            }
            else {
                passingParams['processType'] = "modify";
                custom.request.api(GBL.API.URL.MANAGER.DISPLAY.UPDATE, passingParams, model.successProcess, passingAddParams);
            }
        }
        else if(mode === "delete") {
            passingParams['displayCode'] = displayCode;
            passingParams['processType'] = "delete";
            custom.request.api(GBL.API.URL.MANAGER.DISPLAY.DELETE, passingParams, model.successProcess, passingAddParams);
        }
    }
    const dataProcessForDisplayName = function() {
        let dataFormId = "dataForm";
        let form = etc.formParser(dataFormId);
        if(etc.formCheck(dataFormId) === true) {
            let passingParams = {
                requestUserCode: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                displayCode: form.displayCode,
                displayName: form.displayName,
                displayNumber: form.displayNumber,
                etc: null,
                processType: "modify"
            }
            let passingAddParams = {
                id: "modalProcess",
                callback: [
                    {
                        name: updateDisplayName,
                        params: [`${form.displayName}(${form.displayNumber}번 화면)`, form.displayName]
                    }
                ]
            }
            let apiUrl = GBL.API.URL.MANAGER.DISPLAY.UPDATE;
            custom.request.api(apiUrl, passingParams, model.successProcess, passingAddParams);
        }
    }
    const setAddEventForDisplayProcessName = function() {
        CUSTOM.EVENT.HTML.push("#dataForm");
        $('#dataForm').off("submit").on('submit', function(e){
            e.preventDefault();
            e.stopPropagation();
            dataProcessForDisplayName();
        });
    }
    const setAddEvent = function(type = null) {
        let __getIsCheckboxChecked = function(obj) {
            let choiceCheckedDatas = [];
            obj.each(function(index, item){
                if($(item).is(":checked") === true) {
                    choiceCheckedDatas.push($(item).val());
                }
            });
            return choiceCheckedDatas;
        }

        /*
        - 대시보드 화면 이벤트 처리
         */
        let _display = function() {
            CUSTOM.EVENT.HTML.push(".displayButtonAdd");
            $('.displayButtonAdd').off("click").on('click', function(e){
                e.preventDefault();
                dataProcessForDisplay();
            });

            CUSTOM.EVENT.HTML.push(".displayButtonDelete");
            $('.displayButtonDelete').off("click").on('click', function(e){
                e.preventDefault();
                e.stopPropagation();
                let selectObj = $(this);
                let displayCode = selectObj.parent().data("uniqueId");
                let existBed = [];
                if(displayCode === $('#contentsByTarget').attr("data-choice-display-code", displayCode)) {
                    existBed = __getIsCheckboxChecked($('.checkboxForChoiceBed'));
                }
                else {
                    existBed = WARD_UTIL.SYNC_GET_BED_LIST(displayCode, "list", false, "displayCode");
                    existBed = existBed === null ? [] : existBed;
                }
                if(existBed.length <= 0) {
                    dataProcessForDisplay("delete", displayCode);
                }
                else {
                    let modalId = "customAlert";
                    let initParameter = {
                        msg: `등록된 병상이 있어, 삭제할 수 없습니다!`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                isUse: false
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                }
            });

            CUSTOM.EVENT.HTML.push(".displayButton");
            $(".displayButton").off("click").click(function (e) {
                e.preventDefault();
                let selectObj = $(this);
                let displayCode = selectObj.data("uniqueId");
                let displayName = selectObj.attr("data-display-name");
                let displayNumber = selectObj.attr("data-display-number");
                selectObj.toggleClass('on').siblings().removeClass('on');

                // 해당 선택된 화면에 등록한 병상 모두 조회
                $('#contentsByTarget').attr("data-choice-display-code", displayCode);
                $('#contentsByTarget').attr("data-choice-display-number", displayNumber);
                $('#contentsByTarget').attr("data-choice-display-name", displayName);
                $('.choiceDisplayInfo').text(`${displayName}(${displayNumber}번 화면)`);
                SelectSickBedForDisplay(displayCode);
            });
        }

        /*
        - 대시보드 대상 이벤트 처리
         */
        let _source = function() {
            // 체크 박스 체크 또는 해제
            let __checked = function(choiceObj, hardChecked = null) {
                let checked = choiceObj.prev(".green_custom").is(":checked");
                if(hardChecked !== null) {
                    checked = hardChecked;
                }
                choiceObj.prev(".green_custom").prop("checked", checked === false ? true : false);
            }
            // 하위 병실 모두 체크하기
            let __allRoomCheck = function(selectCheckboxObj) {
                let bedParent = selectCheckboxObj.closest(".taget_select").find(".ward_count");
                let checkboxObj = bedParent.find(".checkboxForSickRoom");
                checkboxObj.each(function(index, item){
                    __checked($(item), !selectCheckboxObj.prev(".green_custom").is(":checked"));
                    __allBedCheck($(item));
                });
            }
            // 하위 병상 모두 체크하기
            let __allBedCheck = function(selectCheckboxObj) {
                let bedParent = selectCheckboxObj.closest(".ward_count").next(".patient_info");
                let checkboxObj = bedParent.find(".checkboxForSickBed");
                checkboxObj.each(function(index, item){
                    __checked($(item), !selectCheckboxObj.prev(".green_custom").is(":checked"));
                });
            }
            // 병실 모두 체크됐는지 확인하여, 병동 체크/해제
            let __isAllBedCheck = function(selectCheckboxObj) {
                // 현재 병실에서 병상이 모두 체크가 됐는지 확인, 아니면 부모 병실 체크해제
                let roomParent = selectCheckboxObj.closest(".select_inner");
                let roomCount = Number(roomParent.data("roomCount"));
                let rooms = roomParent.find(".checkboxForSickRoom");
                rooms.each(function(index, item){
                    if($(item).prev(".green_custom").is(":checked") === true) {
                        roomCount = roomCount - 1;
                    }
                });
                let ward = roomParent.prev(".select_head");
                let wardCheckbox = ward.find(".green_custom");
                if(roomCount === 0) {
                    wardCheckbox.prop("checked", true);
                }
                else {
                    wardCheckbox.prop("checked", false);
                }
            }

            // 병동 체크
            CUSTOM.EVENT.HTML.push(".checkboxForWard");
            $(".checkboxForWard").off("click").click(function (e) {
                e.stopPropagation();
                e.preventDefault();
                let selectCheckboxObj = $(this);
                __checked(selectCheckboxObj);
                __allRoomCheck(selectCheckboxObj);
            });

            // 병실 체크
            CUSTOM.EVENT.HTML.push(".checkboxForSickRoom");
            $(".checkboxForSickRoom").off("click").click(function (e) {
                e.stopPropagation();
                e.preventDefault();
                let selectCheckboxObj = $(this);
                __checked(selectCheckboxObj);
                __allBedCheck(selectCheckboxObj);
                __isAllBedCheck(selectCheckboxObj);
            });

            // 병실 열고 닫히기
            CUSTOM.EVENT.HTML.push(".ward_count");
            $(".ward_count").off("click").click(function (e) {
                e.stopPropagation();
                e.preventDefault();
                $(this).toggleClass('on');
                $(this).next(".patient_info").slideToggle(300);
            });

            // 병상 체크
            CUSTOM.EVENT.HTML.push(".checkboxForSickBed");
            $(".checkboxForSickBed").off("click").click(function (e) {
                e.stopPropagation();
                e.preventDefault();
                let selectCheckboxObj = $(this);
                __checked(selectCheckboxObj);

                // 현재 병실에서 병상이 모두 체크가 됐는지 확인, 아니면 부모 병실 체크해제
                let bedParent = selectCheckboxObj.closest(".patient_info");
                let bedCount = Number(bedParent.data("bedCount"));
                let beds = bedParent.find(".checkboxForSickBed");
                beds.each(function(index, item){
                    if($(item).prev(".green_custom").is(":checked") === true) {
                        bedCount = bedCount - 1;
                    }
                });
                let room = bedParent.prev(".ward_count");
                let roomCheckbox = room.find(".green_custom");
                if(bedCount === 0) {
                    roomCheckbox.prop("checked", true);
                }
                else {
                    roomCheckbox.prop("checked", false);
                }
                __isAllBedCheck(room.find(".checkboxForSickRoom"));
            });
        }

        /*
        - 대시보드 화면에 적용된 병상 이벤트 처리
         */
        let _target = function() {
            const __runResetOrderNumber = function(type = "reset") { // reset(번호 재설정), param(업데이트 위해 변수 받기)
                const elementName = ".check_pati";
                let result = new Array();
                $(elementName).each(function(index, item) {
                    // $(item).find(`.orderNumber`).html(index + 1);
                    if(type === "param" && $(item).hasClass("sorttable-disabled") === false) {
                        result.push({
                            sickbedCode: $(item).attr("data-unique-id"),
                            displayOrderNumber: index
                        })
                    }
                });
                if(type === "param") {
                    return result;
                }
            }
            // 화면이름 수정
            CUSTOM.EVENT.HTML.push(".displayName");
            $(".displayName").off("click").click(function (e) {
                e.preventDefault();
                let displayCode = $('#contentsByTarget').attr("data-choice-display-code");
                let displayName = $('#contentsByTarget').attr("data-choice-display-name");
                let displayNumber = $('#contentsByTarget').attr("data-choice-display-number");
                let templateValue = {
                    id: "modalProcess",
                    displayName: displayName,
                    displayCode: displayCode,
                    displayNumber: displayNumber
                }
                let m = new modal(templateValue);
                m.open(html.modalProcessForDisplay, templateValue, setAddEventForDisplayProcessName);
            });

            // 병실 순서 변경
            $(`#contentsByTarget`).sortable({
                // change: function(event, ui) {
                //     console.log("event::::", event);
                //     console.log("ui::::", ui);
                // },
                update: function(event, ui) {
                    __runResetOrderNumber();
                },
                items: "> div:not(.sorttable-disabled)",
                cancel: ".sorttable-disabled",
            });
            $(`#contentsByTarget`).disableSelection();
            __runResetOrderNumber();

            // 순서 저장 api에 맞게 처리
            CUSTOM.EVENT.HTML.push(".buttonForResetOrderNumber");
            $('.buttonForResetOrderNumber').off("click").on('click', function(e){
                etc.stopBubbling(e)
                let passingParams = {
                    requestUserCode: GBL.ACCOUNT.INFO.userCode,
                    sickBedDisplayOrderNumberList: __runResetOrderNumber("param")
                }
                let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.UPDATE_DISPLAY_ORDER, passingParams);
                let msg = `정상적으로 순서가 변경됐습니다.`
                if(response.result === false) {
                    msg = `순서 변경에 실패했습니다. 잠시 후 다시 시도하세요.`
                }
                custom.etc.customAlertForError(msg);
            });
        }

        if(type === null) {
            // 병동 셀렉트 박스 클릭
            if(custom.etc.isNurse() === false) {
                CUSTOM.EVENT.HTML.push(".ward_label");
                $('.ward_label').off("click").on('click', function(e){
                    e.preventDefault();
                    let selectObj = $(this);
                    selectObj.parent().toggleClass('active');
                });
            }
            else {
                $('.ward_label').css("cursor", "default");
                $('.ward_label').addClass("backDel");
            }

            CUSTOM.EVENT.HTML.push(".optionItem");
            $('.optionItem').off("click").on('click', function(e){
                e.preventDefault();
                let selectObj = $(this);
                $('.ward_label').text(selectObj.text());
                $('.ward_label').attr("data-ward-code", selectObj.data("wardCode"));
                $('.ward_label').parent().toggleClass('active');
                // 선택된 병동으로 처리
                SelectSickRoom(selectObj.data("wardCode"));
            });
            // 대시보드 화면 이벤트 처리
            _display();

            // 최초 접속시 병실 조회 처리
            SelectSickRoom($('.ward_label').attr("data-ward-code"));

            // 최초 접속시 우측 병상 조회 처리
            SelectSickBedForDisplay($('#contentsByTarget').attr("data-choice-display-code"));

            // 추가버튼 클릭
            CUSTOM.EVENT.HTML.push(".buttonAddForBedInDisplay");
            $('.buttonAddForBedInDisplay').off("click").on('click', function(e){
                e.preventDefault();
                if(processCheck.addBed === false) {
                    processCheck.addBed = true;
                    let choiceSickBeds = __getIsCheckboxChecked($('.checkboxForBed'));
                    // let beds = $(".checkboxForBed");
                    // beds.each(function(index, item){
                    //     if($(item).is(":checked") === true) {
                    //         choiceSickBeds.push($(item).val());
                    //     }
                    // });
                    if(choiceSickBeds.length <= 0) {
                        let modalId = "customAlert";
                        let initParameter = {
                            msg: `병상을 선택하세요!`,
                            id: modalId,
                            isBackgroundClickForClose: false,
                            button: {
                                cancel: {
                                    isUse: false
                                },
                                del: {
                                    isUse: false
                                }
                            }
                        }
                        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                        processCheck.addBed = false;
                        return;
                    }
                    // for(let key in choiceSickBeds) {
                    //     let passingParams = sickBed[choiceSickBeds[key]];
                    //     passingParams['requestUserCode'] = GBL.ACCOUNT.INFO.userCode;
                    //     passingParams['displayCode'] = $('#contentsByTarget').attr("data-choice-display-code");
                    //     let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.UPDATE, passingParams);
                    //     if(response.result === false) {
                    //         alert("오류가 발생했습니다. 관리자에게 문의하세요.");
                    //         processCheck.addBed = false;
                    //     }
                    // }
                    // processCheck.addBed = false;
                    let passingParams = {
                        requestUserCode: GBL.ACCOUNT.INFO.userCode,
                        sickBedDisplayCodeList: new Array()
                    }
                    for(let i = 0; i < choiceSickBeds.length; i++) {
                        let temp = {
                            sickbedCode: choiceSickBeds[i],
                            displayCode: $('#contentsByTarget').attr("data-choice-display-code")
                        }
                        passingParams.sickBedDisplayCodeList.push(temp);
                    }
                    let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.UPDATE_DISPLAY, passingParams);
                    processCheck.addBed = false;
                    if(response.result === false) {
                        let modalId = "customAlert";
                        let initParameter = {
                            msg: `오류가 발생했습니다. 관리자에게 문의하세요.`,
                            id: modalId,
                            isBackgroundClickForClose: false,
                            button: {
                                cancel: {
                                    isUse: false
                                },
                                del: {
                                    isUse: false
                                }
                            }
                        }
                        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                    }

                    SelectSickRoom($('.ward_label').attr("data-ward-code"));
                    SelectSickBedForDisplay($('#contentsByTarget').attr("data-choice-display-code"));
                }
                else {
                    let modalId = "customAlert";
                    let initParameter = {
                        msg: `추가중입니다. 잠시만 기다리세요!`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                isUse: false
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                }

            });

            // 삭제버튼 클릭
            CUSTOM.EVENT.HTML.push(".buttonDeleteForBedInDisplay");
            $('.buttonDeleteForBedInDisplay').off("click").on('click', function(e){
                e.preventDefault();
                if(processCheck.deleteBed === false) {
                    processCheck.deleteBed = true;
                    let choiceSickBeds = __getIsCheckboxChecked($('.checkboxForChoiceBed'));
                    // let beds = $(".checkboxForChoiceBed");
                    // beds.each(function(index, item){
                    //     if($(item).is(":checked") === true) {
                    //         choiceSickBeds.push($(item).val());
                    //     }
                    // });
                    if(choiceSickBeds.length <= 0) {
                        let modalId = "customAlert";
                        let initParameter = {
                            msg: `병상을 선택하세요!`,
                            id: modalId,
                            isBackgroundClickForClose: false,
                            button: {
                                cancel: {
                                    isUse: false
                                },
                                del: {
                                    isUse: false
                                }
                            }
                        }
                        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                        processCheck.deleteBed = false;
                        return;
                    }
                    // for(let key in choiceSickBeds) {
                    //     let passingParams = Array.deepCopy(sickBed[choiceSickBeds[key]]);
                    //     passingParams['requestUserCode'] = GBL.ACCOUNT.INFO.userCode;
                    //     passingParams['displayCode'] = "";
                    //     let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.UPDATE, passingParams);
                    //     if(response.result === false) {
                    //         alert("오류가 발생했습니다. 관리자에게 문의하세요.");
                    //         processCheck.deleteBed = false;
                    //     }
                    // }
                    // processCheck.deleteBed = false;
                    let passingParams = {
                        requestUserCode: GBL.ACCOUNT.INFO.userCode,
                        sickBedDisplayCodeList: new Array()
                    }
                    for(let i = 0; i < choiceSickBeds.length; i++) {
                        let temp = {
                            sickbedCode: choiceSickBeds[i],
                            displayCode: "NONE"
                        }
                        passingParams.sickBedDisplayCodeList.push(temp);
                    }
                    let response = custom.request.api(GBL.API.URL.MANAGER.SICK_BED.UPDATE_DISPLAY, passingParams);
                    processCheck.deleteBed = false;
                    if(response.result === false) {
                        let modalId = "customAlert";
                        let initParameter = {
                            msg: `오류가 발생했습니다. 관리자에게 문의하세요.`,
                            id: modalId,
                            isBackgroundClickForClose: false,
                            button: {
                                cancel: {
                                    isUse: false
                                },
                                del: {
                                    isUse: false
                                }
                            }
                        }
                        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                    }

                    SelectSickRoom($('.ward_label').attr("data-ward-code"));
                    SelectSickBedForDisplay($('#contentsByTarget').attr("data-choice-display-code"));
                }
                else {
                    let modalId = "customAlert";
                    let initParameter = {
                        msg: `삭제중입니다. 잠시만 기다리세요!`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                isUse: false
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                }
            });

            // 대시보드 보기 버튼 클릭
            CUSTOM.EVENT.HTML.push(".buttonForFullMonitoring");
            $('.buttonForFullMonitoring').off("click").on('click', function(e){
                e.preventDefault();
                let displayCode = $('#contentsByTarget').attr("data-choice-display-code");
                let displayCount = $('.taget_view').attr("data-display-count");
                let screenWidth = screen.width;
                // let screenWidth = 1000;
                let screenHeight = screen.height;
                let theme = $(this).attr("data-theme");
                if(typeof dashBoardWindow[displayCode] === "undefined") {
                    dashBoardWindow[displayCode] = window.open(`/full-monitoring/select?displayCode=${displayCode}&displayCount=${displayCount}&theme=${theme}`, '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
                    closeCheck[displayCode] = setInterval(function () {
                        try {
                            if(dashBoardWindow[displayCode] == null || dashBoardWindow[displayCode].closed) {
                                clearInterval(closeCheck[displayCode]);
                                delete dashBoardWindow[displayCode];
                            }
                        } catch (error) {
                        }
                    }, 500);
                }
                else {
                    dashBoardWindow[displayCode].focus();
                }
            });

        }
        else if(type === "dashboard") {
            _display();
        }
        else if(type === "source") {
            _source();
        }
        else if(type === "target") {
            _target();
        }

    }

    const index = function() {
        custom.preprocess.headerInfoChange(CONST.DATA.HEADER.MESSAGE.TITLE, CONST.DATA.HEADER.MESSAGE.INFO);
        custom.preprocess.parentClassChange(CONST.PARENT_CLASS["index".toUpperCase()]);
        let firstWard = null;
        let firstWardCode = null;
``
        // 화면 찾기
        displayDatas = CONST.UTIL.SYNC_GET_DISPLAY_LIST();
        if(displayDatas !== null) {
            choiceDisplay = displayDatas[0];
            parsingDisplayDatas = CONST.UTIL.GET_PARSING_DISPLAY_DATA(displayDatas);
        }

        // 병동 찾기
        let wardDatas = WARD_UTIL.SYNC_GET_LIST(false, "parsing");

        // if(custom.etc.isNurse() === true) {
        //     let _t = Array.deepCopy(wardDatas);
        //     wardDatas = [];
        //     for(let key in _t) {
        //         if(key === GBL.ACCOUNT.INFO.wardSimple.wardCode) {
        //             wardDatas[key] = _t[key];
        //             break;
        //         }
        //     }
        // }
        [firstWardCode, firstWard] = WARD_UTIL.GET_LIST_FIRST(wardDatas);

        let parsingValue = {
            choiceDisplay: choiceDisplay,
            displayDatas: etc.setHtmlParsing(null, html.dataTableForDisplay, {displayDatas: displayDatas}, false),
            displayCount: displayDatas !== null ? displayDatas.length : 0,
            wardDatas: wardDatas,
            firstWardCode: firstWardCode,
            firstWard: firstWard,
        };
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, parsingValue);
        setAddEvent();
    }

    const SelectMeasurementInfoPage = function(data = CONST.DATA.INFO.index) {
        // 호출 데이타 조회
        let passingAddParams = {
            html: html[data.template],
            searching: common_html.searching,
            not_found_html: common_html.not_found,
            divDataContentName: data.contentName,
            constant: null,
            baseParameter: data,
            endCallback: setAddEvent,
            pagingCallback: SelectMeasurementInfoPage
        };
        let pageNumber = 1;
        let count = GBL.PAGING.DATA.PAGE.PER_COUNT;
        if(CONST.hasOwnProperty("PAGING") === true) {
            count = CONST.PAGING.DATA.PAGE.PER_COUNT;
        }
        if($('#patient_currentPage').length > 0) {
            pageNumber = Number($('#patient_currentPage').val());
            count = Number($('#patient_pageCount').val());
        }
        let delayTime = 0;
        if(data !== null) {
            if(data.callback.delay != "") {
                delayTime = data.callback.delay;
            }
        }

        // 파라미터 검사
        let formData = etc.formParser("searchForm");
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            pageNumber: pageNumber,
            count: count,
            search: formData.search,
            wardCode: formData.wardCode,
            sickRoomCode: formData.sickRoomCode,
            // measurementStatusList: null,
            measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
        }

        setTimeout(function() {
            custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_PAGE, passingParams, model.successSelectMeasurementInfoPage, passingAddParams);
        }, delayTime);
    }

    const SelectDisplay = function() {
        displayDatas = CONST.UTIL.SYNC_GET_DISPLAY_LIST();
        if(displayDatas !== null) {
            choiceDisplay = displayDatas[0];
            parsingDisplayDatas = CONST.UTIL.GET_PARSING_DISPLAY_DATA(displayDatas);
            $('.taget_view').attr("data-display-count", displayDatas.length);
        }
        $(`.displayButtonList`).html('');
        etc.setHtmlParsing($(`.displayButtonList`), html.dataTableForDisplay, {displayDatas: displayDatas});
        $('#contentsByTarget').attr("data-choice-display-code", choiceDisplay.displayCode);
        $('#contentsByTarget').attr("data-choice-display-number", choiceDisplay.displayNumber);
        $('#contentsByTarget').attr("data-choice-display-name", choiceDisplay.displayName);
        SelectSickBedForDisplay(choiceDisplay.displayCode);
        setAddEvent("dashboard");
    }
    const updateDisplayName = function(displayParsingName, displayName) {
        $(`.choiceDisplayInfo`).text(displayParsingName);
        $(`#contentsByTarget`).attr("data-choice-display-name", displayName);
        $('.displayButton').each(function(index, item){
            if($(item).hasClass("on") === true) {
                $(item).attr("data-display-name", displayName);
            }
        });
    }

    const SelectSickRoom = function(choiceWardCode) {
        const sickRoomDatas = WARD_UTIL.SYNC_GET_ROOM_LIST(choiceWardCode, true, "list");
        // 조회되는 병상의 정보를 변수에 담아둔다.
        for(let key in sickRoomDatas) {
            let choiceRoom = sickRoomDatas[key];
            for(let subKey in choiceRoom.sickBedList) {
                let choiceBed = choiceRoom.sickBedList[subKey];
                sickBed[choiceBed.sickBedCode] = choiceBed;
            }
        }
        $(`#contentsBySource`).html('');
        if(sickRoomDatas !== null) {
            $(`#contentsBySource`).attr('data-room-count', sickRoomDatas.length);
            let parsingValue = {
                sickRoomList: sickRoomDatas,
                parsingDisplayDatas: parsingDisplayDatas,
            }
            etc.setHtmlParsing($(`#contentsBySource`), html.dataTable, parsingValue);
            setAddEvent("source");
        }
        else {
            $(`#contentsBySource`).text('조회된 병실이 없습니다!');
        }
    }

    const SelectSickBedForDisplay = function(choiceDisplayCode) {
        const sickBedDatas = WARD_UTIL.SYNC_GET_BED_LIST(choiceDisplayCode, "list", false, "displayCode", 1);
        $(`#contentsByTarget`).html('');
        let parsingValue = {
            choiceDisplayCode: $(`#contentsByTarget`).attr('data-choice-display-code'),
            choiceDisplayNumber: $(`#contentsByTarget`).attr('data-choice-display-number'),
            choiceDisplayName: $(`#contentsByTarget`).attr('data-choice-display-name'),
            sickBedList: sickBedDatas
        }
        if(sickBedDatas !== null) {
            $(`#contentsByTarget`).html("");
            etc.setHtmlParsing($(`#contentsByTarget`), html.dataTableForChoice, parsingValue);
            setAddEvent("target");
            $('.buttonDeleteForBedInDisplay').prop("disabled", false);
            $('.buttonForFullMonitoring').prop("disabled", false);
        }
        else {
            $(`#contentsByTarget`).text('조회된 병실이 없습니다!');
            $('.buttonDeleteForBedInDisplay').prop("disabled", true);
            $('.buttonForFullMonitoring').prop("disabled", true);

        }
    }



    return {
        ignoreAuthAction: ignoreAuthAction,
        SelectMeasurementInfoPage: SelectMeasurementInfoPage,
        index: index,
        pre: pre
    };
};

export { promise }