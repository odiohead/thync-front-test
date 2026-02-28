"use strict";
///////////////////////////////////////////////////////////////////////////////////////////////////////////
// 일반 함수 모음
///////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * console 사용 여부 처리
 */
let debug = {
    bool: false,
    // console 객체를 임시로 저장 하는 변수
    consoleHolder: console,

    /**
     * debug 사용 여부 설정
     * @param {boolean} bool true / false
     * @returns {void} 없음
     */
    setUse: function(bool) {
        debug.bool = bool;
        if (!bool) {
            console = {};
            Object.keys(debug.consoleHolder).forEach(function (key) {
                console[key] = function () {
                    return null;
                };
            })
        } else {
            console = debug.consoleHolder;
        }
    },

    getUse: function() {
        return debug.bool;
    }
}

/**
 * url 처리 관련 함수 모음
 */
let url = {
    setWindowHistoryStateUrl: function() {
        let pathname = document.location.pathname;
        let search = document.location.search;
        if (search !== "") {
            pathname += search;
        }
        GBL.WINDOW_HISTORY_STATE.URL.unshift(pathname);
        if (GBL.WINDOW_HISTORY_STATE.URL.length > GBL.WINDOW_HISTORY_STATE.DEPTH) {
            GBL.WINDOW_HISTORY_STATE.URL.splice(5, (GBL.WINDOW_HISTORY_STATE.URL.length - GBL.WINDOW_HISTORY_STATE.DEPTH));
        }
    },

    getNowController: function() {
        if (GBL.WINDOW_HISTORY_STATE.URL.length > 0) {
            return GBL.WINDOW_HISTORY_STATE.URL[0].split("/")[1];
        }
        return null;
    },

    getNowAction: function() {
        if (GBL.WINDOW_HISTORY_STATE.URL.length > 0) {
            const splitUrl = GBL.WINDOW_HISTORY_STATE.URL[0].split("/");
            if (splitUrl.length > 2) {
                return GBL.WINDOW_HISTORY_STATE.URL[0].split("/")[2].split("?")[0];
            }
            else {
                return `index`;
            }
        }
        return null;
    },

    getUrlByPoint: function(pt = 0, urlParsing = false) {
        if (urlParsing === true) {
            return document.location.pathname;
        }
        else {
            let checkUrl = "";
            if (GBL.WINDOW_HISTORY_STATE.URL !== null && GBL.WINDOW_HISTORY_STATE.URL !== "") {
                if (Array.isArray(GBL.WINDOW_HISTORY_STATE.URL) === true && GBL.WINDOW_HISTORY_STATE.URL.length > 0) {
                    checkUrl = GBL.WINDOW_HISTORY_STATE.URL[pt];
                }
            }
            return checkUrl === "" ? document.location.pathname : checkUrl;
        }
    }
}

/**
 * 초기화, 선행, 후행 처리 관련 함수 모음(구현체는 custom.process 에서 직접 추가해서 사용)
 */
let process = {
    init: async function() {
        showSiteLoadingLog(`util > process - init`, `#029cb8`, `#d9e6f1`);
        // GBL.API.SET_BASE_URL();
        Handlebars.registerHelper('customIf', function(arg1, sign, arg2, options) {
            if (sign === "===") {
                if (arg1 === arg2) {
                    return options.fn(this);
                }
            }
            if (sign === "==") {
                if (arg1 == arg2) {
                    return options.fn(this);
                }
            }
            if (sign === "!==") {
                if (arg1 !== arg2) {
                    return options.fn(this);
                }
            }
            if (sign === ">") {
                if (arg1 > arg2) {
                    return options.fn(this);
                }
            }
            if (sign === ">=") {
                if (arg1 >= arg2) {
                    return options.fn(this);
                }
            }
            if (sign === "<") {
                if (arg1 < arg2) {
                    return options.fn(this);
                }
            }
            if (sign === "<=") {
                if (arg1 <= arg2) {
                    return options.fn(this);
                }
            }
            return options.inverse(this);
        });
        Handlebars.registerHelper('nl2br', function(text, isXhtml) {
            // const breakTag = isXhtml ? '<br />' : '<br>'
            // const withBr = Handlebars.escapeExpression(text).replace(
            //     /([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,
            //     '$1' + breakTag + '$2'
            // )
            return new Handlebars.SafeString(etc.nl2br(text, isXhtml));
        })
        Handlebars.registerHelper('math', function(lvalue, operator, rvalue) {
            lvalue = parseFloat(lvalue);
            rvalue = parseFloat(rvalue);
            return {
                "+": lvalue + rvalue,
                "-": lvalue - rvalue,
                "*": lvalue * rvalue,
                "/": lvalue / rvalue,
                "%": lvalue % rvalue
            }[operator];
        })
        // 새로고침을 하면 기존 session 스토리지 값을 모두 초기화한다.
        process.sessionStorageInit();
        const result = await custom.process.init();
        if (result !== `OK`) {
            return result;
        }
        return `OK`;
    },
    preForOutOfControllerScope: async function(domId = null, parameters = null) {
        showSiteLoadingLog(`util > process - preForOutOfControllerScope`, `#029cb8`, `#d9e6f1`);
        return await custom.process.preForOutOfControllerScope(domId, parameters);
    },
    postForOutOfControllerScope: async function() {
        showSiteLoadingLog(`util > process - postForOutOfControllerScope`, `#029cb8`, `#d9e6f1`);
        return await custom.process.postForOutOfControllerScope();
    },
    pre: async function() {
        showSiteLoadingLog(`util > process - pre`, `#029cb8`, `#d9e6f1`);
        return custom.process.pre();
    },
    post: async function() {
        showSiteLoadingLog(`util > process - post`, `#029cb8`, `#d9e6f1`);
        return await custom.process.post();
    },
    reset: function() {
        console.log("process - reset");
        custom.process.reset();
    },
    afterLogin: async function(parameters = null) {
        console.log("process - afterLogin");
        await custom.process.afterLogin(parameters);
    },
    afterLogout: async function() {
        console.log("process - afterLogout");
        await custom.process.afterLogout();
    },
    error: function() {
        console.log(`error - ${sessionStorage.getItem("error")}`);
        custom.process.error();
    },
    sessionStorageInit: function() {
        showSiteLoadingLog(`util > process - sessionStorageInit`, `#029cb8`, `#d9e6f1`);
        custom.process.sessionStorageInit();
    },
    localStorageInit: function() {
        console.log("process - localStorageInit");
        custom.process.localStorageInit();
    }
}

/**
 * 기타 유틸 함수 모음(형식을 따로 묶기가 어려워 합침)
 */
