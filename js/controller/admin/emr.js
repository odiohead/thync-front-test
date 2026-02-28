"use strict";

const promise = async() => {
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/emr.js${ver_string}`);
    const {UTIL: SELECT_UTIL} = await import(`/js/custom/constant/util/select-box.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const ignoreAuthAction = [];
    const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/emr.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_EMR': LANGUAGE}, true);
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

    const setAddEvent = function() {
        const activeBtnOk = function() {
            if (basicPeriod !== $("#period").val()) {
                $(".complete-btn").addClass("selected");
            }
            else {
                $(".complete-btn").removeClass("selected");
            }
        }
        const basicPeriod = $("#period").val();

        CUSTOM.EVENT.HTML.push("#period");
        $("#period").on('input change',function(e){
            activeBtnOk();
        });

        CUSTOM.EVENT.HTML.push(`.complete-btn`);
        $(`.complete-btn`).off("click").on("click", function (e) {
            updateEmr();
        });
    }
    const selectEmr = function () {
        const selectResult = custom.request.api(GBL.API.URL.MANAGER.EMR.SELECT, {});
        return selectResult;
    }
    const updateEmr = function () {
        const updateParams = {
            "period" : String.isNullOrWhitespace($(`#period`).val()) === true ? 1 : Number($(`#period`).val()),
            "retroactive" : $(`#sync`).is(`:checked`),
        }
        let message = _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.BUTTON.EDIT2);
        let color = `bgBlue`;
        custom.etc.customToastForColor(_language.ADMIN_EMR.MESSAGE.WAIT, `bgGray`);
        setTimeout(function() {
            const updateResult = custom.request.api(GBL.API.URL.MANAGER.EMR.UPDATE.PERIOD, updateParams);
            if (updateResult.result === false) {
                message = _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.BUTTON.EDIT2);
                color = `bgRed`;
                setPage();
            }
            custom.etc.customToastForColor(message, color);
        }, 300);
    }
    const setPage = function () {
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        let emr = selectEmr();
        if (emr.result === false){
            emr = ``;
        }
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {emr: emr});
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