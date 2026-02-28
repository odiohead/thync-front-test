"use strict";

let promise = null;
if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
    promise = async() => {
        const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/alarm-setting.js${ver_string}`);
        const {EVENT: ADMIN_ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/alarm-setting-for-admin.js${ver_string}${String.generateRandom(6)}`);
        const ignoreAuthAction = [];
        const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
        const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward-for-admin.js${ver_string}`);
        const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
        const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
        GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_ALARM_SETTING': LANGUAGE}, true);

        const pre = function() {
            return new Promise(function(resolve, reject) {
                let loadingEnd = function() {
                    resolve(true);
                }
                let options = {
                    files: [
                        `/assets/css/theme/${GBL.DESIGN.THEME}/admin-setting.css${ver_string}`,
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
                let fileLoading = new preFileLoading();
                fileLoading.setInit(options);
                fileLoading.run();
            });
        }

        // 하위 액션 처리내용이 많아서 파일 분리()
        // hr
        let _t;
        _t = await import(`/js/controller/admin/alarm/hr.js${ver_string}`);
        let subControllerForHr = await _t.promise();
        // resp
        _t = await import(`/js/controller/admin/alarm/resp.js${ver_string}`);
        let subControllerForResp = await _t.promise();
        // sp02
        _t = await import(`/js/controller/admin/alarm/sp02.js${ver_string}`);
        let subControllerForSp02 = await _t.promise();
        // temp
        _t = await import(`/js/controller/admin/alarm/temp.js${ver_string}`);
        let subControllerForTemp = await _t.promise();
        // bp
        _t = await import(`/js/controller/admin/alarm/bp.js${ver_string}`);
        let subControllerForBp = await _t.promise();
        // arrhythmia
        _t = await import(`/js/controller/admin/alarm/arrhythmia.js${ver_string}`);
        let subControllerForArrhythmia = await _t.promise();
        // st
        _t = await import(`/js/controller/admin/alarm/st.js${ver_string}`);
        let subControllerForSt = await _t.promise();

        const runHr = (params = null) => {
            subControllerForHr.index(params);
        }
        const runResp = (params = null) => {
            subControllerForResp.index(params);
        }
        const runSp02 = (params = null) => {
            subControllerForSp02.index(params);
        }
        const runTemp = (params = null) => {
            subControllerForTemp.index(params);
        }
        const runBp = (params = null) => {
            subControllerForBp.index(params);
        }
        const runArrhythmia = (params = null) => {
            subControllerForArrhythmia.index(params);
        }
        const runSt = (params = null) => {
            subControllerForSt.index(params);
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
        const setReady = () => {
            $(`[data-info=${parameters.mode}`).addClass("on");
            $(`#setting-cont`).html("");
        }
        const inputBtnOfText = () => {
            let spinner = $(`.manual-input`),
                input = spinner.find('#checkAlarmTimeValue'),
                btnUp = spinner.find('.btn-up'),
                btnDown = spinner.find('.btn-down'),
                step = Number(spinner.find(`.input`).attr('step')),
                newVal = '';

            btnUp.on('mousedown', function (e) {
                e.preventDefault();
                let oldVal = Number(input.val());
                newVal = oldVal + step;
                spinner.find('#checkAlarmTimeValue').val(newVal);
                spinner.find('#checkAlarmTimeValue').trigger('change');
                spinner.find(`.input`).val(newVal);
            })
            btnDown.on('mousedown', function (e) {
                e.preventDefault();
                let oldVal = Number(input.val());
                newVal = oldVal - step;
                if(newVal === 0) return
                spinner.find('#checkAlarmTimeValue').val(newVal);
                spinner.find('#checkAlarmTimeValue').trigger('change');
                spinner.find(`.input`).val(newVal);
            })

            // 시간 수동 입력시 hidden 값 변경
            $(`.manual-input .input-cont .input`).on('propertychange change keyup paste input', function(){
                $(`#checkAlarmTimeValue`).val($(this).val());
            });

            // 알람 끄기/켜기
            CUSTOM.EVENT.HTML.push(`#alarmTime`)
            $(`#alarmTime`).off("click").on('click', function(){
                if($(this).is(":checked")) {
                    $(`#checkAlarmTime`).val(1);
                }else {
                    $(`#checkAlarmTime`).val(0);
                }

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn("hr",["Alarm", "LimitMax", "LimitMin", "AlarmTime"] );
            });

            // 경보해제 시간 설정 disabled/able
            CUSTOM.EVENT.HTML.push(".manual-input");
            if($(`.manual-input .input-cont`).hasClass('disabled')){
                $(`.manual-input .input-cont .input`).attr('disabled', true);
                $(`.manual-input .input-cont .btn`).attr('disabled', true);
                $(`.manual-input .input-cont`).off("mousedown").on("mousedown", function(e){
                    e.preventDefault();
                    if($(this).find('.input').val() === "-"){
                        $(this).find('.input').val("");
                    }
                    $(this).removeClass('disabled');
                    $(this).find('.input').attr('disabled', false);
                    $(this).find('.input').focus();
                    $(this).find('.btn').attr('disabled', false);
                })
                $(`.manual-input .input-cont`).on( "focusout", function(e){
                    e.preventDefault();
                    if($(`#checkAlarmTimeValue`).val() === $(`#alarmTimeValue`).prop("defaultValue")){
                        if($(this).find('.input').val() === ""){
                            $(this).find('.input').val("-");
                        }
                        $(this).addClass('disabled');
                        $(this).find('.input').attr('disabled', true);
                        $(this).find('.btn').attr('disabled', true);
                    }
                });
            }
        }

        const setLayout = () => {
            $(`#setting-cont`).html(``);
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {});
        }

        const _selectBoxCallback = function(selectedItem =  null){
            let checkSearch = document.location.search;
            let parameters = String.getUrlParam(checkSearch);

            if(selectedItem !== null) {
                let selectDataCode = selectedItem.attr(`data-ward-code`);
                $(`#checkSelectWard`).val(selectDataCode);

                if(selectDataCode === '' || selectDataCode === "none" ){
                    etc.move(`/admin-setting/alarm?mode=${parameters.mode}`);
                    $(`#setting-cont, .time-setting-cont, .checkbox-box[for="allAlarmTimeAlarm"]`).hide();
                    $(".alarm-complete-btn").removeClass("selected").attr("disabled", true);
                } else{
                    etc.move(`/admin-setting/alarm?mode=${parameters.mode}&wardCode=${selectDataCode}`);
                    $(`#setting-cont`).html(``);
                    if(parameters.mode === "hr"){
                        runHr(selectDataCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(selectDataCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(selectDataCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(selectDataCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(selectDataCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(selectDataCode);
                    }
                    if(parameters.mode === "st"){
                        runSt(selectDataCode);
                    }
                    $(`#setting-cont, .time-setting-cont, .checkbox-box[for="applyMonitoring"]`).show();
                    $(`.time-setting-cont .manual-input, .time-setting-cont .input-cont`).addClass('disabled');
                    $(`.time-setting-cont .input`).attr('disabled', true);
                    $(`.time-setting-cont .btn`).attr('disabled', true);
                    ADMIN_ALARM_SETTING_EVENT.setReset(parameters.mode, selectDataCode);
                }
            }
        }
        const setWardSelectBox = function() {
            let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            let selectData = {
                list : wardList,
                type : "ward",
                setSelectBoxID : "#wardSelectBoxButton"
            }
            let selectHtml = "";
            for(let i = 0;i < selectData.list.length;i++){
                if(selectData.type ==="ward"){
                    selectHtml += `<li class="option-item default-background default-select-color" data-type="`+selectData.type+`" data-ward-code="`+selectData.list[i].wardCode+`" >`+selectData.list[i].ward+`</li>`;
                }
            }
            $(selectData.setSelectBoxID).children(".option-list").append(selectHtml);
            SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected", _selectBoxCallback);
        }

        const setAddEvent = function(content ="index") {
            let checkSearch = document.location.search;
            let parameters = String.getUrlParam(checkSearch);
            setReady();
            if(parameters.mode){
                $(`[data-info="${parameters.mode}"]`).addClass("on");
                // console.log(sessionStorage.getItem('wardCode'))
                if(parameters.mode === "hr"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.HR}`);
                }
                if(parameters.mode === "resp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.RESP}`);
                }
                if(parameters.mode === "sp02"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.SPO2}`);
                }
                if(parameters.mode === "temp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.TEMP}`);
                }
                if(parameters.mode === "bp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.BP}`);
                }
                if(parameters.mode === "arrhythmia"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.ARRHYTHMIA}`);
                }
                if(parameters.mode === "st"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.ST}`);
                }
                if(content.wardCode === "none" || content.wardCode === '' || content.wardCode === undefined){
                    $(`.time-setting-cont, .checkbox-box[for="applyMonitoring"]`).hide();
                }
                else {
                    if(parameters.mode === "hr"){
                        runHr(content.wardCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(content.wardCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(content.wardCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(content.wardCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(content.wardCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(content.wardCode);
                    }
                    if(parameters.mode === "st"){
                        runSt(content.wardCode);
                    }

                    $(`#checkSelectWard`).val(content.wardCode).html($(`#wardSelectBoxButton .option-item[data-ward-code=${content.wardCode}]`).text());
                    $(`#wardSelectBoxButton .label`).html($(`#wardSelectBoxButton .option-item[data-ward-code=${content.wardCode}]`).text());
                }
            }
            inputBtnOfText();

            // 탭 클릭시 url 이동
            CUSTOM.EVENT.HTML.push(".snb-list");
            $('.snb-list').off("click").on('click', function(){
                let info = $(this).data("info");
                if(parameters.wardCode === undefined){
                    etc.move(`/admin-setting/alarm?mode=${info}`);
                }
                else{
                    etc.move(`/admin-setting/alarm?mode=${info}&wardCode=${parameters.wardCode}`);
                }
            })

            // 경보시간 페이지 로딩 후 바로 보여주는 용도
            $(`.manual-input .input`).val($(`#checkAlarmTimeValue`).val());

            // 경보해제 사용 클릭시 시간설정 disabled
            CUSTOM.EVENT.HTML.push("#alarmTimeAlarm");
            $(`#alarmTimeAlarm`).off("click").on('click', function(e){
                if(!$(this).is(":checked")){
                    $(`#alarmTimeValue`).prop("disabled", true);
                    $(`#alarmTimeValue + .div`).css("display","block");
                    $(`.time-setting-cont .input-cont`).addClass("disabled");
                }
            });
            // 로딩시 경보해제 사용 미체크시 시간설정 disabled
            if(!$(`#alarmTimeAlarm`).is(":checked")){
                $(`#alarmTimeValue`).prop("disabled", true);
                $(`#alarmTimeValue + .div`).css("display","block");
                $(`.time-setting-cont .input-cont`).addClass("disabled");
            }

            // 취소 버튼 클릭
            CUSTOM.EVENT.HTML.push(".alarm-cancel");
            $(`.alarm-cancel`).off("click").on('click', function(e){
                etc.stopBubbling(e);
                ADMIN_ALARM_SETTING_EVENT.setCancel();
            });

            // 설정완료 버튼 클릭
            CUSTOM.EVENT.HTML.push(".alarm-complete-btn");
            $(`.alarm-complete-btn`).off("click").on('click', function(e){
                let dataCode = $(`#checkSelectWard`).val();
                e.preventDefault();
                if(parameters.mode){
                    ADMIN_ALARM_SETTING_EVENT.setSubmit(parameters.mode, dataCode);
                    setReady();
                    if(parameters.mode === "hr"){
                        runHr(dataCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(dataCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(dataCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(dataCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(dataCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(dataCode);
                    }
                    $(`#checkSelectWard`).val(dataCode).html($(`#wardSelectBoxButton .option-item[data-ward-code=${dataCode}]`).text());
                    $(`#wardSelectBoxButton .label`).html($(`#wardSelectBoxButton .option-item[data-ward-code=${dataCode}]`).text());
                }

                // 경보해제 시간설정 disabled
                $(`.manual-input .input-cont`).addClass('disabled');
                $(`.manual-input .input-cont .input`).attr('disabled', true).focusout();
                $(`.manual-input .btn`).attr('disabled', true);
            });

            // 경보해제 시간설정 버튼 클릭시 설정완료 활성/비활성화
            $(`.manual-input .btn-up, .manual-input .btn-down`).on("click", function(e){
                e.preventDefault();
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(parameters.mode, content.wardCode);
            })
        }
        const index = function(param) {
            _preDesign();
            setLayout();
            setWardSelectBox();
            setAddEvent(param);
            custom.etc.removeLoading();
        }
        return {
            pre: pre,
            index : index,
        };
    };
}
else {
    promise = async() => {
        const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}${String.generateRandom(6)}`);
        const html = await import(`/template/${GBL.DESIGN.THEME}/content/setting/alarm-setting.js${ver_string}`);
        const {UTIL: ADMIN_ALARM_SETTING_UTIL} = await import(`/js/custom/constant/util/alarm-setting.js${ver_string}`);
        const {EVENT: ADMIN_ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
        const ignoreAuthAction = [];
        const action  = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
        const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
        const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
        const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/setting/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
        GBL.CONSTANTS.set(`LANGUAGE`, {'ADMIN_ALARM_SETTING': LANGUAGE}, true);

        const pre = function() {
            return new Promise(function(resolve, reject) {
                let loadingEnd = function() {
                    resolve(true);
                }
                let options = {
                    files: [
                        `/assets/css/theme/${GBL.DESIGN.THEME}/admin-setting.css${ver_string}`,
                    ],
                    errorAfterType: "stop",
                    callback: loadingEnd
                }
                let fileLoading = new preFileLoading();
                fileLoading.setInit(options);
                fileLoading.run();
            });
        }

        // 하위 액션 처리내용이 많아서 파일 분리()
        // hr
        let _t;
        _t = await import(`/js/controller/admin/alarm/hr.js${ver_string}`);
        let subControllerForHr = await _t.promise();
        // resp
        _t = await import(`/js/controller/admin/alarm/resp.js${ver_string}`);
        let subControllerForResp = await _t.promise();
        // sp02
        _t = await import(`/js/controller/admin/alarm/sp02.js${ver_string}`);
        let subControllerForSp02 = await _t.promise();
        // temp
        _t = await import(`/js/controller/admin/alarm/temp.js${ver_string}`);
        let subControllerForTemp = await _t.promise();
        // bp
        _t = await import(`/js/controller/admin/alarm/bp.js${ver_string}`);
        let subControllerForBp = await _t.promise();
        // arrhythmia
        _t = await import(`/js/controller/admin/alarm/arrhythmia.js${ver_string}`);
        let subControllerForArrhythmia = await _t.promise();
        // st
        _t = await import(`/js/controller/admin/alarm/st.js${ver_string}`);
        let subControllerForSt = await _t.promise();

        const runHr = (params = null) => {
            subControllerForHr.index(params);
        }
        const runResp = (params = null) => {
            subControllerForResp.index(params);
        }
        const runSp02 = (params = null) => {
            subControllerForSp02.index(params);
        }
        const runTemp = (params = null) => {
            subControllerForTemp.index(params);
        }
        const runBp = (params = null) => {
            subControllerForBp.index(params);
        }
        const runArrhythmia = (params = null) => {
            subControllerForArrhythmia.index(params);
        }
        const runSt = (params = null) => {
            subControllerForSt.index(params);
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
        const setReady = () => {
            $(`[data-info=${parameters.mode}`).addClass("on");
            $(`#setting-cont`).html("");
        }
        const inputBtnOfText = () => {
            let spinner = $(`.manual-input`),
                input = spinner.find('#checkAlarmTimeValue'),
                btnUp = spinner.find('.btn-up'),
                btnDown = spinner.find('.btn-down'),
                step = Number(spinner.find(`.input`).attr('step')),
                newVal = '';

            btnUp.on('mousedown', function (e) {
                e.preventDefault();
                let oldVal = Number(input.val());
                newVal = oldVal + step;
                spinner.find('#checkAlarmTimeValue').val(newVal);
                spinner.find('#checkAlarmTimeValue').trigger('change');
                spinner.find(`.input`).val(newVal);
            })
            btnDown.on('mousedown', function (e) {
                e.preventDefault();
                let oldVal = Number(input.val());
                newVal = oldVal - step;
                if(newVal === 0) return
                spinner.find('#checkAlarmTimeValue').val(newVal);
                spinner.find('#checkAlarmTimeValue').trigger('change');
                spinner.find(`.input`).val(newVal);
            })

            // 시간 수동 입력시 hidden 값 변경
            $(`.manual-input .input-cont .input`).on('propertychange change keyup paste input', function(){
                $(`#checkAlarmTimeValue`).val($(this).val());
            });

            // 알람 끄기/켜기
            CUSTOM.EVENT.HTML.push(`#alarmTime`)
            $(`#alarmTime`).off("click").on('click', function(){
                if($(this).is(":checked")) {
                    $(`#checkAlarmTime`).val(1);
                }else {
                    $(`#checkAlarmTime`).val(0);
                }

                ADMIN_ALARM_SETTING_EVENT.setActiveBtn("hr",["Alarm", "LimitMax", "LimitMin", "AlarmTime"] );
            });

            // 경보해제 시간 설정 disabled/able
            CUSTOM.EVENT.HTML.push(".manual-input");
            if($(`.manual-input .input-cont`).hasClass('disabled')){
                $(`.manual-input .input-cont .input`).attr('disabled', true);
                $(`.manual-input .input-cont .btn`).attr('disabled', true);
                $(`.manual-input .input-cont`).off("mousedown").on("mousedown", function(e){
                    e.preventDefault();
                    if($(this).find('.input').val() === "-"){
                        $(this).find('.input').val("");
                    }
                    $(this).removeClass('disabled');
                    $(this).find('.input').attr('disabled', false);
                    $(this).find('.input').focus();
                    $(this).find('.btn').attr('disabled', false);
                })
                $(`.manual-input .input-cont`).on( "focusout", function(e){
                    e.preventDefault();
                    if($(`#checkAlarmTimeValue`).val() === $(`#alarmTimeValue`).prop("defaultValue")){
                        if($(this).find('.input').val() === ""){
                            $(this).find('.input').val("-");
                        }
                        $(this).addClass('disabled');
                        $(this).find('.input').attr('disabled', true);
                        $(this).find('.btn').attr('disabled', true);
                    }
                });
            }
        }

        const setLayout = () => {
            $(`#setting-cont`).html(``);
            $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
            etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {});
        }

        const _selectBoxCallback = function(selectedItem =  null){
            let checkSearch = document.location.search;
            let parameters = String.getUrlParam(checkSearch);

            if(selectedItem !== null) {
                let selectDataCode = selectedItem.attr(`data-ward-code`);
                $(`#checkSelectWard`).val(selectDataCode);

                if(selectDataCode === '' || selectDataCode === "none" ){
                    etc.move(`/admin-setting/alarm?mode=${parameters.mode}`);
                    $(`#setting-cont, .time-setting-cont, .checkbox-box[for="allAlarmTimeAlarm"]`).hide();
                    $(".alarm-complete-btn").removeClass("selected").attr("disabled", true);
                } else{
                    etc.move(`/admin-setting/alarm?mode=${parameters.mode}&wardCode=${selectDataCode}`);
                    $(`#setting-cont`).html(``);
                    if(parameters.mode === "hr"){
                        runHr(selectDataCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(selectDataCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(selectDataCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(selectDataCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(selectDataCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(selectDataCode);
                    }
                    if(parameters.mode === "st"){
                        runSt(selectDataCode);
                    }
                    $(`#setting-cont, .time-setting-cont, .checkbox-box[for="applyMonitoring"]`).show();
                    $(`.time-setting-cont .manual-input, .time-setting-cont .input-cont`).addClass('disabled');
                    $(`.time-setting-cont .input`).attr('disabled', true);
                    $(`.time-setting-cont .btn`).attr('disabled', true);
                    ADMIN_ALARM_SETTING_EVENT.setReset(parameters.mode, selectDataCode);
                }
            }
        }
        const setWardSelectBox = function() {
            let wardList =  WARD_UTIL.SYNC_GET_LIST(false , false , `list` ,true);
            let selectData = {
                list : wardList,
                type : "ward",
                setSelectBoxID : "#wardSelectBoxButton"
            }
            let selectHtml = "";
            for(let i = 0;i < selectData.list.length;i++){
                if(selectData.type ==="ward"){
                    selectHtml += `<li class="option-item default-background default-select-color" data-type="`+selectData.type+`" data-ward-code="`+selectData.list[i].wardCode+`" >`+selectData.list[i].ward+`</li>`;
                }
            }
            $(selectData.setSelectBoxID).children(".option-list").append(selectHtml);
            SELECT_BOX_EVENT.ON_CLICK(".select-box",".option-list",".option-item",".label","selected", _selectBoxCallback);
        }

        const setAddEvent = function(content ="index") {
            let checkSearch = document.location.search;
            let parameters = String.getUrlParam(checkSearch);
            setReady();
            if(parameters.mode){
                $(`[data-info="${parameters.mode}"]`).addClass("on");
                // console.log(sessionStorage.getItem('wardCode'))
                if(parameters.mode === "hr"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.HR}`);
                }
                if(parameters.mode === "resp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.RESP}`);
                }
                if(parameters.mode === "sp02"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.SPO2}`);
                }
                if(parameters.mode === "temp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.TEMP}`);
                }
                if(parameters.mode === "bp"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.BP}`);
                }
                if(parameters.mode === "arrhythmia"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.ARRHYTHMIA}`);
                }
                if(parameters.mode === "st"){
                    $(`.setting-title`).text(`${LANGUAGE.SETTING.SORT_METHOD.ST}`);
                }
                if(content.wardCode === "none" || content.wardCode === '' || content.wardCode === undefined){
                    $(`.time-setting-cont, .checkbox-box[for="applyMonitoring"]`).hide();
                }
                else {
                    if(parameters.mode === "hr"){
                        runHr(content.wardCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(content.wardCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(content.wardCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(content.wardCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(content.wardCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(content.wardCode);
                    }
                    if(parameters.mode === "st"){
                        runSt(content.wardCode);
                    }

                    $(`#checkSelectWard`).val(content.wardCode).html($(`#wardSelectBoxButton .option-item[data-ward-code=${content.wardCode}]`).text());
                    $(`#wardSelectBoxButton .label`).html($(`#wardSelectBoxButton .option-item[data-ward-code=${content.wardCode}]`).text());
                }
            }
            inputBtnOfText();

            // 탭 클릭시 url 이동
            CUSTOM.EVENT.HTML.push(".snb-list");
            $('.snb-list').off("click").on('click', function(){
                let info = $(this).data("info");
                if(parameters.wardCode === undefined){
                    etc.move(`/admin-setting/alarm?mode=${info}`);
                }
                else{
                    etc.move(`/admin-setting/alarm?mode=${info}&wardCode=${parameters.wardCode}`);
                }
            })

            // 경보시간 페이지 로딩 후 바로 보여주는 용도
            $(`.manual-input .input`).val($(`#checkAlarmTimeValue`).val());

            // 경보해제 사용 클릭시 시간설정 disabled
            CUSTOM.EVENT.HTML.push("#alarmTimeAlarm");
            $(`#alarmTimeAlarm`).off("click").on('click', function(e){
                if(!$(this).is(":checked")){
                    $(`#alarmTimeValue`).prop("disabled", true);
                    $(`#alarmTimeValue + .div`).css("display","block");
                    $(`.time-setting-cont .input-cont`).addClass("disabled");
                }
            });
            // 로딩시 경보해제 사용 미체크시 시간설정 disabled
            if(!$(`#alarmTimeAlarm`).is(":checked")){
                $(`#alarmTimeValue`).prop("disabled", true);
                $(`#alarmTimeValue + .div`).css("display","block");
                $(`.time-setting-cont .input-cont`).addClass("disabled");
            }

            // 취소 버튼 클릭
            CUSTOM.EVENT.HTML.push(".alarm-cancel");
            $(`.alarm-cancel`).off("click").on('click', function(e){
                etc.stopBubbling(e);
                ADMIN_ALARM_SETTING_EVENT.setCancel();
            });

            // 설정완료 버튼 클릭
            CUSTOM.EVENT.HTML.push(".alarm-complete-btn");
            $(`.alarm-complete-btn`).off("click").on('click', function(e){
                let dataCode = $(`#checkSelectWard`).val();
                e.preventDefault();
                if(parameters.mode){
                    ADMIN_ALARM_SETTING_EVENT.setSubmit(parameters.mode, dataCode);
                    setReady();
                    if(parameters.mode === "hr"){
                        runHr(dataCode);
                    }
                    if(parameters.mode === "resp"){
                        runResp(dataCode);
                    }
                    if(parameters.mode === "sp02"){
                        runSp02(dataCode);
                    }
                    if(parameters.mode === "temp"){
                        runTemp(dataCode);
                    }
                    if(parameters.mode === "bp"){
                        runBp(dataCode);
                    }
                    if(parameters.mode === "arrhythmia"){
                        runArrhythmia(dataCode);
                    }
                    $(`#checkSelectWard`).val(dataCode).html($(`#wardSelectBoxButton .option-item[data-ward-code=${dataCode}]`).text());
                    $(`#wardSelectBoxButton .label`).html($(`#wardSelectBoxButton .option-item[data-ward-code=${dataCode}]`).text());
                }

                // 경보해제 시간설정 disabled
                $(`.manual-input .input-cont`).addClass('disabled');
                $(`.manual-input .input-cont .input`).attr('disabled', true).focusout();
                $(`.manual-input .btn`).attr('disabled', true);
            });

            // 경보해제 시간설정 버튼 클릭시 설정완료 활성/비활성화
            $(`.manual-input .btn-up, .manual-input .btn-down`).on("click", function(e){
                e.preventDefault();
                ADMIN_ALARM_SETTING_EVENT.setActiveBtn(parameters.mode, content.wardCode);
            })
        }
        const index = function(param) {
            _preDesign();
            setLayout();
            setWardSelectBox();
            setAddEvent(param);
            custom.etc.removeLoading();
        }
        return {
            pre: pre,
            index : index,
        };
    };
}
export { promise }