let etc = {

    /**
     * 템플릿에 사용된 a 태그의 href 내용을 onclick으로 변경 후 href 삭제 처리
     * @returns {void} 없음
     */
    hrefToSeersLink: function() {
        $('a').each(function () {
            let link = $(this);
            let href = link.attr('href');
            if (href !== null && href !== "") {
                link.removeAttr('href');
                link.on("click", function(){ etc.move(href); });
                link.css("cursor", "pointer");
            }
        });
    },

    /**
     * / 구분자로 한 링크값을 seers 이동 함수로 변환 처리
     * @param {string} linkValue 링크값(예: test/index)
     * @returns {void} 없음
     */
    move: async function(linkValue = null, force = false) {
        // 같은 주소가 다시 로딩되지 않게
        if (GBL.WINDOW_HISTORY_STATE.URL[0] !== linkValue || force === true) {
            let e = window.event;
            if (typeof e != "undefined") {
                etc.stopBubbling(e);
                // e.stopPropagation();
            }
            let title = "seers";
            let controller = "test";
            let action = null;
            let id = null;
            if (linkValue != null) {
                if (typeof linkValue == "string") {
                    if (linkValue != "/") {
                        let tempPath = linkValue.split("/");
                        controller = tempPath[1];
                        if (typeof tempPath[2] != "undefined") {
                            action = tempPath[2];
                        }
                        if (typeof tempPath[3] != "undefined") {
                            id = tempPath[3];
                        }
                    }
                }
            }

            const result = await custom.etc.preEtcMove(controller, true, controller.indexOf(`admin`) !== -1 ? true : false);
            if (result === true) {
                Seers.Loader.goMove(title, controller, action, id, String.getUrlParam(linkValue), linkValue, force);
            }
            return;
        }
    },
    moveBack: function(backPt = 0, forceAction = null) {
        GBL.WINDOW_HISTORY_STATE.GO_BACK(backPt, forceAction);
    },
    move2: function(controller, action) {
        etc.move(`/${controller}/${action}`);
    },

    setHtmlParsing: function(domObj, html, parsingValue = {}, append = true, callback = null, mode = `append`) {
        if (html === undefined) {
            throw new Error('디자인 파일이 정의 되지 않았습니다. controller에서 사용하는 디자인이 정의됐는지 확인 하세요!');
        }
        let template_html = html;
        let template = Handlebars.compile(template_html);
        parsingValue['THEME'] = GBL.DESIGN.THEME;
        parsingValue['ACCOUNT'] = GBL.ACCOUNT.INFO;
        parsingValue['NOW_ACTION'] = GBL.CONSTANTS.get(`NOW_ACTION`);
        parsingValue['NOW_CONTROLLER'] = GBL.CONSTANTS.get(`NOW_CONTROLLER`);
        parsingValue['CONSTANTS'] = GBL.CONSTANTS.get(`CONSTANTS`);
        parsingValue['LANGUAGE'] = GBL.CONSTANTS.get(`LANGUAGE`);
        parsingValue['APP_LOCALE'] = GBL.CONSTANTS.get(`APP.LOCALE`);
        parsingValue['GLOBAL_CONSTANTS'] = GBL.CONSTANTS.get(`GLOBAL.CONSTANTS`);
        // 반드시 sync로 처리 하는 정보만 가능, async 처리는 불가능
        parsingValue = custom.etc.setHtmlParsing(parsingValue);
        if(append === true) {
            if (mode === `html`) {
                domObj.html(template(parsingValue));
            }
            else {
                domObj[mode](template(parsingValue));
                if (callback !== null) {
                    callback();
                }
            }
            return null;
        }
        return template(parsingValue);
    },

    interval: {
        start: function(immediately = false, callback, MilliSeconds) {
            if (immediately === true) {
                callback();
            }
            return window.setInterval(callback, MilliSeconds)
        },
        end: function(intervalObj, MilliSeconds = null) {
            if (MilliSeconds == null) {
                clearInterval(intervalObj);
            }
            else {
                setTimeout(function() {
                    clearInterval(intervalObj);
                }, MilliSeconds);
            }
        }
    },

    intervalUseWorker: {
        start: function(worker, immediately = false, callback, milliSeconds = 1000) {
            if (immediately === true) {
                callback();
            }
            worker.postMessage( milliSeconds );    // 워커에 메시지를 보낸다.
            worker.onmessage = function( e ) {
                callback(e);
            };
            return;
        },
        end: function(worker, milliSeconds = null) {
            if (milliSeconds == null) {
                worker.terminate();
                worker = null;
            }
            else {
                setTimeout(function() {
                    worker.terminate();
                    worker = null;
                }, milliSeconds);
            }
            return;
        }
    },
    isFormSubmit: function(dataFormId = null, type = "check") { // type: check/end
        if (dataFormId === null) {
            return true;
        }
        if (type === "check") {
            if ($(`#${dataFormId}`).find("#isFormSubmit").length > 0) {
                let modalId = "customAlertForCheckFormSubmit";
                let initParameter = {
                    msg: `<p class="customAlertText">처리중입니다. 잠시만 기다려 주세요!</p>`,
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
                return true;
            }
            else {
                $(`#${dataFormId}`).append("<input type='hidden' id='isFormSubmit'>");
                return false;
            }
        }
        else {
            if ($(`#${dataFormId}`).find("#isFormSubmit").length > 0) {
                $(`#${dataFormId}`).find("#isFormSubmit").remove();
            }
            return true;
        }
    },
    formParser: function(formId) {
        const form = {};

        $(`#${formId}`)
            .find("input, select, textarea")
            .each(function (i) {
                const name = $(this).attr("name");
                form[name] = String.getValidValue($(`#${formId}`).find('[name="' + name + '"]').val());
                if ($(`#${formId}`).find('[name="' + name + '"]').attr('type') === "radio" || $(`#${formId}`).find('[name="' + name + '"]').attr('type') == "checkbox") {
                    form[name] = $(`#${formId}`).find('[name="' + name + '"]:checked').val();
                }
                // if ($(`#${formId}`).find('[name="' + name + '"]').val() == 0) form[name] = null;
            });

        return form;
    },

    formCheck: function (id, addCheckFunc = null, classType = 'default') { // defalut, error(새롭게 만듦)
        let invalidFeedbackClass = `invalid-feedback`;
        let invalidClass = `is-invalid`;
        let validClass = `is-valid`;
        if (classType === `error`) {
            invalidFeedbackClass = `error-text`;
            invalidClass = `error`;
            validClass = ``;
        }
        const setMessage = function(msg) {
            let result = `
                <div class="${invalidFeedbackClass}">
                    ${msg}
                </div>
            `;
            if (classType === `error`) {
                result = `
                    <p class="${invalidFeedbackClass}">
                        ${msg}
                    </p>
                `;
            }
            return result
        }
        const typeColumnValidate = function(dataType, input_value) {
            let patternCheck = false;
            let alertMsg = null;
            if (dataType === "birthday") {
                [patternCheck, alertMsg] = etc.validate.birthday(input_value);
            }
            else if (dataType === "cellPhone") {
                [patternCheck, alertMsg] = etc.validate.cellPhone(input_value);
            }
            else if(dataType === "email") {
                [patternCheck, alertMsg] = etc.validate.email(input_value);
            }
            else if (dataType === "telPhone") {
                [patternCheck, alertMsg] = etc.validate.telPhone(input_value);
            }
            return [patternCheck, alertMsg];
        }
        const valueChange = function() {
            const self = $(this);
            const dataType = self.data("type");
            const input_value = self.val();
            let isValidate = false;
            if (input_value != "" && input_value != null) {
                isValidate = true;
            }
            if (dataType !== undefined) {
                if (isValidate === true) {
                    let patternCheck = false;
                    let alertMsg = null;
                    [patternCheck, alertMsg] = typeColumnValidate(dataType, input_value);
                    if (patternCheck === true) {
                        isValidate = false;
                    }
                }
            }
            if (isValidate === true) {
                if (classType === `default`) {
                    self.removeClass(invalidClass);
                }
                else if (classType === `error`) {
                    self.parent().removeClass(invalidClass);
                }
                // self.parent().find(".invalid-feedback").remove();
            }
        }
        const ifCheckValueChange = function() {
            const self = $(this);
            const input_value = self.val();
            let isValidate = false;
            if (input_value === "" || input_value === null) {
                isValidate = true;
            }
            if (isValidate === true) {
                self.removeClass(invalidClass);
                // self.parent().find(".invalid-feedback").remove();
            }
        }
        let isValidate = true;
        const check = $(`#${id}`).find(".check");
        const ifCheck = $(`#${id}`).find(".ifCheck");

        check.on("keyup", valueChange);
        ifCheck.on("keyup", ifCheckValueChange);

        check.each(function(index, item) {
            const setValidate = function(obj, msg) {
                if (classType === `default`) {
                    input.removeClass(validClass).addClass(invalidClass);
                    if(obj.parent().find(`.${invalidFeedbackClass}`).length <= 0) {
                        obj.parent().append(setMessage(msg));
                    }
                    else {
                        obj.parent().find(`.${invalidFeedbackClass}`).text(msg)
                    }
                }
                else if (classType === `error`) {
                    input.parent().removeClass(validClass).addClass(invalidClass);
                    if(obj.parent().find(`.${invalidFeedbackClass}`).length <= 0) {
                        obj.parent().append(setMessage(msg));
                    }
                    else {
                        obj.parent().find(`.${invalidFeedbackClass}`).text(msg)
                    }
                }
            }
            let input = $(item);
            const input_name = input.attr("name");
            let  input_value = input.val();
            if ($(`#${id}`).find('[name="' + input_name + '"]').attr('type') === "radio" || $(`#${id}`).find('[name="' + input_name + '"]').attr('type') == "checkbox") {
                input_value = null;
                if ($(`#${id}`).find('[name="' + input_name + '"]:checked').val() !== undefined) {
                    input_value = $(`#${id}`).find('[name="' + input_name + '"]:checked').val();
                }
                input =  $(`#${id}`).find('[name="' + input_name + '"]').eq(0);
            }
            if (input_value == "" || input_value == null) {
                isValidate = false;
                setValidate(input, "필수입력 항목 입니다.");
            }
            else {
                input.removeClass(invalidClass);
                // input.parent().find(".invalid-feedback").remove();
                let dataType = input.data("type");
                let patternCheck = false;
                let alertMsg = null;
                if (dataType !== undefined) {
                    [patternCheck, alertMsg] = typeColumnValidate(dataType, input_value);
                    if (patternCheck === true) {
                        isValidate = false;
                        setValidate(input, alertMsg);
                    }
                }
            }
        });

        ifCheck.each(function(index, item) {
            const setValidate = function(obj, msg) {
                input.removeClass(validClass).addClass(invalidClass);
                if (obj.parent().find(invalidFeedbackClass).length <= 0) {
                    obj.parent().append(setMessage(msg));
                }
                else {
                    obj.parent().find(invalidFeedbackClass).text(msg)
                }
            }
            const input = $(item);
            const input_value = input.val();
            if (input_value !== "" && input_value !== null) {
                let dataType = input.data("type");
                let patternCheck = false;
                let alertMsg = null;
                if(dataType !== undefined) {
                    [patternCheck, alertMsg] = typeColumnValidate(dataType, input_value);
                    if(patternCheck === true) {
                        isValidate = false;
                        setValidate(input, alertMsg);
                    }
                }
            }
        });

        if (addCheckFunc !== null && isValidate !== false) {
            isValidate = addCheckFunc();
        }

        return isValidate;
    },

    allCheck: function (data, dataId) {
        let obj = $(data);
        let checkbox = $(`[id="${dataId}"]`);
        checkbox.prop('checked', obj.is(":checked"));
    },

    afterRender: function(findObject, template = {searching: null}) {
        let searching = `  
            <tr>
                <td colspan="{{colspan}}">
                    데이터 조회 중입니다.
                </td>
            </tr>
        `;
        if (template.searching !== null) {
            searching = template.searching;
        }

        $(findObject).each(
            function() {
                if ($(this).data("info") != undefined) {
                    if ($(this).data("info") != "") {
                        let data = $(this).data("info");
                        let uniqueId = $(this).data("uniqueId");
                        if (data.callback.name != "") {
                            $(`[data-content-name="${data.contentName}"]`).html("");
                            let parsingValue = {
                                colspan: data.hasOwnProperty("colspan") === true ? data.colspan: 100
                            }
                            etc.setHtmlParsing($(`[data-content-name="${data.contentName}"]`), searching, parsingValue);
                            let parameterString = "data";
                            if (uniqueId !== undefined) {
                                parameterString = "data, uniqueId"
                            }
                            eval(`GBL.CONTROLLER['${data.callback.controller}']['${data.callback.name}'](${parameterString})`);
                        }
                    }
                }
            }
        );
    },

    appendSelectOption: function (obj, datas, current) {
        for (const key in datas) {
            let item = `<option value="${key}">${datas[key]}</option>`;
            if (current == datas[key]) {
                item = `<option value="${key}" selected>${datas[key]}</option>`;
            }
            obj.append(item);
        }
    },

    validate: {
        birthday: function(value) {
            // 생일
            let alertMsg = null;
            let _pattern = /^(19[0-9][0-9]|20\d{2})-(0[0-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/
            let patternCheck = _pattern.test(value) === false;
            if (patternCheck === true) {
                alertMsg = "XXXX-XX-XX 형식으로 입력해주세요!";
            }
            return [patternCheck, alertMsg];
        },
        cellPhone: function(value) {
            let alertMsg = null;
            let _pattern = /^01([0|1|6|7|8|9])-([0-9]{3,4})-([0-9]{4})$/;
            let patternCheck = _pattern.test(value) === false;
            if (patternCheck === true) {
                alertMsg = "XXX-XXXX-XXXX 형식으로 입력해주세요.";
            }
            return [patternCheck, alertMsg];
        },
        term: function(from, to) {
            if (from > to) {
                return false;
            }
        },
        email: function(value) {
            // 시리얼 번호
            let alertMsg = null;
            let _pattern = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i;
            let patternCheck = _pattern.test(value) === false;
            if(patternCheck === true) {
                alertMsg = "이메일을 정확하게 입력해주세요";
            }
            return [patternCheck, alertMsg];
        },
        telPhone: function(value) {
            let alertMsg = null;
            let _pattern = /^(070|02|0[3-9]{1}[0-9]{1})-([0-9]{3,4})-([0-9]{4})$/;
            let patternCheck = _pattern.test(value) === false;
            if (patternCheck === true) {
                alertMsg = "XX(X)-XXXX-XXXX 형식으로 입력해주세요.";
            }
            return [patternCheck, alertMsg];
        },
        password: function(value) {
            let alertMsg = null;
            let _pattern = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,20}$/;
            let patternCheck = _pattern.test(value) === false;
            if (patternCheck === true) {
                alertMsg = "비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳)";
            }
            return [patternCheck, alertMsg];
        },
        password_confirm: function(value) {
            let alertMsg = null;
            let _pattern = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,20}$/;
            let patternCheck = _pattern.test(value) === false;
            if (patternCheck === true) {
                alertMsg = "비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳)";
            }
            else {
                if($("input[name=password]")){
                    if($("input[name=password]").val() !== value){
                        alertMsg = "비밀번호가 다릅니다. 다시 입력해주세요.";
                        patternCheck = true;
                    }
                }
            }
            return [patternCheck, alertMsg];
        }
    },

    formSubmitCheckDisabled: function(formSelectorName = `#form-data`, submitButtonSelectorName = {submit: `.button-submit`,cancel: `.button-cancel`}, type = 'add', submitButtonChangeCallback = null) { // add, update
        const defaultValue = {}; // 등록시 초기값, 초기값을 바꾸지 않는 경우가 있어서.
        const backupValue = {};
        const changeValue = {};
        let inputActiveCount = 0;
        const submitButtonChangeDisabled = function(disabled = true) {
            $(`${submitButtonSelectorName.submit}`).prop(`disabled`, disabled);
            if (submitButtonChangeCallback !== null) {
                submitButtonChangeCallback(disabled);
            }
        }
        const checkDisabled = function() {
            let isDisabled = false;
            if (type === `add`) {
                inputActiveCount = 0;
                for (let key in backupValue) {
                    // if (changeValue.hasOwnProperty(key) === true && (String.isNullOrWhitespace(defaultValue[key]) === true && backupValue[key] === changeValue[key] || (String.isNullOrWhitespace(defaultValue[key]) === false && defaultValue[key] !== changeValue[key]))) {
                    //     isDisabled = true;
                    //     break;
                    // }
                    if (String.isNullOrWhitespace(changeValue[key]) === true) {
                        isDisabled = true;
                        break;
                    }
                    else {
                        inputActiveCount++;
                    }
                }
            }
            else if (type === `update`) {
                isDisabled = true;
                inputActiveCount = 0;
                for (let key in backupValue) {
                    if (changeValue.hasOwnProperty(key) === true && backupValue[key] !== changeValue[key] && String.isNullOrWhitespace(changeValue[key]) === false) {
                        inputActiveCount++;
                        isDisabled = false;
                        break;
                    }
                }
            }
            submitButtonChangeDisabled(isDisabled);
        }
        const valueChange = function(e) {
            const self = $(this);
            const inputName = self.attr("name");
            changeValue[inputName] = self.val();
            if ($(`${formSelectorName}`).find(`[name="${inputName}"]`).attr('type') === "radio" || $(`${formSelectorName}`).find(`[name="${inputName}"]`).attr('type') === "checkbox") {
                changeValue[inputName] = null;
                if($(`${formSelectorName}`).find(`[name="${inputName}"]:checked`).val() !== undefined) {
                    changeValue[inputName] = $(`${formSelectorName}`).find(`[name="${inputName}"]:checked`).val();
                }
            }
            checkDisabled();
        }
        const setCancelEvent = function() {
            CUSTOM.EVENT.HTML.push(`${submitButtonSelectorName.cancel}`);
            $(`${submitButtonSelectorName.cancel}`).off("click").on("click", function(){
                if (inputActiveCount > 0) {
                    let modalId = "customAlertForCancel";
                    const okBtnCallback = function (param) {
                        etc.moveBack(1, `/${GBL.CONSTANTS.get(`NOW_CONTROLLER`)}/index`);
                        modal.globalClose(param);
                    }
                    const cancelBtnCallback = function (param) {
                        modal.globalClose(param);
                    }
                    let type = `등록`;
                    if (GBL.CONSTANTS.get(`NOW_ACTION`) === `update` || GBL.CONSTANTS.get(`NOW_ACTION`) === 'edit') {
                        type = `수정`;
                    }
                    let msg = `${type}을 멈추고 목록 화면으로 이동하시겠습니까?<br>입력 하신 내용은 모두 삭제됩니다.`;
                    let initParameter = {
                        msg: `<p class="customAlertText">${msg}</p>`,
                        id: modalId,
                        isBackgroundClickForClose: false,
                        button: {
                            cancel: {
                                isUse: true,
                                callback: [{name: cancelBtnCallback, params: [modalId]}]
                            },
                            ok: {
                                callback: [{
                                    name: okBtnCallback, params: [modalId]
                                }]
                            },
                            del: {
                                isUse: false
                            }
                        }
                    }
                    Seers.Loader.moduleLoad("custom-alert", "index", initParameter);
                }
                else {
                    etc.moveBack(1, `/${GBL.CONSTANTS.get(`NOW_CONTROLLER`)}/index`);
                }
            });
        }

        const activeCheck = $(`${formSelectorName}`).find(".active-check");
        // 초기값 모두 세팅
        activeCheck.each(function(index, item) {
            const input = $(item);
            const inputName = input.attr("name");
            backupValue[inputName] = input.val();
            changeValue[inputName] = input.val();
            defaultValue[inputName] = input.val();
            if ($(`${formSelectorName}`).find(`[name="${inputName}"]`).attr('type') === "radio" || $(`${formSelectorName}`).find(`[name="${inputName}"]`).attr('type') === "checkbox") {
                backupValue[inputName] = null;
                if($(`${formSelectorName}`).find(`[name="${inputName}"]:checked`).val() !== undefined) {
                    backupValue[inputName] = $(`${formSelectorName}`).find(`[name="${inputName}"]:checked`).val();
                }
            }
        });
        console.log("backupValue:::", backupValue);
        activeCheck.on("keyup", valueChange);
        activeCheck.on("change", valueChange);
        if (activeCheck.length > 0) {
            submitButtonChangeDisabled();
        }
        setCancelEvent();
    },
    formSubmitForInit: function(selectorInfo = {
        'parent': `.common-search-input`,
        'input': `.search-input-enter`
    }, callbackFunction = null, useHtml = null, changeForSubmit = true) {
        if (useHtml === null) {
            useHtml = `
                <style>
                ${selectorInfo.parent} .btn-clear {
                    display: none;
                    width: 16px;
                    height: 16px;
                }
                ${selectorInfo.parent} .btn-clear.active {
                    display: inline-flex;
                }
                ${selectorInfo.input} .btn-clear .icon {
                    display: block;
                    width: 16px;
                    height: 16px;
                    mask-repeat: no-repeat;
                    mask-position: center;
                    mask-size: cover;
                    -webkit-mask-repeat: no-repeat;
                    -webkit-mask-position: center;
                    -webkit-mask-size: cover;
                    background: #89a;
                    mask-image: url(/assets/images/theme/thync/icon/icon-close.svg);
                    -webkit-mask-image: url(/assets/images/theme/thync/icon/icon-close.svg);
                }
                </style>
                <button type="button" class="btn-clear"><span class="icon"></span></button>
            `;
        }
        if ($(`${selectorInfo.parent} .btn-clear`).length <= 0) {
            $(`${selectorInfo.parent}`).append(useHtml);
        }
        CUSTOM.EVENT.HTML.push(`${selectorInfo.parent} ${selectorInfo.input}`);
        $(`${selectorInfo.parent} ${selectorInfo.input}`).off(`keyup`).on(`keyup`, function (e) {
            if (String.isNullOrWhitespace($(`${selectorInfo.input}`).val()) === false) {
                $(`${selectorInfo.parent} .btn-clear`).addClass(`active`);
            }
            else {
                $(`${selectorInfo.parent} .btn-clear`).removeClass(`active`);
            }
        });
        CUSTOM.EVENT.HTML.push(`${selectorInfo.parent} .btn-clear`);
        $(`${selectorInfo.parent} .btn-clear`).off("click").on("click", function (e) {
            etc.stopBubbling(e);
            $(`${selectorInfo.input}`).val(``);
            if (callbackFunction !== null && changeForSubmit === true) {
                callbackFunction();
            }
            $(this).removeClass(`active`);
        });
    },
    stopBubbling: function(e, type = "self_all") { // action(고유 동작만 중단), bubble(버블링만 중단), self_all(자신에 등록된 핸들만 중단), all(모두 중단)
        etc.commonDivHide();
        if (type === "action" || type === "bubble" || type === "self_all" || type === "all") {
            e.preventDefault();             // 고유 동작(속성) 중단 예) href
        }
        if (type === "bubble" || type === "self_all" || type === "all") {
            e.stopPropagation();            // bubbling 중단 (해당 핸들만 모두 중단)
        }
        if (type === "all") {
            e.stopImmediatePropagation();   // bubbling 중단 (다른 곳에서도 등록한 핸들까지 모두 중단)
        }
        return null;
    },
    commonDivHide: function() {
        if(GBL.DESIGN.hasOwnProperty("COMMON_DIV_HIDE") === true) {
            if(GBL.DESIGN.COMMON_DIV_HIDE !== null) {
                for(let i = 0; i < GBL.DESIGN.COMMON_DIV_HIDE.length; i++) {
                    if($(GBL.DESIGN.COMMON_DIV_HIDE[i]).css("display") === "block") {
                        $(GBL.DESIGN.COMMON_DIV_HIDE[i]).toggle();
                    }
                }
            }
        }
    },
    // soundBeep: (function () {
    //     let ctxClass = window.audioContext || window.AudioContext || window.AudioContext || window.webkitAudioContext
    //     let ctx = new ctxClass();
    //     return function (duration, type, finishedCallback) {
    //
    //         duration = +duration;
    //
    //         // Only 0-4 are valid types.
    //         type = (type % 5) || 0;
    //
    //         if (typeof finishedCallback != "function") {
    //             finishedCallback = function () {};
    //         }
    //
    //         let osc = ctx.createOscillator();
    //
    //         osc.type = type;
    //         //osc.type = "sine";
    //
    //         osc.connect(ctx.destination);
    //         if (osc.noteOn) osc.noteOn(0);
    //         if (osc.start) osc.start();
    //
    //         setTimeout(function () {
    //             if (osc.noteOff) osc.noteOff(0);
    //             if (osc.stop) osc.stop();
    //             finishedCallback();
    //         }, duration);
    //
    //     };
    // })(),
    soundBeep2: function () {
        let soundHtml = `
            <audio id="myAudio" controls>
                <source src="https://www.w3schools.com/jsref/horse.ogg" type="audio/ogg">
                <source src="https://www.w3schools.com/jsref/horse.mp3" type="audio/mpeg">
            </audio>
        `
        $('body').html(soundHtml);
        let x = $(`#myAudio`);
        // x.hide();
        x.autoplay = true;
        x.load();
    },
    soundBeep3: function () {
        // let soundHtml = `
        //     <audio id="myAudio" controls style="display: none">
        //         <source src="https://www.w3schools.com/jsref/horse.ogg" type="audio/ogg">
        //         <source src="https://www.w3schools.com/jsref/horse.mp3" type="audio/mpeg">
        //     </audio>
        // `
        // $('body').html(soundHtml);
        let x = $(`#myAudio`);
        // x.hide();
        x.autoplay = true;
        x.load();
    },
    soundBeep4: function () {
        let ctxClass = window.audioContext || window.AudioContext || window.AudioContext || window.webkitAudioContext
        let ctx = new ctxClass();
        return function (duration, type, finishedCallback) {

            duration = +duration;

            // Only 0-4 are valid types.
            type = (type % 5) || 0;

            if (typeof finishedCallback != "function") {
                finishedCallback = function () {};
            }

            let osc = ctx.createOscillator();

            osc.type = type;
            //osc.type = "sine";

            osc.connect(ctx.destination);
            if (osc.noteOn) osc.noteOn(0);
            if (osc.start) osc.start();

            setTimeout(function () {
                if (osc.noteOff) osc.noteOff(0);
                if (osc.stop) osc.stop();
                finishedCallback();
            }, duration);

        };
    },
    soundBeepSetting: function() {
        let snd = new  Audio("data:audio/wav;base64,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qJrx4KOQjahZxWbcZgztj2c49nKmkId44S71j0c8eV9yDK6uPRzx5X18eDvjvQ6yKo9ZSS6l//8elePK/Lf//IInrOF/FvDoADYAGBMGb7FtErm5MXMlmPAJQVgWta7Zx2go+8xJ0UiCb8LHHdftWyLJE0QIAIsI+UbXu67dZMjmgDGCGl1H+vpF4NSDckSIkk7Vd+sxEhBQMRU8j/12UIRhzSaUdQ+rQU5kGeFxm+hb1oh6pWWmv3uvmReDl0UnvtapVaIzo1jZbf/pD6ElLqSX+rUmOQNpJFa/r+sa4e/pBlAABoAAAAA3CUgShLdGIxsY7AUABPRrgCABdDuQ5GC7DqPQCgbbJUAoRSUj+NIEig0YfyWUho1VBBBA//uQZB4ABZx5zfMakeAAAAmwAAAAF5F3P0w9GtAAACfAAAAAwLhMDmAYWMgVEG1U0FIGCBgXBXAtfMH10000EEEEEECUBYln03TTTdNBDZopopYvrTTdNa325mImNg3TTPV9q3pmY0xoO6bv3r00y+IDGid/9aaaZTGMuj9mpu9Mpio1dXrr5HERTZSmqU36A3CumzN/9Robv/Xx4v9ijkSRSNLQhAWumap82WRSBUqXStV/YcS+XVLnSS+WLDroqArFkMEsAS+eWmrUzrO0oEmE40RlMZ5+ODIkAyKAGUwZ3mVKmcamcJnMW26MRPgUw6j+LkhyHGVGYjSUUKNpuJUQoOIAyDvEyG8S5yfK6dhZc0Tx1KI/gviKL6qvvFs1+bWtaz58uUNnryq6kt5RzOCkPWlVqVX2a/EEBUdU1KrXLf40GoiiFXK///qpoiDXrOgqDR38JB0bw7SoL+ZB9o1RCkQjQ2CBYZKd/+VJxZRRZlqSkKiws0WFxUyCwsKiMy7hUVFhIaCrNQsKkTIsLivwKKigsj8XYlwt/WKi2N4d//uQRCSAAjURNIHpMZBGYiaQPSYyAAABLAAAAAAAACWAAAAApUF/Mg+0aohSIRobBAsMlO//Kk4soosy1JSFRYWaLC4qZBYWFRGZdwqKiwkNBVmoWFSJkWFxX4FFRQWR+LsS4W/rFRb/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////VEFHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU291bmRib3kuZGUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMjAwNGh0dHA6Ly93d3cuc291bmRib3kuZGUAAAAAAAAAACU=");
        snd.stop();
    },
    soundBeepPlay: function() {
        // let snd = new  Audio("data:audio/wav;base64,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qJrx4KOQjahZxWbcZgztj2c49nKmkId44S71j0c8eV9yDK6uPRzx5X18eDvjvQ6yKo9ZSS6l//8elePK/Lf//IInrOF/FvDoADYAGBMGb7FtErm5MXMlmPAJQVgWta7Zx2go+8xJ0UiCb8LHHdftWyLJE0QIAIsI+UbXu67dZMjmgDGCGl1H+vpF4NSDckSIkk7Vd+sxEhBQMRU8j/12UIRhzSaUdQ+rQU5kGeFxm+hb1oh6pWWmv3uvmReDl0UnvtapVaIzo1jZbf/pD6ElLqSX+rUmOQNpJFa/r+sa4e/pBlAABoAAAAA3CUgShLdGIxsY7AUABPRrgCABdDuQ5GC7DqPQCgbbJUAoRSUj+NIEig0YfyWUho1VBBBA//uQZB4ABZx5zfMakeAAAAmwAAAAF5F3P0w9GtAAACfAAAAAwLhMDmAYWMgVEG1U0FIGCBgXBXAtfMH10000EEEEEECUBYln03TTTdNBDZopopYvrTTdNa325mImNg3TTPV9q3pmY0xoO6bv3r00y+IDGid/9aaaZTGMuj9mpu9Mpio1dXrr5HERTZSmqU36A3CumzN/9Robv/Xx4v9ijkSRSNLQhAWumap82WRSBUqXStV/YcS+XVLnSS+WLDroqArFkMEsAS+eWmrUzrO0oEmE40RlMZ5+ODIkAyKAGUwZ3mVKmcamcJnMW26MRPgUw6j+LkhyHGVGYjSUUKNpuJUQoOIAyDvEyG8S5yfK6dhZc0Tx1KI/gviKL6qvvFs1+bWtaz58uUNnryq6kt5RzOCkPWlVqVX2a/EEBUdU1KrXLf40GoiiFXK///qpoiDXrOgqDR38JB0bw7SoL+ZB9o1RCkQjQ2CBYZKd/+VJxZRRZlqSkKiws0WFxUyCwsKiMy7hUVFhIaCrNQsKkTIsLivwKKigsj8XYlwt/WKi2N4d//uQRCSAAjURNIHpMZBGYiaQPSYyAAABLAAAAAAAACWAAAAApUF/Mg+0aohSIRobBAsMlO//Kk4soosy1JSFRYWaLC4qZBYWFRGZdwqKiwkNBVmoWFSJkWFxX4FFRQWR+LsS4W/rFRb/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////VEFHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU291bmRib3kuZGUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMjAwNGh0dHA6Ly93d3cuc291bmRib3kuZGUAAAAAAAAAACU=");
        let snd = new  Audio("data:audio/mp3;base64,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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tQZPKB8sMlxlsPSxgAAA0gAAABCZSVHawxLMgAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UGT2APLTJMhjOEpKAAANIAAAAQskmSXsMS6gAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+yBk8g/yHCRFYwkySgAADSAAAAEAAAH+AAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
        snd.play();
    },
    soundBeepUrlSet: function() {
        let snd = new Audio(`aaaaa`);
        snd.stop();
    },
    soundBeepUrlPlay: function() {
        let snd = new Audio(`https://www.w3schools.com/jsref/horse.ogg`);
        snd.play();
    },
    windowClose: function() {
        window.close();
    },
    windowFullScreen: function(selector, exit = false) {
        if (!document.fullscreenElement) {
            if (document.querySelector(selector).requestFullscreen) {
                console.log("requestFullscreen");
                return document.querySelector(selector).requestFullscreen()
            }
            if (document.querySelector(selector).webkitRequestFullscreen) {
                console.log("webkitRequestFullscreen");
                return document.querySelector(selector).webkitRequestFullscreen()
            }
            if (document.querySelector(selector).mozRequestFullScreen) {
                console.log("mozRequestFullScreen");
                return document.querySelector(selector).mozRequestFullScreen()
            }
            if (document.querySelector(selector).msRequestFullscreen) {
                console.log("msRequestFullscreen");
                return document.querySelector(selector).msRequestFullscreen()
            }
        }
        else {
            if (document.exitFullscreen) {
                return document.exitFullscreen()
            }
            if (document.webkitCancelFullscreen) {
                return document.webkitCancelFullscreen()
            }
            if (document.mozCancelFullScreen) {
                return document.mozCancelFullScreen()
            }
            if (document.msExitFullscreen) {
                return document.msExitFullscreen()
            }
        }
    },

    nl2br: function(text, isXhtml = true) {
        const breakTag = isXhtml ? '<br />' : '<br>'
        const withBr = Handlebars.escapeExpression(text).replace(
            /([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,
            '$1' + breakTag + '$2'
        )
        return withBr;
    },
    pause: function(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }
}

/**
 * ajax 처리 함수
 */
let requestAPI = function() {
    this.headers = {
        "Content-Type": "application/json;charset=UTF-8"
    };
    this.dataType = "json";
    this.parameters = null;
    this.async = true;
    this.url = null;
    this.type = "POST";
    this.timeout = 30000;
    this.cache = false;
    this.successParameters = null;
    this.errorFunction = null;

    this.setHeader = function(headers) {
        this.headers = headers;
    };
    this.setDataType = function(dataType) {
        this.dataType = dataType;
    };
    this.setParameter = function(parameters) {
        this.parameters = parameters;
    };
    this.setAsync = function(async) {
        this.async = async;
    };
    this.setUrl = function(url) {
        this.url = url;
    };
    this.etType = function(type) {
        this.type = type;
    };
    this.setTimeout = function(timeout) {
        this.timeout = timeout;
    };
    this.setCache = function(cache) {
        this.cache = cache;
    };
    this.setSuccessParameters = function(parameters) {
        this.successParameters = parameters;
    };
    this.setErrorFunction = function(callback) {
        this.errorFunction = callback;
    };

    this.API = function(onSuccessFunc = null, etcParams = {isFormData: false}) {
        let isFormData = false;
        if (etcParams.hasOwnProperty("isFormData") === true) {
            isFormData = etcParams.isFormData;
        }
        let _self = this;
        let cloneObj = {
            url: this.url,
            parameters: this.parameters,
            async: this.async,
            successParameters: this.successParameters
        }
        let res = null;
        let options = {
            url: this.url,
            type: this.type,
            async: this.async,
            cache: this.cache,
            timeout: this.timeout,
            headers: this.headers,
            dataType: this.dataType,
            data: isFormData === false ? JSON.stringify(this.parameters) : this.parameters,
            success: function (data) {

                // let log = `
                //         =============== API log ===============
                //         url:::::::::::::, ${cloneObj.url}
                //         parameter::::::::, ${JSON.stringify(cloneObj.parameters)}
                //         =======================================
                // `;
                // console.log(log);

                if (data.result == false) {
                    res = data;
                    if ((data.hasOwnProperty(`error`) === true && (data.error === GBL.API.RESPONSE.CODE.SESSION_CLOSED || data.error === GBL.API.RESPONSE.CODE.ACCOUNT_INFO_FAIL)) || GBL.SITE_MENU.CHOICE_CONTROLLER === `login`) {
                        _self.errorFunction(data);
                        return;
                    }
                    // async 처리를 할때 결과를 받을 방법이 없다.
                    else if (onSuccessFunc != null) {
                        res = data;
                        onSuccessFunc(data, cloneObj.parameters, cloneObj.successParameters);
                        return;
                    }
                    res = data;
                }
                else {
                    if (cloneObj.async === false) {
                        res = data;
                    }
                    else if (onSuccessFunc != null) {
                        res = data;
                        onSuccessFunc(data, cloneObj.parameters, cloneObj.successParameters);
                        return;
                    }
                }
            },
            error : function(xhr, ajaxOptions, thrownError) {
                console.log( xhr.status );
                console.log( xhr.statusText );
                console.log( xhr.responseText );
                console.log( xhr.readyState );
                console.log("xhr.status::::::::::", xhr.status);
                console.log("xhr.statusText::::::::::", xhr.statusText);
                console.log("xhr.responseText::::::::::", xhr.responseText);
                console.log("xhr.readyState::::::::::", xhr.readyState);
                _self.errorFunction(xhr);
                return;
            },
        };
        if (isFormData === true) {
            options['processData'] = false;
            options['contentType'] = false;
            // options['mimeType'] = "multipart/form-data";
            options['enctype'] = "multipart/form-data";
        }
        $.ajax(options);
        return res;
    };
};

/**
 * cookie 함수 모음
 */
let CookieHelper = {

    /**
     * cookie 값 할당
     * @param {string} key 쿠키 이름
     * @param {all} value 쿠키 값
     * @param {integer} days 만료기간(일단위)
     * @returns {void} 없음
     */
    set: function (key, value, days= 365 * 3) {
        // if ( days == undefined ) {
        //     days = 365 * 3;
        // }
        $.cookie(key, value, {expires: days, path: '/'});
    },

    /**
     * cookie 값 반환
     * @param {string} key 쿠키 이름
     * @returns {all} 쿠키 값
     */
    get: function (key) {
        return $.cookie(key);
    },

    /**
     * cookie 삭제
     * @param {string} key 쿠키 이름
     * @returns {void} 없음
     */
    remove: function (key) {
        $.removeCookie(key, {path: '/'});
    }
};

/**
 * modal 처리 클래스(부트스트랩 사용은 아직 문제 있음. 사용 못함. 배경이 맨 앞으로와서 클릭이 안됨)
 */
class modal {
    parentBodyClass = `custom-modal-frame`;
    backgroundClass = "layer_popup";
    contentsClass = "layer_popup_container";
    defaultZIndex = 100000;
    zIndex = 99990;
    id = null;
    draggable = false;
    child = false;
    mainContents = null;
    closeCallBackFunction = null;
    closeCallBackFunctionParams = null;
    isBackgroundClickForClose = true;
    button = null;
    modalEventCallback = null;
    styleParams = null;
    constructor(initParameter = null) {
        if (initParameter == null) {
            return;
        }
        if (initParameter.hasOwnProperty("id") === true) {
            this.id = initParameter.id;
        }
        if (initParameter.hasOwnProperty("backgroundClass") === true) {
            this.backgroundClass = `.${initParameter.backgroundClass}`;
        }
        if (initParameter.hasOwnProperty("contentsClass") === true) {
            this.contentsClass = `.${initParameter.contentsClass}`;
        }
        if (initParameter.hasOwnProperty("draggable") === true) {
            this.draggable = initParameter.draggable;
        }
        if (initParameter.hasOwnProperty("mainContents") === true) {
            this.mainContents = initParameter.mainContents;
        }
        if (initParameter.hasOwnProperty("closeCallBackFunction") === true) {
            this.closeCallBackFunction = initParameter.closeCallBackFunction;
        }
        if (initParameter.hasOwnProperty("closeCallBackFunctionParams") === true) {
            this.closeCallBackFunctionParams = initParameter.closeCallBackFunctionParams;
        }
        if (initParameter.hasOwnProperty("isBackgroundClickForClose") === true) {
            this.isBackgroundClickForClose = initParameter.isBackgroundClickForClose;
        }
        if (initParameter.hasOwnProperty("button") === true) {
            this.button = initParameter.button;
        }
        if (initParameter.hasOwnProperty("modalEventCallback") === true) {
            this.modalEventCallback = initParameter.modalEventCallback;
        }
        if (initParameter.hasOwnProperty("zIndex") === true) {
            this.zIndex = initParameter.zIndex;
        }
        else {
            let tempZindex = this.zIndex;
            $(`.${this.backgroundClass}`).each(function() {
                if (tempZindex < Number($(this).css('z-index'))) {
                    tempZindex = Number($(this).css('z-index'));
                }
            });
            this.zIndex = tempZindex + 10;
        }
        if (initParameter.hasOwnProperty("styleParams") === true) {
            this.styleParams = initParameter.styleParams;
        }
    };
    createBackground() {
        etc.setHtmlParsing($('body'), `<div class="${this.parentBodyClass}"><div class="${this.backgroundClass}" id="${this.id}_background" style="z-index: ${this.zIndex}"></div></div>`, {});
        if (this.defaultZIndex < this.zIndex) {
            $(`#${this.id}_background`).css('opacity', 0);
        }
        if (this.isBackgroundClickForClose === true) {
            $(`#${this.id}_background`).on('click', function() {
                if (this.closeCallBackFunction !== null) {
                    this.closeCallBackFunction(...this.closeCallBackFunctionParams);
                }
                this.close();
            }.bind(this));
        }
    };
    open(html, templateValue, endCallback = null) {
        if (this.id == null) {
            alert("모달 생성자 변수가 정상적이지 않습니다. 생성자 파라미터를 확인하세요");
            return;
        }
        if ($(`#${this.id}`).length <= 0) {
            this.createBackground();
            etc.setHtmlParsing($(`#${this.id}_background`).closest(`.${this.parentBodyClass}`), html, templateValue);
            if(this.defaultZIndex < this.zIndex) {
                $(`#${this.id}`).css('border', "1px solid #d2d4d6");
            }
            if (this.mainContents === null) {
                $(`#${this.id}`).css('z-index', this.zIndex + 1);
            }
            else {
                $(`#${this.mainContents}`).css('z-index', this.zIndex + 1);
            }
            if (this.draggable === true) {
                $(`#${this.id}`).draggable();
            }

            // 스크롤 높이/가로를 확인하여 더해준다.
            // custom style을 추가한다.
            if (this.styleParams !== null) {
                for(let className in this.styleParams) {
                    for(let styleKey in this.styleParams[className]) {
                        $(`${className}`).css(styleKey, this.styleParams[className][styleKey]);
                    }
                }
            }
            let height = $(document).scrollTop();
            $(`#${this.id}`).css("top", Number($(`#${this.id}`).css("top").replace("px", "")) + height);
            let left = $(document).scrollLeft();
            $(`#${this.id}`).css("left", Number($(`#${this.id}`).css("left").replace("px", "")) + left);

            if (endCallback !== null) {
                if (Array.isArray(endCallback) === true) {
                    for(let i = 0; i < endCallback.length; i++) {
                        endCallback[i].name(...endCallback[i].params);
                    }
                }
                else {
                    endCallback();
                }
            }
            this.setAddEvent();
        }
        else {
            console.log(`이미 같은 모달이 뜬 상태입니다 - ${this.id}`);
        }
    };
    close() {
        $(`#${this.id}`).closest(`.${this.parentBodyClass}`).remove();
        // $(`#${this.id}`).remove();
        // $(`#${this.id}_background`).remove();
    };
    setAddEvent() {
        let modalEventCallback = this.modalEventCallback;
        if (modalEventCallback !== null) {
            if (Array.isArray(modalEventCallback) === true) {
                for(let i = 0; i < modalEventCallback.length; i++) {
                    modalEventCallback[i].name(...modalEventCallback[i].params);
                }
            }
        }

        CUSTOM.EVENT.HTML.push(`#${this.id} .customAlertButtonForCancel`);
        let buttonInfo = this.button;
        $(`#${this.id} .customAlertButtonForCancel`).off("click").click(function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (buttonInfo !== null) {
                if (Array.isArray(buttonInfo.cancel.callback) === true) {
                    for(let i = 0; i < buttonInfo.cancel.callback.length; i++) {
                        buttonInfo.cancel.callback[i].name(...buttonInfo.cancel.callback[i].params);
                    }
                }
            }
        });

        CUSTOM.EVENT.HTML.push(`#${this.id} .customAlertButtonForOk`);
        $(`#${this.id} .customAlertButtonForOk`).off("click").click(function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (buttonInfo !== null) {
                if (Array.isArray(buttonInfo.ok.callback) === true) {
                    for(let i = 0; i < buttonInfo.ok.callback.length; i++) {
                        buttonInfo.ok.callback[i].name(...buttonInfo.ok.callback[i].params);
                    }
                }
            }
        });

        CUSTOM.EVENT.HTML.push(`#${this.id} .customAlertButtonForDelete`);
        $(`#${this.id} .customAlertButtonForDelete`).off("click").click(function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (buttonInfo !== null) {
                if (Array.isArray(buttonInfo.del.callback) === true) {
                    for(let i = 0; i < buttonInfo.del.callback.length; i++) {
                        buttonInfo.del.callback[i].name(...buttonInfo.del.callback[i].params);
                    }
                }
            }
        });
    };
    static globalClose(id, parentBodyClass = null) {
        if (parentBodyClass !== null) {
            $(`#${id}`).closest(`.${parentBodyClass}`).remove();
        }
        else {
            if($(`#${id}`).parent().hasClass("custom-modal-frame")) {
                $(`#${id}`).parent().remove();
            }
            $(`#${id}`).remove();
            $(`#${id}_background`).remove();
        }
    };
}
// 사용에 문제가 아직 있다..
const bootStrapModal = {

    init: function(id, html, callback = null) {
        const modalId = '#' + id;
        bootStrapModal.open(modalId);
        if (callback !== null) {
            callback(modalId);
        }
        $(modalId).find('[type="button"]').click(function (e) {
            e.preventDefault();
            let buttonObj = $(this);
            if (buttonObj.attr('name') == "formInit") {
                return;
            }
            bootStrapModal.close(modalId);

            const removeModal = setTimeout(function () {
                clearTimeout(removeModal);
                $(modalId).remove();
            }, 300);
        });
    },

    open: function (modalId, options = null) {
        $(modalId).modal('show');
    },

    close: function (modalId) {
        $(modalId).modal('hide');
    }
};

const webSocket = function() {
    const streamServer = {};
    const streamServerConnected = {};
    const subScribeUrl = {};
    const receivedFunc = {};
    const unsubscribedFunc = {};
    const ignoreKey = [
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        `MEASUREMENT-EVENT` // 어쩔수 없이 하드코딩, const 파일 로딩을 할 수 없다. sync 로 처리되어야 한다.
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ];
    // 채팅서버처럼 query string을 전달시 소켓이 연결이 안되는 문제 해결을 위해서
    const _exceptionHandling = function(url) {
        // 아래 영역에 코드 작성(아래 주석은 예시)
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // if (url === `https://chat-api.seers-visual-system.link/seers`) {
        //     return `STREAM-SERVER-CHATTING`
        // }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        return null;
    }
    const stompOnConnected = function() {
        const tempParameter = String.getUrlParam(this.ws.url);
        let checkKey = null;
        if (tempParameter.hasOwnProperty(`key`) === true) {
            checkKey = tempParameter.key;
        }
        if (checkKey === null) {
            checkKey = _exceptionHandling(this.ws.url);
        }
        if (checkKey !== null) {
            streamServerConnected[checkKey] = true;
            showSiteLoadingLog(`소켓 / ${checkKey} / 연결`, `#111111`, `#a5a3a4`);
        }
    }
    const stompOnMessageReceived = function(response) {
        // for (let i = 0; i < receivedFunc.length; i++) {
        //     receivedFunc[i](JSON.parse(response.body));
        // }
        for (let key in  receivedFunc) {
            receivedFunc[key](JSON.parse(response.body));
        }
    }
    const stompOnError = function(error) {
        console.log("error::::::::::::", error);
        if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) !== "login" && GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true) !== "logout") {
            let modalId = "customAlert";
            let initParameter = {
                msg: `알 수 없는 문제로 네트웍이 끊겼습니다. 잠시 후 재시작을 합니다!`,
                id: modalId,
                isBackgroundClickForClose: false,
                modalEventCallback: [
                    {
                        name: custom.etc.reStart,
                        params: [undefined]
                    }
                ],
                button: {
                    ok: {
                        isUse: false,
                    },
                    del: {
                        isUse: false
                    },
                    cancel: {
                        isUse: false
                    }
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        }
    }
    const loadingEnd = function() {
        // console.log("file loading end:::");
    }
    let fileLoading = new preFileLoading();
    fileLoading.setInit({
        files: [
            `/js/util/socket/sockjs-1.5.0.js${ver_string}`,
            `/js/util/socket/stomp-1.7.1.js${ver_string}`
        ],
        errorAfterType: "stop",
        callback: loadingEnd
    });
    fileLoading.run();

    return {
        runStreamServer: function(key, url, parameters = {}) {
            // 소켓 관련 파일 로딩이 늦어지는 경우가 있어서.
            try {
                if (streamServer.hasOwnProperty(key) === false) {
                    streamServerConnected[key] = false;
                    streamServer[key] = Stomp.over(new SockJS(url));
                    streamServer[key].debug = null;
                    streamServer[key].connect(parameters, stompOnConnected, stompOnError);
                }
                else {
                    return false;
                }
            }
            catch(e) {
                let _t = this;
                setTimeout(function() {
                    _t.runStreamServer(key, url, parameters);
                }, 100);
            }
        },
        runSubScribe: function(mainKey, key, url, receiveFunc, unsubscribeFunc = null, params = null) {
            if (streamServerConnected.hasOwnProperty(mainKey) === true && streamServerConnected[mainKey] === true) {
                const checkKey = key.indexOf(`::`) !== -1 ? key.split(`::`)[0] : key;
                if (receivedFunc.hasOwnProperty(checkKey) === false) {
                    receivedFunc[checkKey] = receiveFunc;
                    if (unsubscribeFunc !== null) {
                        unsubscribedFunc[checkKey] = unsubscribeFunc;
                    }
                }
                subScribeUrl[key] = streamServer[mainKey].subscribe(url, stompOnMessageReceived, params);
                showSiteLoadingLog(`구독 / ${mainKey} > ${key} / 연결`, `#111111`, `#a5a3a4`);
            }
            else {
                let _t = this;
                setTimeout(function() {
                    _t.runSubScribe(mainKey, key, url, receiveFunc, unsubscribeFunc);
                }, 100);
            }
        },
        runAllUnsubscribe: function() {
            for (let key in subScribeUrl) {
                let isIgnore = true;
                for (let i = 0; i < ignoreKey.length; i++) {
                    if (key.indexOf(ignoreKey[i]) !== -1) {
                        isIgnore = false;
                    }
                }
                if(isIgnore === true) {
                    let _k = key.split("::");
                    this.runUnsubscribe(key, {
                        measurementCode: _k[1] !== undefined ? _k[1] : null
                    });
                }
            }
            return null;
        },
        runUnsubscribe: function(key = null, addParams = null) {
            if (key === null) {
                return false;
            }
            const checkKey = key.indexOf(`::`) !== -1 ? key.split(`::`)[0] : key;
            if (subScribeUrl[key] !== undefined) {
                subScribeUrl[key].unsubscribe();
                delete subScribeUrl[key];
                if (unsubscribedFunc.hasOwnProperty(checkKey) === true) {
                    unsubscribedFunc[checkKey](addParams);
                }
            }
            return null;
        },
        runAllStreamDisConnect: function() {
            for (let key in streamServer) {
                streamServer[key].disconnect();
            }
        },
        streamServer: streamServer,
        streamServerConnected: streamServerConnected,
        subScribeUrl: subScribeUrl
    }
}

