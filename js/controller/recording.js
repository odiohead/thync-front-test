"use strict";

const promise = async() => {

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/recording.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/recording.css${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }

    const setAddEvent = function(contentName = null, response = null) {
        CUSTOM.EVENT.HTML.push(".alarm-caption");
        $('.alarm-caption').off("click").on('click', function(e){
            e.preventDefault();
            etc.move("/recording/detail");
        });
        CUSTOM.EVENT.HTML.push(".btn-go-back");
        $('.btn-go-back').off("click").on('click', function(e){
            etc.move("/recording/index");
        });
        CUSTOM.EVENT.HTML.push(".btn-alarm-setting");
        $('.alarm-setting .btn-alarm-setting').off("click").on('click', function(e){
            etc.move("/alarm-setting/index");
        });

        if($('.search-date-cont').hasClass('disabled')){
            $(`.search-date-cont .calendar_btn`).attr('disabled', true)
            $(`.search-date-cont .searchDateInput`).attr('disabled', true)
            $('.search-date-cont').parent().find('.btn-date-inquiry').attr('disabled', true)
        } else {
            $(`.search-date-cont .calendar_btn`).attr('disabled', false)
            $(`.search-date-cont .searchDateInput`).attr('disabled', false)
            $('.search-date-cont').parent().find('.btn-date-inquiry').attr('disabled', false)
        }

        CUSTOM.EVENT.HTML.push(".select-alarm-cont .checkbox-box");
        $('.select-alarm-cont .checkbox-box').on('click', function(){
            if($(this).find("#chk-alarm-all").is(":checked")) {
                $(this).parents(`.select-alarm-cont`).find(`.select-alarm-handling-cont`).addClass('selected');
            } else {
                $(this).parents(`.select-alarm-cont`).find(`.select-alarm-handling-cont`).removeClass('selected');
            }
        })

        CUSTOM.EVENT.HTML.push(".select-period-cont .radio-box");
        $('input[name="radio-period"]').change(function(){
            if($("input[name='radio-period']:checked").val() == '조회기간 선택'){
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).removeClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.btn-date-inquiry`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.select-box`).addClass('disabled');
            }
            else if($("input[name='radio-period']:checked").val() == '조회기간'){
                $(this).parents(`.select-period-cont`).find(`.select-box`).removeClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).addClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', true);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', true);
                $(this).parents(`.select-period-cont`).find(`.btn-date-inquiry`).attr('disabled', true);
            }
        })

        CUSTOM.EVENT.HTML.push(".toggle-list");
        $('.toggle-list .toggle-button').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass("selected");
            $(this).parent().toggleClass("selected");
            $(this).parent().siblings(".option-list").stop().slideToggle();
        });

        CUSTOM.EVENT.HTML.push(".btn-include-report");
        $('.recording-list-detail .btn-include-report').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass("selected");
        });

        CUSTOM.EVENT.HTML.push(".recording-alarm-cont .slider-box");
        $('.slider-box input[type="checkbox"]').on('click', function(){
            $(this).parents(`.top-cont`).siblings().stop().slideToggle();
        })
    }

    const leftMenuCheck = function (action = "index") {
        let nowController = url.getNowController();
        let nowAction = url.getNowAction();
        $(".gnb_list").each(function (index , items) {
            $(items).removeClass("on");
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
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`), html.index, passingParam);

        leftMenuCheck();
        setAddEvent();
    }

    const detail = function() {
        let passingParam = {
            leftMenu : html.leftMenu
        }
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"),html.header);

        $(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`), html.detail ,passingParam);
        setAddEvent("detail");
    }

    return {
        index: index,
        detail: detail,
        pre: pre,
    };
};

export { promise }