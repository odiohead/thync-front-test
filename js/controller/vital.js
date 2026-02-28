"use strict";

const promise = async() => {

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/vital.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
                _dataInit();
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/vital.css${ver_string}`,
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
     * 해당 메뉴에서 사용되는 전역변수 설정 함수
     * @description 해당 메뉴에서 사용되는 전역변수 설정 함수를 설정한다.
     *              설정된 변수는 메뉴의 이동시에 모두 초기화 된다.
     * @returns {void}
     */
    const _dataInit = function() {
        let nbpVitalInfo = {
            'view': `NBP`, // NBP/NIBP/NABP
        }
        if (GBL.CONSTANTS.has(`VITAL.nbpVitalInfo`) === false) {
            GBL.CONSTANTS.set(`VITAL.nbpVitalInfo`, nbpVitalInfo, true);
        }
    }

    const setAddEvent = function(contentName = null, response = null) {
        CUSTOM.EVENT.HTML.push(".alarm-setting");
        $(`.alarm-setting .btn-alarm-toggle`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass("off");
        });
        CUSTOM.EVENT.HTML.push(".btn-alarm-toggle");
        if($(`.alarm-setting .btn-alarm-toggle`).hasClass('none')){
            $(`.alarm-setting .btn-alarm-toggle .txt`).html(`0`);
        }
        CUSTOM.EVENT.HTML.push(".vital-toolBar");
        if($(`.vital-toolBar`).hasClass('default')){
            $(`.vital-toolBar .alarm-cont .alarm-text`).html(`Stand by`);
            $(`.vital-toolBar .time-status .btn`).addClass(`d-none`);
            $(`.vital-toolBar .recording-cont .btn`).attr('disabled', true);
        }
        if($(`.vital-toolBar`).hasClass('no-device')){
            $(`.vital-toolBar .alarm-cont .alarm-text`).html(`웨어러블 장치 없음`);
            $(`.time-status`).addClass(`d-none`);
            $(`.vital-toolBar .scale-cont .btn`).attr('disabled', true);
            $(`.vital-toolBar .recording-cont .btn`).attr('disabled', true);
            $(`.vitals-cont`).addClass('no-device');
            $(`.font-family-bebas`).html(`-`);
        }
        CUSTOM.EVENT.HTML.push(".vital-detail .btn-alarm");
        $(`.vital-detail .btn-alarm`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass("off");
        });
        CUSTOM.EVENT.HTML.push(".manual-input");
        if($(`.manual-input .input-cont`).hasClass('disabled')){
            $(`.manual-input .input-cont .input`).attr('disabled', true);
            $(`.manual-input .input-cont .btn`).attr('disabled', true);
            $(`.manual-input .input-cont`).off("click").on('click', function(e){
                $(this).removeClass('disabled');
                $(this).find('.input').attr('disabled', false);
                $(this).find('.input').focus();
                $(this).find('.btn').attr('disabled', false);
            });
        }
        $(`.manual-input .input-cont`).on('blur', function(){
            $(this).addClass('disabled');
            $(this).find('.input').attr('disabled', true);
            $(this).find('.btn').attr('disabled', true);
            $(this).parents('.manual-input').find('.btn-save').attr('disabled', true).addClass('disabled');
        })
        $(`.manual-input .input-cont .input`).on('propertychange change keyup paste input', function(){
            const val = $(this).val();
            if(val.length > 0 ){
                $(this).parents('.manual-input').find('.btn-save').attr('disabled', false).removeClass('disabled');
            } else {
                $(this).parents('.manual-input').find('.btn-save').attr('disabled', true).addClass('disabled');
            }
        });

        CUSTOM.EVENT.HTML.push(".select-box");
        $('.select-box').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass("selected");
            $(this).children(".option-list").css("top",-3);
            $(this).children(".option-list").width($(this).width());
            $(this).children(".option-list").toggle();
        });
        CUSTOM.EVENT.HTML.push(".option-item");
        $('.option-item').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).parent().parent(".select-box").removeClass("selected");
            $(this).parent(".option-list").toggle();
        });

        const getFloatFixed = (value, fixed) => {
        	return parseFloat(Math.round(value * 100) / 100).toFixed(fixed);
        };
        $(`.manual-input`).each(function(){
            let spinner = $(this),
                input = spinner.find('input[type="number"]'),
                btnUp = spinner.find('.btn-up'),
                btnDown = spinner.find('.btn-down'),
                min = input.attr('min'),
                max = input.attr('max'),
                newVal = '',
                fixed = 0

            btnUp.on('click', function() {
                let step = $(this).parents('.manual-input').find('input[type="number"]').attr('step');
                if(step < 1 ){
                    let point = step.indexOf('.');
                    fixed = step.substring(point+1);
                } else {
                    fixed = 0;
                }

                let oldVal = Number(parseFloat(input.val()).toFixed(fixed));
                if(oldVal >= max) {
                    newVal = oldVal;
                } else {
                    newVal = oldVal + Number(step);
                }
                spinner.find('.input').val(getFloatFixed(newVal,fixed));
                spinner.find('.input').trigger('change');
            })
            btnDown.on('click', function() {
                let step = $(this).parents('.manual-input').find('input[type="number"]').attr('step');
                if(step < 1 ){
                    let point = step.indexOf('.');
                    fixed = step.substring(point+1);
                } else {
                    fixed = 0;
                }

                let oldVal = parseFloat(input.val());
                if(oldVal <= min) {
                    newVal = oldVal;
                } else {
                    newVal = oldVal - Number(step);
                }
                spinner.find('input').val(getFloatFixed(newVal,fixed));
                spinner.find('input').trigger('change');
            })
        })


        CUSTOM.EVENT.HTML.push(".btn-back");
        $('.btn-back').off("click").on('click', function(e){
            etc.move("/thync-monitoring/index");
        });
        CUSTOM.EVENT.HTML.push(".btn-manual-lookup");
        $('.btn-manual-lookup').off("click").on('click', function(e){
            etc.move("/vital/list");
        });
        CUSTOM.EVENT.HTML.push(".btn-go-back");
        $('.btn-go-back').off("click").on('click', function(e){
            etc.move("/vital/index");
        });
        CUSTOM.EVENT.HTML.push(".btn-alarm-setting");
        $('.alarm-setting .btn-alarm-setting').off("click").on('click', function(e){
            etc.move("/alarm-setting/index");
        });

        CUSTOM.EVENT.HTML.push(".search-date-cont");
        if($('.search-date-cont').hasClass('disabled')){
            $(`.search-date-cont .calendar_btn`).attr('disabled', true)
            $(`.search-date-cont .searchDateInput`).attr('disabled', true)
            $('.search-date-cont').parent().find('.btn-date-inquiry').attr('disabled', true)
        } else {
            $(`.search-date-cont .calendar_btn`).attr('disabled', false)
            $(`.search-date-cont .searchDateInput`).attr('disabled', false)
            $('.search-date-cont').parent().find('.btn-date-inquiry').attr('disabled', false)
        }
        CUSTOM.EVENT.HTML.push(".select-period-cont .checkbox-box");
        $('.select-period-cont .checkbox-box').on('click', function(){
            if($(this).find("#chk-period").is(":checked")) {
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).removeClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.btn-date-inquiry`).attr('disabled', false);
            } else {
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).addClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', true);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', true);
                $(this).parents(`.select-period-cont`).find(`.btn-date-inquiry`).attr('disabled', true);
            }
        });



        /* 수동 입력 조회 > 수정 버튼 클릭 */
        CUSTOM.EVENT.HTML.push(".list-detail");
        $(".list-detail").each(function (index , item) {
            let btnEdit = `.btn-edit`;
            let btnComplete = `.btn-complete`;
            let setValues = $(item).find('.manual-input .p .b');
            let inputs = $(item).find(".input");
            let setNbpValue = $(item).find('.sort-vital .b'),
                selectBox = $(item).find('.select-box'),
                optionList = selectBox.find('.option-list'),
                optionItem = optionList.find('.option-item'),
                labelText = selectBox.find('.label');
            let selectBoxCallback = function(selectedItem =  null) {
                let nbpVitalInfo = GBL.CONSTANTS.get(`VITAL.nbpVitalInfo`);
                nbpVitalInfo.view = selectedItem.attr(`data-code`);
                GBL.CONSTANTS.set(`VITAL.nbpVitalInfo`, nbpVitalInfo, true);
                setNbpValue.html(nbpVitalInfo.view);
            }

            btnClickToggleList(item, btnEdit, btnComplete);
            btnClickToggleList(item, btnComplete, btnEdit);
            inputs.on("change keyup input", function(){
                inputs.each(function(i){
                    setValues[i].innerHTML = inputs[i].value;
                })
            })

            SELECT_BOX_EVENT.CUSTOM_ON_CLICK(selectBox[0], optionList, optionItem, labelText, `selected`, selectBoxCallback);

            $(item).find(".btn-delete").off("click").on("click", function(){
                $(item).remove();
            })

        });

    }
    let btnClickToggleList = function(items, item, toggleItem){
        $(items).find(item).off("click").on('click', function(e){
            $(this).toggleClass("d-none");
            $(items).toggleClass("selected");
            $(this).siblings(toggleItem).toggleClass("d-none");
            $(items).find('.manual-input .p').toggleClass('d-none');
            $(items).find('.manual-input > .input-cont').toggleClass('d-none');
            if($(items).hasClass('nbp-cont')){
                $(items).find('.manual-input .txt').toggleClass('d-none');
                $(items).find('.select-box').toggleClass('d-none');
                $(items).find('.sort-vital > .b').toggleClass('d-none');
            }
        })
    }

    const leftMenuCheck = function (action = "index") {
        let nowController = url.getNowController();
        let nowAction = url.getNowAction();
        $(".gnb_list").each(function (index , items) {
            // console.log($(items).data("info"));
            $(items).removeClass("on");
            // console.log($(items).data("info").indexOf(nowController))
            if($(items).data("info").indexOf(nowAction) != -1 || $(items).data("info").indexOf(nowController) != -1){
                $(items).addClass("on");
            }
        });
        // 좌측메뉴 이벤트 처리
        CUSTOM.EVENT.HTML.push(".gnb_list");
        $(".gnb_list").off("click").click(function(e) {
            etc.stopBubbling(e);
            let location = $(this).attr("data-location");
            let callback = $(this).attr("data-callback");
            if(location !== undefined && location !== "") {
                etc.move(location.toString());
            }
            // callback 함수는 반드시 EVENT 에 등록을 한다.
            if(callback !== undefined && callback !== "") {
                CONST.EVENT[callback]();
            }
        });
    }

    const index = function() {
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"),html.header);

        let passingParam = {
            leftMenu : html.leftMenu
        }
        $(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`), html.index ,passingParam);

        leftMenuCheck();
        setAddEvent();
    }

    const list = function() {
        let passingParam = {
            leftMenu : html.leftMenu
        }
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"),html.header);

        $(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`), html.manual_list ,passingParam);

        leftMenuCheck();
        setAddEvent("list");
    }

    return {
        index: index,
        list: list,
        pre: pre
    };
};

export { promise }