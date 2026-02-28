"use strict";

const promise = async() => {
    const html_sample = await import(`/template/${GBL.DESIGN.THEME}/content/sample_common.js${ver_string}`);
    const ignoreAuthAction = [];
    const setAddEvent = function(content ="index") {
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
        $(".bar-chart-value").css(`width`, `${Number.percent(100,70)}%`);

        CUSTOM.EVENT.HTML.push(".toggle-list");
        $('.toggle-list .toggle-button').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).parent().toggleClass("selected");
            $(this).siblings(".option-list").toggle();
        });
        CUSTOM.EVENT.HTML.push(`.toggle-list .list`);
        if($(`.toggle-list .list`).hasClass('default-non')){
            $(`.toggle-list .list.default-non .alarm-cont .span`).removeClass(`warning`);
            $(`.toggle-list .list.default-non .alarm-cont .span .fw-700`).html(`-`);
        }
        if($(`.toggle-list .list`).hasClass('disabled')){
            $(`.toggle-list .list.disabled .patient-info-cont .info-name`).html(`+ 신규환자 등록`);
        }
        if(content === "index"){


        }
        else if(content === "list") {


        }
        CUSTOM.EVENT.HTML.push("#toast1");
        $('#toast1').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                heading : "시스템 경고",
                text : "작업중 오류가 발생하였습니다.",
                icon : "error",
                loader:false

            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
        CUSTOM.EVENT.HTML.push("#toast2");
        $('#toast2').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                heading : "시스템 알림",
                icon : "info",
                text : "토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트",
                loader:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
        CUSTOM.EVENT.HTML.push("#toast3");
        $('#toast3').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                heading : "시스템 알림",
                icon : "success",
                backgroundColor : "red",
                text : "토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트",
                loader:false,
                hideAfter:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
        CUSTOM.EVENT.HTML.push("#toast4");
        $('#toast4').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                icon:"warning",
                heading : "시스템 알림",
                backgroundColor : "red",
                text : "토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트",
                loader:false,
                hideAfter:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
        CUSTOM.EVENT.HTML.push("#toast5");
        $('#toast5').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                bg : 'bgRed',
                text : "토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트",
                loader:false,
                hideAfter:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
        CUSTOM.EVENT.HTML.push("#toast6");
        $('#toast6').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let passingParameter = {
                time : 3000,
                bg : "bgBlue",
                text : "토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트 토스트 메세지 테스트",
                loader:false,
                hideAfter:false,
            }
            Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
        });
    }
    const index = function() {
        $("#wrap_content").html("");
        etc.setHtmlParsing($("#wrap_content"),html_sample.index);
        setAddEvent();
    }
    return {
        index: index,
    };
};

export { promise }