/**
 * 하위 페이지에서 일정 시간마다 새로고침 처리하는 클래스
 * 하나의 페이이제서는 하나의 새로고침만 있을 확률이 크나, 여러개를 동시에 처리할 수 있게 한다.
 */
class Refresh {
    // 변수 앞에 `#`를 하면, private 변수로 선언이 되어, 외부에서 접근이 안된다.
    // 접근을 하려고 하면 에러가 난다.
    // Uncaught (in promise) SyntaxError: Private field '#type' must be declared in an enclosing class
    #type = `timeout`; // timeout, interval
    #mode = `test`; // test, real
    #term = 60 * 10 * 1000; // 10분
    #testTerm = 10 * 1000 // 10초
    #searchTerm = 60 * 10 * 1000; // 10분
    #object = null;
    #callback = {
        func: null,
        params: null
    }
    constructor(initParameter = null) {
        if (initParameter === null) {
            return;
        }
        // 아래 세팅하는 부분을 단순화해서 사용 가능할 것 같은데, 못찾음
        if (initParameter.hasOwnProperty(`#type`) === true) {
            this.#type = initParameter['#type'];
        }
        if (initParameter.hasOwnProperty(`#mode`) === true) {
            this.#mode = initParameter['#mode']
        }
        if (initParameter.hasOwnProperty(`#term`) === true) {
            this.#term = initParameter['#term']
        }
        if (initParameter.hasOwnProperty(`#testTerm`) === true) {
            this.#testTerm = initParameter['#testTerm']
        }
        if (initParameter.hasOwnProperty(`#callback`) === true) {
            this.#callback = initParameter['#callback']
        }
        this.#searchTerm = this.#mode === `real` ? this.#term : this.#testTerm;
    }
    #_run = function() {
        if (this.#callback.func !== null) {
            this.#callback.func(...this.#callback.params);
        }
    }
    clear() {
        if (this.#object !== null) {
            if (this.#type === `timeout`) {
                clearTimeout(this.#object);
            }
            else {
                clearInterval(this.#object)
            }
        }
    }
    run = function() {
        if (this.#object !== null) {
            this.clear();
        }
        const refreshThis = this;
        if (this.#type === `timeout`) {
            this.#object = setTimeout(function() {
                refreshThis.#_run();
            }, this.#searchTerm);
        }
        else {
            this.#object = setInterval(function() {
                refreshThis.#_run();
            }, this.#searchTerm);
        }
    }
}


