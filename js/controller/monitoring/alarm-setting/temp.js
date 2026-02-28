`use strict`;
/**
 * @file 모니터링 알람 처리 파일
 * @version 0.0.1
 * @description 모니터링 알람 처리 HR 설정 파일
 * @author ella
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/alarm-setting.js${ver_string}`);
    const {UTIL: ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/monitoring/alarm-setting.js${ver_string}`);
    const {EVENT: ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/monitoring/alarm-setting.js${ver_string}`);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const setAddEvent = function(content = null) {
        ALARM_SETTING_EVENT.setReset(content);

        let _defaultParams = ALARM_SETTING_UTIL.getDefaultAlarm(content);

        // 알람 끄기/켜기
        CUSTOM.EVENT.HTML.push(`#tempAlertAlarm`)
        $(`#tempAlertAlarm`).on('click', function(){
            if($(this).is(":checked")) {
                $(`#check-tempAlertAlarm`).val(1);
            }else {
                $(`#check-tempAlertAlarm`).val(0);
            }
            ALARM_SETTING_EVENT.setActiveBtn(content)
        });

        // input 값 변 경시 input[hidden]값 변경, input[type="text"]와 경보해제 시간 값
        CUSTOM.EVENT.HTML.push(".input-cont .input-txt");
        $(`.input-cont .input-txt, .manual-input .input-cont .input`).on('keyup', function(){
            let _this = $(this);
            Object.entries(_defaultParams).forEach(function([key]){
                if(_this.hasClass(key)) {
                    if($(`#check-tempUnit`).val() === "0"){
                        $(`#check-${key}`).val(_this.val()).attr("data-unit",(_this.val()*1.8)+32)
                    }
                    else {
                        $(`#check-${key}`).val((_this.val()-32)/1.8).attr("data-unit",_this.val())
                    }
                }
            });
            ALARM_SETTING_EVENT.setActiveBtn(content)
        });

        // 단위 값 변경시 input[hidden]값 변경
        CUSTOM.EVENT.HTML.push(".radio-btn-cont");
        $(`.radio-btn`).off("click").on("click", function(){
            if($(this).find("#rdTempUnitC").is(":checked")){
                $(`#check-tempUnit`).val(0);
                $(`.displayUnitView`).text("°C");
                $(`#tempMax`).val($(`#check-tempMax`).val())
                $(`#tempMin`).val($(`#check-tempMin`).val())
            }
            else{
                $(`#check-tempUnit`).val(1);
                $(`.displayUnitView`).text("℉");
                $(`#tempMax`).val($(`#check-tempMax`).data("unit"))
                $(`#tempMin`).val($(`#check-tempMin`).data("unit"))
            }
            ALARM_SETTING_EVENT.setActiveBtn(content)
        })

        // Reset 버튼 클릭
        CUSTOM.EVENT.HTML.push(".btn-reset");
        $('.btn-reset').off("click").on('click', function(){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                text : _language.MONITORING_ALARM_SETTING.MESSAGE.CHANGE_RESET,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            ALARM_SETTING_EVENT.setResetBtn(content);
        });
    }

    const index = function(params = null) {
        let mode = "temp";
        etc.setHtmlParsing($(`#setting-cont`), html.temp);
        setAddEvent(mode);
    }

    return {
        index: index,
    };
};

export { promise }