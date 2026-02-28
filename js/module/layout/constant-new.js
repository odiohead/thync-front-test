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
        // if(GBL.ACCOUNT.INFO.organizationCode === "SEERS" || location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1) {
        //     CONST.DESIGN.THEME = "thync";
        // }
        // CONST.DESIGN.HEADER_MONITORING = "#header_view";
        // CONST.DESIGN.HEADER_SEARCH = ".search_patient";
        CONST.DESIGN.HEADER_BUTTON = ".header-info-menu .menu-tap";
        CONST.DESIGN.HEADER_BUTTON_SELECTOR = "selected";
        // CONST.DESIGN.SEARCH_HTML = `
        //         <div class='wrap_inner'>
        //            {{#each searchParamsList.measurementInfoSimpleList}}
        //             <p data-measurement-code = '{{measurementCode}}' class = 'btn_search_list'>
        //                 <span>{{name}}</span>
        //                 (<span>{{age}}</span>.<span>{{gender}}</span>).
        //                 <span>{{patientCode}}</span>.
        //                 <span>{{ward}}</span>.
        //                 <span>{{sickRoom}}</span>호실.
        //                 <span>{{sickBed}}</span>병상
        //             </p>
        //            {{/each}}
        //         </div>
        // `;
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    EVENT : {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        HEADER_SETTING : function(domSelector = `.menu-tap`, mode = `header`) {
            CUSTOM.EVENT.HTML.push(domSelector);
            $(domSelector).off("click").click(function(e) {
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
            if (mode === `header`) {
                CONST.EVENT.HEADER_BUTTON_SETTING(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true));
            }
        },
        /**
         * 헤더 대메뉴의 선택여부 표시
         * @param {string} controller 현재 controller 이름
         * @description 헤더 대메뉴의 선택여부 표시
         * @returns {void}
         */
        HEADER_BUTTON_SETTING : function(controller){
            $(`${CONST.DESIGN.HEADER_BUTTON}`).each(
                function (index, item) {
                    let obj = $(item);
                    obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    let dataInfo = JSON.parse(obj.attr(`data-info`));
                    if (dataInfo.datas.indexOf(controller) !== -1){
                        obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR).addClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    }
                    else {
                        obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    }
                }
            );
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    POST_PROCESS: {

        index: function(param = null) {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // 전체 페이지 영역을 클릭하면 닫혀야(안보여야) 하는 div 를 모두 닫는다.
            CUSTOM.EVENT.HTML.push("#wrap");
            $('#wrap').off("click").click(function(e) {
                // etc.stopBubbling(e);
                etc.commonDivHide();
            });

            // 로그아웃 이벤트
            CUSTOM.EVENT.HTML.push(".logout-button");
            $('.logout-button').off("click").click(function(e) {
                etc.stopBubbling(e);
                etc.move("/logout");
            });

            // 대메뉴 이벤트 처리
            CUSTOM.EVENT.HTML.push(".menu-tap");
            $(".menu-tap").off("click").click(function(e) {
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
            CONST.EVENT.HEADER_SETTING();
            //////////////////////////////////////////////////////////////////////////////////////////////////////////
        }


        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();