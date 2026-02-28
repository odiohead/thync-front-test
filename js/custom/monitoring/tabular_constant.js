export const CONST = {
    PAGING: {
        DATA: {
            PAGE: {
                PER_COUNT: 10,
                PER_PAGE: 10
            }
        }
    },
    DATA: {
        CONTENT_NAME: {
            index: "tabular-datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "tabular",
                    "name": "SelectBioSignalsTrendDataPage",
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