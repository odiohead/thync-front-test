"use strict";

const promise = async () => {

    const {CONST: MEASUREMENT_CHANGE_CONST} = await import(`/js/module/measurement-change/constant.js${ver_string}`);
    const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {EXAMPLE: FALL_BED_ACTION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-action.js${ver_string}`);
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const html = await import(`/js/module/measurement-change/template/${GBL.DESIGN.THEME}/design.js${ver_string}`);
    const ignoreAuthAction = ["index"];

    const _setPostProcess = function(action, param = null) {
        if(MEASUREMENT_CHANGE_CONST.POST_PROCESS.hasOwnProperty(action) === true) {
            // 레이아웃 생성 후 레이아웃 관련 event 처리가 있을 경우, 필요한 html 에 추가하여, 사용하기
            MEASUREMENT_CHANGE_CONST.POST_PROCESS[action](param);
        }
    }

    const index = async function(measurement = null) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
        const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
        const {CONST: DASHBOARD_CONST} = await import(`/js/custom/constant/monitoring/dashboard.js${ver_string}`);
        const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
        const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
        const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
        const {EVENT: DASHBOARD_EVENT} = await import(`/js/custom/constant/event/dashboard.js${ver_string}`);
        const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);
        const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
        const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
        const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
        const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);
        const _measurementDelete = function(measurement, deleteInfo = {chart: true, measurement: true}) {
            if (deleteInfo.measurement === true) {
                GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`);
            }
            GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.SICK_BED.${measurement.sickBedCode}`);
            if (deleteInfo.chart === true) {
                const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
                if (_s.subScribeUrl.hasOwnProperty(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurement.measurementCode}`) === true) {
                    _s.runUnsubscribe(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${measurement.measurementCode}`, {measurementCode: measurement.measurementCode});
                    GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
                    // SOCKET_D3.CHART.setDataUnsubscribeForUnit(measurement.measurementCode);
                }
            }
            // SOCKET_MEASUREMENT_UTIL.SET_DASHBOARD_ALL_DATAS();
            // GBL.CONSTANTS.allData();
        }
        const _processDelete = function(paramsMeasurement) {
            // 측정에 필요한 클래스 모두 삭제(카드형, 리스트형 구분없이)
            $(`#div${paramsMeasurement.measurementCode}`).removeClass(`no-alarm vitalize measurementIng standby standby-alarm`);
            // 삭제시 데이타 구분을 위한 공통 클래스 추가
            $(`#div${paramsMeasurement.measurementCode}`).addClass(`measurementNoData`);
            $(`#div${paramsMeasurement.measurementCode}`).css("cursor", "default");
            // 측정시 사용했던 attribute 삭제
            $(`#div${paramsMeasurement.measurementCode}`).removeAttr("data-measurement-code");
            $(`#div${paramsMeasurement.measurementCode}`).html("");
            // $('.measurementIng').off("click");
            // let isDeleteBaseInfo = true;

            // 모니터링 관련 디자인
            let parsingHtml = html.deleteMeasurementForIndexList;
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                    parsingHtml = html.deleteMeasurementForIndexCard;
                    $(`#div${paramsMeasurement.measurementCode}`).addClass(`empty`);
                }
                else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                    $(`#div${paramsMeasurement.measurementCode}`).addClass(`disabled`);
                }
            }
            // 대시보드 관련 디자인
            else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                $(`#div${paramsMeasurement.measurementCode}`).addClass(`empty`);
                parsingHtml = html.deleteMeasurementForSelect;
            }

            // 모니터링 > 목록, 대시보드 > 목록(일반형)
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && DASHBOARD_UTIL.IS_BELONGS_DASHBOARD(paramsMeasurement.sickBedCode) === true && DASHBOARD_UTIL.IS_DYNAMIC_DASHBOARD() === false)) {
                if ($(`#div${paramsMeasurement.measurementCode}`).length > 0) {
                    etc.setHtmlParsing($(`#div${paramsMeasurement.measurementCode}`), parsingHtml, paramsMeasurement);
                    if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                        // 해당 측정에 등록된 경보 삭제
                        MONITORING_MEASUREMENT_UTIL.DELETE_EMERGENCY_DIV(paramsMeasurement.measurementCode);
                    }

                    // selector 변경(측정이 없을 경우는 병상정보로 유일한 값을, 측정이 있을 경우는 측정코드로 유일한 값을)
                    $(`#div${paramsMeasurement.measurementCode}`).attr("id", `#div_${paramsMeasurement.wardCode}_${paramsMeasurement.sickRoomCode}_${paramsMeasurement.sickBedCode}`.replace("#", ""));
                }
            }

            // 대시보드 > 목록(자동형)
            if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && DASHBOARD_UTIL.IS_BELONGS_DASHBOARD(measurement.sickBedCode) === true && DASHBOARD_UTIL.IS_DYNAMIC_DASHBOARD() === true) {
                $(`#div${paramsMeasurement.measurementCode}`).remove();
            }

            // 알람 대시보드
            if (MONITORING_CONST.MENU.NAME.DASHBOARD_ALARM.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                $(`#div${paramsMeasurement.measurementCode}`).remove();
                // 상단에 추가한 div 제거
                $(`#emergency-div${paramsMeasurement.measurementCode}`).remove();
                MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_DASHBOARD_ALARM_FOR_CHANGE_COUNT();
            }
        }
        // 모니터링 > 목록, 대시보드 > 목록
        const _processCreate = async function(type = `create`) { // create(최초등록), update(정보변경)
            let fallBedInit = false;
            let checkDiv = divNameForBed;
            if (type === `update`) {
                checkDiv = divName;
            }
            let dataInfo = {
                width: {
                    name: 86,
                    ews: 74
                },
                title: {
                    ews: ``
                }
            };
            // 낙상 사용에 따른 이름/ews 영역 길이 부분 변경
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.TYPE === `SHORT`) {
                    dataInfo = {
                        width: {
                            name: 128,
                            ews: 32
                        },
                        title: {
                            ews: ` style="display: none"`
                        }
                    }

                }
                else {
                    dataInfo = {
                        width: {
                            name: 60,
                            ews: 100
                        },
                        title: {
                            ews: ``
                        }
                    }
                }
            }
            const parsingValue = {
                measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`),
                SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
                dataInfo: dataInfo
            }
            let parsingHtml = html.setMeasurementForIndexList;
            let standby = $(checkDiv).hasClass(`standby`);
            let selected = $(checkDiv).hasClass(`selected`);
            $(checkDiv).html(``);
            $(checkDiv).css("cursor", "pointer");
            $(checkDiv).removeClass(`empty disabled no-alarm vitalize standby selected`); // 모니터링 목록/ 대시보드 목록 모두 표함
            $(checkDiv).removeClass("measurementNoData");
            $(checkDiv).addClass("measurementIng");

            // 모니터링 관련 디자인
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                // 공백에 삭제(카드형, 리스트형 구분없이)
                if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
                    parsingHtml = html.setMeasurementForIndexCard;
                    $(checkDiv).addClass(`no-alarm`);
                }
                else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `list`) {
                    $(checkDiv).addClass(`vitalize`);
                }
            }
            // 대시보드 관련 디자인
            else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                parsingHtml = html.setMeasurementForSelectDefault;
                if (standby === true) {
                    $(checkDiv).addClass(`standby`);
                }
                if (selected === true) {
                    $(checkDiv).addClass(`selected`);
                }
                // parsingValue.CHART_TERM = DASHBOARD_CONST.GET_DASHBOARD_CHART_TERM($(`.dashboard-layout-wrap`).attr('class').replace(`dashboard-layout-wrap`, ``).trim());
                parsingValue.CHART_TERM = DASHBOARD_CONST.GET_DASHBOARD_CHART_INFO($(`.dashboard-layout-wrap`).attr('class').replace(`dashboard-layout-wrap`, ``).trim(), `list`, `term`);
                parsingValue.CHART_VOLT = DASHBOARD_CONST.GET_DASHBOARD_CHART_INFO($(`.dashboard-layout-wrap`).attr('class').replace(`dashboard-layout-wrap`, ``).trim(), `list`, `volt`);
            }

            // 모니터링 > 목록, 대시보드 > 목록(일반형)
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 || (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && DASHBOARD_UTIL.IS_BELONGS_DASHBOARD(measurement.sickBedCode) === true && DASHBOARD_UTIL.IS_DYNAMIC_DASHBOARD() === false)) {
                if ($(checkDiv).length > 0) {
                    etc.setHtmlParsing($(checkDiv), parsingHtml, parsingValue);
                    $(checkDiv).attr("id", divName.replace("#", ""));
                    $(divName).attr("data-measurement-code", measurement.measurementCode);
                    // 낙상 사용시 처리
                    if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                        fallBedInit = true;
                    }

                    // Array.prototype.random = function() {
                    //     return this[Math.floor(Math.random() * this.length)];
                    // };
                    // setInterval(function() {
                    //     Seers.Loader.moduleLoad("socket-for-blood-pressure", "index", {
                    //         measurementCode: measurement.measurementCode,
                    //         bioSignalData: {
                    //             bloodPressureSimple: {
                    //                 dateTime: new Date().toString('yyyy.MM.dd HH:mm:ss'),
                    //                 bloodPressureType: 1,
                    //                 pulse: [130, 80, 150, 90].random(),
                    //                 systolic: [180, 81, 170, 91].random(),
                    //                 diastolic: [110, 61, 120, 81].random(),
                    //             }
                    //         },
                    //     });
                    //     // EMERGENCY_EXAMPLE.RUN([measurement.measurementCode], `yellow`);
                    // }, 3000);
                }
            }

            // 대시보드 > 목록(자동형)
            if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && DASHBOARD_UTIL.IS_BELONGS_DASHBOARD(measurement.sickBedCode) === true && DASHBOARD_UTIL.IS_DYNAMIC_DASHBOARD() === true) {
                let _p = {
                    measurementForSelectDefault: etc.setHtmlParsing(null, parsingHtml, parsingValue, false),
                    id: divName.replace("#", "")
                }
                etc.setHtmlParsing($(`#monitoringListView`), html.setMeasurementForSelectDefaultForDynamicParent, _p, true, null, `prepend`);
                // 낙상 사용시 처리
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                    fallBedInit = true;
                }
            }

            // 알람 대시보드
            if (MONITORING_CONST.MENU.NAME.DASHBOARD_ALARM.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                const html = await import(`/template/${GBL.DESIGN.THEME}/content/alarm-monitoring.js${ver_string}`);
                if ($(`#div${measurement.measurementCode}`).length <= 0) {
                    etc.setHtmlParsing($(`.alarm-hidden-layer`), html.dataTableForHiddenOne, parsingValue);
                    // if (`THYNC_09ZH` === parsingValue.measurement.wardCode) {
                    //     custom.etc._arrhythmiaCreate(parsingValue.measurement.measurementCode, 2000, {type: `Asystole`, level: 1});
                    // }
                }
            }

            // 낙상 사용시 처리
            if (fallBedInit === true) {
                Seers.Loader.moduleLoad("fall-bed", "index", {type: `init`, selector: `#div${measurement.measurementCode}`});

                // if (GBL.ACCOUNT.INFO.isZaid === true) {
                //     const places = [`연구소`, `자이드책상`, `화장실`];
                //     const classes = [`warning`, `normal`];
                //     const _fireEvents = function() {
                //         setTimeout(function() {
                //             FALL_BED_ACTION_EXAMPLE.RUN(measurement.measurementCode, Array.random(`value`, classes));
                //             _fireEvents();
                //         } , 1000 * 3);
                //     }
                //     _fireEvents();
                // }
            }
        }


        let processType = `create`;
        let divName = `#div${measurement.measurementCode}`;
        let divNameForBed = `#div_${measurement.wardCode}_${measurement.sickRoomCode}_${measurement.sickBedCode}`;
        let checkBackMeasurement = null;
        let fallBedInfo = {
            statusChange: false,
            uiChange: false
        }

        // 리드 1, 3 도 측정이기 때문에, 푸시가 온다.
        // 리드 1, 3 의 측정은 아무것도 처리를 안하게 한다.
        // 다른 기관에서 온 이벤트였다면 그냥 무시한다.
        if(measurement != null && measurement.organizationCode === GBL.ACCOUNT.INFO.organizationCode) {
            if (measurement.measurementCode === measurement.parentMeasurementCode) {
                // 지금 표시하고 있는 대시보드에 소속됐는지 확인 후 처리한다.
                // 기존 정보가 있을 경우 처리를 위해 백업한다.
                if(GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`) === true) {
                    checkBackMeasurement = Array.deepCopy(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`));
                }
                // 측정 삭제/종료 데이타 제거
                if(measurement.deactivate === 1 || measurement.measurementStatus == CUSTOM.MEASUREMENT.STATUS.CODE.DELETE || measurement.measurementStatus == CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END || measurement.measurementStatus == CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED) {
                    processType = `delete`;
                    _measurementDelete(measurement);
                }
                // 측정 등록/수정 데이타 등록, 수정에는 부정맥 경보 해제도 포함, respondingStatus = 2 로 받게된다.
                else if(measurement.measurementStatus == CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START || measurement.measurementStatus == CUSTOM.MEASUREMENT.STATUS.CODE.WAITING) {
                    if (checkBackMeasurement !== null) {
                        if ((checkBackMeasurement.wardCode !== measurement.wardCode || checkBackMeasurement.sickRoomCode !== measurement.sickRoomCode || checkBackMeasurement.sickBedCode !== measurement.sickBedCode) && $(divNameForBed).length > 0) {
                            processType = `move`;
                            _measurementDelete(checkBackMeasurement, {chart: false, measurement: false});
                        }
                        else if ((checkBackMeasurement.wardCode !== measurement.wardCode || checkBackMeasurement.sickRoomCode !== measurement.sickRoomCode || checkBackMeasurement.sickBedCode !== measurement.sickBedCode) && $(divNameForBed).length <= 0) {
                            processType = `move`;
                            _measurementDelete(checkBackMeasurement, {chart: true, measurement: false});
                        }
                        else {
                            processType = `update`;
                        }
                    }
                    /**
                     * 기존 정보를 업데이트 한다.
                     */
                    SOCKET_MEASUREMENT_UTIL.GET_DEFAULT_MEASUREMENT_INFO(measurement, DEVICE_CONST, checkBackMeasurement, `update`);
                    if (checkBackMeasurement !== null && measurement.fallBedInfo !== checkBackMeasurement.fallBedInfo) {
                        fallBedInfo.statusChange = true;
                    }
                }

                // 새로 업데이트된 측정 정보를 다시 전체 대시보드에 업데이트 한다. 단! 대시보드 창에서만 처리한다.
                if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    SOCKET_MEASUREMENT_UTIL.SET_DASHBOARD_ALL_DATAS();
                }


                // 모니터링 > 목록 에서만 동작하게 처리한다.
                if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                    /**
                     * 등록
                     */
                    if (processType === `create`) {
                        _processCreate(`create`);
                    }
                    /**
                     * 삭제
                     */
                    else if(processType === `delete`) {
                        _processDelete(measurement);
                    }
                    /**
                     * 병상 이동
                     */
                    else if(processType === `move`) {
                        // 이동시 기존 측정정보(이전의 병상 정보)
                        _processDelete(checkBackMeasurement);
                        _processCreate(`create`);
                    }
                    /**
                     * 수정(측정 장비 변경, 상태 변경 등등)
                     */
                    else if(processType === `update`) {
                        // 경보 해제값이 있을 경우만 처리
                        // 댕응중, 해제 시에만 각 해당 되는 값이 세팅이 되고, 측정 정보 수정시에는 0(SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE) 으로 세팅돼, 삭제하면 안된다.
                        // thync 에서는 대응중이 없어, 해제일경우만 동작하게 한다.
                        _processCreate(`update`);
                        await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`)}]});
                        SOCKET_MEASUREMENT_UTIL.CHANGE_MEASUREMENT_PATIENT_INFO(measurement);
                        DEVICE_CONNECT_UTIL.RUN(measurement.measurementCode);
                    }

                    // 기존이벤트모두 삭제, 환자등록, 바이탈로 이동
                    MONITORING_INDEX_EVENT.DELETE_EVENT();
                    MONITORING_INDEX_EVENT.PATIENT_ADD();
                    MONITORING_INDEX_EVENT.MOVE_VITAL();
                    MONITORING_INDEX_EVENT.PAUSE();
                    fallBedInfo.uiChange = true;

                    // // 낙상 해제 처리(event 구독에서 처리하는걸로 변경. 독립적으로 처리. 2025.02.11)
                    // if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).emergencyInfo.red.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                    //     await FALL_BED_UTIL.DEACTIVATE_RUN(measurement.measurementCode);
                    //     fallBedInfo.uiChange = false;
                    // }
                }

                // 모니터링 > 상세보기(vital)
                else if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                    if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurement.measurementCode) {
                        if (processType === `update`) {
                            // 부정맥 해제 처리
                            await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`)}]});
                            fallBedInfo.uiChange = true;

                            // // 낙상 해제 처리(event 구독에서 처리하는걸로 변경. 독립적으로 처리. 2025.02.11)
                            // if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).emergencyInfo.red.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                            //     await FALL_BED_UTIL.DEACTIVATE_RUN(measurement.measurementCode);
                            //     fallBedInfo.uiChange = false;
                            // }
                            SOCKET_MEASUREMENT_UTIL.CHANGE_MEASUREMENT_PATIENT_INFO(measurement);
                            DEVICE_CONNECT_UTIL.RUN(measurement.measurementCode);
                        }
                        // 삭제시에는 목록으로 이동시킨다. 종료가 됐으니 볼게 없다.
                        else if (processType === `delete`) {
                            etc.move(`/monitoring/index`);
                            return;
                        }
                    }
                }
                // 대시보드 > 목록
                else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    // 챠트 정보 때문에 이동이 아니라면, 정보를 직접 처리해준다.
                    if (processType === `create`) {
                        _processCreate(`create`);
                    }
                    /**
                     * 삭제
                     */
                    else if(processType === `delete`) {
                        _processDelete(measurement);

                        // 집중보기를 열었을 경우 집중보기 닫기
                        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurement.measurementCode) {
                            DASHBOARD_UTIL.FOCUS_CLOSE();
                        }
                    }
                    else if(processType === `move`) {
                        // 이동시 기존 측정정보(이전의 병상 정보)
                        _processDelete(checkBackMeasurement);
                        if ($(divNameForBed).length > 0) {
                            _processCreate(`create`);

                            // 집중모드시.. 병실/병상, 이름/성별/나이 update
                            if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurement.measurementCode) {
                                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-sick-room`).text(measurement.sickRoom);
                                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-sick-bed`).text(measurement.sickBed);
                                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-name`).text(custom.etc.maskingName(measurement.name, `*`));
                                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-gender`).text(custom.etc.genderParsing(measurement.gender, false));
                                $(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS} .measurement-age`).text(custom.etc.ageParsingForDashboard(measurement.birthday, measurement.age));
                            }
                        }
                        else {
                            DASHBOARD_UTIL.FOCUS_CLOSE();
                        }
                    }
                    else {
                        await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`)}]});
                        // // 낙상 해제 처리(event 구독에서 처리하는걸로 변경. 독립적으로 처리. 2025.02.11)
                        // if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).emergencyInfo.red.arrhythmiaStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.END && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                        //     await FALL_BED_UTIL.DEACTIVATE_RUN(measurement.measurementCode);
                        //     fallBedInfo.uiChange = false;
                        // }

                        SOCKET_MEASUREMENT_UTIL.CHANGE_MEASUREMENT_PATIENT_INFO(measurement);
                        DEVICE_CONNECT_UTIL.RUN(measurement.measurementCode);
                    }
                    MONITORING_INDEX_EVENT.DELETE_EVENT();
                    let choiceDashboardData = DASHBOARD_UTIL.FIND_DASHBOARD(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`));
                    DASHBOARD_UTIL.SET_MONITORING_COUNT(choiceDashboardData);
                    // 무조건 이벤트를 다시 설정하는것으로 변경
                    // 이유는 스탠바이시 아래 조건을 타지 않아, 위에서 이벤트를 삭제했는데, 다시 실행이 필요한데, 실행을 하지 않는다.
                    // 뭐 다시 만들어도 성능에는 문제 없을듯.
                    // 2024.09.23 by zaid
                    // 향후 고도화에서는 이벤트 등록관련해서 측정번호를 파라미터로 하면, 해당 측정에만 적용되게 처리하는 부분 필요
                    // 계속 이벤트를 매기는거는 부담이 있는듯..(향후에 시간을 내서 처리 필요. 현재 분리하려고 하니, 처리해야 할게 많음, 2024.09.23 - 현재)
                    // if(processType !== `delete` && (processType === `move` && $(divNameForBed).length > 0)) {
                    DASHBOARD_EVENT.INIT();
                    // }
                    fallBedInfo.uiChange = true;
                }

                // 환자관리 등록 후에 페이지는 목록으로 이동되고, 그 이후에 이벤트가 발생해서, 페이지를 목록으로 체크를 한다.
                else if (MONITORING_CONST.MENU.NAME.PATIENT.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.LIST.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                    if (processType === `delete`) {
                        _measurementDelete(measurement, {chart: false, measurement: true});
                    }
                    // 환자관리에서 처리가 어렵다.
                    // 실행이 안되는 경우만 찾는다.
                    // 현재 계정의 권한을 확인하여, 의사. 매니저면 실행
                    // 간호사면 자신의 관리병동에 등록된 측정일 경우 실행
                    const check = {
                        run: true,
                        param: {loading: false}
                    };
                    if (GBL.ACCOUNT.INFO.level === USER_CONST.LEVEL.CODE.NURSE) {
                        if (GBL.ACCOUNT.INFO.hasOwnProperty(`wardSimple`) === false) {
                            check.run = false;
                        }
                        else {
                            if (GBL.ACCOUNT.INFO.wardSimple.wardCode !== measurement.wardCode) {
                                check.run = false;
                            }
                        }
                    }
                    else if (GBL.ACCOUNT.INFO.level > USER_CONST.LEVEL.CODE.NURSE) {
                        check.param = {loading: false, wardCode: measurement.wardCode};
                    }
                    if (check.run === true) {
                        Seers.Loader.directControllerLoadForNonePre(`patient`, `measurementEndCheck`, check.param);
                    }
                }
                // 의료기기 관리 > 목록
                else if (MONITORING_CONST.MENU.NAME.DEVICE.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    if (processType === `delete`) {
                        _measurementDelete(measurement, {chart: false, measurement: true});
                    }
                    // 검색 다시되게
                    $(`.device-search-btn`).trigger(`click`);
                }
                // 증앙모니터 > 목록
                else if (MONITORING_CONST.MENU.NAME.DASHBOARD_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    if (processType === `delete`) {
                        _measurementDelete(measurement, {chart: false, measurement: true});
                    }
                    // 현재 선택된 모니터로 새로고침되게
                    $(`.monitor-card`).each(function (index, item) {
                        if ($(item).hasClass(`selected`) === true) {
                            $(item).trigger(`click`);
                            return false;
                        }
                    });
                }
                // 관리자 설정
                else if (MONITORING_CONST.MENU.NAME.ADMIN_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    if (processType === `delete`) {
                        _measurementDelete(measurement, {chart: false, measurement: true});
                    }
                }
                // 알람 대시보드
                else if (MONITORING_CONST.MENU.NAME.DASHBOARD_ALARM.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    /**
                     * 등록
                     */
                    if (processType === `create`) {
                        _processCreate(`create`);
                    }
                    /**
                     * 삭제
                     */
                    else if(processType === `delete`) {
                        _processDelete(measurement);
                    }
                    /**
                     * 병상 이동
                     */
                    else if(processType === `move`) {
                        // 이동시 기존 측정정보(이전의 병상 정보)
                        _processDelete(checkBackMeasurement);
                        _processCreate(`create`);
                    }
                    /**
                     * 수정(측정 장비 변경, 상태 변경 등등)
                     */
                    else if(processType === `update`) {
                        // 경보 해제값이 있을 경우만 처리
                        // 댕응중, 해제 시에만 각 해당 되는 값이 세팅이 되고, 측정 정보 수정시에는 0(SOCKET_MEASUREMENT_CONST.RESPOND.CODE.NONE) 으로 세팅돼, 삭제하면 안된다.
                        // thync 에서는 대응중이 없어, 해제일경우만 동작하게 한다.
                        _processCreate(`update`);
                        await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`)}]});
                    }
                }

                // 낙상 사용 여부에 따른 ui 변경 처리
                if (fallBedInfo.statusChange === true && fallBedInfo.uiChange === true) {
                    if(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`);
                        let _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.NONE;
                        if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                            _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.NORMAL;
                            if (_m.fallBedInfo.happened === true) {
                                _f = FALL_BED_CONST_ADD.EVENT_TYPE.CLASS.WARNING;
                            }
                        }

                        await Seers.Loader.moduleLoad("fall-bed", "index", {
                            type: `change-class`,
                            measurementCode: measurement.measurementCode,
                            fallBed: {
                                className: _f
                            }
                        });
                    }
                }
            }
            else {
                // 하위 측정 코드로 이벤트가 온다는것은 측정 수정에서 리드 1, 3을 변경했다는 뜻이다.
                // 그래서 측정 정보의 리드 정보만 변경한다.
                const _r = await MEASUREMENT_UTIL.SYNC_GET_MEASUREMENT(measurement.parentMeasurementCode);
                if (_r.result === true) {
                    const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurement.parentMeasurementCode}`);
                    _m.deviceInfoList = _r.measurementInfo.deviceInfoList;
                    _m.measurementInfoLeadSimpleList = _r.measurementInfo.measurementInfoLeadSimpleList;
                    GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurement.measurementCode}`, _m, true);
                    SOCKET_MEASUREMENT_UTIL.SET_DASHBOARD_ALL_DATAS();
                }
            }
        }
    }

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    }
};

export { promise }