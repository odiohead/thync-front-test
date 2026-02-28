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
                        if(CUSTOM.DESIGN.CUSTOM_YN === 1){
                            obj.css("background" , CUSTOM.DESIGN.SUB_MENU_COLOR);
                        }
                    }
                    else {
                        obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                        if(CUSTOM.DESIGN.CUSTOM_YN === 1){
                            obj.css("background" , "");
                        }
                    }
                }
            );
        },
        // 인허가를 위한 대메뉴 원격협진 링크
        MOVE_REMOTE_CONSULTATION: function() {
            let screenWidth = screen.width;
            let screenHeight = screen.height;
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).REMOTE_CONSULTATION.LINK.TYPE === `POPUP`) {
                const remoteConsult = window.open(`${GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).REMOTE_CONSULTATION.LINK.URL}`, '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            }
            else {
                etc.move(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).REMOTE_CONSULTATION.LINK.URL);
            }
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
                custom.etc.commonDivHide();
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
                if(location !== undefined && location !== "" && (callback === undefined)) {
                    etc.move(location.toString());
                }
                // callback 함수는 반드시 EVENT 에 등록을 한다.
                if(callback !== undefined && callback !== "") {
                    CONST.EVENT[callback]();
                }
            });
            CONST.EVENT.HEADER_SETTING();

            // 메인 로고 이동
            CUSTOM.EVENT.HTML.push(".HeaderLogo");
            $(`.HeaderLogo`).css(`cursor`, `pointer`);
            $('.HeaderLogo').off("click").click(function(e) {
                etc.stopBubbling(e);
                etc.move("/");
            });

            // 대메뉴 이벤트 처리
            CUSTOM.EVENT.HTML.push(".info-member-name-tap");
            $(".info-member-name").off("click").click(function(e) {
                etc.stopBubbling(e);
                etc.move(`/mypage/index?backPage=/${GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER()}/${GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION()}`);
            });


            // 테마 적용 부분 2023.05.03 Teo
            // pre > post 로 이동/ edit by zaid, 2023.08.29
            let params = {
                "requester" : GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            let selectResult = custom.request.api("/Manager/SelectOrganization" , params);
            if(selectResult.result === true){
                CUSTOM.DEVICE_MANAGEMENT = selectResult.organization.deviceManagerType
                CUSTOM.CONNECT_HIS = selectResult.organization.syncHis;
                CUSTOM.DESIGN.CUSTOM_YN = selectResult.organization.themeType;
                CUSTOM.DESIGN.SUB_MENU_COLOR = selectResult.organization.userColor;
                CUSTOM.DESIGN.HEADER_GRADIENT_START = selectResult.organization.userGradient1;
                CUSTOM.DESIGN.HEADER_GRADIENT_END = selectResult.organization.userGradient2;
            }
            if( CUSTOM.DESIGN.CUSTOM_YN === 1){
                $(".header-info-background.header-info").css("background",`linear-gradient(90deg, ${CUSTOM.DESIGN.HEADER_GRADIENT_START} 0%, ${CUSTOM.DESIGN.HEADER_GRADIENT_END} 100%)`);
                $(".header-info .menu-tap.selected").css("background", CUSTOM.DESIGN.SUB_MENU_COLOR);
            }

            // 언어 선택
            CUSTOM.EVENT.HTML.push(".button-language");
            $(".button-language").off("click").click(function(e) {
                etc.stopBubbling(e);
                $(`.language-select-box`).toggle();
            });
            CUSTOM.EVENT.HTML.push(".language-item");
            $(".language-item").off("click").click(function(e) {
                etc.stopBubbling(e);
                custom.etc.changeLanguage($(this).attr(`data-code`));
            });

            // udi 팝업
            CUSTOM.EVENT.HTML.push(".udi-button");
            $('.udi-button').off(`click`).on(`click`, async function(e){
                const header = await import(`/js/module/layout/template/${CONST.DESIGN.THEME}/header.js${ver_string}`);
                etc.stopBubbling(e);

                const _callbackEvent = function (params = null) {
                    CUSTOM.EVENT.HTML.push(`.modal-close-btn`);
                    $(`.modal-close-btn`).off(`click`).on(`click`, function(e){
                        modal.globalClose("udiModal");
                    });

                    CUSTOM.EVENT.HTML.push(`.btn-download`);
                    $(`.btn-download`).off(`click`).on(`click`, function(e){
                        const link = document.createElement("a");
                        link.href = "/manual/thync_manual_rev.2.1_250918.pdf";
                        link.download = "thync_manual_rev.2.1_250918.pdf";
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    });
                }

                let modalObj = null;
                let templateValue = {
                    "id": "udiModal",
                    "modalEventCallback": null
                }
                let passingParams = {}
                modalObj = new modal(templateValue);
                modalObj.open(header.udiModal, templateValue ,[{ name : _callbackEvent , params : []}]);
            });
            //////////////////////////////////////////////////////////////////////////////////////////////////////////
        }


        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    PRE_PROCESS: {
        index: async function(param = null) {
            // 아래 영역에 코드 작성
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
            // // 테마 적용 부분 2023.05.03 Teo
            // let params = {
            //     "requester" : GBL.ACCOUNT.INFO.userCode,
            //     "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            // }
            // let selectResult = custom.request.api("/Manager/SelectOrganization" , params);
            // if(selectResult.result === true){
            //     CUSTOM.DEVICE_MANAGEMENT = selectResult.organization.deviceManagerType
            //     CUSTOM.CONNECT_HIS = selectResult.organization.syncHis;
            //     CUSTOM.DESIGN.CUSTOM_YN = selectResult.organization.themeType;
            //     CUSTOM.DESIGN.SUB_MENU_COLOR = selectResult.organization.userColor;
            //     CUSTOM.DESIGN.HEADER_GRADIENT_START = selectResult.organization.userGradient1;
            //     CUSTOM.DESIGN.HEADER_GRADIENT_END = selectResult.organization.userGradient2;
            // }
            // console.log("CUSTOM.DESIGN.CUSTOM_YN:::", CUSTOM.DESIGN.CUSTOM_YN);
            // console.log("CUSTOM.DESIGN.HEADER_GRADIENT_START:::", CUSTOM.DESIGN.HEADER_GRADIENT_START);
            // console.log("CUSTOM.DESIGN.HEADER_GRADIENT_END:::", CUSTOM.DESIGN.HEADER_GRADIENT_END);
            // if( CUSTOM.DESIGN.CUSTOM_YN === 1){
            //     $(".header-info-background.header-info").css("background",`linear-gradient(90deg, ${CUSTOM.DESIGN.HEADER_GRADIENT_START} 0%, ${CUSTOM.DESIGN.HEADER_GRADIENT_END} 100%)`);
            // }

            // 헤더에 레벨 세팅
            const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
            GBL.CONSTANTS.set(`CONSTANTS`, USER_CONST.LEVEL, true);
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        }
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();