"use strict";
const {CONST: LANGUAGE} = await import(`/js/module/login/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/index.js${ver_string}${String.generateRandom(6)}`);
export const CONST = {
    VERSION: "0.1.0",
    DESIGN: {
        THEME: "default",
        DIV_NAME: GBL.DESIGN.MAIN_DIV_NAME,
        DOM: {
            INPUT: {
                ID: "#id_input",
                PASS: "#password_input",
                CHECK: {
                    AUTO: "#login_auto",
                    ID_SAVE: "#login_userId"
                }
            },
            BUTTON: {
                LOGIN: "#login_btn"
            },
            FORM: {
                DATA: "#dataForm"
            }
        },
        LOGO: {
            TYPE: `text`, // image, text
        }
    },
    COOKIE: {
        NAME: {
            ID: "seers_id",
            AUTO_LOGIN: "seers_auto_login"
        },
        TERM: {
            REMEMBER_ID: 30, // days
            AUTO_LOGIN: 365
        }
    },
    USE: {
        MODULE: [
            {
                name: "version",
                action: "index"
            }
        ],
        AUTO_LOGON_CHECK: {
            SAVE_ID_CHECK: false
        },
    },
    WELCOME: {
        USE: false,
        MESSAGE: null
    },
    PASSWORD: {
        CHANGE_ALERT: {
            IS_USE: false,
            PERIOD_DAYS: 90,
            MESSAGE: null, // 위 days를 넣어 만들어야 함.
            OK_URL: `/mypage/index`
        },
        FAIL_NOTIFY: {
            IS_USE: false,
        },
        FAIL_MAX_COUNT: 5
    },
    API: {
        LOGIN: `/Account/LoginHIS`
    },
    AFTER_LOGIN_URL: GBL.ACCOUNT.AFTER_LOGIN_URL,
    LOGIN_FAIL: {
        TYPE: "normal", // normal(실패만 알려줌), detail(자세히 알려줌)
        CODE: { // 아래 문구가 포함되는 걸 찾는다.
            NULL: "Account is null",
            INCORRECT: "The password is incorrect",
            ORGANIZATION_LOCKED: "Organization is locked",
            ACCOUNT_LOCKED: "Account is locked",
            ONLY_NOT_MANAGER: `Invalid user level. Only level`,
            NOT_ALLOWED_IP: `Access denied. Your IP address`,
            BOTH: []
        },
        MESSAGE: {
            NULL: LANGUAGE.MESSAGE.LOGIN_FAIL.NULL,
            INCORRECT: LANGUAGE.MESSAGE.LOGIN_FAIL.INCORRECT,
            ORGANIZATION_LOCKED: LANGUAGE.MESSAGE.LOGIN_FAIL.ORGANIZATION_LOCKED,
            ACCOUNT_LOCKED: null,
            BOTH: null,
            NORMAL: LANGUAGE.MESSAGE.LOGIN_FAIL.NORMAL,
            ONLY_NOT_MANAGER: LANGUAGE.MESSAGE.LOGIN_FAIL.ONLY_NOT_MANAGER,
            NOT_ALLOWED_IP: LANGUAGE.MESSAGE.LOGIN_FAIL.NOT_ALLOWED_IP,
        },
        GET_MESSAGE: function(code) {
            let msg = CONST.LOGIN_FAIL.MESSAGE.BOTH;
            if(CONST.LOGIN_FAIL.TYPE === "detail" || code.indexOf(CONST.LOGIN_FAIL.CODE.ORGANIZATION_LOCKED) !== -1) {
                if(code.indexOf(CONST.LOGIN_FAIL.CODE.NULL) !== -1) {
                    msg = CONST.LOGIN_FAIL.MESSAGE.NULL;
                }
                else if(code.indexOf(CONST.LOGIN_FAIL.CODE.INCORRECT) !== -1) {
                    msg = CONST.LOGIN_FAIL.MESSAGE.INCORRECT;
                }
                else if(code.indexOf(CONST.LOGIN_FAIL.CODE.ORGANIZATION_LOCKED) !== -1) {
                    msg = CONST.LOGIN_FAIL.MESSAGE.ORGANIZATION_LOCKED;
                }
                // 개인정보강화
                // 현재 삼성병원만 해당
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
                    if(code.indexOf(CONST.LOGIN_FAIL.CODE.ACCOUNT_LOCKED) !== -1) {
                        msg = CONST.LOGIN_FAIL.MESSAGE.ACCOUNT_LOCKED;
                    }
                }
                if(code.indexOf(CONST.LOGIN_FAIL.CODE.ONLY_NOT_MANAGER) !== -1) {
                    msg = CONST.LOGIN_FAIL.MESSAGE.ONLY_NOT_MANAGER;
                }
                if(code.indexOf(CONST.LOGIN_FAIL.CODE.NOT_ALLOWED_IP) !== -1) {
                    msg = CONST.LOGIN_FAIL.MESSAGE.NOT_ALLOWED_IP;
                }
            }
            else {
                msg = CONST.LOGIN_FAIL.MESSAGE.NORMAL;
            }
            return msg;
        },
        IS_ACCOUNT_LOCKED: function(code) {
            if(code.indexOf(CONST.LOGIN_FAIL.CODE.ACCOUNT_LOCKED) !== -1 || code.indexOf(CONST.LOGIN_FAIL.CODE.ORGANIZATION_LOCKED) !== -1) {
                return true;
            }
            return false;
        },
        IS_ACCOUNT_NULL: function(code) {
            if(code.indexOf(CONST.LOGIN_FAIL.CODE.NULL) !== -1) {
                return true;
            }
            return false;
        },
        IS_ACCOUNT_ONLY_NOT_MANAGER: function(code) {
            if(code.indexOf(CONST.LOGIN_FAIL.CODE.ONLY_NOT_MANAGER) !== -1) {
                return true;
            }
            return false;
        },
        IS_IP_NOT_ALLOWED: function(code) {
            if(code.indexOf(CONST.LOGIN_FAIL.CODE.NOT_ALLOWED_IP) !== -1) {
                return true;
            }
            return false;
        }
    },
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // 사이트별 모듈에서 상이하게 처리해야 할 부분은 init 에 추가를 하던가? 아니면 새로운 함수를 추가하여 활용한다.
    // INIT : config 값 변경시 사용
    // POST_PROCESS: 해당 모듈의 액션 처리 후 진행해야 할 부분이 있다면 추가
    // 예시 - init)
    // // 버전은 기본 버전 뒤에 .0부터 올린다.
    // CONST.VERSION = `${CONST.VERSION}.0`;
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    INIT: async function() {
        CONST.WELCOME.USE = true;
        CONST.WELCOME.MESSAGE = LANGUAGE.MESSAGE.WELCOME;

        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // 버전은 기본 버전 뒤에 .0부터 올린다.
        CONST.VERSION = `${CONST.VERSION}.1`;
        CONST.DESIGN.THEME = GBL.DESIGN.THEME;
        CONST.USE.AUTO_LOGON_CHECK.SAVE_ID_CHECK = true;

        // 비밀번호 변경 알림을 사용하려는 경우 여기에서 처리(on premise 전용, 사이트 전용-공통), 비밀번호 변경 알림, 로그인 제한 알림
        // 로그인 영역이라 기관별로 처리가 안됨
        // 사용하는 병원(온프레미스)에서 주석 풀고 사용
        // CONST.LOGIN_FAIL.TYPE = `detail`;
        // CONST.PASSWORD.CHANGE_ALERT.IS_USE = true;
        // CONST.PASSWORD.CHANGE_ALERT.MESSAGE = LANGUAGE.MESSAGE.PASSWORD_CHANGE_ALERT.replace(`{{DAYS}}`, CONST.PASSWORD.CHANGE_ALERT.PERIOD_DAYS);
        // CONST.PASSWORD.FAIL_NOTIFY.IS_USE = true;
        // CONST.LOGIN_FAIL.MESSAGE.ACCOUNT_LOCKED = LANGUAGE.MESSAGE.LOGIN_FAIL.ACCOUNT_LOCKED.replace(`{{COUNT}}`, CONST.PASSWORD.FAIL_MAX_COUNT);
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    UTIL: {
        AFTER_LOGIN: function(parameters = null) {
            let afterLoginUrl = CONST.AFTER_LOGIN_URL;

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 인증과 관련된 설정이 있는경우
            GBL.CONSTANTS.set(`GLOBAL.FUNCTION_ENVIRONMENT`, custom.etc.getFunctionEnvironment(), true);

            // 로그인 기간 지났는지 알람처리
            if (CONST.PASSWORD.CHANGE_ALERT.IS_USE === true && parameters !== null) {
                if (Date.elapsedSeconds(new Date(parameters.loginResponse.userAccount.lastUpdatePwDateTime)) > CONST.PASSWORD.CHANGE_ALERT.PERIOD_DAYS * 86400) {
                    const _run = function() {
                        if ($(`.header-info-logo`).length > 0) {
                            CONST.UTIL.OPEN_CHANGE_ALERT();
                        }
                        else {
                            setTimeout(function() {
                                _run();
                            }, 100);
                        }
                    }
                    setTimeout(function() {
                        _run();
                    }, 100);
                }
            }

            // 개인정보강화
            // 현재 삼성병원만 해당
            // 권한 1 로 접근시 기본 controller를 중앙모니터 설정으로 되게
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
                let controller = custom.etc.preProcessDefaultUri();
                afterLoginUrl = `${controller}/${GBL.DESIGN.DEFAULT_ACTION}`;
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            etc.move(afterLoginUrl);
        },
        SET_ADD_PARAMS: function(params = null, form = null) {

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            let checkUrl = document.location.origin;
            if(checkUrl.indexOf("ward.mobicareconsole.com") !== -1 || checkUrl.indexOf("nurse.mobicareconsole.com") !== -1 || location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1 || checkUrl.indexOf("staging-nurse.mobicareconsole.com") !== -1 || checkUrl.indexOf("staging-ward.mobicareconsole.com") !== -1 || checkUrl.indexOf("test-nurse.mobicareconsole.com") !== -1 || checkUrl.indexOf("test-ward.mobicareconsole.com") !== -1) {
                if(params.hasOwnProperty("accountType") === false) {
                    params.accountType = 1;
                }
            }
            else if(checkUrl.indexOf("doctor.mobicareconsole.com") !== -1 || checkUrl.indexOf("staging-doctor.mobicareconsole.com") !== -1 || checkUrl.indexOf("test-nurse.mobicareconsole.com") !== -1) {
                if(params.hasOwnProperty("accountType") === false) {
                    params.accountType = 2;
                }
            }
            else if(checkUrl.indexOf("triage.mobicareconsole.com") !== -1 || checkUrl.indexOf("staging-triage.mobicareconsole.com") !== -1 || checkUrl.indexOf("test-triage.mobicareconsole.com") !== -1) {
                if(params.hasOwnProperty("accountType") === false) {
                    params.accountType = 3;
                }
            }
            else {
                if(form !== null && form.hasOwnProperty("accountType") === true) {
                    params.accountType = Number(form.accountType);
                }
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

            return params;
        },
        OPEN_CHANGE_ALERT: function() {
            const _language = GBL.CONSTANTS.get(`LANGUAGE`);
            const modalId = `customAlertForLoginChangeAlert`;
            let okCallback = [];
            let cancelCallback = [];
            const _okCallback = function() {
                modal.globalClose(modalId);
                etc.move(CONST.PASSWORD.CHANGE_ALERT.OK_URL);
            }
            const _cancelCallback = function() {
                modal.globalClose(modalId);
                const updateParamAccount = {
                    "requester": GBL.ACCOUNT.INFO.userCode,
                    "userCode": GBL.ACCOUNT.INFO.userCode,
                    'lastUpdatePwDateTime': new Date().toString("yyyy-MM-dd HH:mm:ss")
                }
                custom.request.api("/Account/UpdateAccount", updateParamAccount);
            }
            okCallback.push({
                name: _okCallback,
                params: []
            });
            cancelCallback.push({
                name: _cancelCallback,
                params: []
            });
            let initParameter = {
                msg: CONST.PASSWORD.CHANGE_ALERT.MESSAGE,
                id: modalId,
                isBackgroundClickForClose: false,
                button: {
                    ok: {
                        callback: okCallback,
                        buttonObj: `
                            <button type="button" class="custom-button custom-button-secondary customAlertButtonForOk" style="gap: 0px;"><span class="span">${_language.BASE.BUTTON.OK}</span></button>
                        `
                    },
                    del: {isUse: false},
                    cancel: {
                        callback: cancelCallback,
                        isUse: true,
                        buttonObj: `
                            <button type="button" class="custom-button custom-button-info customAlertButtonForCancel" style="margin-right: 10px;"><span class="span">${LANGUAGE.MESSAGE.AFTER_XX_DAYS.replace('{{DAYS}}', CONST.PASSWORD.CHANGE_ALERT.PERIOD_DAYS)}</span></button>
                        `
                    }
                },
            };
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        }

        // 아래 영역에 코드 작성
        //////////////////////////////////////////////////////////////////////////////////////////////////////////////

        //////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    POST_PROCESS: {

        index: function(param = null) {

            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 로컬에서 개발시 권한 선택 박스를 추가한다.
            if(location.hostname.indexOf("localhost") !== -1 || location.hostname.indexOf("127.0.0.1") !== -1) {
                $('#contentsByAccountType').show();
            }
            else {
                $('#contentsByAccountType').remove();
            }
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////

        }


        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
await CONST.INIT();