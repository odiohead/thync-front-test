`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */


/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {
    // const unit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/alarm-setting.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_ALARM_SETTING': LANGUAGE}, true);
    const {EVENT: ALARM_SETTING_EVENT} = await import(`/js/custom/constant/event/monitoring/alarm-setting.js${ver_string}${String.generateRandom(6)}`);

    // 하위 액션 처리내용이 많아서 파일 분리()
    // hr
    let _t;
    _t = await import(`/js/controller/monitoring/alarm-setting/hr.js${ver_string}`);
    let subControllerForHr = await _t.promise();
    // resp
    _t = await import(`/js/controller/monitoring/alarm-setting/resp.js${ver_string}`);
    let subControllerForResp = await _t.promise();
    // sp02
    _t = await import(`/js/controller/monitoring/alarm-setting/sp02.js${ver_string}`);
    let subControllerForSp02 = await _t.promise();
    // temp
    _t = await import(`/js/controller/monitoring/alarm-setting/temp.js${ver_string}`);
    let subControllerForTemp = await _t.promise();
    // bp
    _t = await import(`/js/controller/monitoring/alarm-setting/bp.js${ver_string}`);
    let subControllerForBp = await _t.promise();
    // arrhythmia
    _t = await import(`/js/controller/monitoring/alarm-setting/arrhythmia.js${ver_string}`);
    let subControllerForArrhythmia = await _t.promise();
    // st
    _t = await import(`/js/controller/monitoring/alarm-setting/st.js${ver_string}`);
    let subControllerForSt = await _t.promise();

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/alarm-setting.js${ver_string}`);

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
    const setReady = () => {
        $(`[data-info=${parameters.mode}]`).addClass("on");
        $(`#setting-cont`).html("");
    }

    const setLayout = () => {
        $(`#setting-cont`).html(``);
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {});
    }

    const inputBtnOfText = () => {
        let defaultValue = $(`#checkAlarmTimeValue`).val();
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
            if(newVal < 1) return
            spinner.find('#checkAlarmTimeValue').val(newVal);
            spinner.find('#checkAlarmTimeValue').trigger('change');
            spinner.find(`.input`).val(newVal);
        })

        // 시간 수동 입력시 hidden 값 변경
        $(`.manual-input .input-cont .input`).on('propertychange change keyup paste', function(){
            $(`#checkAlarmTimeValue`).val($(this).val());
        });

        // 경보해제 시간 설정 disabled/abled
        CUSTOM.EVENT.HTML.push(".manual-input");
        if($(`.manual-input .input-cont`).hasClass('disabled')){
            $(`.manual-input .input-cont .input`).attr('disabled', true);
            $(`.manual-input .input-cont .btn`).attr('disabled', true);
            $(`.manual-input .input-cont`).off("mousedown").on("mousedown", function(e){
                e.preventDefault();
                $(this).removeClass('disabled');
                $(this).find('.input').attr('disabled', false);
                $(this).find('.input').focus();
                $(this).find('.btn').attr('disabled', false);
            })
            $(`.manual-input .input-cont`).on( "focusout", function(e){
                e.preventDefault();
                if($(`#checkAlarmTimeValue`).val() === defaultValue){
                    $(this).addClass('disabled');
                    $(this).find('.input').attr('disabled', true);
                    $(this).find('.btn').attr('disabled', true);
                }
            });
        }
    }

    const setAddEvent = function(content = null) {
        let checkSearch = document.location.search;
        let parameters = String.getUrlParam(checkSearch);
        setReady();
        if(parameters.mode){
            $(`[data-info="${parameters.mode}"]`).addClass("on");

            if(parameters.mode === "hr"){
                runHr();
            }
            if(parameters.mode === "resp"){
                runResp();
            }
            if(parameters.mode === "sp02"){
                runSp02();
            }
            if(parameters.mode === "temp"){
                runTemp();
            }
            if(parameters.mode === "bp"){
                runBp();
            }
            if(parameters.mode === "arrhythmia"){
                runArrhythmia();
            }
            if(parameters.mode === "st"){
                runSt();
            }
        }
        inputBtnOfText(parameters.mode);

        // 탭 클릭시 url 이동
        CUSTOM.EVENT.HTML.push(".snb-list");
        $('.snb-list').off("click").on('click', function(){
            let info = $(this).data("info");
            etc.move(`/monitoring/alarm-setting?mode=${info}&measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementCode}`);
        })

        // 경보시간 페이지 로딩 후 바로 보여주는 용도
        $(`.manual-input .input`).val($(`#checkAlarmTimeValue`).val());

        // 취소 버튼 클릭
        CUSTOM.EVENT.HTML.push(".btn-cancel");
        $(`.btn-cancel`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            ALARM_SETTING_EVENT.setCancel();
        });

        // 설정완료 버튼 클릭
        CUSTOM.EVENT.HTML.push("btn-ok");
        $(`.btn-ok`).off("click").on('click', function(e){
            e.preventDefault();
            if(parameters.mode){
                if(parameters.mode === "hr"){
                    ALARM_SETTING_EVENT.setSubmit("hr");
                    setReady();
                    runHr();
                }
                if(parameters.mode === "resp"){
                    ALARM_SETTING_EVENT.setSubmit("resp");
                    setReady();
                    runResp();
                }
                if(parameters.mode === "sp02"){
                    ALARM_SETTING_EVENT.setSubmit("sp02");
                    setReady();
                    runSp02();
                }
                if(parameters.mode === "temp"){
                    ALARM_SETTING_EVENT.setSubmit("temp");
                    setReady();
                    runTemp();
                }
                if(parameters.mode === "bp"){
                    ALARM_SETTING_EVENT.setSubmit("bp");
                    setReady();
                    runBp();
                }
                if(parameters.mode === "arrhythmia"){
                    ALARM_SETTING_EVENT.setSubmit("arrhythmia");
                    setReady();
                    runArrhythmia();
                }
                if(parameters.mode === "st"){
                    ALARM_SETTING_EVENT.setSubmit("st");
                    setReady();
                    runSt();
                }
            }

            // 경보해제 시간설정 disabled
            $(`.manual-input .input-cont`).addClass('disabled');
            $(`.manual-input .input-cont .input`).attr('disabled', true).focusout();
            $(`.manual-input .btn`).attr('disabled', true);
        });

        // 관리자설정 경보해제 설정 체크 해제시 '경보해제 시간설정' disabled 처리
        if($(`#checkAlarmTimeAlarm`).val() === "1"){
            $(`.manual-input .input-cont`).on('click', function() {
                $(this).removeClass('disabled');
                $(this).attr('disabled', false);
                $(this).find('.input').focus();
                $(this).find('.btn').attr('disabled', false);
            });
            $(`.manual-input .input-cont .div`).off("click").on("click", function(e){
                $(this).hide().prev("input[disabled]").prop("disabled", false).focus();
            });
        }

        // 경보해제 시간설정 버튼 클릭시 설정완료 활성/비활성화
        $(`.manual-input .btn-up, .manual-input .btn-down`).on("click", function(e){
            e.preventDefault();
            ALARM_SETTING_EVENT.setActiveBtn(parameters.mode);
        })
    }

    const index = function() {
        custom.etc.removeLoading();
        setLayout();
        setAddEvent();
    }

    return {
        'index': index,
    };
};

export { promise }