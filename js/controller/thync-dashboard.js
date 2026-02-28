"use strict";

const promise = async() => {

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/thync-dashboard.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/thync-dashboard.css${ver_string}`,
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
        /**
         * focus tab 메뉴 script
         */
        CUSTOM.EVENT.HTML.push(".tab-list");
        $(".tab-list").off("click").click(function(e) {
            etc.stopBubbling(e);
            $(".tab-list").removeClass("selected");
            $(this).addClass("selected");
            let location = $(this).attr("data-tab");
            $('.focus-tab-cont').addClass('d-none');
            $(`[data-content="${location}"]`).removeClass('d-none');
        });
        CUSTOM.EVENT.HTML.push(".btn-tab-close");
        $(".btn-tab-close").off("click").click(function(e) {
            etc.stopBubbling(e);
            $(".thync-dashboard-main-cont.focus-on").addClass("focus-off").removeClass("focus-on");
            $(".layout-cont.selected").removeClass("selected");
        });
        CUSTOM.EVENT.HTML.push(".layout-cont");
        $(".layout-cont:not(.no-device):not(.empty)").off("click").click(function(e) {
            etc.stopBubbling(e);
            $(".layout-cont").removeClass("selected");
            $('.focus-this').remove();
            $(this).addClass("selected");
            $(this).append(`<div class="focus-this"><img src="/assets/images/theme/thync/logo-thync-blue.png" alt="thync 로고"><p class="ml-8">Focus Monitor</p></div>`).fadeIn(2000);
            $(".thync-dashboard-main-cont.focus-off").addClass("focus-on").removeClass("focus-off");
        });

        $(".layout-cont").each(function (index , items) {
            if($(items).hasClass('no-device') || $(items).hasClass('standby')){
                $(items).find('.text-cont .text').html('-');
                $(items).find('.txt-cont .text b').html(`-`);
                $(items).find('.resp-sp02-temp-cont .min-max span').html(`-`);
                $(items).find('.hr-cont .min-max span').html(`-`);
            }
        });
        /**
         * standby button click event
         */
        CUSTOM.EVENT.HTML.push(".btn-standby-cont .btn-standby");
        $(".btn-standby-cont .btn-standby").off("click").click(function(e) {
            etc.stopBubbling(e);
            $(this).toggleClass("selected");
        });
    }

    const index = function() {
        // $(".header-detail").html("");
        // etc.setHtmlParsing($(".header-detail"),html.header);

        let passingParam = {
            header : html.header
        }

        $(`#app`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.index, passingParam);

        setAddEvent();
    }
    const sample = function() {
        $(`#app`).html('');
        etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.sample);

        setAddEvent();
    }

    return {
        index: index,
        pre: pre,
        sample:sample,
    };
};

export { promise }