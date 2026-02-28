export const CONST = {
    PARENT_CLASS: {
        INDEX: "",
        VIEW: ""
    },
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    DATA: {
        ACCOUNT : [],
        DEVICE_PAGE : []
    },
    THEME : {
        DEFAULT : {
            CUSTOM_YN : 0,
            SUB_MENU_COLOR : "#0088ff",
            HEADER_GRADIENT_START : "#002244",
            HEADER_GRADIENT_END : "#0066BB"
        },
        DISABLED : {
            SELECT_COLOR : "#888888",
            GRADIENT_STAR : "#888888",
            GRADIENT_END : "#BBBBBB"
        }
    },
    UTIL: {
        customFormCheck : function (id) {
            const setMessage = function(msg) {
                let result = `
                <div class="fr invalidFeedback ">
                    ${msg}
                </div>
            `;
                return result
            }
            let checkForm = $(`${id}`);
            let checkResult = true;
            checkForm.find(".check").each(function (index,items) {
                if($(items).val() == "" || $(items).val() == null){
                    let alertView = $("."+$(items).data("warning"));
                    let msg = "*오류 안내 문구 표기";
                    $(items).addClass("isInvalid");
                    if($(alertView).children(".invalidFeedback").length <= 0){
                        $(alertView).append(setMessage(msg));
                    }
                    checkResult = false;
                }
            })
            return checkResult;
        },
        checkMyLimitedLevel : function () {
            let myLimited = [];
            CONST.DATA.ACCOUNT.forEach(function (items) {
                if(items.level <=  GBL.ACCOUNT.INFO.level){
                    myLimited.push(items.level);
                }
            });
            return myLimited;
        }
    },
    INIT: function() {
        CONST.DATA.ACCOUNT.push({ "level" : 1 , "name" :"일반 사용자"}) ;
        CONST.DATA.ACCOUNT.push({ "level" : 5 , "name" :"전산 관리자"});
        CONST.DATA.ACCOUNT.push({ "level" : 8 , "name" :"관리자"});
        CONST.DATA.ACCOUNT.push({ "level" : 14 , "name" :"시스템 관리자"});
        CONST.DATA.DEVICE_PAGE[1] = "#mc200mList";
        CONST.DATA.DEVICE_PAGE[2] = "#mt100dList";
        CONST.DATA.DEVICE_PAGE[3] = "#mp100wList";
        CONST.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.BLOOD_PRESSURE] = "#mbp100uList";
        CONST.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.RING_BLOOD_PRESSURE] = "#mbp100xList";
        CONST.DATA.DEVICE_PAGE[CUSTOM.DEVICE.TYPE.CODE.CHARM_BLOOD_PRESSURE] = "#mbp100yList";

        Handlebars.registerHelper('timeCal', function(startDatetime = null) {
            let startTime = new Date(startDatetime);
            let nowTime = new Date();
            let  diffTime =  Math.ceil((nowTime.getTime()-startTime.getTime())/(1000*60));

            if(startDatetime){

                let hour = parseInt(diffTime / 60);
                let min = parseInt((diffTime % (24 * 60 )) % 60);
                return  hour+"h " + min +"m"
            }else{
                return "0m"
            }
        });
        Handlebars.registerHelper('setIdx', function(index = 0) {
            return ++index;
        });
        Handlebars.registerHelper('accountLevel', function(level = 1) {
            CONST.DATA.ACCOUNT.forEach(function (items) {
                if(items.level ===  level){
                    return CONST.DATA.ACCOUNT.name;
                }
            });
        });
        Handlebars.registerHelper('wardName', function(wardCode = null , wardInfo = null) {
            let wardName = "병동선택";
            if(wardCode === null){
                return wardName;
            }
            for(let i = 0 ; i < wardInfo.length ; i++){
                if(wardCode === wardInfo[i].wardCode){
                    wardName = wardInfo[i].ward;
                }
            }
            return wardName;
        });
        Handlebars.registerHelper('indexNum', function(index = null ) {
            return index+1;
        });
        Handlebars.registerHelper('connStatusText', function(connStatus = null) {
            return connStatus == 1 ? "X" : "O";
        });
        Handlebars.registerHelper('checkHiddenBtn', function(userId = null) {
            if(userId.indexOf("teo") !== -1){
                return `<button class="dashboard-layout-insert-btn" id = "baseLayoutInsert">기본 정보 등록</button>`;
            }
            else{
                return ``
            }

        });
    }
}
CONST.INIT();