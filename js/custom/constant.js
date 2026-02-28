"use strict";

/****************** 사이트별로 변경이 필요한 부분은 수정해서 사용. ***************************************/
GBL.DEBUG.USE = true;
GBL.DEEP_COPY.TYPE = "structuredClone";
GBL.INTERVAL.TYPE = "default";
GBL.SESSION_RENEW.IS_USE = true;
GBL.SESSION_RENEW.INTERVAL.TERM = 1000 * 60 * 60 * 2; //두시간;
GBL.SESSION_RENEW.API.URL = `/AccountUtil/SessionRenew`;
GBL.ACCOUNT.AFTER_LOGIN_URL = "/patient/index";
GBL.MANAGER_PREFIX = "";
GBL.ON_PREMISE = false;
GBL.ACCOUNT.IS_AUTH = function(loginMove = false) {
    if(GBL.ACCOUNT.TOKEN == null) {
        if(typeof CookieHelper.get('accessToken') != "undefined") {
            GBL.ACCOUNT.REFRESH_SET();
            GBL.ACCOUNT.CHECK.RUN();
            return true;
        }
    }
    else {
        GBL.ACCOUNT.CHECK.RUN();
        return true;
    }
    GBL.ACCOUNT.CHECK.INTERVAL.INIT();
    if(loginMove === true) {
        Seers.Loader.goMove("seers", "login");
    }
    return false;
}
GBL.ACCOUNT.IS_AUTH_CHECK = function() {
    GBL.ACCOUNT.CHECK.INTERVAL.OBJ = setInterval(function() {
        if(GBL.ACCOUNT.IS_AUTH() === false) {
            Seers.Loader.goMove("seers", "login");
            window.clearInterval(GBL.ACCOUNT.CHECK.INTERVAL.OBJ);
            GBL.ACCOUNT.CHECK.INTERVAL.OBJ = null;
        }
    }, GBL.ACCOUNT.CHECK.INTERVAL.TERM);
}
GBL.ACCOUNT.SET = function(response = null) {
    if(response == null) {
        GBL.ACCOUNT.INFO = null;
        GBL.ACCOUNT.ORGANIZATION = null;
        GBL.ACCOUNT.TOKEN = null;
        GBL.ACCOUNT.CHECK.INTERVAL.INIT();
        CookieHelper.remove('userAccount');
        CookieHelper.remove('userOrganization');
        CookieHelper.remove('accessToken');
    }
    else {
        GBL.ACCOUNT.INFO = response.userAccount;
        GBL.ACCOUNT.ORGANIZATION = response.organization;
        GBL.ACCOUNT.INFO.isZaid = false;
        GBL.ACCOUNT.INFO.isTeo = false;
        GBL.ACCOUNT.INFO.isElla = false;
        if(GBL.ACCOUNT.INFO.id.indexOf("zaid") !== -1) {
            GBL.ACCOUNT.INFO.isZaid = true;
        }
        if(GBL.ACCOUNT.INFO.id.indexOf("teo") !== -1) {
            GBL.ACCOUNT.INFO.isTeo = true;
        }
        if(GBL.ACCOUNT.INFO.id.indexOf("ella") !== -1) {
            GBL.ACCOUNT.INFO.isElla = true;
        }
        GBL.ACCOUNT.TOKEN = response.accessToken;

        CookieHelper.set('userAccount', JSON.stringify(response.userAccount), null);
        CookieHelper.set('userOrganization', JSON.stringify(response.organization), null);
        CookieHelper.set('accessToken', response.accessToken, null);

    }
}
GBL.ACCOUNT.REFRESH_SET = function() {
    if(CookieHelper.get('accessToken') != undefined && CookieHelper.get('userAccount') != undefined && CookieHelper.get('userOrganization') != undefined) {
        GBL.ACCOUNT.INFO = JSON.parse(CookieHelper.get('userAccount'));
        GBL.ACCOUNT.ORGANIZATION = JSON.parse(CookieHelper.get('userOrganization'));
        GBL.ACCOUNT.TOKEN = CookieHelper.get('accessToken');
    }
}
GBL.ACCOUNT.CHECK.RUN = function() {
    if(GBL.ACCOUNT.CHECK.INTERVAL.OBJ == null) {
        GBL.ACCOUNT.IS_AUTH_CHECK();
    }
}
GBL.DESIGN.THEME = "thync";
GBL.DESIGN.PAGE_DIV_NAME = "#main-contents";
GBL.DESIGN.PAGE_PARENT_DIV_NAME = "#wrap_content";
GBL.DESIGN.HEADER_NAME = "#page-header";
GBL.DESIGN.SIDE_MENU_NAME = "#side-menu";
GBL.DESIGN.COMMON_DIV_HIDE = [".pop.logout", `.dashboard-type-select`];
GBL.DESIGN.APP_VER_DIV_NAME = ".login_container";
GBL.DESIGN.LAYOUT.IGNORE_CONTROLLER_NAMES = ["login", "error", "logout", "full-monitoring", "fullMonitoringNew2", "printForEvent", "printForArrhythmia" ,"search-result-list", "simple-monitoring", "onpremise-history", "onpremise-report"];
GBL.DESIGN.DEFAULT_CONTROLLER = "patient";
GBL.DESIGN.DEFAULT_ACTION = "index";
GBL.DESIGN.APP_EXPLAIN_CONFIRM = true; // 최종 설치 여부..
GBL.DESIGN.SITE_META.NAME = "thync";
GBL.DESIGN.SITE_META.TYPE = "thync";
GBL.DESIGN.SITE_META.TITLE = "thync";
GBL.DESIGN.SITE_META.DESCRIPTION =  "thync";
GBL.DESIGN.SITE_META.KEYWORDS = "thync";
GBL.DESIGN.SITE_META.AUTHOR = "thync";
GBL.DESIGN.SITE_META.IMAGE = null;
GBL.DESIGN.SITE_META.IMAGE_WIDTH = null;
GBL.DESIGN.SITE_META.IMAGE_HEIGHT = null;
GBL.DESIGN.SITE_META.URL = null;
GBL.DESIGN.SELECT_MENU = function(controller, addParams = {}) {
    // 아래 주석 참고하여 직접 구현
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // let selector = null;
    // if(addParams.hasOwnProperty("selector") === true) {
    //     selector = addParams.selector;
    // }
    // else {
    //     selector = `${GBL.DESIGN.SIDE_MENU_NAME} > li`;
    // }
    // if(selector !== null) {
    //     $(`${selector}`).each(
    //         function(index, item) {
    //             let obj = $(item);
    //             let objInfo = obj.data("info");
    //             let objInfoDatas = objInfo.datas;
    //             if(objInfoDatas.indexOf(controller) != -1) {
    //                 obj.removeClass('off');
    //                 obj.removeClass('on').addClass('on');
    //             }
    //             else {
    //                 obj.removeClass('on');
    //                 obj.removeClass('off').addClass('off');
    //             }
    //         }
    //     );
    // }
    // 직접 구현
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
GBL.PAGING.DATA.PAGE.PER_COUNT = 10;
GBL.PAGING.DATA.PAGE.PER_PAGE = 10;
GBL.API.FAKE = false; // {}/false: {} 사용, false 비사용
GBL.API.URL = {
    ACCOUNT: {
        LOGIN: "/Account/Login",
        LOGIN_HIS: "/Account/LoginHIS",
        LOGOUT: "/Account/Logout",
        UTIL: {
            SESSION_RENEW: "/AccountUtil/SessionRenew"
        },
        SELECT_ACCOUNT_SIMPLE : "/Account/SelectAccountSimple",
        SELECT_ACCOUNT_SIMPLE_LIST : "/Account/SelectAccountSimpleList",
        CREATE : "/Account/CreateAccount",
        UPDATE_ACCOUNT : "/Account/UpdateAccount",
        UPDATE_PASSWORD : "/Account/UpdatePassword",
    },

    // 추가 내용 정리
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    SERVER: {
        STREAM_LIST: "/Server/SelectAPIServer"
    },
    MANAGER: {
        WARD: {
            SELECT: "/Manager/SelectWard",
            INSERT: "/Manager/InsertWard",
            UPDATE: "/Manager/UpdateWard",
            DELETE: "/Manager/DeleteWard",
        },
        SICK_ROOM: {
            SELECT: "/Manager/SelectSickRoom",
            INSERT: "/Manager/InsertSickRoom",
            UPDATE: "/Manager/UpdateSickRoom",
            DELETE: "/Manager/DeleteSickRoom",
        },
        SICK_BED: {
            SELECT: "/Manager/SelectSickBed",
            INSERT: "/Manager/InsertSickBed",
            UPDATE: "/Manager/UpdateSickBed",
            DELETE: "/Manager/DeleteSickBed",
            UPDATE_DISPLAY: "/Manager/UpdateSickBedDisplayCode",
            UPDATE_DISPLAY_ORDER: "/Manager/UpdateSickBedDisplayOrderNumber"
        },
        GATEWAY: {
            SELECT: "/Manager/SelectGatewayInfoPage",
            DETAIL: "/Manager/SelectGatewayInfo",
            INSERT: "/Manager/InsertGatewayInfo",
            UPDATE: "/Manager/UpdateGatewayInfo",
            DELETE: "/Manager/DeleteGatewayInfo",
        },
        FIRMWARE: {
            SELECT: "/Manager/SelectGatewayFwInfoPage",
            DETAIL: "/Manager/SelectGatewayFwInfo",
            INSERT: "/Manager/InsertGatewayFwInfo",
            DELETE: "/Manager/DeleteGatewayFwInfo",
        },
        ORGANIZATION: {
            SELECT: "/Manager/SelectOrganizationSimplePage",
            UPDATE: "/Manager/UpdateOrganization",
        },
        DISPLAY: {
            SELECT: "/Manager/SelectDisplay",
            DETAIL: "/Manager/SelectDisplayDetail",
            INSERT: "/Manager/InsertDisplay",
            UPDATE: "/Manager/UpdateDisplay",
            DELETE: "/Manager/DeleteDisplay"
        },
        LAYOUT : {
            'LAYOUT_SELECT': `/Manager/SelectMonitorLayoutList`,
            'LAYOUT_SELECT_DETAIL': `/Manager/SelectMonitorLayout`,
            'LAYOUT_INSERT': `/Manager/InsertMonitorLayout`,
            'LAYOUT_UPDATE': `/Manager/UpdateMonitorLayout`,
            'LAYOUT_DELETE': `/Manager/DeleteMonitorLayout`
        },
        EMR: {
            'SELECT': `/Manager/SelectEmrData`,
            'UPDATE': {
                'PERIOD': `/Manager/UpdateEmrPeriod`
            }
        }
    },
    MEASUREMENT: {
        SELECT_MEASUREMENT_INFO_PAGE: "/Measurement/SelectMeasurementInfoPage",
        SELECT_MEASUREMENT_INFO_LIST: "/Measurement/SelectMeasurementInfoList",
        SELECT_MEASUREMENT_INFO_DETAIL: "/Measurement/SelectMeasurementInfoDetail",
        SELECT_MEASUREMENT_ALARM: "/Measurement/SelectAlarmSettingMeasurement",
        INSERT_MEASUREMENT_INFO: "/Measurement/InsertMeasurementInfo",
        DELETE_MEASUREMENT_INFO: "/Measurement/DeleteMeasurementInfo",
        UPDATE_MEASUREMENT_INFO: "/Measurement/UpdateMeasurementInfo",
        UPDATE_MEASUREMENT_INFO_STATUS: "/Measurement/UpdateMeasurementInfoStatus",
        UPDATE_MEASUREMENT_ALARM: "/Measurement/UpdateAlarmSettingMeasurement",
        UPDATE_MEASUREMENT_RESPOND: "/Measurement/UpdateMeasurementInfoResponseStatus",
        UPDATE_MEASUREMENT_ALARM_STATUS: "/Measurement/UpdateMeasurementInfoAlarmStatus",
        UPDATE_MEASUREMENT_FALL_RESPONSE_STATUS: "/Measurement/UpdateMeasurementFallResponseStatus",
        INSERT_MEASUREMENT_INSERT_DEVICE_INFO: "/Measurement/InsertDeviceInfo",
        INSERT_MEASUREMENT_UPDATE_DEVICE_INFO: "/Measurement/UpdateDeviceInfo",
        INSERT_MEASUREMENT_DELETE_DEVICE_INFO: "/Measurement/DeleteDeviceInfo",
        SELECT_INTEGRATED_DATA_INFO_LIST: "/Measurement/SelectIntegratedDataInfoList",
        SELECT_INTEGRATED_DATA_INFO_PAGE: "/Measurement/SelectIntegratedDataInfoPage",
        SELECT_INTEGRATED_DATA_INFO_DETAIL: "/Measurement/SelectIntegratedDataInfoDetail",
        SELECT_ACTIVITY_LEVEL_LIST: "/Measurement/SelectActivityLevelList",
        SELECT_HEART_RATE_LIST: "/Measurement/SelectHeartRateList",
        SELECT_EWS_LIST: "/Measurement/SelectEwsList",
        SELECT_TEMPERATURE_LIST: "/Measurement/SelectTemperatureList",
        SELECT_SPO2_LIST: "/Measurement/SelectSpO2List",
        SELECT_RESP_LIST: "/Measurement/SelectRespList",
        SELECT_DEVICE_LAST_DATA: "/Measurement/SelectDeviceLastData",
        SELECT_ROOM_PATIENT_LIST: "/Measurement/SelectSickRoomPatientList",
        SELECT_ARRHYTHMIA_DESCRIPTION_LIST: "/Measurement/SelectArrhythmiaDescriptionList",
        SELECT_ARRHYTHMIA_EVENT_LIST: "/Measurement/SelectArrhythmiaEventList",
        // SELECT_ARRHYTHMIA_ALARM_SETTING: "/Measurement/SelectArrhythmiaAlarmSetting",
        // UPDATE_ARRHYTHMIA_ALARM_SETTING: "/Measurement/UpdateArrhythmiaAlarmSetting",
        SELECT_ARRHYTHMIA_SETTING_INFO: "/Measurement/SelectArrhythmiaSettingInfo",
        // UPDATE_ARRHYTHMIA_SETTING_INFO: "/Measurement/UpdateArrhythmiaSettingInfo",
        SELECT_ARRHYTHMIA_ALARM_PARAM_LIST: "/Measurement/SelectArrhythmiaAlarmParamList",
        SELECT_ARRHYTHMIA_ALARM_LIST: "/Measurement/SelectArrhythmiaAlarmList",
        UPDATE_ARRHYTHMIA_ALARM: "/Measurement/UpdateArrhythmiaAlarm",
        SELeCT_ORG_ARRHYTHMIA_ALARM_LIST: "/Measurement/SelectOrgArrhythmiaAlarmList",
        UPDATE_ORG_ARRHYTHMIA_ALARM_LIST: "/Measurement/UpdateOrgArrhythmiaAlarm",
        SELECT_ALARM_SETTING_ORG: "/Measurement/SelectAlarmSettingOrg",
        UPDATE_ALARM_SETTING_ORG: "/Measurement/UpdateAlarmSettingOrg",
        SELECT_ALARM_CLEAR_STATUS: "/Measurement/SelectAlarmClearStatus",
        UPDATE_ALARM_CLEAR_STATUS: "/Measurement/UpdateAlarmClearStatus",
        SELECT_ALARM_CLEAR_ORG: "/Measurement/SelectAlarmClearOrg",
        UPDATE_ALARM_CLEAR_ORG: "/Measurement/UpdateAlarmClearOrg",
        UPLOAD_EMR_STRIPS: "/Measurement/UploadEmrStrips",
    },
    BIO_SIGNAL: {
        SELECT_TREND_PAGE: "/BioSignal/SelectBioSignalsTrendDataPage",
        SELECT_TREND_LIST: "/BioSignal/SelectBioSignalsGraphicalTrendDataList",
        SELECT_EVENT_PAGE: "/BioSignal/SelectBioSignalEventSimplePage",
        SELECT_EVENT_INFO: "/BioSignal/SelectBioSignalEvent",
        DELETE_EVENT_INFO: "/BioSignal/DeleteBioSignalEvent",
        UPDATE_EVENT_INFO: "/BioSignal/UpdateBioSignalEvent",
        INSERT_EVENT_INFO: "/BioSignal/InsertBioSignalEvent",
        SELECT_MERGE_DATA_PAGE : "/BioSignal/SelectBioSignalsMergePage",
    },
    GLOBAL: {
        SELECT: "/Global/SelectGlobalSetting",
        INSERT: "/Global/InsertGlobalSetting",
        UPDATE: "/Global/UpdateGlobalSetting"
    },
    DEVICE: {
        SELECT: "/Device/SelectDeviceRegisterPage",
        UNUSED_SELECT: "/Device/SelectDeviceRegisterUnusedPage",
        INSERT: "/Device/InsertDeviceRegister",
        UPDATE: "/Device/UpdateDeviceRegister",
        DELETE: "/Device/DeleteDeviceRegister",
        SELECT_STATISTIC: "/Device/SelectDeviceRegisterCount",
        SELECT_DEVICE_USAGE_LIST: "/Device/SelectDeviceUsageList",
    },
    ARTERIOTONY: {
        SELECT: "/BioSignal/SelectBloodPressureList",
        SELECT_PAGE: "/BioSignal/SelectBloodPressurePage",
        INSERT: "/BioSignal/InsertBloodPressure",
        UPDATE: "/BioSignal/UpdateBloodPressure",
        DELETE: "/BioSignal/DeleteBloodPressure",
    },
    TEMP: {
        SELECT : "/BioSignal/SelectTemperatureList",
        SELECT_PAGE : "/BioSignal/SelectTemperaturePage",
        SELECT_LATEST : "/BioSignal/SelectTemperatureLast",
        INSERT: "/BioSignal/InsertTemperature",
        UPDATE: "/BioSignal/UpdateTemperature",
        DELETE: "/BioSignal/DeleteTemperature",
    },
    SP02: {
        SELECT : "/BioSignal/SelectSpO2",
        SELECT_PAGE : "/BioSignal/SelectSpO2Page",
        SELECT_LATEST : "/BioSignal/SelectSpO2Last",
        INSERT: "/BioSignal/InsertSpO2",
        UPDATE: "/BioSignal/UpdateSpO2",
        DELETE: "/BioSignal/DeleteSpO2",
    },
    DOCTOR: {
        PATIENT_LIST: "/Doctor/SelectHisPatientList"
    },
    ECG: {
        GET_ECG_FOR_STRIP: "/BioSignal/SelectEcgRawDataIndex",
        GET_ECG: "/BioSignal/SelectEcgRawData",
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
};
GBL.API.RESPONSE.CODE = {
    SUCCESS: 0x0000,
    INVALID_PARAMETER: 0x0001,
    DATABASE_ERROR: 0x0002,
    ACCOUNT_INFO_FAIL: 0x0003,
    AUTHORITY_ERROR: 0x0004,
    INCORRECT_DATA: 0x0005,
    SESSION_CLOSED: 0x00F1,
    ORGANIZATION_LOCKED: 0x0007,
    ACCOUNT_LOCKED: 0x0006,
};
GBL.API.SET_BASE_URL = function() {
    if((location.hostname.indexOf('localhost') !== -1 || location.hostname.indexOf("127.0.0.1") !== -1 || location.hostname.indexOf('test-') !== -1 || location.hostname.indexOf('staging-') !== -1 || location.hostname.indexOf('seersipm') !== -1 || location.hostname.indexOf('dev.') !== -1) === false) {
        showSiteLoadingLog(` 운영 서버 `, `#1e4df8`, `#ffffff`);
        GBL.API.SERVICE_TYPE = `RELEASE`;
        GBL.API.BASE_URL = "https://www.api.seersthync.com/mobiCAREConsole/API";   // release
        GBL.DEBUG.USE = false;

        // 추가 내용 정리
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        CUSTOM.CHART.CHART_USE_COLUMN.IS_USE_SHORT = true;
        processDashboardDomain();
        if (location.hostname.indexOf("10.") !== -1 || location.hostname.indexOf("192.") !== -1 || isOnPremisesDomain() === true || GBL.ON_PREMISE === true) {
            // 내부망에 https 구축을 해달라고 할때, 같은 도메인을 쓴다고 가정 해서 처리
            // 온프라미스에서 포트번호를 달리해서 사용하는 경우도 있어서
            // origin 는 프로토콜 + 호스트이름 + 포트
            if (location.origin.indexOf(`https`) !== -1) {
                GBL.API.BASE_URL = `https://${location.hostname}:8443/mobiCAREConsole/API`;
            }
            else {
                GBL.API.BASE_URL = `http://${location.hostname}:8080/mobiCAREConsole/API`;
            }
            if (isOnPremisesDomain() === true) {
                setOnPremisesApiDomain();
            }
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    else if(location.hostname.indexOf('staging-') !== -1) {
        showSiteLoadingLog(` 스테이징 서버 `, `#1e4df8`, `#ffffff`);
        GBL.API.SERVICE_TYPE = `STAGING`;
        GBL.API.BASE_URL = "https://www.api.seersthync.com/mobiCAREConsole/API";   // release
        GBL.DEBUG.USE = true;

        // 추가 내용 정리
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    else {
        showSiteLoadingLog(` 테스트 서버 `, `#1e4df8`, `#ffffff`);
        GBL.API.SERVICE_TYPE = `DEVELOPMENT`;
        GBL.API.SERVICE_ETC = `alarm`;
        // GBL.API.BASE_URL = "https://www.api.seersthync.com/mobiCAREConsole/API";   // release
        GBL.API.BASE_URL = "https://www.dev-api.seersthync.com/mobiCAREConsole/API";   // test
        // GBL.API.BASE_URL = "https://www.api.thync-samsung.com/mobiCAREConsole/API";   // test
        // GBL.API.BASE_URL = "https://www.hconnect-test-api.mobicareconsole.com/mobiCAREConsole/API";   // release
        // GBL.API.BASE_URL = "https://www.hconnect-dev.mobicareconsole.com/mobiCAREConsole/API";   // test
        // GBL.API.BASE_URL = "https://www.hconnect-staging-api.mobicareconsole.com/mobiCAREConsole/API";   // release
        // GBL.API.BASE_URL = "http://192.168.168.109:8080/mobiCAREConsole/API";   // test(삼성서울병원-보안강화개발서버)
        // GBL.API.BASE_URL = `http://192.168.0.165:8080/mobiCAREConsole/API`;   // release
        // GBL.API.BASE_URL = `http://192.168.0.78:8080/mobiCAREConsole/API`;   // test
        // GBL.API.BASE_URL = `http://192.168.0.98:8080/mobiCAREConsole/API`;   // release
        // GBL.API.BASE_URL = `http://192.168.0.138:8080/mobiCAREConsole/API`;   // test
        // GBL.API.BASE_URL = `http://192.168.168.197:8080/mobiCAREConsole/API`;   // test
        GBL.DEBUG.USE = true;

        // 추가 내용 정리
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        CUSTOM.CHART.CHART_USE_COLUMN.IS_USE_SHORT = true;
        processDashboardDomain();
        // 서비스 on-premise로 설치 후 localhost로 확인시 사용
        if (GBL.ON_PREMISE === true) {
            GBL.API.BASE_URL = `localhost:8080/mobiCAREConsole/API`;
            GBL.DEBUG.USE = false;
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
    // 추가 내용 정리
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    if(CUSTOM.CHART.CHART_USE_COLUMN.IS_USE_SHORT === true) {
        CUSTOM.CHART.CHART_USE_COLUMN.VALUE = CUSTOM.CHART.CHART_USE_COLUMN.SHORT.VALUE;
        CUSTOM.CHART.CHART_USE_COLUMN.SECONDS = CUSTOM.CHART.CHART_USE_COLUMN.SHORT.SECONDS;
        CUSTOM.CHART.CHART_USE_COLUMN.PACE_MAKER = CUSTOM.CHART.CHART_USE_COLUMN.SHORT.PACE_MAKER;
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
GBL.AUTOMATION = (typeof window !== "undefined") && (typeof window.__AUTOMATION__ !== "undefined") && (window.__AUTOMATION__ === true);

// 아래 영역에 custom 함수 재정의, 전역 변수 코드 작성
// 예시
// CUSTOM.CHART = {
//     IS_USE: true
// }
// GBL.API.FAKE[GBL.API.URL.ACCOUNT.LOGIN] = true; // true/false: true로 설정시 fake_api_json_.js를 init에 넣어 로딩한다. 이후 필요없을때 주석처리 또는 삭제
///////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 추가 소스는 아래에 > SET_BASE_URL() 항상 마지막 줄에 위치해야 함
// 로그인시 아이디기억, 자동로그인 여부 값 쿠키 기간
GBL.ACCOUNT.CHECK.COOKIE = {
    TERM: {
        REMEMBER_ID: 30, // days
        AUTO_LOGIN: 365
    }
}
GBL.ACCOUNT.CHECK.LOGIN_FAIL = {
    TYPE: "normal", // normal(실패만 알려줌), detail(자세히 알려줌)
    CODE: { // 아래 문구가 포함되는 걸 찾는다.
        NULL: "Account is null",
        INCORRECT: "The password is incorrect",
        BOTH: []
    },
    MESSAGE: {
        NULL: "계정이 존재하지 않습니다. 아이디와 비밀번호를 정확하게 입력하세요.",
        INCORRECT: "비밀번호가 정확하지 않습니다. 비밀번호를 정확하게 입력하세요.",
        BOTH: null,
        NORMAL: `로그인에 실패했습니다. 아이디와 비밀번호를 정확하게 입력하세요.`
    },
    GET_MESSAGE: function(code) {
        let msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.MESSAGE.BOTH;
        if(GBL.ACCOUNT.CHECK.LOGIN_FAIL.TYPE === "detail") {
            if(code.indexOf(GBL.ACCOUNT.CHECK.LOGIN_FAIL.CODE.NULL) !== -1) {
                msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.MESSAGE.NULL;
            }
            else if(code.indexOf(GBL.ACCOUNT.CHECK.LOGIN_FAIL.CODE.INCORRECT) !== -1) {
                msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.MESSAGE.INCORRECT;
            }
        }
        else {
            msg = GBL.ACCOUNT.CHECK.LOGIN_FAIL.MESSAGE.NORMAL;
        }
        return msg;
    }
}

GBL.DESIGN.HEADER_DETAIL_NAME = ".header-detail";
GBL.DESIGN.SUB_MENU_NAME = "#wrap_content .nav";
CUSTOM.MONITORING = {
    EMERGENCY: {
        SELECTOR: {
            NAME: {
                PARENT: ".patient_monitor",
                PARENT_FOR_DASHBOARD: ".patient_monitor_detail",
                CHILD: ".patient_info"
            }
        }
    }
}

GBL.SITE_MENU.URL =  {
    PATIENT_LIST: "/monitoring/index",
    PATIENT_VIEW: ["/full-monitoring/select", "/monitoring/view" , "/dashboard_room/select"],
};

// 소켓통신 + 실시간 챠트 처리시 추가 전역 변수
CUSTOM.DEVICE = {
    TYPE: {
        CODE: {
            ECG: 1,
            TEMPERATURE: 2,
            SPO2: 3,
            HEARTRATE: 4,
            BLOOD_PRESSURE: 6,
            TAG: 8,
            DEVICE_STATUS: 9,
            RING_BLOOD_PRESSURE: 10,
            CHARM_BLOOD_PRESSURE: 11,
        },
        STR: {
            ECG: "ECG",
            TEMPERATURE: "TEMPERATURE",
            TEMP: "TEMP",
            TAG: "TAG",
            SPO2: "SPO2",
            SPO2_PPG: "SPO2_PPG",
            RING_BLOOD_PRESSURE: "RING_BLOOD_PRESSURE",
            CHARM_BLOOD_PRESSURE: "CHARM_BLOOD_PRESSURE",
        },
        PREFIX_ADDRESS: {
            ECG: "08:D5:C0:5",
            TEMPERATURE: "08:D5:C0:6",
            SPO2: "08:D5:C0:4", // 00:1C:05:FF:3A:CC, 08:D5:C0:00:74:A9
            TAG: "08:D5:C0:1",
            BLOOD_PRESSURE: "08:D5:C0:7",
        },
        TITLE: {}
    },
    RETURN: {
        STATUS: {
            CODE: {
                NORMAL: 0,
                RETURN: 1
            }
        }
    },
    STATUS: {
        CODE: {
            NONE: 0,
            RECODING_START: 1,
            BLE_CONNECTED: 2,
            LEAD_ON: 3,
            LEAD_OFF: 4,
            BLE_DISCONNECTED: 5,
            RECORDING_STOP: 6,
            RECORDING_FORCE_STOP: 7,
            DEFAULT: 99
        },
        STR: {
            0: "NONE",
            1: "Recording Start",
            2: "Connect",//"BLE Connected",
            3: "LEAD ON",
            4: "LEAD OFF",
            5: "Disconnect",//"BLE Disconnected",
            6: "Recording Stop",
            7: "Recording Force Stop",
            99: "-"
        }
    },
    DATA: {
        TYPE: {
            CODE: {
                ACT: 1,
                HEART: 2,
                EWS: 16,
                TEMPERATURE: 32,
                SPO2: 48,
                RESP: 99,
                PVC: 999,
                NBP: 998
            },
            STR: []
        }
    },
    MONITORING_COLOR: {
        'ECG': {
            'EWS': "#ffffff",
            'ECG': "#00FF22",
            'PVC': "#00FF22",
            'RESP': "#EEFF00",
            'RESP_FILTER': "invert(8%) sepia(32%) saturate(2960%) hue-rotate(2deg) brightness(105%) contrast(108%)"
        },
        'SPO2': {
            'SP': "#00FFFF"
        },
        'TEMP': {
            'TEMP': "#FF5499",
            'TEMP_FILTER': "none"
        },
        'NBP': {
            'NBP': "#ad0116",
            'NBP_FILTER': "brightness(0) saturate(100%) invert(8%) sepia(81%) saturate(7444%) hue-rotate(349deg) brightness(89%) contrast(102%)"
        },
        'NOT_USE': "#888888"
    }
}
Object.keys(CUSTOM.DEVICE.DATA.TYPE.CODE).forEach(function(v){
    let value = v;
    if(v == "TEMPERATURE") {
        value = "TEMP"
    }
    CUSTOM.DEVICE.DATA.TYPE.STR[CUSTOM.DEVICE.DATA.TYPE.CODE[v]] = value;
})
CUSTOM.DEVICE.TYPE.TITLE[CUSTOM.DEVICE.TYPE.CODE.ECG] = "심전도패치";
CUSTOM.DEVICE.TYPE.TITLE[CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE] = "체온패치";
CUSTOM.DEVICE.TYPE.TITLE[CUSTOM.DEVICE.TYPE.CODE.SPO2] = "산소포화도";
CUSTOM.DEVICE.TYPE.TITLE[CUSTOM.DEVICE.TYPE.CODE.TAG] = "기타기기";

CUSTOM.MEASUREMENT = {
    STATUS: {
        CODE: {
            NONE: 0,
            WAITING: 1,
            RECODING_START: 2,
            RECODING_END: 3,
            COMPLETED: 8,
            DELETE: 10
        },
        NAME: {
            NONE: `NONE`,
            WAITING: `대기`,
            RECODING_START: `측정중`,
            RECODING_END: `완료`,
            COMPLETED: `종료`,
            DELETE: `삭제`,
        },
        TITLE: {}
    },
    STATUS_TITLE: {},
    // RESPONSE: null,
    // SET_INIT: function() {
    //     CUSTOM.MEASUREMENT.RESPONSE = null;
    // },
    RESPONSE: {
        CODE: {
            NONE: 0,
            COUNTERACT: 1,
            END: 2,
            STAND_BY: 5,
            NONE_DEVICE: 999
        },
        TITLE: {}
    },
    ROOM_NUMBER: "101",
    TYPE: {
        EMERGENCY: "ET",
        MONITORING: "BM"
    },
    RESPOND: {
        CODE: {
            NONE: 0,// 아무것도 안함.
            ING: 1, // 대응중
            END: 2  // 해제
        }
    }
};
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.WAITING] = CUSTOM.MEASUREMENT.STATUS.NAME.WAITING;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START] = CUSTOM.MEASUREMENT.STATUS.NAME.RECODING_START;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END] = CUSTOM.MEASUREMENT.STATUS.NAME.RECODING_END;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED] = CUSTOM.MEASUREMENT.STATUS.NAME.COMPLETED;
CUSTOM.MEASUREMENT.RESPONSE.TITLE[CUSTOM.MEASUREMENT.RESPONSE.CODE.COUNTERACT] = "";
CUSTOM.MEASUREMENT.RESPONSE.TITLE[CUSTOM.MEASUREMENT.RESPONSE.CODE.NONE] = "Monitoring";
CUSTOM.MEASUREMENT.RESPONSE.TITLE[CUSTOM.MEASUREMENT.RESPONSE.CODE.STAND_BY] = "Stand By";
CUSTOM.MEASUREMENT.RESPONSE.TITLE[CUSTOM.MEASUREMENT.RESPONSE.CODE.END] = "Clear";
CUSTOM.MEASUREMENT.RESPONSE.TITLE[CUSTOM.MEASUREMENT.RESPONSE.CODE.NONE_DEVICE] = "의료기기 없음";

// CUSTOM.GATEWAY_REFRESH = {
//     OBJ: null,
//     IS_USE: true,
//     TERM: 1000 * 30, // 30초 주기
// }

// 모니터링 경보처리를 위해, 전체보기/ 병상보기를 위해
CUSTOM.MEASUREMENT_INFO = {
    list: {},
    selected: null
};

/**
 * @constant
 * @typedef {object} CUSTOM.CHART
 * @property {boolean} IS_USE 챠트 사용 여부
 * @property {number} CHECK_BATTERY low battery 체크 값
 * @property {boolean} USE_PACEMAKER_LINE 페이스메이커 표시 유무
 * @property {string} ARRHYTHMIA_WARNING_TYPE 부정맥 표시 방법(blink/ background)
 * @property {string} CHOICE_MEASUREMENT_FOR_CLONE 대시보드에서 특정 측정 클릭시 해당 측정의 측정코드
 * @property {object} WORKER 로딩된 worker 파일 객체
 * @property {object} CHART_USE_COLUMN 심전도에서 (seconds, value, 페이스메이커) 에 해당하는 칼럼명 정의
 * @property {object} STACK 그래프를 그릴때 구간을 그린 후 이전 구간의 데이타를 남겨, 지워지게하기 위한 처리 정의, 향후 무조건 사용으로 변경할 수 있다.
 * @property {object} CONFIG 그래프 종류별 설정을 정의
 * @description 스트림을 가공할때 사용하는 조건의 값을 정의하는 상수(1차 까지만 설명, 2차 부터는 object 안에 직접 설명)
 */
CUSTOM.CHART = {
    /**
     * @type {boolean}
     * @description 챠트 사용 여부
     */
    IS_USE: true,
    /**
     * @type {number}
     * @description low battery 체크 값
     */
    CHECK_BATTERY: 5,
    CHECK_BATTERY_RING_BLOOD_PRESSURE: 30,
    CHECK_BATTERY_CHARM_BLOOD_PRESSURE: 25,
    BATTERY_FOR_MILLI_VOLT: {
        'CHECK': {
            'ECG': 2750,
            'TEMP': 2750,
            'SPO2': 2750,
        },
        'NEW': {
            'ECG': 2990,
            'TEMP': 2990,
            'SPO2': 2990,
        },
        'CHECK_TERM': {
            'ECG': 60 * 60 * 4, //단위 seconds, 4시간
            'TEMP': 60 * 60 * 4, //단위 seconds, 4시간
            'SPO2': 60 * 60 * 4, //단위 seconds, 4시간
        }
    },
    /**
     * @type {boolean}
     * @description 페이스메이커 표시 유무
     */
    USE_PACEMAKER_LINE: true,
    /**
     * @type {string}
     * @description 부정맥 표시 방법(blink/ background)
     */
    ARRHYTHMIA_WARNING_TYPE: "blink",
    /**
     * @type {string}
     * @description 대시보드에서 특정 측정 클릭시 해당 측정의 측정코드
     */
    CHOICE_MEASUREMENT_FOR_CLONE: null,
    /**
     * @type {object}
     * @description 로딩된 worker 파일 객체
     */
    WORKER: null,
    /**
     * @type {object}
     * @description 심전도에서 (seconds, value, 페이스메이커) 에 해당하는 칼럼명 정의
     */
    CHART_USE_COLUMN: {
        /**
         * @type {boolean}
         * @description 심전도 단축명 사용 여부
         */
        IS_USE_SHORT: false,
        /**
         * @type {object}
         * @description 심전도 일반 칼럼명
         */
        NORMAL: {
            SECONDS: "seconds",
            VALUE: "value",
            PACE_MAKER: "p"
        },
        /**
         * @type {object}
         * @description 심전도 단축 칼럼명
         */
        SHORT: {
            SECONDS: "s",
            VALUE: "v",
            PACE_MAKER: "p"
        },
        /**
         * @type {string}
         * @description 심전도 최종 시간 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        SECONDS: "seconds",
        /**
         * @type {string}
         * @description 심전도 최종 값 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        VALUE: "value",
        /**
         * @type {string}
         * @description 심전도 최종 페이스메이커 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        PACE_MAKER: "p"
    },
    /**
     * @type {object}
     * @description 그래프 종류별 설정을 정의
     */
    CONFIG: {
        /**
         * @type {object}
         * @description 심전도 정의
         */
        ECG: {
            /**
             * @type {boolean}
             * @description 심전도 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 심전도 데이타 키 명
             */
            receiveVariable: "ecgDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': null,
                    'chartId': "ECG_chart_{measurementCode}"
                },
                'detail': {
                    'valueId': null,
                    'maxValueId': null,
                    'minValueId': null,
                    'chartId': "ECG_chart_view_{measurementCode}",
                },
                'alarmId': null
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            chartObjectForNew: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#74DF00",
                sensitivity: {
                    /**
                     * @type {object}
                     * @description 심전도 표준 범위(최초값 설정시 사용)
                     */
                    default: {
                        min: -1,
                        max: +3
                    }
                }
            },
        },
        /**
         * @type {object}
         * @description heart rate 정의
         */
        HEART: {
            /**
             * @type {boolean}
             * @description heart rate 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 heart rate 데이타 키 명
             */
            receiveVariable: "heartRateDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "HEART_value_{measurementCode}",
                    'chartId': null
                },
                'detail': {
                    'valueId': "hrVal_{measurementCode}",
                    'maxValueId': "hrMax_{measurementCode}",
                    'minValueId': "hrMin_{measurementCode}",
                    // 'chartId': "hrChart_{measurementCode}",
                    'chartId': null
                },
                'alarmId': "HEART_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#EED011"
            }
        },
        /**
         * @type {object}
         * @description activity 정의
         */
        ACT: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: false,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 heart rate 데이타 키 명
             */
            receiveVariable: "activityLevelDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "ACT_value_{measurementCode}",
                    'chartId': "ACT_chart_{measurementCode}"
                },
                'detail': {
                    'valueId': "actVal_{measurementCode}",
                    'maxValueId': "actMax_{measurementCode}",
                    'minValueId': "actMin_{measurementCode}",
                    'chartId': "actChart_{measurementCode}",
                },
                'chartColor': "#5882FA",
                'alarmId': null
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#5882FA"
            }
        },
        /**
         * @type {object}
         * @description ews 정의
         */
        EWS: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 heart rate 데이타 키 명
             */
            receiveVariable: "ewsDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "EWS_value_{measurementCode}",
                    // 'chartId': "EWS_chart_{measurementCode}"
                    'chartId': null
                },
                'detail': {
                    'valueId': "ewsVal_{measurementCode}",
                    'maxValueId': "ewsMax_{measurementCode}",
                    'minValueId': "ewsMin_{measurementCode}",
                    // 'chartId': "ewsChart_{measurementCode}",
                    'chartId': null
                },
                'chartColor': "#A4A4A4",
                'alarmId': "EWS_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#FFFFFF"
            }
        },
        /**
         * @type {object}
         * @description 체온 정의
         */
        TEMP: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.TEMPERATURE,
            /**
             * @type {string}
             * @description 스트림에서 체온 데이타 키 명
             */
            receiveVariable: "tempDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "TEMP_value_{measurementCode}",
                    // 'chartId': "TEMP_chart_{measurementCode}"
                    'chartId': null
                },
                'detail': {
                    'valueId': "tempVal_{measurementCode}",
                    'maxValueId': "tempMax_{measurementCode}",
                    'minValueId': "tempMin_{measurementCode}",
                    // 'chartId': "tempChart_{measurementCode}",
                    'chartId': null,
                },
                'chartColor': "#EED011",
                'alarmId': "TEMP_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#f30320"
            }
        },
        /**
         * @type {object}
         * @description 산소포화도(숫자용) 정의
         */
        SPO2: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.SPO2,
            /**
             * @type {string}
             * @description 스트림에서 체온 데이타 키 명
             */
            receiveVariable: "spO2DataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "SPO2_value_{measurementCode}",
                    // 'chartId': "SPO2_chart_{measurementCode}"
                    'chartId': null
                },
                'detail': {
                    'valueId': "spo2Val_{measurementCode}",
                    'maxValueId': "spo2Max_{measurementCode}",
                    'minValueId': "spo2Min_{measurementCode}",
                    // 'chartId': "SPO2_chart_view_{measurementCode}",
                    'chartId': null
                },
                'chartColor': "#dd44a5",
                'alarmId': "SPO2_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#5882FA"
            }
        },
        /**
         * @type {object}
         * @description 산소포화도(그래프용) 정의
         */
        SPO2_PPG: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.SPO2,
            /**
             * @type {string}
             * @description 스트림에서 체온 데이타 키 명
             */
            receiveVariable: "ppgDataList", // ppgDataList (그래프용)
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': null,
                    'chartId': "SPO2_chart_{measurementCode}"
                    // 'chartId': null
                },
                'detail': {
                    'valueId': null,
                    'maxValueId': null,
                    'minValueId': null,
                    'chartId': "SPO2_chart_view_{measurementCode}",
                    // 'chartId': null
                },
                'chartColor': "#dd44a5",
                'alarmId': "SPO2_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#5882FA"
            }
        },
        /**
         * @type {object}
         * @description 호흡수 정의
         */
        RESP: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 체온 데이타 키 명
             */
            receiveVariable: "respDataList",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "RESP_value_{measurementCode}",
                    // 'chartId': "RESP_chart_{measurementCode}"
                    'chartId': null
                },
                'detail': {
                    'valueId': "respVal_{measurementCode}",
                    'maxValueId': "respMax_{measurementCode}",
                    'minValueId': "respMin_{measurementCode}",
                    // 'chartId': "respChart_{measurementCode}",
                    'chartId': null
                },
                'chartColor': "#e83305",
                'alarmId': "RESP_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#58fac7"
            }
        },
        /**
         * @type {object}
         * @description PVC 정의
         */
        PVC: {
            /**
             * @type {boolean}
             * @description activity 사용 여부 정의
             */
            use: true,
            /**
             * @type {string}
             * @description 해당 데이타를 보내는 장비 종류
             */
            deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG,
            /**
             * @type {string}
             * @description 스트림에서 체온 데이타 키 명
             */
            receiveVariable: "pvcCountData",
            /**
             * @type {object}
             * @description 목록과 상세에서 사용되는 값, 그래프 dom id 설정
             */
            viewInfo: {
                'list': {
                    'valueId': "PVC_value_{measurementCode}",
                    // 'chartId': "RESP_chart_{measurementCode}"
                    'chartId': null
                },
                'detail': {
                    'valueId': "pvcVal_{measurementCode}",
                    'maxValueId': "pvcMax_{measurementCode}",
                    'minValueId': "pvcMin_{measurementCode}",
                    // 'chartId': "respChart_{measurementCode}",
                    'chartId': null
                },
                'chartColor': "#e83305",
                'alarmId': "PVC_MUTE_{measurementCode}"
            },
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            chartObject: {},
            /**
             * @type {object}
             * @description 측정별(상세) d3 객체
             */
            chartObjectForFocus: {},
            /**
             * @type {object}
             * @description 챠트 생성시 사용되는 옵션
             */
            chartOption: {
                fill: "none",
                stroke_width: 1,
                stroke_color: "#58fac7"
            }
        },
        /**
         * @type {object}
         * @description 제외할 측정 정보
         */
        IGNORE: {
            use: false,
            codes: [
                // "SEERS_2112150016_J581",
                // "SEERS_2112151858_SMD5",
                // "SEERS_2112151814_8A3W",
                // "SEERS_2112151819_A787",
                // "SEERS_2112151817_AWV7",
                // "SEERS_2112151902_WQTV",
                // "SEERS_2112161014_3LFS",
                // "SEERS_2112151815_3677",
                // "SEERS_2112161025_A773",
                // "SEERS_2112151816_8646",
                // "SEERS_2112151859_13RW",
                // "SEERS_2112151818_72EQ",
            ]
            // codes: []
        },
        /**
         * @type {object}
         * @description 데이타 확인이 필요한 측정 정보(현재 거의 사용하지 않으며, 로그가 필요한 정규화가 되지 않았다.)
         */
        LOG: {
            codes: [
                // "SEERS_2112150016_BEV1"
            ]
        }
    }
}
CUSTOM.MODULE['socket'] = {
    RECEIVE: {
        COUNT: {
            ECG: {},
            TEMPERATURE: {}
        }
    },
    STOMP: {
        CLIENT: null,
        CLIENT_KEY: {
            DATA: null,
            EVENT: null
        },
        SUBSCRIBE: {},
        MULTI_SUBSCRIBE: {
            NORMAL: {},
            SIMPLE: {}
        }
    }
}

