`use strict`;
/**
 * @file 관리자 알람 처리 파일
 * @version 0.0.2
 * @description 알람 처리 부정맥알람 설정 파일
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

        // input[number] 글자수 제한
        const maxLengthCheck = function(object){
            if (object[0].value.length > object[0].maxLength){
                object[0].value = object[0].value.slice(0, object[0].maxLength);
            }
        }

        const getDataList = function(dataCode=null){
            let arrhythmiaParamList = ADMIN_ALARM_SETTING_UTIL.getLayout("arrhythmia", dataCode);
            let _orgArrhythmiaAlarmList = ADMIN_ALARM_SETTING_UTIL.GET_SELECT_ORG_ARRHYTHMIA_ALARM_LIST(dataCode).orgArrhythmiaAlarmList;
            let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
            let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
            let orgArrhythmiaAlarmList = _orgArrhythmiaAlarmList;
            return {arrhythmiaAlarmParamList, arrhythmiaValueParamList, orgArrhythmiaAlarmList}
        }
        const setLayout = function(params){
            let arrhythmiaParamList = getDataList(params);
            let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
            let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
            let _orgArrhythmiaAlarmList = arrhythmiaParamList.orgArrhythmiaAlarmList;

            /*let basicData = _orgArrhythmiaAlarmList;
            let orgArrhythmiaAlarmList = [];
            for(let i=0; i<arrhythmiaAlarmParamList.length; i++){
                orgArrhythmiaAlarmList.push({ ...{"alarmCode": basicData[i].alarmCode , "detail": [] }})
                for(let j=0; j<orgArrhythmiaAlarmList.length; j++){
                    if(basicData[i].alarmCode === orgArrhythmiaAlarmList[j].alarmCode){
                        orgArrhythmiaAlarmList[j].detail.push({
                            ...basicData[i]
                        })``
                    }
                }
            }
            let setOrgArrhythmiaAlarmList = orgArrhythmiaAlarmList.filter((item, i) => {
                return (
                    orgArrhythmiaAlarmList.findIndex((item2, j) => {
                        return item.alarmCode === item2.alarmCode;
                    }) === i
                );
            });
            */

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
                } else {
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

            // console.log("arrhythmiaAlarmParamList", arrhythmiaAlarmParamList)

            etc.setHtmlParsing($(`#alarmLevelOne`), html.arrhythimaLevelOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`#alarmLevelNotOne`), html.arrhythimaLevelNotOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`.checkboxCont`), html.arrhythimaLevelNotOneCheckboxCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`.arrhythmia-hidden`), html.inputHiddenCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
        }
        const setAddEvent = function(content=null) {
            let dataCode = content.params;
            let mode = content.mode;
            ADMIN_ALARM_SETTING_EVENT.setReset("arrhythmia", dataCode);

            $(".maxlengthInput").off('input').on("input", function(){
                maxLengthCheck($(this));
            })
            let defaultParams = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia", dataCode).defaultParams;
            let defaultParamsKey = defaultParams.key;
            // let defaultParamsAdult = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia").defaultParamsAdult;
            // let defaultParamsChild = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia").defaultParamsChild;

            // checkbox click 하면 input[hidden] 값 변경
            CUSTOM.EVENT.HTML.push(`.inputCheckbox`);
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
                    let newArray = [];
                    for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                        let eachValue = $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).attr("value");
                        newArray.push(eachValue);
                    }
                    if(_this.is(":checked")) {
                        if(newArray.includes("0") && !newArray.includes("1")){
                            for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                                $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).val(1);
                            }
                        }
                        $(`.inputCheckboxNotOne`).prop("disabled",false);
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont").removeClass("disabled");
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont .input-txt").prop("disabled", false);
                    } else {
                        if(!newArray.includes("0") && newArray.includes("1")){
                            for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                                $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).val(0);
                            }
                        }
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont .input-txt").prop("disabled", true);
                        $(`.inputCheckboxNotOne`).prop("disabled", true);
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont").addClass("disabled");
                    }
                }
                if(_this.attr("name") === "applyMonitoring"){
                    if(_this.is(":checked")) {
                        $(`#checkApplyMonitoring`).val(1);
                    } else {
                        $(`#checkApplyMonitoring`).val(0);
                    }
                }
                Object.entries(defaultParamsKey).forEach(function([key]){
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
                // Object.entries(defaultParamsChildKey).forEach(function([key]){
                //     if(_this.hasClass(key)) {
                //         if (_this.is(":checked")) {
                //             $(`#check-${key}`).val(1);
                //         } else {
                //             $(`#check-${key}`).val(0);
                //         }
                //     }
                // });

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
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

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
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
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });
        }

        const index = function(params = null) {
            etc.setHtmlParsing($(`#setting-cont`), html.arrhythmia);
            let mode = "arrhythmia";
            setLayout(params);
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

        // input[number] 글자수 제한
        const maxLengthCheck = function(object){
            if (object[0].value.length > object[0].maxLength){
                object[0].value = object[0].value.slice(0, object[0].maxLength);
            }
        }

        const getDataList = function(dataCode=null){
            let arrhythmiaParamList = ADMIN_ALARM_SETTING_UTIL.getLayout("arrhythmia", dataCode);
            let _orgArrhythmiaAlarmList = ADMIN_ALARM_SETTING_UTIL.GET_SELECT_ORG_ARRHYTHMIA_ALARM_LIST(dataCode).orgArrhythmiaAlarmList;
            let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
            let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
            let orgArrhythmiaAlarmList = _orgArrhythmiaAlarmList;
            return {arrhythmiaAlarmParamList, arrhythmiaValueParamList, orgArrhythmiaAlarmList}
        }
        const setLayout = function(params){
            let arrhythmiaParamList = getDataList(params);
            let arrhythmiaAlarmParamList = arrhythmiaParamList.arrhythmiaAlarmParamList;
            let arrhythmiaValueParamList = arrhythmiaParamList.arrhythmiaValueParamList;
            let _orgArrhythmiaAlarmList = arrhythmiaParamList.orgArrhythmiaAlarmList;

            /*let basicData = _orgArrhythmiaAlarmList;
            let orgArrhythmiaAlarmList = [];
            for(let i=0; i<arrhythmiaAlarmParamList.length; i++){
                orgArrhythmiaAlarmList.push({ ...{"alarmCode": basicData[i].alarmCode , "detail": [] }})
                for(let j=0; j<orgArrhythmiaAlarmList.length; j++){
                    if(basicData[i].alarmCode === orgArrhythmiaAlarmList[j].alarmCode){
                        orgArrhythmiaAlarmList[j].detail.push({
                            ...basicData[i]
                        })``
                    }
                }
            }
            let setOrgArrhythmiaAlarmList = orgArrhythmiaAlarmList.filter((item, i) => {
                return (
                    orgArrhythmiaAlarmList.findIndex((item2, j) => {
                        return item.alarmCode === item2.alarmCode;
                    }) === i
                );
            });
            */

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
                } else {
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

            // console.log("arrhythmiaAlarmParamList", arrhythmiaAlarmParamList)

            etc.setHtmlParsing($(`#alarmLevelOne`), html.arrhythimaLevelOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`#alarmLevelNotOne`), html.arrhythimaLevelNotOneCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`.checkboxCont`), html.arrhythimaLevelNotOneCheckboxCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
            etc.setHtmlParsing($(`.arrhythmia-hidden`), html.inputHiddenCont, {arrhythmiaAlarmParamList: arrhythmiaAlarmParamList});
        }
        const setAddEvent = function(content=null) {
            let dataCode = content.params;
            let mode = content.mode;
            ADMIN_ALARM_SETTING_EVENT.setReset("arrhythmia", dataCode);

            $(".maxlengthInput").off('input').on("input", function(){
                maxLengthCheck($(this));
            })
            let defaultParams = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia", dataCode).defaultParams;
            let defaultParamsKey = defaultParams.key;
            // let defaultParamsAdult = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia").defaultParamsAdult;
            // let defaultParamsChild = ADMIN_ALARM_SETTING_UTIL.getDefaultAlarm("arrhythmia").defaultParamsChild;

            // checkbox click 하면 input[hidden] 값 변경
            CUSTOM.EVENT.HTML.push(`.inputCheckbox`);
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
                    let newArray = [];
                    for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                        let eachValue = $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).attr("value");
                        newArray.push(eachValue);
                    }
                    if(_this.is(":checked")) {
                        if(newArray.includes("0") && !newArray.includes("1")){
                            for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                                $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).val(1);
                            }
                        }
                        $(`.inputCheckboxNotOne`).prop("disabled",false);
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont").removeClass("disabled");
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont .input-txt").prop("disabled", false);
                    } else {
                        if(!newArray.includes("0") && newArray.includes("1")){
                            for(let i=0; i<$(`.arrhythmia-hidden input[data-alarm=3]`).length; i++){
                                $(`.arrhythmia-hidden input[data-alarm=3]`).eq(i).val(0);
                            }
                        }
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont .input-txt").prop("disabled", true);
                        $(`.inputCheckboxNotOne`).prop("disabled", true);
                        $(`.inputCheckboxNotOne`).parents(".cont").find(".input-cont").addClass("disabled");
                    }
                }
                if(_this.attr("name") === "applyMonitoring"){
                    if(_this.is(":checked")) {
                        $(`#checkApplyMonitoring`).val(1);
                    } else {
                        $(`#checkApplyMonitoring`).val(0);
                    }
                }
                Object.entries(defaultParamsKey).forEach(function([key]){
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
                // Object.entries(defaultParamsChildKey).forEach(function([key]){
                //     if(_this.hasClass(key)) {
                //         if (_this.is(":checked")) {
                //             $(`#check-${key}`).val(1);
                //         } else {
                //             $(`#check-${key}`).val(0);
                //         }
                //     }
                // });

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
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

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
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
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(mode, dataCode);
            });
        }

        const index = function(params = null) {
            etc.setHtmlParsing($(`#setting-cont`), html.arrhythmia);
            let mode = "arrhythmia";
            setLayout(params);
            setAddEvent({params, mode});
        }

        return {
            index: index,
        };
    };
}
export { promise }