///////////////////////////////////////////////////////////////////////////////////////////////////////////
// Object 확장 함수 모음
///////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * Array object 확장
 */
if (typeof Array.deepCopy !== "function") {
    /**
     * array의 주소 할당이 아닌, 값 복사 처리
     * @param {array} targetArray 복사를 하려는 array
     * @returns {array} 복사된 배열
     */
    Array.deepCopy = function(targetArray, type = null) {
        // 구조분해는 얕은 복사만 되서 사용할 수 없다.
        // if (targetArray.hasOwnProperty("length") === true) {
        //     return [...targetArray];
        // }
        // else {
        //     return {...targetArray};
        // }
        let processType = GBL.DEEP_COPY.TYPE;
        if (type !== null) {
            processType = type;
        }
        if (processType === "stringify") {
            return JSON.parse(JSON.stringify(targetArray));
        }
        else if (processType === "cloneDeep") {
            return _.cloneDeep(targetArray);
        }
        else if (processType  === "structuredClone") {
            try {
                return structuredClone(targetArray);
            }
            catch(e) {
                return JSON.parse(JSON.stringify(targetArray));
            }
        }
        else { // 기본 stringify
            return JSON.parse(JSON.stringify(targetArray));
        }
    }
}
if (typeof Array.average !== "function") {
    Array.average = function(array) {
        return array.reduce((sum, current) => sum + current, 0) / array.length;
    }
}
if (typeof Array.averageForColumn !== "function") {
    Array.averageForColumn = function(datas, column) {
        let array = [];
        for (let i = 0; i < datas.length; i++) {
            if (datas[i].hasOwnProperty(column) === true) {
                array.push(datas[i][column]);
            }
        }
        return Array.average(array);
    }
}
if (typeof Array.random !== "function") {
    Array.random = function(type = `key`, array) {
        if (type === `key`) {
            return Math.floor(Math.random() * array.length);
        }
        else {
            return array[Math.floor(Math.random() * array.length)];
        }
    }
}
if (typeof Array.getRandomItemsSorted !== "function") {
    Array.getRandomItemsSorted = function(array, count, key) {
        if (count > array.length) {
            throw new Error("count는 배열 길이보다 클 수 없습니다.");
        }

        // 배열을 복사하여 섞기 (Fisher-Yates Shuffle)
        const shuffled = array.slice().sort(() => 0.5 - Math.random());

        // 앞에서부터 count 개의 요소 선택 후 key 기준으로 오름차순 정렬
        return shuffled.slice(0, count).sort((a, b) => a[key] - b[key]);
    }
}
if (typeof Array.getItemsSorted !== "function") {
    Array.getItemsSorted = function(array, key) {
        // 배열을 복사하여 섞기 (Fisher-Yates Shuffle)
        const shuffled = array.slice().sort(() => 0.5 - Math.random());

        // key 기준으로 오름차순 정렬
        return shuffled.sort((a, b) => a[key] - b[key]);
    }
}

