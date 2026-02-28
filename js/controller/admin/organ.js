"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/admin-setting.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/admin-setting.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_ORGAN': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/js/util/asmCrypto/asmCrypto.min.js`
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
    let on_hash_done = function(hash, time_elapsed_seconds) {
        let param = {
            file : $("#file")[0].files[0],
            requester : GBL.ACCOUNT.INFO.userCode,
            organizationCode : GBL.ACCOUNT.INFO.organizationCode,
            fileName : $("#file")[0].files[0].name,
            checkSum : hash
        }
        let etcParam = {
            isFormData: true
        }
        let header = {
            'SX-Auth-Token': GBL.ACCOUNT.TOKEN,
            'SX-Client-IP': null
        }
        let uploadResult = custom.request.api("/Manager/InsertLogoFile" , param , null ,null , header, etcParam);
        console.log(uploadResult);
        if(uploadResult.result === true){
            let passingParameter = {
                time : 3000,
                text : _language.ADMIN_ORGAN.MESSAGE.LOGO_CHANGE,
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
                heading : _language.ADMIN_ORGAN.MESSAGE.SYSTEM_ERROR,
                text : _language.ADMIN_ORGAN.MESSAGE.FAILED_LOGO,
                icon : "error",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    }
    let on_hash_progress = function(progress, time_elapsed_seconds) {
        // document.getElementById('progress').innerText = Math.round(progress * 1000)/10 + '% ' + time_elapsed_seconds + 's';
        // console.log(Math.round(progress * 1000)/10 + '% ' + time_elapsed_seconds + 's');
    }
    let on_hash_error = function on_hash_error(error) {
        document.getElementById('progress').innerText = '';
        document.getElementById('error').innerText = error;
        document.getElementById('file_input').disabled = false;
    }
    function hash_file(file, on_hash_done, on_hash_progress, on_hash_error) {
        let file_size = file.size;
        let chunk_size = 1 * 1024 * 1024;
        let offset = 0;
        let time_started = Date.now();

        let hasher = new asmCrypto.SHA256();
        let file_reader = new FileReader();

        file_reader.onload = function(e) {
            if (e.target.error === null) {
                offset += e.loaded;

                const uint8_data = new Uint8Array(e.target.result)

                hasher.process(uint8_data);
            } else {
                on_hash_error(e.target.error);
                return;
            }

            let time_elapsed_seconds = Math.floor((Date.now() - time_started) / 100) / 10;

            on_hash_progress(offset / file_size, time_elapsed_seconds);

            if (offset < file_size) {
                file_reader.readAsArrayBuffer(file.slice(offset, chunk_size + offset));
            }
            else {
                hasher.finish();

                on_hash_done(asmCrypto.bytes_to_hex(hasher.result), time_elapsed_seconds);

                return;
            }
        }

        file_reader.readAsArrayBuffer(file.slice(offset, chunk_size + offset));
    }



    const setAddEvent = function(content ="index") {
        CUSTOM.EVENT.HTML.push(`.img-upload-logo`);
        $(".img-upload-logo").off("click").click(function () {
            let select_file = $("#file")[0].files[0];
            if(select_file != null && select_file != undefined){
                hash_file(select_file, on_hash_done, on_hash_progress, on_hash_error);
            }
        });


        let basicOrganizationName = $("#organizationName").val(),
            basicOrganizationInfo = $("#organizationInfo").val(),
            basicSyncHis = $(".syncHis:checked").val(),
            basicDeviceManagerType = $(".deviceManagerType:checked").val(),
            basicSystemManager = $("#systemManager").val(),
            basicOrganizationLogo = $("#organizationLogo").val();

        const activeBtnOk = function(){
            if(
                basicOrganizationName !== $("#organizationName").val() ||
                basicOrganizationInfo !== $("#organizationInfo").val() ||
                basicSyncHis !== $(".syncHis:checked").val() ||
                basicDeviceManagerType !== $(".deviceManagerType:checked").val() ||
                basicSystemManager !== $("#systemManager").val() ||
                basicOrganizationLogo !== $("#organizationLogo").val()
            ){
                $(".complete-btn").addClass("selected")
            }
            else{
                $(".complete-btn").removeClass("selected");
            }
        }

        CUSTOM.EVENT.HTML.push("#organizationName");
        $("#organizationName").on('input change',function(e){
            activeBtnOk();
        });

        CUSTOM.EVENT.HTML.push("#organizationInfo");
        $("#organizationInfo").on('input change',function(e){
            activeBtnOk();
        });

        CUSTOM.EVENT.HTML.push("#systemManager");
        $("#systemManager").on('input change',function(e){
            activeBtnOk();
        });

        $(".syncHis").off("click").on("click", function(){
            activeBtnOk();
        })

        $(".deviceManagerType").off("click").on("click", function(){
            activeBtnOk();
        })

        const fileErrorToastMessage = function(msg) {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : msg,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }

        CUSTOM.EVENT.HTML.push(`#file`);
        $("#file").off("change").on('change',function(e){
            let maxSize = 1024**2;
            if(e.target.files[0]){
                let fileName = $("#file").val();
                let extension = fileName.split('.').pop().toLowerCase();
                let select_file = e.target.files[0];
                let reader = new FileReader();
                if($.inArray(extension,['png', 'svg']) == -1) {
                    fileErrorToastMessage("이미지 확장자는 SVG 또는 PNG 만 업로드 됩니다.");
                    return false;
                }
                if(select_file.size <= maxSize) {
                    reader.readAsDataURL(select_file); //파일을 읽는 메서드
                    reader.onload = function(e){
                        let image = new Image();
                        let xRatio = 10;
                        let yRatio = 2.5;
                        image.src = e.target.result;
                        image.onload = function (){
                            if(this.width >= 270 && this.height >= 70){
                                let newHeight = (yRatio * this.width)/xRatio
                                if(newHeight === this.height) {
                                    $(".logo-preview .logo-icon").attr("src",reader.result);
                                    $("#organizationLogo").val(fileName);
                                }
                                else{
                                    fileErrorToastMessage("이미지의 비율은 가로:세로(10:2.5)입니다.");
                                    return false;
                                }
                            }
                            else {
                                fileErrorToastMessage("이미지 크기는 최소 가로x세로(270x70)입니다.");
                                return false;
                            }
                        }

                    }
                    activeBtnOk();
                } else {
                    fileErrorToastMessage("이미지 최대 크기는 1Mb 이하입니다.");
                    $(".input_file").val("");
                    return false;
                }
            }
            else {
                fileErrorToastMessage("선택한 파일이 없습니다.");
                let fileName = "";
                $(".input_file").val(fileName);
            }
        });
        CUSTOM.EVENT.HTML.push(`.complete-btn`);
        $(`.complete-btn`).off("click").on("click", function (e) {
            updateOrganization();
        });
    }
    const selectOrganization = function () {
        let params = {
            "requester" : GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
        }
        let selectResult = custom.request.api("/Manager/SelectOrganization" , params);
        console.log(selectResult);
        return selectResult;
    }
    const updateOrganization = function () {
        let updateParams = {
            "requester" : GBL.ACCOUNT.INFO.userCode,
            "organizationCode" : GBL.ACCOUNT.INFO.organizationCode,
        }
        $(".organization").each(function (index, items) {
            if($(items).attr("type") === "radio"){
                updateParams[$(items).attr("name")] = parseInt($(`.${$(items).attr("name")}:checked`).val());
            }
            else{
                updateParams[$(items).attr("id")] = $(items).val();
            }

        });

        let updateResult = custom.request.api("/Manager/UpdateOrganization" , updateParams);
        if(!updateResult.result){
            let passingParameter = {
                time : 3000,
                heading : _language.ADMIN_ORGAN.MESSAGE.EDITION_ERROR,
                text : _language.ADMIN_ORGAN.MESSAGE.ERROR,
                icon : "error",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else{
            let passingParameter = {
                time : 3000,
                heading : _language.ADMIN_ORGAN.MESSAGE.EDITION_COMPLETED,
                text : _language.ADMIN_ORGAN.MESSAGE.COMPLETED,
                icon : "info",
                loader:false
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            setTimeout(function() {
                location.reload();
            }, 2000);
        }
        setPage();
        console.log(updateResult);
    }
    const setPage = function () {
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        let organInfo = selectOrganization();
        if(!organInfo.result){
            organInfo = "";
        }
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index ,organInfo);
        setAddEvent();
    }
    const index = function() {
        pre();
        _preDesign();
        setPage();
        custom.etc.removeLoading();
    }
    return {
        index : index,
        pre: pre
    };
};
export { promise }