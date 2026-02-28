export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse patient_vital",
        VIEW: "nurse monitoring_patient" // warning
    },
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    TAB_NAME: {
        ONE: "#tab-1",
        TWO: "#tab-2",
        THREE: "#tab-3",
        FOUR: "#tab-4",
        FIVE: "#tab-5",
        SIX: "#tab-6"
    },
    DATA: {
        HEADER: {
            MESSAGE: {
                TITLE: "모니터링",
                INFO: "담당 환자들의 생체신호를 실시간으로 모니터링 합니다."
            }
        },
        CONTENT_NAME: {
            index: "datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "monitoring",
                    "name": "SelectMeasurementInfoList",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        }
    },
    UTIL: {

    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
    }
}
CONST.INIT();