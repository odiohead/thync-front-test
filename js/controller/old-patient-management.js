"use strict";

const promise = async() => {


    const html = await import(`/template/${GBL.DESIGN.THEME}/content/patient-management.js${ver_string}`);
    const ignoreAuthAction = [];
    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                    resolve(true);
            }
            let options = {
                files: [
                    `/assets/css/theme/${GBL.DESIGN.THEME}/patient-management.css`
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
        CUSTOM.EVENT.HTML.push(".sickbed-icon");
        $('.sickbed-icon').off("click").on('click', function(e){
            etc.move("/patient-management/index");
        });
        CUSTOM.EVENT.HTML.push(".patient-icon");
        $('.patient-icon').off("click").on('click', function(e){
            etc.move("/patient-management/register");
        });

        if(content === "index"){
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
                console.log($(this));
                $(this).parent().parent(".select-box").removeClass("selected");
                $(this).parent(".option-list").toggle();
            });
            CUSTOM.EVENT.HTML.push(".card-cont-list.no-patient");
            $('.card-cont-list.no-patient').off("click").on('click', function(e){
                console.log("23443223");
                etc.move("/patient-management/register");
            });
        }
    }

    const index = function() {
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"), html.header);

        $("#wrap_content").html("");
        etc.setHtmlParsing($("#wrap_content"), html.index);

        let passingParam ={
            wardList : [
                {
                    ward : "1301",
                }, {
                    ward : "1302",
                }, {
                    ward : "1303",
                }, {
                    ward : "1304",
                }, {
                    ward : "1305",
                }, {
                    ward : "1306",
                }, {
                    ward : "1307",
                },{
                    ward : "1308",
                },{
                    ward : "1309",
                },{
                    ward : "1310",
                }

            ]
        };
        $(".sick-room").html("");
        etc.setHtmlParsing($(".sick-room"), html.wardCardView ,passingParam);

        setAddEvent("index");
    }
    const register = function() {
        $(".header-detail").html("");
        etc.setHtmlParsing($(".header-detail"), html.registerHeader);

        $("#wrap_content").html("");
        etc.setHtmlParsing($("#wrap_content"), html.register);

        setAddEvent("index");
    }
    return {
        index: index,
        register : register,
        pre: pre
    };
};

export { promise }