// 생체신호 이벤트 처리
CUSTOM.BIO_SIGNAL = {
    DATA_TYPE: {
        TREND: 0,
        EVENT: 1
    },
    EVENT_TYPE: {
        MANUAL: 10,
        ARRHYTHMIA_MANUAL: 20
    }
}

// 대시보드 도메인인지 확인하여, 기본 링크 변경
const processDashboardDomain = function() {
    if((GBL.API.SERVICE_TYPE === `RELEASE` && document.location.origin.indexOf("dashboard.seersthync.com") !== -1) || (GBL.API.SERVICE_TYPE === `DEVELOPMENT` && document.location.origin.indexOf("127.0.0.1") !== -1 && GBL.API.SERVICE_ETC !== `alarm`)) {
        GBL.DESIGN.DEFAULT_CONTROLLER = `full-monitoring`;
        GBL.DESIGN.DEFAULT_ACTION = `select`;
        GBL.ACCOUNT.AFTER_LOGIN_URL = `/full-monitoring/select`;

    }
    if((GBL.API.SERVICE_TYPE === `RELEASE` && document.location.origin.indexOf("alarm.seersthync.com") !== -1) || (GBL.API.SERVICE_TYPE === `DEVELOPMENT` && document.location.origin.indexOf("127.0.0.1") !== -1 && GBL.API.SERVICE_ETC === `alarm`)) {
        GBL.DESIGN.DEFAULT_CONTROLLER = `alarm-monitoring`;
        GBL.DESIGN.DEFAULT_ACTION = `index`;
        GBL.ACCOUNT.AFTER_LOGIN_URL = `/alarm-monitoring/index`;

    }
}
// 대시보드 도메인인지 확인하여, 기본 링크 변경
const isOnPremisesDomain = function() {
    if (location.hostname.indexOf('.mex-us.kr') !== -1) {
        return true;
    }
    return false;
}
// on-premises 가정
const setOnPremisesApiDomain = function() {
    if (location.origin.indexOf(`https`) !== -1) {
        GBL.API.BASE_URL = `https://192.168.0.1:8443/mobiCAREConsole/API`
    }
    else {
        GBL.API.BASE_URL = `http://192.168.0.1:8080/mobiCAREConsole/API`
    }
}

