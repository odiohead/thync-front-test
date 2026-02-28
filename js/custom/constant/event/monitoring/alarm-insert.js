"use strict";
/**
 * @file 모니터링 > alarm-insert 에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > 수동입력 조회페이지에서 사용되는 이벤트관련 정의 파일
 * @author ella
 */

const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
const _language = GBL.CONSTANTS.get(`LANGUAGE`);
export const EVENT = {
    inputBtnOfText : function() {
        $(`.manual-input`).each(function(){
            const getFloatFixed = (value, fixed) => {
                return parseFloat(Math.floor(value * 100) / 100).toFixed(fixed);
            };

            let spinner = $(this),
                input = spinner.find('.input'),
                btnUp = spinner.find('.btn-up'),
                btnDown = spinner.find('.btn-down'),
                min = Number(input.attr('min')),
                max = Number(input.attr('max')),
                newVal = '',
                fixed = 0;

            input.val(input.val().replace(/[^0-9-.]/g,''))

            const addEvent = function(_this){
                if(_this.val() === '-' || _this.val() === "") {
                    _this.val(0)
                }

                let step = _this.attr('step');
                if(step < 1 ){
                    let point = step.indexOf('.');
                    fixed = step.substring(point+1);
                } else {
                    fixed = 0;
                }

                let oldVal = parseFloat(_this.val());
                if(oldVal >= max) {
                    newVal = oldVal;
                } else {
                    newVal = oldVal + Number(step);
                }

                _this.val(getFloatFixed(newVal,fixed));
                _this.trigger('change');
            }
            const minusEvent = function(_this){
                if(_this.val() === '-' || _this.val() === "") {
                    _this.val(0)
                }
                let step = _this.attr('step');
                if(step < 1 ){
                    let point = step.indexOf('.');
                    fixed = step.substring(point+1);
                } else {
                    fixed = 0;
                }

                let oldVal = parseFloat(_this.val());
                if(oldVal <= min) {
                    newVal = oldVal;
                } else {
                    newVal = oldVal - Number(step);
                }
                _this.val(getFloatFixed(newVal,fixed));
                _this.trigger('change');
            }

            spinner.on('keydown', function(e){
                if(e.keyCode === 38){
                    addEvent(input)
                }
                if(e.keyCode === 40){
                    minusEvent(input)
                }
            })

            btnUp.on('click', function(e) {
                e.preventDefault();
                addEvent(input);
            })
            btnDown.on('click', function(e) {
                e.preventDefault();
                minusEvent(input);
            })
        });
    },

    setVitalAlarmInsert : function() {
        CUSTOM.EVENT.HTML.push(".manual-input");
        if($(`.manual-input .input-cont`).hasClass('disabled')){
            // $(`.manual-input .input-cont .input`).attr('disabled', true);
            $(`.manual-input .input-cont .btn`).attr('disabled', true);

            $(`.manual-input .input-cont`).off("mousedown, mouseup").on("mousedown, mouseup", function(e){
                e.preventDefault();

                $(this).removeClass('disabled');
                // $(this).find('.input').attr('disabled', false);
                $(this).find('.input').focus();
                $(this).find('.btn').attr('disabled', false);
                $(this).find('.div').hide();
                if($(this).parents(".type-input-cont").hasClass("nbp-input-cont")){
                    let systolic = Number($(`input[name='systolic']`).val()),
                        diastolic = Number($(`input[name='diastolic']`).val()),
                        pulse = Number($(`input[name='pulse']`).val());
                    if(systolic>0 && diastolic>0 && pulse>0){
                        $(this).parents('.type-input-cont').find('.btn-save').attr('disabled', false).removeClass('disabled');
                    }
                }
                else{
                    if($(this).find('.input').val()>0){
                        $(this).parents('.type-input-cont').find('.btn-save').attr('disabled', false).removeClass('disabled');
                    }
                }
            })
            $(`.manual-input .input-cont`).off("focusout").on( "focusout", function(e){
                if(e.relatedTarget) {
                    return;
                }
                e.preventDefault();

                if($(this).find('.input').val() === "0" || $(this).find('.input').val() === "0.0"){
                    $(this).find('.input').val("");
                }
            });
        }

        $(`.manual-input .input-cont .input`).off('propertychange change input').on('propertychange change input', function(e){
            e.preventDefault();
            $(this).val($(this).val().replace(/[^0-9.-]/g,''));

            if($(this).parents(".type-input-cont").hasClass("nbp-input-cont")){
                let systolic = $(`input[name='systolic']`).val(),
                    diastolic = $(`input[name='diastolic']`).val(),
                    pulse = $(`input[name='pulse']`).val();

                if(systolic>0 && diastolic>0 && pulse>0){
                    $(this).parents('.type-input-cont').find('.btn-save').attr('disabled', false).removeClass('disabled');
                } else{
                    $(this).parents('.type-input-cont').find('.btn-save').attr('disabled', true).addClass('disabled');
                }
            }
            else {
                const $this = $(this);
                const val = $this.val();
                btnSaveActive(val, $this);
            }
        });
        let btnSaveActive = (val, _this) => {
            if(val > "0.0"){
                _this.parents('.type-input-cont').find('.btn-save').attr('disabled', false).removeClass('disabled');
            } else{
                _this.parents('.type-input-cont').find('.btn-save').attr('disabled', true).addClass('disabled');
            }
        }

        CUSTOM.EVENT.HTML.push(".btn-save");
        $(".type-input-cont .btn-save").off("click").on('click', function(e){
            e.preventDefault();
            $(this).parents(".type-input-cont").find('.input-cont').attr('disabled', true).addClass('disabled');
            // $(this).parents(".type-input-cont").find('.input').attr('disabled', true);
            $(this).parents(".type-input-cont").find('.btn').attr('disabled', true);
            $(this).attr('disabled', true).addClass('disabled');
            $(this).parents(".type-input-cont").find('.input-cont .div').show();
            $(`.sort-type-select`).addClass("disabled")

            if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`) != null) {
                if($(this).parents(".type-input-cont").hasClass("temp-input-cont")) {
                    EVENT.setSubmit("temperature");
                }
                if($(this).parents(".type-input-cont").hasClass("sp02-input-cont")) {
                    EVENT.setSubmit("sp02");
                }
                if($(this).parents(".type-input-cont").hasClass("nbp-input-cont")) {
                    EVENT.setSubmit("nbp");
                }
            }
        });

        $(`.sort-type-select .label`).off("click").on("click", function(){
            $(this).parents(".sort-type-select").removeClass("disabled")
        })

        const selectBoxCallback = function(selectItem){
            let dataCode = selectItem.data("code");
            $(`.select-box #bloodPressureType`).val(dataCode);
            let systolic = $(`input[name='systolic']`).val(),
                diastolic = $(`input[name='diastolic']`).val(),
                pulse = $(`input[name='pulse']`).val();

            if(systolic>0 && diastolic>0 && pulse>0){
                $('.nbp-input-cont .btn-save').attr('disabled', false).removeClass('disabled');
            } else {
                $('.nbp-input-cont .btn-save').attr('disabled', true).addClass('disabled');
            }
        }

        // 리드 선택 셀렉트 박스 이벤트에 영향을 주어, class 명을 추가해서 처리함
        // 2023년 7월 7일 - zaid 수정
        SELECT_BOX_EVENT.ON_CLICK(".sort-type-select",".sort-type-option",".sort-type-option-item",".sort-label","selected",selectBoxCallback);

        this.inputBtnOfText();
    },
    setSubmitForTemperature: function(){
        let temperature = $(`input[name='temperature']`).val();
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            value: Number(temperature),
            dateTime : Date.getNow()
        }

        let response = custom.request.api(GBL.API.URL.TEMP.INSERT, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "등록 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            $(`input[name='temperature']`).attr("value", Number(temperature));
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "다시 입력해주세요.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForSp02: function(){
        let sp02 = $(`input[name='sp02']`).val();
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            value: Number(sp02),
            dateTime : Date.getNow()
        }

        let response = custom.request.api(GBL.API.URL.SP02.INSERT, passingParams);
        if(response.result === true) {
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "등록 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            $(`input[name='sp02']`).attr("value", Number(sp02));
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "다시 입력해주세요.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setSubmitForNbp: function(){
        let systolic = $(`input[name='systolic']`).val(),
            diastolic =  $(`input[name='diastolic']`).val(),
            pulse =  $(`input[name='pulse']`).val(),
            _bloodPressureType = $(`#bloodPressureType`).val();

        if(_bloodPressureType === ''){
            _bloodPressureType = 1;
        }

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            bloodPressureType: Number(_bloodPressureType),
            systolic: Number(systolic),
            diastolic: Number(diastolic),
            pulse: Number(pulse),
            dateTime : Date.getNow()
        }
        let response = custom.request.api(GBL.API.URL.ARTERIOTONY.INSERT, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "등록 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            $(`input[name='systolic']`).attr("value", Number(systolic));
            $(`input[name='diastolic']`).attr("value", Number(diastolic));
            $(`input[name='pulse']`).attr("value", Number(pulse));
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "등록에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.ADD1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }

    },
    setSubmit: function(mode=null) {
        if(mode === "temperature") {
            this.setSubmitForTemperature();
        }
        if(mode === "sp02") {
            this.setSubmitForSp02();
        }
        if(mode === "nbp") {
            this.setSubmitForNbp();
        }
    },
    setEditForTemperature: function(items,indexKey){
        let _value = items.find(`.b-temp`).text();

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            value: _value,
            indexId : indexKey,
            dateTime: Date.getNow()
        }
        let response = custom.request.api(GBL.API.URL.TEMP.UPDATE, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "수정 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "수정에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setEditForSp02: function(items,indexKey){
        let _value = items.find(`.b-spo2`).text();
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            indexId : indexKey,
            value: _value,
            dateTime: Date.getNow()
        }
        let response = custom.request.api(GBL.API.URL.SP02.UPDATE, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "수정 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "수정에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setEditForNbp: function(items,indexKey){
        let systolic = $(items).find(`input[name='systolic']`).val(),
            diastolic = $(items).find(`input[name='diastolic']`).val(),
            pulse = $(items).find(`input[name='pulse']`).val(),
            bloodPressureType = $(items).find(`.npb-type`).val();

        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            indexId : indexKey,
            bloodPressureType: Number(bloodPressureType),
            systolic: Number(systolic),
            diastolic: Number(diastolic),
            pulse: Number(pulse),
            dateTime: Date.getNow()
        }
        let response = custom.request.api(GBL.API.URL.ARTERIOTONY.UPDATE, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "수정 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "수정에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.UPDATE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setEdit: function(mode=null, items=null, indexKey=null){
        if(mode === "temperature") {
            this.setEditForTemperature(items,indexKey);
        }
        if(mode === "sp02") {
            this.setEditForSp02(items,indexKey);
        }
        if(mode === "nbp") {
            this.setEditForNbp(items,indexKey);
        }
    },
    setDeleteForTemperature: function(indexKey){
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            indexId : indexKey
        }
        let response = custom.request.api(GBL.API.URL.TEMP.DELETE, passingParams);

        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "삭제 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "삭제에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setDeleteForSp02: function(indexKey){
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            indexId : indexKey
        }
        let response = custom.request.api(GBL.API.URL.SP02.DELETE, passingParams);

        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "삭제 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "삭제에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setDeleteForNbp: function(indexKey){
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            indexId : indexKey
        }
        let response = custom.request.api(GBL.API.URL.ARTERIOTONY.DELETE, passingParams);
        if(response.result === true){
            let passingParameter = {
                time : 3000,
                bg : 'bgBlue',
                // text : "삭제 되었습니다.",
                text: _language.BASE.MESSAGE.SUCCESS.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
        else {
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                // text : "삭제에 실패하였습니다.",
                text: _language.BASE.MESSAGE.FAIL.PROCESS.replace(`{{PROCESS}}`, _language.BASE.WORD.PROCESS.DELETE1)
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        }
    },
    setDelete: function(mode=null, indexKey=null){
        if(mode === "temperature") {
            this.setDeleteForTemperature(indexKey);
        }
        if(mode === "sp02") {
            this.setDeleteForSp02(indexKey);
        }
        if(mode === "nbp") {
            this.setDeleteForNbp(indexKey);
        }
    }
}