/**
 * String object 확장
 */
if (typeof String.isNullOrWhitespace !== "function") {
    /**
     * Whitespace 거나 NULL 이면 true 반환
     *
     * @param {string} text
     * @returns {boolean}
     */
    String.isNullOrWhitespace = function (text) {
        if (typeof(text) === `undefined`) {
            return true;
        }
        if (text === null || text === ``) {
            return true;
        }
        if (typeof text === `string` && text.trim().length === 0) {
            return true;
        }
        if (typeof text === `object` && Object.keys(text).length === 0) {
            return true;
        }
        return false;
    }
}
if (typeof String.getValidValue !== "function") {
    String.getValidValue = function (value) {
        return String.isNullOrWhitespace(value) ? null : (typeof value === "string" ? value.trim(): value);
    }
}
if (typeof String.getUrlParam !== "function") {
    String.getUrlParam = function (url) {
        if (url == null) {
            return null;
        }
        let params = {};
        url.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (str,key,value) {
            params[key] = decodeURIComponent(value);
        });
        return params;
    }
}
if (typeof String.setFillString !== "function") {
    String.setFillString = function (value, length, fillString = "0", type = "start") {
        if (typeof value === "number") {
            value = String(value);
        }
        if (typeof value !== "string") {
            return value
        }
        if (type == "start") {
            return value.padStart(length, fillString);
        }
        else if (type == "end") {
            return value.padEnd(length, fillString);
        }
        return value;
    }
}
if (typeof String.phoneFormatter !== "function") {
    String.phoneFormatter = function (num, useStar = false) {
        let formatNum = "";
        if (num.length == 11) {
            if (useStar === true) {
                formatNum = num.replace(/(\d{3})(\d{4})(\d{4})/, '$1-****-$3');
            }
            else {
                formatNum = num.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
            }
        }
        return formatNum;
    }
}
if (typeof String.isJson !== "function") {
    String.isJson = function (str) {
        try {
            let jsonObject = JSON.parse(str);
            if (typeof jsonObject === 'object') {
                return jsonObject
            }
            else {
                return false;
            }
        } catch (e) {
            return false;
        }
    }
}
if (typeof String.generateRandom !== "function") {
    String.generateRandom = function (num) {
        const characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        let result = '';
        const charactersLength = characters.length;
        for (let i = 0; i < num; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }

        return result;
    }
}