/*
* 테마 적용 관련 GLOBAL 변수 추가 2023.05.03
*
* @CUSTOM.CONNECT_HIS : HIS 시스템 연동 여부 1 : 연동 , 0 : 미연동
* @CUSTOM.DEVICE_MANAGEMENT : 장치관리 여부 1: 병원 관리 , 0 : SEERS 관리
* @CUSTOM.DESIGN.SUB_MENU_COLOR : 왼쪽 서브 메뉴 탭 HOVER 색 ST , @type String
* @CUSTOM.DESIGN.HEADER_GRADIENT_START : 맨 상단 헤더 그라데이션 시작 색 , @type String
* @CUSTOM.DESIGN.HEADER_GRADIENT_END : 맨 상단 헤더 그라데이션 종료 색 , @type String
* */
CUSTOM.CONNECT_HIS = 0;
CUSTOM.DEVICE_MANAGEMENT = 0;
CUSTOM.DESIGN = {
    "CUSTOM_YN" : 0,
    "SUB_MENU_COLOR" : "#08f",
    "HEADER_GRADIENT_START" : "#002244",
    "HEADER_GRADIENT_END" : "#0066BB"
};

GBL.API.SET_BASE_URL();
///////////////////////////////////////////////////////////////////////////////////////////////////////////////