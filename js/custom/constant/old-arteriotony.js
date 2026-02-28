export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse monitoring_patient arteriotony"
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
        HEADER: {
            MESSAGE: {
                TITLE: "관리",
                INFO: "담당 병동,병상을 생성하고 관리합니다.또한 환자를 등록하고, 생체신호 장비를 관리합니다."
            }
        },
        CONTENT_NAME: {
            index: "arteriotonylist",
            dataBloodList : "arteriotonylist",
            modalSuccess : "modalSuccess"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "arteriotony",
                    "name": "SelectArteriotonyList",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            },
            dataBloodList: {
                "callback": {
                    "controller": "arteriotony",
                    "name": "SelectArteriotonyList",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            },
            modalSuccess: {
                "callback": {
                    "controller": "arteriotony",
                    "name": "modalSuccess",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        }
    },
    UTIL: {
        SYNC_LATEST_SP02: function (measurementCode) {
            // 아래 부분에 실제 코드를 작성해주세요.
            // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
            // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
            // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode : measurementCode

            }
            let result = {
                value: "-",
                recordDateTime: null
            }
            let response = custom.request.api(GBL.API.URL.SP02.SELECT_LATEST, passingParams);
            if(response.result === true) {
                if(response.spO2){
                    return response.spO2;
                }else{
                    return result;
                }
            }
            return result;
        },
        SYNC_LATEST_TEMP: function (measurementCode) {
            // 아래 부분에 실제 코드를 작성해주세요.
            // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
            // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
            // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode : measurementCode
            }
            let result = {
                value: "-",
                recordDateTime: null
            }
            let response = custom.request.api(GBL.API.URL.TEMP.SELECT_LATEST, passingParams);
            if(response.result === true) {
                if(response.temperature){
                    return response.temperature;
                }else{
                    return result;
                }
            }
            return result;
        },
        SYNC_LATEST_ARTERIOTONY: function (measurementCode) {
            // 아래 부분에 실제 코드를 작성해주세요.
            // 데이타가 있다면 해당 데이타만 응답해주는 것으로, 없으면 null 리턴
            // GBL.API.URL.ARTERIOTONY.SELECT_PAGE 로 처리가 가능해 보이네요.
            // 정렬 문제는 강경호 선임과 이야기해서 해결해보세요.
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode : measurementCode,
                pageNumber : "1",
                count : "1",
                order : "DESC"
            }
            let result = {
                diastolic: "-",
                systolic: "-",
                pulse: "-",
                recordDateTime: null
            }
            let response = custom.request.api(GBL.API.URL.ARTERIOTONY.SELECT_PAGE, passingParams);
            if(response.result === true) {
                if(response.bloodPressureList !== null) {
                    if(response.bloodPressureList.length > 0) {
                        return response.bloodPressureList[0]
                    }
                }
                return result;
            }
            return result;
        }

    },

    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
        CONST.DATA.INFO.dataBloodList.contentName = CONST.DATA.CONTENT_NAME.dataBloodList;
        CONST.DATA.INFO.modalSuccess.contentName = CONST.DATA.CONTENT_NAME.modalSuccess;

    }
}
CONST.INIT();