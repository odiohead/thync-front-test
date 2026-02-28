`use strict`;
/**
 * @file 관리자 알람 처리 파일
 * @version 0.0.2
 * @description 알람 처리 SpO2 설정 파일
 * @author ella
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
let promise = null;
if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
    promise = async() => {
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/alarm-setting.js${ver_string}`);
        const {UTIL: ADMIN_ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/alarm-setting-for-admin.js${ver_string}`);
        const {EVENT: ADMIN_ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/alarm-setting-for-admin.js${ver_string}`);
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);

        const setAddEvent = function(content = null) {
            let dataCode = content.params;
            let mode = content.mode;
            ADMIN_ALARM_SETTING_EVENT.setReset(mode, dataCode);

            let _defaultParams = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm(mode,dataCode);

            // 알람 끄기/켜기
            CUSTOM.EVENT.HTML.push(`#spo2AlertAlarm`)
            $(`#spo2AlertAlarm`).on('click', function(){
                if($(this).is(":checked")) {
                    $(`#check-spo2AlertAlarm`).val(1);
                }else {
                    $(`#check-spo2AlertAlarm`).val(0);
                }

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });

            // 경보해제 checkbox click 하면 input[hidden] 값 변경
            CUSTOM.EVENT.HTML.push(`.inputCheckbox`);
            $(`.inputCheckbox`).off("click").on('click', function() {
                let _this = $(this);
                if(_this.attr("name") === "applyMonitoring"){
                    if(_this.is(":checked")) {
                        $(`#checkApplyMonitoring`).val(1);
                    } else {
                        $(`#checkApplyMonitoring`).val(0);
                    }
                }
                Object.entries(_defaultParams).forEach(function([key]){
                    if(_this.hasClass(key)) {
                        if (_this.is(":checked")) {
                            $(`#check-${key}`).val(1);
                            if(key === "alarmTimeAlarm") {
                                $(`#checkAlarmTimeAlarm`).val(1);
                            }
                        } else {
                            $(`#check-${key}`).val(0);
                            if(key === "alarmTimeAlarm") {
                                $(`#checkAlarmTimeAlarm`).val(0);
                            }
                        }
                    }
                });
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });

            // input 값 변 경시 input[hidden]값 변경, input[type="text"]와 경보해제 시간 값
            CUSTOM.EVENT.HTML.push(".input-cont .input-txt");
            $(`.input-cont .input-txt, .manual-input .input-cont .input`).on('keyup', function(){
                let _this = $(this);
                Object.entries(_defaultParams).forEach(function([key]){
                    if(_this.hasClass(key)) {
                        $(`#check-${key}`).val(_this.val())
                    }
                });

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);

                // 100 넘지 않게 처리
                if (_this.attr(`id`) === `spo2Min` && String.isNullOrWhitespace(_this.val()) === false) {
                    if (Number(_this.val()) > 100) {
                        _this.val(100);
                        custom.etc.customToastForError(_language.ADMIN_ALARM_SETTING.MESSAGE.MAX_VALUE_100);
                    }
                }
            });
        }

        const index = function(params = null) {
            etc.setHtmlParsing($(`#setting-cont`), html.sp02);
            let mode = "sp02";
            setAddEvent({params, mode});
        }

        return {
            index: index,
        };
    };
}
else {
    promise = async() => {
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/alarm-setting.js${ver_string}`);
        const {UTIL: ADMIN_ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/alarm-setting.js${ver_string}`);
        const {EVENT: ADMIN_ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/alarm-setting.js${ver_string}`);
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);

        const setAddEvent = function(content = null) {
            let dataCode = content.params;
            let mode = content.mode;
            ADMIN_ALARM_SETTING_EVENT.setReset(mode, dataCode);

            let _defaultParams = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm(mode,dataCode);

            // 알람 끄기/켜기
            CUSTOM.EVENT.HTML.push(`#spo2AlertAlarm`)
            $(`#spo2AlertAlarm`).on('click', function(){
                if($(this).is(":checked")) {
                    $(`#check-spo2AlertAlarm`).val(1);
                }else {
                    $(`#check-spo2AlertAlarm`).val(0);
                }

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });

            // 경보해제 checkbox click 하면 input[hidden] 값 변경
            CUSTOM.EVENT.HTML.push(`.inputCheckbox`);
            $(`.inputCheckbox`).off("click").on('click', function() {
                let _this = $(this);
                if(_this.attr("name") === "applyMonitoring"){
                    if(_this.is(":checked")) {
                        $(`#checkApplyMonitoring`).val(1);
                    } else {
                        $(`#checkApplyMonitoring`).val(0);
                    }
                }
                Object.entries(_defaultParams).forEach(function([key]){
                    if(_this.hasClass(key)) {
                        if (_this.is(":checked")) {
                            $(`#check-${key}`).val(1);
                            if(key === "alarmTimeAlarm") {
                                $(`#checkAlarmTimeAlarm`).val(1);
                            }
                        } else {
                            $(`#check-${key}`).val(0);
                            if(key === "alarmTimeAlarm") {
                                $(`#checkAlarmTimeAlarm`).val(0);
                            }
                        }
                    }
                });
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });

            // input 값 변 경시 input[hidden]값 변경, input[type="text"]와 경보해제 시간 값
            CUSTOM.EVENT.HTML.push(".input-cont .input-txt");
            $(`.input-cont .input-txt, .manual-input .input-cont .input`).on('keyup', function(){
                let _this = $(this);
                Object.entries(_defaultParams).forEach(function([key]){
                    if(_this.hasClass(key)) {
                        $(`#check-${key}`).val(_this.val())
                    }
                });

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);

                // 100 넘지 않게 처리
                if (_this.attr(`id`) === `spo2Min` && String.isNullOrWhitespace(_this.val()) === false) {
                    if (Number(_this.val()) > 100) {
                        _this.val(100);
                        custom.etc.customToastForError(_language.ADMIN_ALARM_SETTING.MESSAGE.MAX_VALUE_100);
                    }
                }
            });
        }

        const index = function(params = null) {
            etc.setHtmlParsing($(`#setting-cont`), html.sp02);
            let mode = "sp02";
            setAddEvent({params, mode});
        }

        return {
            index: index,
        };
    };
}
export { promise }