
const {API: DASHBOARD_API} = await import(`/js/custom/constant/data-init/api/dashboard.js${ver_string}`);
export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse dashboard"
    },
    LAYOUT: {
        TYPE :[
            {
                "CLASS" : "layout-30" ,
                "COUNT" : 30,
                "NAME"  : "30인,3x10"
            },
            {
                "CLASS" : "layout-24" ,
                "COUNT" : 24,
                "NAME"  : "24인,3x8"
            },
            {
                "CLASS" : "layout-18" ,
                "COUNT" : 18,
                "NAME"  : "18인,3x6"
            },
            {
                "CLASS" : "layout-20" ,
                "COUNT" : 20,
                "NAME"  : "20인,2x10"
            },
            {
                "CLASS" : "layout-16" ,
                "COUNT" : 16,
                "NAME"  : "16인,2x8"
            },
            {
                "CLASS" : "layout-12" ,
                "COUNT" : 12,
                "NAME"  : "12인,2x6"
            },
            {
                "CLASS" : "layout-8" ,
                "COUNT" : 8,
                "NAME"  : "8인,2x4"
            },
            {
                "CLASS" : "layout-6" ,
                "COUNT" : 6,
                "NAME"  : "6인,2x3"
            },
            {
                "CLASS" : "layout-4" ,
                "COUNT" : 4,
                "NAME"  : "4인,2x2"
            },
            {
                "CLASS" : "layout-2" ,
                "COUNT" : 2,
                "NAME"  : "2인,1x2"
            },
        ],
        BASE_INFO:[
            {
                height: 10,
                width: 3,
                monitorLayoutName: "layout-30",
                monitorLayoutNumber: 1,
                sort: 0,
            },
            {
                height: 8,
                width: 3,
                monitorLayoutName: "layout-24",
                monitorLayoutNumber: 2,
                sort: 0,
            },
            {
                height: 6,
                width: 3,
                monitorLayoutName: "layout-18",
                monitorLayoutNumber: 3,
                sort: 0,
            },
            {
                height: 10,
                width: 2,
                monitorLayoutName: "layout-20",
                monitorLayoutNumber: 4,
                sort: 0,
            },
            {
                height: 8,
                width: 2,
                monitorLayoutName: "layout-16",
                monitorLayoutNumber: 5,
                sort: 0,
            },
            {
                height: 6,
                width: 2,
                monitorLayoutName: "layout-12",
                monitorLayoutNumber: 6,
                sort: 0,
            },
            {
                height: 4,
                width: 2,
                monitorLayoutName: "layout-8",
                monitorLayoutNumber: 7,
                sort: 0,
            },
            {
                height: 3,
                width: 2,
                monitorLayoutName: "layout-6",
                monitorLayoutNumber: 8,
                sort: 0,
            },
            {
                height: 2,
                width: 2,
                monitorLayoutName: "layout-4",
                monitorLayoutNumber: 9,
                sort: 0,
            },
            {
                height: 2,
                width: 1,
                monitorLayoutName: "layout-2",
                monitorLayoutNumber: 10,
                sort: 0,
            },
        ],
        IMAGE :[],
        CODE: {
            LAYOUT_30: `layout-30`,
            LAYOUT_24: `layout-24`
        }
    },
    DISPLAY: {
        TYPE: {
            DEFAULT: 0,
            DYNAMIC: 1
        }
    },
    DATA: {
        HEADER: {
            MESSAGE: {
                TITLE: "대시보드",
                INFO: "담당 환자들을 대시보드에 등록하고 모니터링 합니다."
            }
        },
        CHOICE_DASHBOARD: null
    },
    UTIL: {
        SYNC_GET_DISPLAY_LIST: function(wardCode = null) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                pageNumber: 1,
                count: 99
            }
            if (custom.etc.isNurse() === true) {
                if (wardCode !== null) {
                    passingParams.wardCode = wardCode;
                }
                else if(GBL.ACCOUNT.INFO.wardSimple !== null){
                    passingParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
                }
                else{
                    return { result : false , "msg" : "WardCode is Null"}
                }
            }
            let response = custom.request.api(GBL.API.URL.MANAGER.DISPLAY.SELECT, passingParams);
            if(response.result === true) {
                return response.displayInfoList;
            }
            return null;
        },
        GET_PARSING_DISPLAY_DATA: function(displayDatas) {
            let ret = {};
            if(displayDatas !== null) {
                for(let i = 0; i < displayDatas.length; i++) {
                    let choice = displayDatas[i];
                    ret[choice.displayCode] = choice;
                }
            }
            return ret;
        },
        SYNC_GET_DISPLAY_INFO: async function(choiceDisplayCode, addBed = false, bedOrderType = 0) { // bedOrderType: 0(기본값-OrderNumer ASC, sickbed ASC), 1(디스플레이 정렬-displayOrderNumber ASC, sickbed ASC)
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                displayCode: choiceDisplayCode,
            }
            let ret = null;
            let response = custom.request.api(GBL.API.URL.MANAGER.DISPLAY.DETAIL, passingParams);
            if(response.result === true) {
                ret = {
                    displayInfo: response.displayInfo
                }
                if(addBed === true) {
                    const {UTIL: WARD_UTIL} = await import(`/js/custom/constant/util/ward.js${ver_string}`);
                    ret['sickBedDatas'] = WARD_UTIL.SYNC_GET_BED_LIST(choiceDisplayCode, "list", false, "displayCode", bedOrderType);
                }
                return ret;
            }
            return ret;
        },
        INSERT_DASHBOARD: function(param = null) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                displayNumber : "",
                displayName : "",
                etc : ""
            }
            if(!param.hasOwnProperty("displayNumber")){
                return {result : false}
            }
            passingParams.displayNumber = param.displayNumber;
            passingParams.displayName = param.displayNumber;
            passingParams.monitorLayoutCode = param.monitorLayoutCode;
            passingParams.wardCode = param.wardCode;
            let response = custom.request.api(GBL.API.URL.MANAGER.DISPLAY.INSERT, passingParams);
            return response;
        },
        DELETE_DASHBOARD: function(param = null) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                displayCode: "" ,

            }
            if(!param.hasOwnProperty("displayCode")){
                return {result : false}
            }
            passingParams.displayCode = param.displayCode;
            let response = custom.request.api(GBL.API.URL.MANAGER.DISPLAY.DELETE, passingParams);
            return response;
        },
        UPDATE_DASHBOARD: function(params = null) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
            }
            if(!params.hasOwnProperty("displayCode")){
                return {result : false}
            }
            $.each(params , function (id , value) {
                if(value !== null && value !== undefined && value !== ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(GBL.API.URL.MANAGER.DISPLAY.UPDATE, passingParams);
            return response;
        },
        SELECT_LAYOUT : function (params = null) {
            let passingParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            $.each(params , function (id , value) {
                if(value != null && value != undefined && value != ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(DASHBOARD_API.LAYOUT_SELECT, passingParams);
            return response;
        },
        SELECT_LAYOUT_DETAIL : function (params = null) {
            let passingParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            $.each(params , function (id , value) {
                if(value != null && value != undefined && value != ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(DASHBOARD_API.LAYOUT_SELECT_DETAIL, passingParams);
            return response;
        },
        INSERT_LAYOUT : function (params = null) {
            let passingParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            $.each(params , function (id , value) {
                if(value != null && value != undefined && value != ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(DASHBOARD_API.LAYOUT_INSERT, passingParams);
            return response;
        },
        UPDATE_LAYOUT : function (params = null) {
            let passingParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            $.each(params , function (id , value) {
                if(value != null && value != undefined && value != ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(DASHBOARD_API.LAYOUT_UPDATE, passingParams);
            return response;
        },
        DELETE_LAYOUT : function (params = null) {
            let passingParams = {
                "requester": GBL.ACCOUNT.INFO.userCode,
                "organizationCode" : GBL.ACCOUNT.INFO.organizationCode
            }
            $.each(params , function (id , value) {
                if(value != null && value != undefined && value != ""){
                    passingParams[id] = value;
                }
            });
            let response = custom.request.api(DASHBOARD_API.LAYOUT_DELETE, passingParams);
            return response;
        },
    },
    INIT: function() {

        CONST.LAYOUT.IMAGE["layout-30"] = `/assets/images/theme/thync/animation/3x10off.svg`;
        CONST.LAYOUT.IMAGE["layout-24"] = `/assets/images/theme/thync/animation/3x8off.svg`;
        CONST.LAYOUT.IMAGE["layout-18"] = `/assets/images/theme/thync/animation/3x6off.svg`;
        CONST.LAYOUT.IMAGE["layout-20"] = `/assets/images/theme/thync/animation/2x10off.svg`;
        CONST.LAYOUT.IMAGE["layout-16"] = `/assets/images/theme/thync/animation/2x8off.svg`;
        CONST.LAYOUT.IMAGE["layout-12"] = `/assets/images/theme/thync/animation/2x6off.svg`;
        CONST.LAYOUT.IMAGE["layout-6"] = `/assets/images/theme/thync/animation/2x6off.svg`;
        CONST.LAYOUT.IMAGE["layout-8"] = `/assets/images/theme/thync/animation/2x8off.svg`;

        Handlebars.registerHelper('checkMesurement', function(measurementCode = null , measurementList = null) {
            if(measurementCode === null || measurementList === null){
                return `<span class="patient-info"></span>`
            }
            else{
                let html = ``;
                for(let i = 0 ; i < measurementList.length ; i++){
                    if(measurementCode === measurementList[i].measurementCode){
                        let genderText = "-";
                        if(measurementList[i].gender === 1){
                            genderText = "M"
                        }else if(measurementList[i].gender === 2){
                            genderText = "F"
                        }
                        html = `<span class="patient-info">${measurementList[i].name} (${genderText} ,${measurementList[i].age})</span>`
                    }
                }
                return html;
            }
        });
        Handlebars.registerHelper('setDisplayNumber', function(count = 0 ) {
                return (count+1);
        });
        Handlebars.registerHelper('cal', function(number1 , type , number2 ) {
            if(type === "+"){
                return (parseInt(number1)+parseInt(number2));
            }
            if(type === "*"){
                return (parseInt(number1)*parseInt(number2));
            }

        });
        Handlebars.registerHelper('imageCheck', function(className , data ) {
            return data[className];
        });
        Handlebars.registerHelper('dashboardLayoutTable', function(width = 0 , height = 0 ) {
            let setTable = `<div class="dashboard-layout-div"><table class='dashboard-layout-table'>`;
            let tr_h =  100 / height;
            for(let i = 0; i < height; i++){
                setTable += `<tr class="layout-tr" style="width: 100%;height: ${tr_h}%">`;
                for(let j = 0; j < width; j++){
                    setTable += `<td class="layout-td"></td>`;
                }
                setTable += `</tr>`;
            }
            setTable += `</table></div>`
            return setTable;
        });
        Handlebars.registerHelper('dashboardLayoutTableHover', function(width = 0 , height = 0 ) {
            let setTable = `<div class="dashboard-layout-div"><table class='dashboard-layout-table'>`;
            let tr_h =  "4px;";
            for(let i = 0; i < height; i++){
                setTable += `<tr class="layout-tr" style="width: 100%;height: ${tr_h}">`;
                for(let j = 0; j < width; j++){
                    setTable += `<td class="layout-td"></td>`;
                }
                setTable += `</tr>`;
            }
            setTable += `</table></div>`
            return setTable;
        });

    }
}
CONST.INIT();