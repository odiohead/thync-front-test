const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse nurse_main",
        VIEW: "nurse nurse_main"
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
        NULL: {
            CODE: "NULL9999999"
        },
        HEADER: {
            MESSAGE: {
                TITLE: "관리",
                INFO: "담당 병동, 병실, 병상을 생성하고 관리합니다. 또한 환자를 등록하고, 생체신호 장비를 관리합니다."
            }
        },
        CONTENT_NAME: {
            ward: "datasForWard",
            room: "datasForRoom",
            bed: "datasForBed"
        },
        INFO: {
            ward: {
                "callback": {
                    "controller": "ward",
                    "name": "SelectWard",
                    "delay": 1
                },
                "template": "dataTableForWard",
                "contentName": null
            },
            room: {
                "callback": {
                    "controller": "ward",
                    "name": "SelectSickRoom",
                    "delay": 1
                },
                "template": "dataTableForRoom",
                "contentName": null
            },
            bed: {
                "callback": {
                    "controller": "bed",
                    "name": "SelectSickBed",
                    "delay": 1
                },
                "template": "dataTableForBed",
                "contentName": null
            }
        }
    },
    UTIL: {
        EVENT : {
            BED_ADD: function(choiceObjHtml, html) {
                let selectObj = $(choiceObjHtml);
                let ward = selectObj.data("ward");
                let wardCode = selectObj.data("wardCode");
                let sickRoom = selectObj.data("sickRoom");
                let sickRoomCode = selectObj.data("sickRoomCode");

                let templateValue = {
                    id: "modalProcess",
                    processTitle: "등록",
                    ward: ward,
                    wardCode: wardCode,
                    sickRoom: sickRoom,
                    sickRoomCode: sickRoomCode

                }
                let m = new modal(templateValue);
                m.open(html, templateValue, CONST.UTIL.EVENT.BED_ADD_POST);
            },
            BED_ADD_POST: function() {
                CUSTOM.EVENT.HTML.push("#dataFormForBed");
                $("#dataFormForBed").submit(CONST.UTIL.EVENT.BED_DATA_PROCESS);
            },
            BED_DATA_PROCESS: function() {
                let successFunction = function(response, obj, passingParameter = null) {
                    if(response != null) {
                        if(passingParameter !== null) {
                            modal.globalClose(passingParameter.id);
                        }
                    }
                }
                let dataFormId = "dataFormForBed";
                let form = etc.formParser(dataFormId);

                if(etc.formCheck(dataFormId) === true) {
                    let passingParams = {
                        requestUserCode: GBL.ACCOUNT.INFO.userCode,
                        organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                        wardCode: form.wardCode,
                        sickRoomCode: form.sickRoomCode,
                        sickBed: form.sickBed,
                        etc: null,
                    }

                    custom.request.api(GBL.API.URL.MANAGER.SICK_BED.INSERT, passingParams, successFunction, {id: form.modalId});
                }
                return false;
            },
        },
        /**
         *
         * @param {returnType} string list(자체)/parsing(code/value)
         * @param {allInclude} string false/첫번째 텍스트
         * @returns {object}
         */
        SYNC_GET_LIST_NEW: function(includeSick = {room: false, bed: false}) { //list(자체), parsing(code/value 의 밸류)
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                includeSickRoom: includeSick.room,
                includeSickBed: includeSick.bed,
            }
            let response = custom.request.api(GBL.API.URL.MANAGER.WARD.SELECT, passingParams);
            return response;
        },
    },
    INIT: function() {
        CONST.DATA.INFO.ward.contentName = CONST.DATA.CONTENT_NAME.ward;
        CONST.DATA.INFO.room.contentName = CONST.DATA.CONTENT_NAME.room;
        CONST.DATA.INFO.bed.contentName = CONST.DATA.CONTENT_NAME.bed;
    }
}
CONST.INIT();