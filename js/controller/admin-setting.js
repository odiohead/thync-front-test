"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}`);

    // 하위 액션 처리내용이 많아서 파일 분리(index)
    let _t = await import(`/js/controller/admin/organ.js${ver_string}`);
    let subControllerForOrgan = await _t.promise();
    // vital
    _t = await import(`/js/controller/admin/user.js${ver_string}`);
    let subControllerForUser = await _t.promise();
    // alarm
    _t = await import(`/js/controller/admin/ward.js${ver_string}`);
    let subControllerForWard = await _t.promise();
    // review
    _t = await import(`/js/controller/admin/alarm.js${ver_string}`);
    let subControllerForAlarm = await _t.promise();
    // alarm-insert
    _t = await import(`/js/controller/admin/device.js${ver_string}`);
    let subControllerForDevice = await _t.promise();

    _t = await import(`/js/controller/admin/theme.js${ver_string}`);
    let subControllerForTheme = await _t.promise();

    _t = await import(`/js/controller/admin/dashboard-setting.js${ver_string}`);
    let subControllerForDashboard = await _t.promise();

    _t = await import(`/js/controller/admin/gateway.js${ver_string}`);
    let subControllerForGateWay = await _t.promise();

    _t = await import(`/js/controller/admin/emr.js${ver_string}`);
    let subControllerForEmr = await _t.promise();

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/admin-setting.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/admin-setting.css${ver_string}`,
                    `/assets/css/theme/${GBL.DESIGN.THEME}/admin-setting-with-blood-pressure.css${ver_string}`,
                    `/assets/css/theme/${GBL.DESIGN.THEME}/modal.css${ver_string}`
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.BLOOD_PRESSURE.IS_USE === true && GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE === true) {
                options.files.push(`/js/util/overlayscrollbars/overlayscrollbars-1.13.3.min.css${ver_string}`);
                options.files.push(`/js/util/overlayscrollbars/overlayscrollbars-1.13.3.min.js${ver_string}`);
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
        if(content === "index"){
            CUSTOM.EVENT.HTML.push(".info-input-div .input");
            $('.info-input-div .input').off("keyup").on('keyup', function(e){
                if($(this).val().length > 0 || $(this).val() !== null){
                   $(".complete-btn").removeClass("selected");
                   $(".complete-btn").addClass("selected");
                }else{
                    $(".complete-btn").removeClass("selected");
                }
            });
            CUSTOM.EVENT.HTML.push(".complete-btn");
            $('.complete-btn').off("click").on('click', function(e){
                let passingParameter = {
                    time : 3000,
                    bg : 'bgBlue',
                    text : "신규기관 : 기관명 이 생성 되었습니다.",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            });
            CUSTOM.EVENT.HTML.push(".user-add-btn");
            $('.user-add-btn').off("click").on('click', function(e){
                etc.move("/admin-setting/userRegister");
            });

            CUSTOM.EVENT.HTML.push(".add-complete-btn");
            $('.add-complete-btn').off("click").on('click', function(e){
                let passingParameter = {
                    time : 3000,
                    bg : 'bgBlue',
                    text : "'홍길동'계정이 생성 되었습니다.",
                }
                Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                etc.move("/admin-setting/user");
            });
            CUSTOM.EVENT.HTML.push(".user-add-cancel");
            $('.user-add-cancel').off("click").on('click', function(e){
                etc.move("/admin-setting/user");
            });
            CUSTOM.EVENT.HTML.push(".user-register-view .info-input-div .input");
            $('.user-register-view .info-input-div .input').off("click").on('click', function(e){
                $(".add-complete-btn").addClass("selected");
            });

            CUSTOM.EVENT.HTML.push(".radio-btn");
            $(".radio-btn").off("change").change(function(e) {
                if($(this).data("color") === "user-color"){
                    $(".theme-color-view").addClass("user-color");
                    $(".theme-preview-view").addClass("user-color");
                }else{
                    $(".theme-color-view").removeClass("user-color");
                    $(".theme-preview-view").removeClass("user-color");
                }
            });

            CUSTOM.EVENT.HTML.push(".snb-list");
            $(".snb-list").off("click").click(function(e) {
                etc.stopBubbling(e);
                $(".snb-list").removeClass("on");
                $(this).addClass("on");
                let location = $(this).attr("data-info");
                $('.setting-cont').addClass('d-none');
                $(`[data-content="${location}"]`).removeClass('d-none');
            });
        }
    }
    const index = function() {
        etc.move(`/admin-setting/organ`);
        custom.etc.removeLoading();
    }
    const organ = function() {
        subControllerForOrgan.index();
    }
    const user = function() {
        subControllerForUser.index();
    }
    const ward = function() {
        subControllerForWard.index();
    }
    const alarm = function(param) {
        subControllerForAlarm.index(param);
    }
    const device = function() {
        subControllerForDevice.index();
    }
    const theme = function() {
        subControllerForTheme.index();
    }
    const dashboard = function() {
        subControllerForDashboard.index();
    }
    const gateway = function() {
        subControllerForGateWay.index();
    }
    const emr = function() {
        subControllerForEmr.index();
    }
    return {
        index : index,
        organ : organ,
        user : user,
        ward : ward,
        alarm : alarm,
        device : device,
        theme : theme,
        dashboard : dashboard,
        gateway : gateway,
        emr : emr,
        pre: pre
    };
};
export { promise }