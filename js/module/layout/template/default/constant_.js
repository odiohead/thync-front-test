"use strict";
export const CONST = {
    VERSION: "0.1.0",
    DESIGN: {
        THEME: "default",
        VIEW_COLUMN: {
            COPYRIGHT: true,
            VERSION: true
        },
        DIV_NAME: GBL.DESIGN.MAIN_DIV_NAME
    },


    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // 사이트별 모듈에서 상이하게 처리해야 할 부분은 init 에 추가를 하던가? 아니면 새로운 함수를 추가하여 활용한다.
    // INIT : config 값 변경시 사용
    // POST_PROCESS: 해당 모듈의 액션 처리 후 진행해야 할 부분이 있다면 추가
    // 예시 - init)
    // // 버전은 기본 버전 뒤에 .0부터 올린다.
    // CONST.VERSION = `${CONST.VERSION}.0`;
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    INIT: function() {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // 버전은 기본 버전 뒤에 .0부터 올린다.
        CONST.VERSION = `${CONST.VERSION}.0`;
        CONST.DESIGN.THEME = GBL.DESIGN.THEME;

        CONST.DESIGN.HEADER_BUTTON = ".cm-header .cm-top-menu-ul .menu-list";
        CONST.DESIGN.HEADER_BUTTON_SELECTOR = "selected";
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    POST_PROCESS: {
        index: function(param = null) {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            const responsive = function(){
                if(1024 >= $(window).width() && 768 < $(window).width()){
                    $(`#app`).removeClass("pc mobile mobile-small").addClass("tablet");
                }
                else if(768 >= $(window).width() && 488 < $(window).width()) {
                    $(`#app`).removeClass("tablet pc mobile-small").addClass("mobile");
                }
                else if(488 >= $(window).width()){
                    $(`#app`).removeClass("tablet pc mobile").addClass("mobile-small");
                }
                else{
                    $(`#app`).removeClass("tablet mobile mobile-small").addClass("pc")
                }
            }

            const setCookie = function(name, val, exp){
                let date = new Date();

                // 만료 시간 구하기(exp를 ms단위로 변경)
                date.setTime(date.getTime() + exp * 24 * 60 * 60 * 1000);

                // 실제로 쿠키 작성하기
                document.cookie = name + "=" + val + ";expires=" + date.toUTCString() + ";";
            }
            const getCookie = function(name){
                let value = document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
                return value ? value[2] : null;
            }

            CUSTOM.EVENT.HTML.push("#burger-btn");
            $("#burger-btn").off("click").on("click", function(){
                if($(this).hasClass('on')){
                    $(this).removeClass('on');
                    $(`.cm-top-menu`).removeClass("on");
                    $("#wrap").removeAttr("style");
                    $(".cm-header-logo-link").removeAttr("style");
                }
                else{
                    $(this).addClass('on');
                    $(`.cm-top-menu`).addClass("on");
                    $("#wrap").css({"height":"100vh", "overflow":"hidden"});
                    $(".cm-header-logo-link").css({"z-index":"10"});
                }
            });
            responsive();

            // 대메뉴 이벤트 처리
            CUSTOM.EVENT.HTML.push(".cm-header .cm-top-menu-ul .menu-list");
            $(".cm-header .cm-top-menu-ul .menu-list").off("click").click(function(e) {
                etc.stopBubbling(e);
                $("#burger-btn.on").removeClass("on")
                $(".cm-top-menu.on").removeClass("on")
                let location = $(this).attr("data-location");
                let callback = $(this).attr("data-callback");
                $("#wrap").removeAttr("style");
                if(location !== undefined && location !== "") {
                    etc.move(location.toString());
                }
            });

            // 로고 클릭 이벤트 처리
            CUSTOM.EVENT.HTML.push(".cm-header .cm-header-logo-link");
            $(".cm-header .cm-header-logo-link, .cm-header .cm-header-m-nav-link").off("click").click(function(e) {
                etc.stopBubbling(e);
                $("#burger-btn.on").removeClass("on")
                $(".cm-top-menu.on").removeClass("on")
                let location = $(this).attr("data-location");
                let callback = $(this).attr("data-callback");
                $("#wrap").removeAttr("style");
                if(location !== undefined && location !== "") {
                    etc.move(location.toString());
                }
            });

            $(".cm-header .cm-top-menu-ul .menu-list").each(function(index, item) {
                let objInfoDatas = JSON.parse($(item).attr("data-info"));
                if(objInfoDatas.datas.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    $(item).removeClass('selected').addClass('selected');
                }
                else {
                    $(item).removeClass('selected');
                }
            });

            CUSTOM.EVENT.HTML.push(".cm-btn-top");
            $(document).scroll( function() {
                if($( this ).scrollTop() > 50 ) {
                    $(".cm-btn-top").animate({
                        opacity: 1
                    }, 10);
                }else{
                    $(".cm-btn-top").animate({
                        opacity: 0
                    }, 10);
                }
            });
            $(".cm-btn-top").off("click").on("click", function () {
                $("html").animate({
                    scrollTop: "0"
                }, 680);
            });

            CUSTOM.EVENT.HTML.push(".btn-cookie-agree");
            $(".btn-cookie-agree").off("click").on("click", function(){
                setCookie('_cookie_agree', 'Y', '365');
                $('.cookie-popup').removeClass('on');
                location.reload();
            })

            if(getCookie("_cookie_agree") === "Y"){
                $(".cookie-popup").removeClass("on")
            }

            $(window).resize(function(){
                responsive();
            })
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        }

        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();