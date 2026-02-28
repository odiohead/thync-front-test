const html = await import(`/template/${GBL.DESIGN.THEME}/content/device.js${ver_string}`);
export const CONST = {
    PARENT_CLASS: {
        INDEX: "nurse nurse_device",
        VIEW: "nurse nurse_device"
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
                INFO: "담당 병동, 병실, 병상을 생성하고 관리합니다. 또한 환자를 등록하고, 생체신호 장비를 관리합니다."
            }
        },
        CONTENT_NAME: {
            index: "datas",
            indexForReturn: "datasForReturn"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "device",
                    "name": "SelectDeviceRegisterPage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null,
                "type": "normal"
            },
            indexForReturn: {
                "callback": {
                    "controller": "device",
                    "name": "SelectDeviceRegisterPage",
                    "delay": 100
                },
                "template": "dataTableForReturn",
                "contentName": null,
                "type": "return"
            }
        }
    },
    UTIL: {
        ON_MEASUREMENT: {
            DEVICE_LIST: null,
            UPDATE_CHECK: function(type, macAddress) {
                let originalObj = null;
                let result = {
                    type: null,
                    id: null
                }
                if(CONST.UTIL.ON_MEASUREMENT.DEVICE_LIST !== null) {
                    for(let i = 0; i < CONST.UTIL.ON_MEASUREMENT.DEVICE_LIST.length; i++) {
                        if(CONST.UTIL.ON_MEASUREMENT.DEVICE_LIST[i].deviceType == type) {
                            originalObj = CONST.UTIL.ON_MEASUREMENT.DEVICE_LIST[i];
                        }
                    }
                }
                // 등록
                if(originalObj == null && macAddress != null && macAddress != "") {
                    result = {
                        type: "insert",
                        id: null
                    }
                    return result;
                }
                else if(originalObj != null) {
                    // 삭제
                    if(originalObj.macAddress != null && (macAddress == null || macAddress == "")) {
                        result = {
                            type: "delete",
                            id: originalObj.deviceInfoId
                        }
                        return result;
                    }
                    // 수정
                    else if(originalObj.macAddress != macAddress) {
                        result = {
                            type: "update",
                            id: originalObj.deviceInfoId
                        }
                        return result;
                    }
                }
                return result;
            },
            RUN_PROCESS: function(type, measurementCode, serialNumber, macAddress, deviceCode) {
                let check = CONST.UTIL.ON_MEASUREMENT.UPDATE_CHECK(type, macAddress);
                let response = null;
                if(check.type == "insert") {
                    let deviceParam = {
                        deviceType: type,
                        serialNumber: serialNumber,
                        macAddress: macAddress,
                        deviceCode: deviceCode
                    }
                    response = CONST.UTIL.ON_MEASUREMENT.INSERT(measurementCode, deviceParam);
                    if(response.result === false) {
                        let msg = `${CUSTOM.DEVICE.TYPE.TITLE[check.type]} 장비를 등록하지 못했습니다. 새로고침 후 다시 시도해주세요!`;
                        Seers.Loader.moduleLoad("alert", "index", {msg: msg, id: "alert"});
                        return false;
                    }
                }
                else if(check.type == "update") {
                    let deviceParam = {
                        deviceInfoId: check.id,
                        deviceType: type,
                        serialNumber: serialNumber,
                        macAddress: macAddress,
                        deviceCode: deviceCode
                    }
                    response = CONST.UTIL.ON_MEASUREMENT.UPDATE(measurementCode, deviceParam);
                    if(response.result === false) {
                        let msg = `${CUSTOM.DEVICE.TYPE.TITLE[check.type]} 장비를 수정하지 못했습니다. 새로고침 후 다시 시도해주세요!`;
                        Seers.Loader.moduleLoad("alert", "index", {msg: msg, id: "alert"});
                        return false;
                    }
                }
                else if(check.type == "delete") {
                    response = CONST.UTIL.ON_MEASUREMENT.DELETE(measurementCode, check.id);
                    if(response.result === false) {
                        let msg = `${CUSTOM.DEVICE.TYPE.TITLE[check.type]} 장비를 삭제하지 못했습니다. 새로고침 후 다시 시도해주세요!`;
                        Seers.Loader.moduleLoad("alert", "index", {msg: msg, id: "alert"});
                        return false;
                    }
                }
                return true;
            },

            UPDATE: function(measurementCode = null, deviceInfo = null) {
                if(measurementCode == null || deviceInfo == null) {
                    return true;
                }
                let passingParams = {
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    requestUserCode: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: measurementCode,
                    deviceInfoId: deviceInfo.deviceInfoId,
                    deviceType: deviceInfo.deviceType,
                    deviceCode: deviceInfo.deviceCode,
                    serialNumber: deviceInfo.serialNumber,
                    macAddress: deviceInfo.macAddress
                };
                return custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_UPDATE_DEVICE_INFO, passingParams);
            },
            INSERT: function(measurementCode = null, deviceInfo = null) {
                if(measurementCode == null || deviceInfo == null) {
                    return true;
                }
                let passingParams = {
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    requestUserCode: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: measurementCode,
                    deviceInfoList: []
                }
                // 장비정보는 하드코딩
                passingParams.deviceInfoList.push({deviceType: deviceInfo.deviceType, deviceCode: deviceInfo.deviceCode, serialNumber: deviceInfo.serialNumber, macAddress: deviceInfo.macAddress})
                return custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_INSERT_DEVICE_INFO, passingParams);
            },
            DELETE: function(measurementCode = null, deviceInfoId = null) {
                if(measurementCode == null || deviceInfoId == null) {
                    return true;
                }
                let passingParams = {
                    organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                    requestUserCode: GBL.ACCOUNT.INFO.userCode,
                    measurementCode: measurementCode,
                    deviceInfoIdList: [deviceInfoId]
                }
                return custom.request.api(GBL.API.URL.MEASUREMENT.INSERT_MEASUREMENT_DELETE_DEVICE_INFO, passingParams);
            },
            SET_DEVICE_LIST: function(deviceList) {
                CONST.UTIL.ON_MEASUREMENT.DEVICE_LIST = deviceList;
            }
        },
        SYNC_GET_DEVICE_LIST_FOR_VIEW: function(baseParameter = {deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG, search: null, pageNumber: 1, pagePerPageCount: GBL.PAGING.DATA.PAGE.PER_PAGE, template: null, divDataContentName: null, dataSetAfterEvent: null, unused: false}) {

            // 데이타 바인딩
            let response = CONST.UTIL.SYNC_GET_DEVICE_LIST(baseParameter);
            $(`#${baseParameter.divDataContentName}`).html("");
            etc.setHtmlParsing($(`#${baseParameter.divDataContentName}`), baseParameter.template, response);

            // 페이징 처리
            let pagingParameter = {
                prefix: "deviceFind",
                divName: "#devicePagination",
                totalData: response.totalCount,
                baseParameter: baseParameter,
                callback: CONST.UTIL.SYNC_GET_DEVICE_LIST_FOR_VIEW,
                callbackRun: false,
                dataPerPage: baseParameter.pagePerPageCount
            }
            if(CONST.hasOwnProperty("PAGING") === true) {
                pagingParameter.dataPerPage = CONST.PAGING.DATA.PAGE.PER_COUNT;
            }
            if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
                pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
                pagingParameter.dataPerPage = Number($(`#${pagingParameter.prefix}_dataPerPage`).val());
                pagingParameter.pageCount = Number($(`#${pagingParameter.prefix}_pageCount`).val());
            }
            Seers.Loader.moduleLoad("paging", "index", pagingParameter);

            if(baseParameter.dataSetAfterEvent !== null) {
                baseParameter.dataSetAfterEvent();
            }
        },
        SYNC_GET_DEVICE_LIST: function(baseParameter = {deviceType: CUSTOM.DEVICE.TYPE.CODE.ECG, search: null, pageNumber: 1, pagePerPageCount: GBL.PAGING.DATA.PAGE.PER_PAGE}) {
            let passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                search: baseParameter.search === "" ? null : baseParameter.search,
                pageNumber: baseParameter.pageNumber,
                count: baseParameter.pagePerPageCount,
                deviceType: Number(baseParameter.deviceType)
            }
            if($(`#deviceFind_currentPage`).length > 0) {
                passingParams.pageNumber = Number($(`#deviceFind_currentPage`).val());
            }
            let apiUrl = GBL.API.URL.DEVICE.SELECT;
            if(baseParameter.hasOwnProperty("unused") === true) {
                if(baseParameter.unused === true) {
                    apiUrl = GBL.API.URL.DEVICE.UNUSED_SELECT;
                }
            }
            if(baseParameter.hasOwnProperty("includeUseInfo") === true) {
                if(baseParameter.includeUseInfo === true) {
                    passingParams.includeUseInfo = true;
                }
            }
            let response = custom.request.api(apiUrl, passingParams);
            response.listExist = false;
            if(response.result === true) {
                if(response.deviceRegisterList != null) {
                    response.listExist = true;
                }
            }
            return response;
        },
        SELECT_DIVICE: function(deviceType,serialCode,returnStatus = null) {
            let passingParameter = {
                requester: GBL.ACCOUNT.INFO.userCode,
                pageNumber: 1,
                count: 1,
                search: serialCode,
                deviceType: deviceType,
                deviceReturnStatus : returnStatus
            }
            let result =  custom.request.api(GBL.API.URL.DEVICE.SELECT, passingParameter);
            return result;
        },
        EVENT: {
            BUTTON_FOR_DEVICE_FIND: function(e, choiceThis) {
                e.preventDefault();
                let buttonObj = $(choiceThis);
                let deviceType = Number(buttonObj.parent().data("deviceType"));
                let deviceTypeTitle = CUSTOM.DEVICE.TYPE.TITLE[deviceType];
                let serialNumberColumn = buttonObj.parent().data("serialNumberColumn");
                let deviceCodeColumn = buttonObj.parent().data("deviceCodeColumn");
                let macAddressColumn = buttonObj.parent().data("macAddressColumn");
                let viewColumn = buttonObj.parent().data("viewColumn");
                let initColumn = buttonObj.parent().data("initColumn");
                let templateValue = {
                    id: "modalDeviceFind",
                    deviceType: deviceType,
                    serialNumberColumn: serialNumberColumn,
                    deviceCodeColumn: deviceCodeColumn,
                    macAddressColumn: macAddressColumn,
                    viewColumn: viewColumn,
                    initColumn: initColumn,
                    deviceTypeTitle: deviceTypeTitle,
                }
                let m = new modal(templateValue);
                m.open(html.modalDeviceFind, templateValue, CONST.UTIL.EVENT.SET_ADD_EVENT_FOR_DEVICE_FIND);
            },
            SET_ADD_EVENT_FOR_DEVICE_FIND: function() {
                let dataSetAfterEvent = function() {
                    // 데이타 파싱 후 데이타 별 이벤트 추가
                    CUSTOM.EVENT.HTML.push(".deviceSerialNumber");
                    $("#dataContentForDeviceFind").find(".deviceSerialNumber").off("click").click(function(e) {
                        e.preventDefault();
                        let selectObj = $(this);
                        let serialNumberColumn = $(`#dataFormForDeviceFind`).find(`#serialNumberColumn`).val();
                        let deviceCodeColumn = $(`#dataFormForDeviceFind`).find(`#deviceCodeColumn`).val();
                        let macAddressColumn = $(`#dataFormForDeviceFind`).find(`#macAddressColumn`).val();
                        let viewColumn = $(`#dataFormForDeviceFind`).find(`#viewColumn`).val();
                        let initColumn = $(`#dataFormForDeviceFind`).find(`#initColumn`).val();
                        let modalId = $(`#dataFormForDeviceFind`).find(`#modalId`).val();
                        $(`#${serialNumberColumn}`).val(selectObj.data("serialNumber"));
                        $(`#${deviceCodeColumn}`).val(selectObj.data("deviceCode"));
                        $(`#${macAddressColumn}`).val(selectObj.data("macAddress"));
                        $(`#${viewColumn}`).text(`${selectObj.data("deviceCode")}(${selectObj.data("serialNumber")})`);
                        $(`#${viewColumn}`).parent().find(`.${initColumn}`).show();
                        modal.globalClose(modalId);
                    });
                }

                // 데이타 조회 및 파싱
                let passingParameter = {
                    deviceType: $(`#dataFormForDeviceFind`).find(`#deviceType`).val(),
                    search: $(`#dataFormForDeviceFind`).find(`#search`).val(),
                    pageNumber: 1,
                    pagePerPageCount: GBL.PAGING.DATA.PAGE.PER_PAGE,
                    template: html.modalDeviceFindForDataTable,
                    divDataContentName: "dataContentForDeviceFind",
                    dataSetAfterEvent: dataSetAfterEvent,
                    unused: true,
                    includeUseInfo: true
                }
                CONST.UTIL.SYNC_GET_DEVICE_LIST_FOR_VIEW(passingParameter);

                // 검색 버튼 클릭
                CUSTOM.EVENT.HTML.push("#buttonForDeviceFindSearch");
                $("#dataFormForDeviceFind").find("#buttonForDeviceFindSearch").off("click").click(function(e) {
                    e.preventDefault();
                    passingParameter.search = $(`#dataFormForDeviceFind`).find(`#search`).val();
                    CONST.UTIL.SYNC_GET_DEVICE_LIST_FOR_VIEW(passingParameter);
                });
            },
            BUTTON_FOR_DEVICE_INIT: function(e, choiceThis) {
                let buttonObj = $(choiceThis);
                let confirmMsg = confirm("등록된 장치를 삭제하시겠습니까?");
                if(confirmMsg === true) {
                    let serialNumberColumn = buttonObj.parent().data("serialNumberColumn");
                    let macAddressColumn = buttonObj.parent().data("macAddressColumn");
                    let viewColumn = buttonObj.parent().data("viewColumn");
                    $(`#${serialNumberColumn}`).val('');
                    $(`#${macAddressColumn}`).val('');
                    $(`#${viewColumn}`).text('');
                    buttonObj.hide();
                }
            }
        }
    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
        CONST.DATA.INFO.indexForReturn.contentName = CONST.DATA.CONTENT_NAME.indexForReturn;
    }
}
CONST.INIT();