/**
 * Number object 확장
 */
if (typeof Number.comma !== "function") {
    Number.comma = function (number, options = {maximumFractionDigits: 4, useZero: false}) {
        if (options.useZero === false) {
            if (number === 0 || number === "0" || number === null) {
                return "-";
            }
        }
        else {
            if (number === null) {
                return "-";
            }
        }
        return number.toLocaleString('ko-KR', options);
    }
}
if (typeof Number.lcm !== "function") {
    Number.lcm = function (num1, num2, scale = 1) {
        let tNum1 = num1 * scale;
        let tNum2 = num2 * scale;
        // 최대공약수
        let gcd = function(minNum, maxNum){
            return (minNum % maxNum) === 0 ? maxNum : gcd(maxNum, minNum % maxNum);
        }
        // 최소공배수
        let lcm = function(minNum, maxNum){
            return minNum * maxNum / gcd(minNum, maxNum);
        }

        let minNum = Math.min(tNum1, tNum2);
        let maxNum = Math.max(tNum1, tNum2);
        let tGcd = gcd(minNum, maxNum);
        let tLcm = lcm(minNum, maxNum);
        return tLcm / scale;
    }
}
if (typeof Number.getStartVirtualNumber !== "function") {
    Number.getStartVirtualNumber = function(totalDataCount = 0, dataPerCount = 10, page = 1) {
        if (totalDataCount === 0) {
            return 0;
        }
        return totalDataCount - (dataPerCount * (page - 1));
    }
}
if (typeof Number.formatBytes !== "function") {
    Number.formatBytes = function(bytes, decimals = 2) {
        if (bytes === 0) {
            return '0 Bytes';
        }
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
}
if (typeof Number.getRandomInt !== "function") {
    Number.getRandomInt = function(max = 1, min = 0) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
if (typeof Number.percent !== "function") {
    Number.percent = function(total, slice) {
        if (total == 0 && slice ==0){
            return 0;
        }
        return Math.round((slice / total) * 100);
    }
}
if (typeof Number.max !== "function") {
    Number.max = function(data, key) {
        let checkArray = data.map(row => row[key]);
        return Math.max(...checkArray);
    }
}
if (typeof Number.min !== "function") {
    Number.min = function(data, key) {
        let checkArray = data.map(row => row[key]);
        return Math.min(...checkArray);
    }
}
/**
 * Date object 확장
 */
if (typeof Date.getNowStamp !== "function") {
    Date.getNowStamp = function() {
        return new Date().getTime();
    }
}
if (typeof Date.getNow !== "function") {
    Date.getNow = function(format = "yyyy-MM-dd HH:mm:ss", setDateString = null, addSeconds = null) {
        if (setDateString === null) {
            if (addSeconds !== null) {
                let addDateObj = Date.addSeconds(new Date().toString("yyyy-MM-dd HH:mm:ss"), addSeconds);
                return addDateObj.toString(format);
            }
            else {

            }
            return new Date().toString(format);
        }
        else {
            return new Date(setDateString).toString(format);
        }
    }
}
if (typeof Date.getNowWithString !== "function") {
    Date.getNowWithString = function(use = {
         'date': {year: 'numeric', month: 'long', day: 'numeric', weekday: "long"},
         'time': {hour: 'numeric', minute: 'numeric', hour12: true, second: 'numeric'}
    }) {
        let todayDate = new Date();
        let recentDate = todayDate.toLocaleDateString(GBL.CONSTANTS.get(`APP.LOCALE`), use.date);
        let recentTime = todayDate.toLocaleTimeString(GBL.CONSTANTS.get(`APP.LOCALE`), use.time);
        return `${recentDate} ${recentTime}`
    }
}
if (typeof Date.elapsedSeconds !== "function") {
    Date.elapsedSeconds = function(baseDate = null, targetDate = new Date()) {
        if (baseDate === null) {
            return 0;
        }
        return (targetDate.getTime() - baseDate.getTime()) / 1000;
    }
}
if (typeof Date.elapsedTimeForDurationSeconds !== "function") {
    Date.elapsedTimeForDurationSeconds = function(type = "year", duration = null) {
        if (duration === null) {
            return "-";
        }

        // 지난 최종 초..
        let elapsedSeconds = Math.round(duration);
        if (type === "year") {
            return Math.ceil(elapsedSeconds / (86400 * 365));
        }
        if (type === "month") {
            return Math.ceil(elapsedSeconds / (86400 * 30));
        }
        if (type === "day") {
            return Math.ceil(elapsedSeconds / (86400 * 1));
        }
        if (type === "hour") {
            return Math.ceil(elapsedSeconds / (60 * 60));
        }
        if (type === "minute") {
            return Math.ceil(elapsedSeconds / (60 * 1));
        }
        if (type === "seconds") {
            return elapsedSeconds;
        }
        if (type === "d_h_m_s") {
            if (elapsedSeconds > 60) {
                let d = Math.floor(elapsedSeconds / (3600*24));
                let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
                let m = Math.floor(elapsedSeconds % 3600 / 60);
                let s = Math.floor(elapsedSeconds % 60);
                return `${String.setFillString(d, 2)}D ${String.setFillString(h, 2)}h ${String.setFillString(m, 2)}m ${String.setFillString(s, 2)}s`;
            }
            else if (elapsedSeconds === 0) {
                return `00D 00h 00m 00s`;
            }
            else {
                return `00D 00h 00m ${String.setFillString(elapsedSeconds, 2)}s`;
            }
        }
        if(type ==="D_H_M"){
            if (elapsedSeconds > 60) {
                let d = Math.floor(elapsedSeconds / (3600*24));
                let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
                let m = Math.floor(elapsedSeconds % 3600 / 60);
                return `${String.setFillString(d, 2)}D ${String.setFillString(h, 2)}H ${String.setFillString(m, 2)}M`;
            }
        }
        if (type === "d_h_m") {
            if (elapsedSeconds > 60) {
                let d = Math.floor(elapsedSeconds / (3600*24));
                let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
                let m = Math.floor(elapsedSeconds % 3600 / 60);
                return `${String.setFillString(d, 2)}D ${String.setFillString(h, 2)}h ${String.setFillString(m, 2)}m`;
            }
            else if (elapsedSeconds === 0) {
                return `00:00:00`;
            }
            else {
                return `00:00:${String.setFillString(elapsedSeconds, 2)}`;
            }
        }
        if (type === "h_m_s") {
            if (elapsedSeconds > 60) {
                let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
                let m = Math.floor(elapsedSeconds % 3600 / 60);
                let s = Math.floor(elapsedSeconds % 60);
                return `${String.setFillString(h, 2)}:${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
            }
            else if (elapsedSeconds === 0) {
                return `00:00:00`;
            }
            else {
                return `00:00:${String.setFillString(elapsedSeconds, 2)}`;
            }
        }
        if (type === "m_s") {
            if (elapsedSeconds > 60) {
                let m = Math.floor(elapsedSeconds % 3600 / 60);
                let s = Math.floor(elapsedSeconds % 60);
                return `${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
            }
            else {
                return `00:${String.setFillString(elapsedSeconds, 2)}`;
            }
        }
    }
}
if (typeof Date.elapsedTime !== "function") {
    // type: year(기준시간부터 비교시간까지의 흐른 년도), month(기준시간부터 비교시간까지의 흐른 월), day(기준시간부터 비교시간까지의 흐른 일),
    Date.elapsedTime = function(type = "year", baseDateString = null, targetDateString = null) {
        if (baseDateString === null) {
            return "-";
        }
        let baseDate = new Date(baseDateString);
        let targetDate = new Date();
        if (targetDateString !== null) {
            targetDate = new Date(targetDateString);
        }
        // 지난 최종 초..
        let elapsedSeconds = Date.elapsedSeconds(baseDate, targetDate);
        return Date.elapsedTimeForDurationSeconds(type, elapsedSeconds);
        // if (type === "year") {
        //     return Math.ceil(elapsedSeconds / (86400 * 365));
        // }
        // if (type === "month") {
        //     return Math.ceil(elapsedSeconds / (86400 * 30));
        // }
        // if (type === "day") {
        //     return Math.ceil(elapsedSeconds / (86400 * 1));
        // }
        // if (type === "hour") {
        //     return Math.ceil(elapsedSeconds / (60 * 60));
        // }
        // if (type === "minute") {
        //     return Math.ceil(elapsedSeconds / (60 * 1));
        // }
        // if (type === "seconds") {
        //     return elapsedSeconds;
        // }
        // if (type === "h_m_s") {
        //     if (elapsedSeconds > 60) {
        //         let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
        //         let m = Math.floor(elapsedSeconds % 3600 / 60);
        //         let s = Math.floor(elapsedSeconds % 60);
        //         return `${String.setFillString(h, 2)}:${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
        //     }
        //     else {
        //         return `00:00:${String.setFillString(elapsedSeconds, 2)}`;
        //     }
        // }
        // if (type === "m_s") {
        //     if (elapsedSeconds > 60) {
        //         let m = Math.floor(elapsedSeconds % 3600 / 60);
        //         let s = Math.floor(elapsedSeconds % 60);
        //         return `${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
        //     }
        //     else {
        //         return `00:${String.setFillString(elapsedSeconds, 2)}`;
        //     }
        // }
    }
}
if (typeof Date.addSeconds !== "function") {
    Date.addSeconds = function(date, units) {
        let ret = new Date(date); //don't change original date
        ret.setTime(ret.getTime() + units * 1000);
        return ret;
    }
}
if (typeof Date.sleep !== "function") {
    Date.sleep = function(ms) {
        const wakeUpTime = Date.now() + ms;
        while (Date.now() < wakeUpTime) {}
    }
}
if (typeof Date.checkBefore !== "function") {
    Date.checkBefore = function(targetDateString = null) {
        if (targetDateString === null) {
            return false;
        }
        let now = new Date();
        let check = new Date(targetDateString);
        if (now < check) {
            return true;
        }
        return false;
    }
}
Date.prototype.isValid = function () {
    // An invalid date object returns NaN for getTime() and NaN is the only
    // object not strictly equal to itself.
    return this.getTime() === this.getTime();
};
// if(typeof Date.stopwatch !== "function") {
//     Date.stopwatch = function(intervalObj, type = `seconds`, term = 300, intervalTerm = 1, callback, endCallback) {
//         const runInterval = function() {
//             intervalCount++;
//             if (intervalCount <= term) {
//                 setTimeout(function() {
//                     runInterval();
//                     callback(intervalCount);
//                 }, intervalTime);
//             }
//             else {
//                 endCallback();
//             }
//         }
//         let intervalCount = 0;
//         let intervalTime = intervalTerm * 1000;
//         if (type === `minutes`) {
//             intervalTime = intervalTerm * 1000 * 60;
//         }
//         return setInterval(function() {
//             intervalCount++;
//             if (intervalCount <= term) {
//                 callback(intervalCount);
//             }
//             else {
//                 endCallback();
//             }
//         }, intervalTime);
//     }
// }