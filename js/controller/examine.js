"use strict";

const promise = async() => {

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/examine.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/examine.css${ver_string}`,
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
        CUSTOM.EVENT.HTML.push(".btn-alarm-setting");
        $('.alarm-setting .btn-alarm-setting').off("click").on('click', function(e){
            etc.move("/alarm-setting/index");
        });

        CUSTOM.EVENT.HTML.push(".btn-back");
        $('.btn-back').off("click").on('click', function(e){
            etc.move("/thync-monitoring/index");
        });

        let scaleValues = [6,12,18,24,48];
        let scaleRange = document.getElementById('scale-range');
        let scaleRangeOutput = document.getElementById('scale-range-output');
        // scaleRange.oninput = function(){
        //     scaleRangeOutput.innerHTML = scaleValues[this.value] + 'h';
        // };
        // scaleRange.oninput(undefined);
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

    return {
        index: index,
        pre: pre
    };
};

export { promise }