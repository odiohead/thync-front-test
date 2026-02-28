"use strict";

const promise = async() => {
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring.js${ver_string}`);
    const ignoreAuthAction = [];

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/monitoring.css`
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const setAddEvent = function(content ="index") {
        CUSTOM.EVENT.HTML.push(".patient-card");
        $('.patient-card').off("click").on('click', function(e){
            etc.move("/vital/index");
        });
        CUSTOM.EVENT.HTML.push(".card-view-btn");
        $('.card-view-btn').off("click").on('click', function(e){
            etc.move("/thync-monitoring/index");
        });
        CUSTOM.EVENT.HTML.push(".list-view-btn");
        $('.list-view-btn').off("click").on('click', function(e){
            etc.move("/thync-monitoring/list");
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
        $(".bar-chart-value").css(`width`, `${Number.percent(100,70)}%`);

        CUSTOM.EVENT.HTML.push(".toggle-list");
        $('.toggle-list .toggle-button').off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).parent().toggleClass("selected");
            $(this).siblings(".option-list").toggle();
        });
        CUSTOM.EVENT.HTML.push(`.toggle-list .list`);
        $('.toggle-list .list').off("click").on('click', function(e){
           etc.move("/vital/index");
        });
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
    }

    const index = function() {
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"),html.header);

        $("#wrap_content").html("");
        etc.setHtmlParsing($("#wrap_content"),html.index);


        let redPassingParam = {
           patientList : [
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Asystole"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Disconnect"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "AFIB"
               },{
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Asystole"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Disconnect"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "AFIB"
               },{
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Asystole"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "Disconnect"
               },
               {
                   patientInfo : true,
                   alarmType : "emergency-alarm",
                   alarmTypeText : "AFIB"
               }
               ]
        };
        let orangePassingParam = {
            patientList : [
                {
                    patientInfo : true,
                    alarmType : "orange-alarm",
                    alarmTypeText : "Asystole"
                },
                {
                    patientInfo : true,
                    alarmType : "orange-alarm",
                    alarmTypeText : "Disconnect"
                }
            ]
        };
        let yellowPassingParam = {
            patientList : [
                {
                    patientInfo : true,
                    alarmType : "yellow-alarm",
                    alarmTypeText : "Asystole"
                },
                {
                    patientInfo : true,
                    alarmType : "yellow-alarm",
                    alarmTypeText : "Disconnect"
                },
                {
                    patientInfo : true,
                    alarmType : "yellow-alarm",
                    alarmTypeText : "AFIB"
                }
            ]
        };
        let passingParam2 = {
            patientList : [
                 {
                     patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                },
                {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                },
                {
                    patientInfo : true,
                    alarmType : "standby-alarm",
                    alarmTypeText : "standby"
                },
                {
                    patientInfo : true,
                    alarmType : "no-device",
                    alarmTypeText : "웨어러블 장치없음"
                },
                {
                    patientInfo : false,
                    alarmType : "",
                    alarmTypeText : ""
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                },
                {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                },
                {
                    patientInfo : true,
                    alarmType : "standby-alarm",
                    alarmTypeText : "standby"
                },
                {
                    patientInfo : true,
                    alarmType : "no-device",
                    alarmTypeText : "웨어러블 장치없음"
                },
                {
                    patientInfo : false,
                    alarmType : "",
                    alarmTypeText : ""
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }, {
                    patientInfo : true,
                    alarmType : "no-alarm",
                    alarmTypeText : "Monitoring"
                }
            ]
        };
        $("#emergencyListView").html("");
        etc.setHtmlParsing($("#emergencyListView"),html.patientCard, redPassingParam);
        $("#orangeListView").html("");
        etc.setHtmlParsing($("#orangeListView"),html.patientCard, orangePassingParam);
        $("#yellowListView").html("");
        etc.setHtmlParsing($("#yellowListView"),html.patientCard, yellowPassingParam);

        $("#monitoringListView").html("");
        etc.setHtmlParsing($("#monitoringListView"),html.patientCard, passingParam2);

        $('.list-view-btn').removeClass("selected");
        $('.card-view-btn').addClass("selected");

        setAddEvent();
    }
    const list = function() {
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"),html.header);
        $('.card-view-btn').removeClass("selected");
        $('.list-view-btn').addClass("selected");
        $("#wrap_content").html("");
        etc.setHtmlParsing($("#wrap_content"),html.list_index);
        setAddEvent("list");
    }
    return {

        index: index,
        list:list,
        pre: pre
    };
};

export { promise }