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
        CONST.DESIGN.HEADER_MONITORING = "#header_view";
        CONST.DESIGN.HEADER_SEARCH = ".search_patient";
        CONST.DESIGN.HEADER_BUTTON = ".patient_view > button";
        CONST.DESIGN.HEADER_BUTTON_SELECTOR = "on";
        CONST.DESIGN.SEARCH_HTML = `
                <div class='wrap_inner'>
                   {{#each searchParamsList.measurementInfoSimpleList}}
                    <p data-measurement-code = '{{measurementCode}}' class = 'btn_search_list'>
                        <span>{{name}}</span>
                        (<span>{{age}}</span>.<span>{{gender}}</span>).
                        <span>{{patientCode}}</span>.
                        <span>{{ward}}</span>.
                        <span>{{sickRoom}}</span>호실.
                        <span>{{sickBed}}</span>병상
                    </p>
                   {{/each}}
                </div>
        `;
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    EVENT : {
        HEADER_SETTING : function() {
            let getUrl = window.location.href.split("/");
            let getController = getUrl[3];
            let selector = $(CONST.DESIGN.HEADER_MONITORING);
            let searchResult =  $(CONST.DESIGN.HEADER_SEARCH);
            if(selector !== null){
                let objInfo = selector.data("info");
                if(objInfo){
                    let objInfoDatas = objInfo.datas;
                    if (objInfoDatas.indexOf(getController) != -1 ) {
                        selector.css('display','flex');
                    } else {
                        selector.css('display','none');
                        searchResult.css('display','none');
                    }
                }
                //컨트롤러에 맞는 버튼 셋팅.
                CONST.EVENT.HEADER_BUTTON_SETTING(getController);
            }
        },
        HEADER_BUTTON_SETTING : function(controller){
            $(`${CONST.DESIGN.HEADER_BUTTON}`).each(
                function (index, item) {
                    let obj = $(item);
                    obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    if(obj.data('info') === controller){
                        obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR).addClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    }else{
                        obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                    }
                }

            );
        },
        DASHBOARD_ROOM_OPEN: function() {
            let dashBoardRoomWindow = null;
            let screenWidth = screen.width;
            // let screenWidth = 1000;
            let screenHeight = screen.height;
            let wardCode = "SEERS_P370";
            if(custom.etc.isNurse() === true) {
                if(GBL.ACCOUNT.INFO.wardSimple !== null) {
                    wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
                }
            }
            if(dashBoardRoomWindow === null) {
                dashBoardRoomWindow = window.open(`/full-monitoring/select?wardCode=${wardCode}`, '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
                let closeCheck = setInterval(function () {
                    try {
                        if(dashBoardRoomWindow == null || dashBoardRoomWindow.closed) {
                            clearInterval(closeCheck);
                            dashBoardRoomWindow = null;
                        }
                    } catch (error) {
                    }
                }, 500);
            }
            else {
                dashBoardRoomWindow.focus();
            }
        }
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
            CUSTOM.EVENT.HTML.push("#buttonOfHeaderInfo");
            $('#buttonOfHeaderInfo').off("click").click(function(e) {
                etc.stopBubbling(e);
                $(".pop.logout").toggle();
                if($(".pop.logout").css("display") === "block") {
                    CUSTOM.EVENT.HTML.push(".btn_bye");
                    $('.btn_bye').off("click").click(function(e) {
                        etc.stopBubbling(e);
                        etc.move("/logout");
                    });
                }
            });
            CUSTOM.EVENT.HTML.push(".logout_close");
            $('.logout_close').off("click").click(function(e) {
                etc.stopBubbling(e);
                $(".pop.logout").toggle();
            });

            // CUSTOM.EVENT.HTML.push("#buttonForDashboard");
            // $('#buttonForDashboard').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     let screenHeight = screen.height;
            //     window.open('/full-monitoring/select', '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            // });
            //
            // CUSTOM.EVENT.HTML.push("#buttonForDashboard1");
            // $('#buttonForDashboard1').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     let screenHeight = screen.height;
            //     window.open('/fullMonitoringNew/select/1', '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            // });
            //
            // CUSTOM.EVENT.HTML.push("#buttonForDashboard2");
            // $('#buttonForDashboard2').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     let screenHeight = screen.height;
            //     window.open('/fullMonitoringNew/select/2', '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            // });
            //
            // let dashBoardWindow = null;
            // CUSTOM.EVENT.HTML.push("#buttonForDashboard3");
            // $('#buttonForDashboard3').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     // let screenWidth = 1000;
            //     let screenHeight = screen.height;
            //     if(dashBoardWindow === null) {
            //         dashBoardWindow = window.open('/fullMonitoringNew2/select', '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            //         let closeCheck = setInterval(function () {
            //             try {
            //                 if(dashBoardWindow == null || dashBoardWindow.closed) {
            //                     clearInterval(closeCheck);
            //                     dashBoardWindow = null;
            //                 }
            //             } catch (error) {
            //             }
            //         }, 500);
            //     }
            //     else {
            //         dashBoardWindow.focus();
            //     }
            //
            // });
            //
            // CUSTOM.EVENT.HTML.push("#buttonForDashboard4");
            // $('#buttonForDashboard4').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     // let screenWidth = 1000;
            //     let screenHeight = screen.height;
            //     if(dashBoardWindow === null) {
            //         dashBoardWindow = window.open('/full-monitoring/select', '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            //         let closeCheck = setInterval(function () {
            //             try {
            //                 if(dashBoardWindow == null || dashBoardWindow.closed) {
            //                     clearInterval(closeCheck);
            //                     dashBoardWindow = null;
            //                 }
            //             } catch (error) {
            //             }
            //         }, 500);
            //     }
            //     else {
            //         dashBoardWindow.focus();
            //     }
            //
            // });

            // let dashBoardRoomWindow = null;
            // CUSTOM.EVENT.HTML.push("#buttonForDashboardRoom");
            // $('#buttonForDashboardRoom').off("click").click(function(e) {
            //     e.preventDefault();
            //     let screenWidth = screen.width;
            //     // let screenWidth = 1000;
            //     let screenHeight = screen.height;
            //     let wardCode = "SK_MTM0";
            //     if(dashBoardRoomWindow === null) {
            //         dashBoardRoomWindow = window.open(`/full-monitoring/select?wardCode=${wardCode}`, '_blank', `width=${screenWidth},height=${screenHeight}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`);
            //         let closeCheck = setInterval(function () {
            //             try {
            //                 if(dashBoardRoomWindow == null || dashBoardRoomWindow.closed) {
            //                     clearInterval(closeCheck);
            //                     dashBoardRoomWindow = null;
            //                 }
            //             } catch (error) {
            //             }
            //         }, 500);
            //     }
            //     else {
            //         dashBoardRoomWindow.focus();
            //     }
            // });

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

            CUSTOM.EVENT.HTML.push("#patient_view");
            $(CONST.DESIGN.HEADER_BUTTON).off("click").click(function(e) {
                e.preventDefault();
                $(this).removeClass("on");
                let selector = $(this).attr("class");
                let moveUrl = $(this).data("move");
                //컨트롤러에 맞는 버튼 셋팅.
                CONST.EVENT.HEADER_BUTTON_SETTING($(this).data("info"));
                etc.move(moveUrl);
            });

            CUSTOM.EVENT.HTML.push("#header_btn_search");
            $("#header_btn_search").off("click").click(function(e) {
                let searchTxt = $("#searchTxt").val();
                let passingParams = {
                    requester: GBL.ACCOUNT.INFO.userCode,
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    search: searchTxt,
                    measurementStatusList: [CUSTOM.MEASUREMENT.STATUS.CODE.WAITING, CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START],
                }
                let searchList =  custom.request.api(GBL.API.URL.MEASUREMENT.SELECT_MEASUREMENT_INFO_LIST, passingParams);
                if(searchList.result){
                    if(searchList.measurementInfoSimpleList){
                        $(".search_patient").html("");
                        let passingParamsAdd ={
                            searchParamsList : searchList
                        };
                        etc.setHtmlParsing($(".search_patient"), CONST.DESIGN.SEARCH_HTML, passingParamsAdd , true);
                        $(".search_patient").show();
                        $(".btn_search_list").off("click").click(function(e) {
                            let selectList = $(this);
                            etc.move('/monitoring/view?measurementCode='+selectList.data("measurementCode"));
                            $(".search_patient").hide();
                        });
                    }else{
                        alert("해당되는 환자가 없습니다.");
                    }
                }
            });
           //////////////////////////////////////////////////////////////////////////////////////////////////////////
            if(GBL.DESIGN.THEME ==="thync-old"){
                CONST.DESIGN.HEADER_MONITORING ="header-info-menu";
                CONST.DESIGN.HEADER_BUTTON = ".header-info-menu .menu-tap";
                CONST.DESIGN.HEADER_BUTTON_SELECTOR = "selected";
                CONST.EVENT.HEADER_BUTTON_SETTING = function(controller){
                    $(`${CONST.DESIGN.HEADER_BUTTON}`).each(
                        function (index, item) {
                            let obj = $(item);
                            obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                            if(obj.data('info').datas.indexOf(controller) != -1){
                                obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR).addClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                            }else{
                                obj.removeClass(CONST.DESIGN.HEADER_BUTTON_SELECTOR);
                            }
                        }

                    );
                };
                // 좌측메뉴 이벤트 처리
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
            }
            CONST.EVENT.HEADER_SETTING();
        }


        // controller에 index이외의 action이 있다면 직접 추가
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();