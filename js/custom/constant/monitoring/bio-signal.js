export const CONST = {
    SAVE_DATA_TYPE: {
        PATCH: 1,
        USER: 2,
        HIS: 5
    },
    DATA_TYPE: {
        TREND: 0,
        EVENT: 1
    },
    EVENT_TYPE: {
        CODE: {
            NONE: 0,
            ARRHYTHMIA: 1,
            ST: 2,
            HR: 3,
            SPO2: 4,
            RESP: 5,
            TEMP: 6,
            MANUAL: 10,
            MANUAL_ARRHYTHMIA: 20,
        },
        STRING: {}
    },
    REPORT_TYPE: {
        CODE: {
            NONE: 0,
            REPORT: 1,
            PRINT: 2
        }
    },
    EVENT_ARRHYTHMIA_TYPE: {
        CODE: {
            DEFAULT: 0, // 알고리즘 검출
            CUSTOM: 1 // 수동입력
        }
    },
    INIT: function() {
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.NONE] = "-";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.ARRHYTHMIA] = "부정맥";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.ST] = "ST segment";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.HR] = "심박";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.SPO2] = "산소포화도";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.RESP] = "호흡수";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.TEMP] = "체온";
        CONST.EVENT_TYPE.STRING[CONST.EVENT_TYPE.CODE.MANUAL] = "manual event";

    }
}
CONST.INIT();