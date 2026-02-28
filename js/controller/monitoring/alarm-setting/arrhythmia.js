`use strict`;
/**
 * @file 모니터링 알람 처리 파일
 * @version 0.0.2
 * @description 모니터링 알람 처리 부정맥알람 설정 파일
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

    // input[number] 글자수 제한
    const maxLengthCheck = function(object){
        if (object[0].value.length > object[0].maxLength){
            object[0].value = object[0].value.slice(0, object[0].maxLength);
        }
    }

    const getDataList = function(){
        let arrhythmiaParamList = ALARM_SETTING_UTIL.getLayout("arrhythmia");
        let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
        let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
        return {arrhythmiaAlarmParamList, arrhythmiaValueParamList}
    }

    const setLayout = function(){
        let arrhythmiaParamList = getDataList();
        let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
        let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;

        let newArray = [];
        for(let i=0; i<arrhythmiaValueParamList.length; i++){
            if(arrhythmiaValueParamList[i+1]){
                if(arrhythmiaValueParamList[i].alarmCode === arrhythmiaValueParamList[i+1].alarmCode){
                    newArray.push({
                        "alarmCode":  arrhythmiaValueParamList[i].alarmCode,
                        "listAble": 2,
                        "detail": [arrhythmiaValueParamList[i], arrhythmiaValueParamList[i+1]]
                    })
                } else {
                    newArray.push({
                        "alarmCode":  arrhythmiaValueParamList[i].alarmCode,
                        "listAble": 1,
                        "detail": [arrhythmiaValueParamList[i]]
                    })
                }
            }
            else if (arrhythmiaValueParamList[i+2]){
                if(arrhythmiaValueParamList[i].alarmCode === arrhythmiaValueParamList[i+2].alarmCode){
                    newArray.push({
                        "alarmCode":  arrhythmiaValueParamList[i].alarmCode,
                        "listAble": 2,
                        "detail": [arrhythmiaValueParamList[i], arrhythmiaValueParamList[i+1],arrhythmiaValueParamList[i+2]]
                    })
                } else {
                    newArray.push({
                        "alarmCode":  arrhythmiaValueParamList[i].alarmCode,
                        "listAble": 1,
                        "detail": [arrhythmiaValueParamList[i]]
                    })
                }
            }
            else {
                newArray.push({
                    "alarmCode":  arrhythmiaValueParamList[i].alarmCode,
                    "listAble": 1,
                    "detail": [arrhythmiaValueParamList[i]]
                })
            }
        }
        let setArrhythmiaValueParamList = newArray.filter((item, i) => {
            return (
                newArray.findIndex((item2, j) => {
                    return item.alarmCode === item2.alarmCode;
                }) === i
            );
        });
        for(let i=0; i<arrhythmiaAlarmParamList.length; i++){
            for(let j=0; j<setArrhythmiaValueParamList.length; j++){
                if(arrhythmiaAlarmParamList[i].alarmCode === setArrhythmiaValueParamList[j].alarmCode){
                    arrhythmiaAlarmParamList[i] = { ...arrhythmiaAlarmParamList[i], ...{valueList: setArrhythmiaValueParamList[j]}}
                }
            }
            if(!Object.keys(arrhythmiaAlarmParamList[i]).includes('valueList')){
                arrhythmiaAlarmParamList[i] = { ...arrhythmiaAlarmParamList[i], ...{valueList: null}};
            }
        }

        etc.setHtmlParsing($(`#alarmLevelOne`), html.arrhythimaLevelOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
        etc.setHtmlParsing($(`#alarmLevelNotOne`), html.arrhythimaLevelNotOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
        etc.setHtmlParsing($(`.checkboxCont`), html.arrhythimaLevelNotOneCheckboxCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
        etc.setHtmlParsing($(`.arrhythmia-hidden`), html.inputHiddenCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
    }

    const setAddEvent = function(content = null) {
        ALARM_SETTING_EVENT.setReset(content);

        $(".maxlengthInput").off('input').on("input", function(){
            maxLengthCheck($(this));
        })

        let defaultParams = ALARM_SETTING_UTIL.getDefaultAlarm(content, GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)).defaultParams;
        let defaultParamsKey = defaultParams.key;
        let defaultParamsAll = defaultParams.all;

        let num=0;
        Object.entries(defaultParamsAll).forEach(function([key]){
            if(key.includes("Alarm")){
                num = num + 1;
            }
        })

        // checkbox click 하면 input[hidden] 값 변경
        CUSTOM.EVENT.HTML.push(`.inputCheckbox`)
        $(`.inputCheckbox`).off("click").on('click', function() {
            let _this = $(this);
            if(_this.attr("name") === "redArrhythmiaAlarm"){
                if(_this.is(":checked")) {
                    $(`.arrhythmia-hidden input[data-alarm=1]`).val(1);
                } else {
                    $(`.arrhythmia-hidden input[data-alarm=1]`).val(0);
                }
            }
            if(_this.attr("name") === "orangeArrhythmiaAlarm"){
                if(_this.is(":checked")) {
                    $(`.arrhythmia-hidden input[data-alarm=3]`).val(1);
                    $(`.inputCheckboxNotOne`).prop("checked",true);
                } else {
                    $(`.arrhythmia-hidden input[data-alarm=3]`).val(0);
                    $(`.inputCheckboxNotOne`).prop("checked",false);
                }
            }
            Object.entries(defaultParamsKey).forEach(function([key]){
                if(_this.hasClass(key)) {
                    if (_this.is(":checked")) {
                        $(`#check-${key}`).val(1);
                    } else {
                        $(`#check-${key}`).val(0);
                    }
                }
            });
            if($(`.inputCheckboxNotOne:checked`).length  === (num-6)){
                $(`#orangeArrhythmiaAlarm`).prop("checked",true);
            }
            else {
                $(`#orangeArrhythmiaAlarm`).prop("checked",false);
            }
            ALARM_SETTING_EVENT.setActiveBtn(content)
        });

        CUSTOM.EVENT.HTML.push(`.radio-btn`);
        $(`.radio-btn`).off("click").on('click',function() {
            if($(this).hasClass('radio-input-btn')){
                $(`#checkAfibIHRValue`).val($(this).parent().find(".input-txt").val());
                $(`.radio-btn-cont .input-txt`).removeClass("disabled").attr("disabled",false);
            } else {
                $(`#checkAfibIHRValue`).val($(this).find(`input`).val());
                $(`.radio-btn-cont .input-txt`).addClass("disabled").attr("disabled",true);
            }
            ALARM_SETTING_EVENT.setActiveBtn(content)
        });

        // input 값 변 경시 input[hidden]값 변경, input[type="text"]와 경보해제 시간 값
        CUSTOM.EVENT.HTML.push(".input-cont .input-txt");
        $(`.input-cont .input-txt, .manual-input .input-cont .input`).on('keyup', function(){
            let _this = $(this);
            Object.entries(defaultParamsKey).forEach(function([key]){
                if(_this.hasClass(key)) {
                    $(`#check-${key}`).val(_this.val())
                }
            });
            ALARM_SETTING_EVENT.setActiveBtn(content)
        });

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
        let mode = "arrhythmia";
        etc.setHtmlParsing($(`#setting-cont`), html.arrhythmia);
        setLayout();
        setAddEvent(mode);
    }

    return {
        index: index,
    };
};

export { promise }