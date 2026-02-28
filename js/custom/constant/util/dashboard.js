`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: DASHBOARD_API} = await import(`/js/custom/constant/data-init/api/dashboard.js${ver_string}`);
const {CONST: DASHBOARD_CONST} = await import(`/js/custom/constant/monitoring/dashboard.js${ver_string}`);
const {CONST: BASE_DASHBOARD_CONST} = await import(`/js/custom/constant/dashboard.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: BIO_CHART_10_CONST} = await import(`/js/custom/bio-chart/constant/chart-10.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/bio-chart/constant/device.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
const {EVENT: REVIEW_EVENT} = await import(`/js/custom/constant/event/monitoring/review.js${ver_string}`);
const {EVENT: DASHBOARD_EVENT} = await import(`/js/custom/constant/event/dashboard.js${ver_string}`);
const {UTIL: SICK_BED_UTIL} = await import(`/js/custom/constant/util/sick-bed.js${ver_string}`);
const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
const {UTIL: CHART_COMMON_UTIL} = await import(`/js/custom/bio-chart/util/common/common.js${ver_string}`);
const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/socket-subscribe/util/bio-signal.js${ver_string}`);
const {UTIL: BIO_CHART_REAL_TIME_BASE_UTIL} = await import(`/js/custom/bio-chart/real-time.js${ver_string}`);
const {EXAMPLE: FALL_BED_LOCATION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-location.js${ver_string}`);
const {EXAMPLE: FALL_BED_ACTION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-action.js${ver_string}`);
const html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'INFO': {
        'DESIGN_CLASS': `layout-30`,
        'DESIGN_SORT_METHOD': `row`, // column, row
        'DATA_COUNT': 30,
    },
    SYNC_GET_DISPLAY_LIST: function(getBedList = true, wardCode = null) {
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            pageNumber: 1,
            count: 99
        }
        if(custom.etc.isNurse() === true) {
            if(GBL.ACCOUNT.INFO.wardSimple !== null) {
                if(wardCode === null){
                    passingParams.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
                }
                else{
                    passingParams.wardCode = wardCode;
                }
            }
        }
        let response = custom.request.api(DASHBOARD_API.SELECT, passingParams);
        if(response.result === true) {
            if (getBedList === true) {
                for (let i = 0; i < response.displayInfoList.length; i++) {
                    response.displayInfoList[i].dynamic = false;
                    response.displayInfoList[i].sickBedDatas = SICK_BED_UTIL.SYNC_GET_BED_LIST(response.displayInfoList[i].displayCode, "list", false, "displayCode", 1);
                    response.displayInfoList[i]._sickBedDatas = {};
                    if (response.displayInfoList[i].sickBedDatas !== null) {
                        for (let j = 0; j < response.displayInfoList[i].sickBedDatas.length; j++) {
                            let pt = response.displayInfoList[i].sickBedDatas[j].displayOrderNumber - 1;
                            response.displayInfoList[i]._sickBedDatas[pt] = response.displayInfoList[i].sickBedDatas[j];
                        }
                    }
                    if (response.displayInfoList[i].displayCode === `SEERS_DISPLAY_SEERS_I75H_75RM`) {
                        response.displayInfoList[i].dynamic = true;
                    }
                }
            }
            return response.displayInfoList;
        }
        return null;
    },
    OPEN_DASHBOARD: function(choiceDisplayCode = null, wardCode = null) {
        if (choiceDisplayCode === null) {
            return null;
        }
        const _allM = GBL.CONSTANTS.getAllData();
        const _pM = {};
        for (let key in _allM) {
            if (key.indexOf(`GLOBAL.MEASUREMENT`) !== -1) {
                _pM[key] = GBL.CONSTANTS.get(key);
            }
        }
        if (GBL.CONSTANTS.get(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`) === null) {
            GBL.CONSTANTS.set(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`, window.open(`/full-monitoring/select?displayCode=${choiceDisplayCode}&wardCode=${wardCode}`, '_blank', `width=${screen.width},height=${screen.height}, fullscreen=yes, location=no, directories=no, resizable=no, status=no, toolbar=no, menubar=no, scrollbars=no`), true);
            GBL.CONSTANTS.set(`OPEN-DASHBOARD.CLOSE-CHECK.DISPLAY-CODE.${choiceDisplayCode}`, setInterval(function () {
                try {
                    if(GBL.CONSTANTS.get(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`) === null || GBL.CONSTANTS.get(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`).closed) {
                        clearInterval(GBL.CONSTANTS.get(`OPEN-DASHBOARD.CLOSE-CHECK.DISPLAY-CODE.${choiceDisplayCode}`));
                        GBL.CONSTANTS.del(`OPEN-DASHBOARD.CLOSE-CHECK.DISPLAY-CODE.${choiceDisplayCode}`);
                        GBL.CONSTANTS.del(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`);
                    }
                } catch (error) {
                }
            }, 500), true);
            setTimeout(function() {
                GBL.CONSTANTS.get(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`).postMessage(_pM, location.origin)
            }, 100)
        }
        else {
            GBL.CONSTANTS.get(`OPEN-DASHBOARD.DISPLAY-CODE.${choiceDisplayCode}`).focus();
        }
    },
    SET_MONITORING_COUNT: function(choiceDashboardDatas = null) {
        if (choiceDashboardDatas !== null) {
            // 모니터링 개수 표시
            $(`#spare-bed`).text(UTIL.INFO.DATA_COUNT - choiceDashboardDatas.monitoringMeasurements < 0 ? 0 : UTIL.INFO.DATA_COUNT - choiceDashboardDatas.monitoringMeasurements);
            $(`#monitoring-bed`).text(choiceDashboardDatas.monitoringMeasurements > UTIL.INFO.DATA_COUNT ? UTIL.INFO.DATA_COUNT : choiceDashboardDatas.monitoringMeasurements);
        }
    },
    FIND_DASHBOARD: function(choiceDashboard) {
        const _t = GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`);
        let choice = null;
        if (_t !== null) {
            for (let i = 0; i < _t.length; i++) {
                if (_t[i].displayCode === choiceDashboard) {
                    choice = _t[i];
                }
            }
        }
        return choice
    },
    MONITORING_RENDERING: async function(choiceDashboard = null, design = null) {
        const {CONST: DASHBOARD_DISPLAY_TYPE_CONST} = await import(`/js/custom/constant/dashboard-display-type.js${ver_string}`);
        const _language = GBL.CONSTANTS.get(`LANGUAGE`);
        if (choiceDashboard === null || design === null) {
            return;
        }
        // const _t = GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`);
        const _getEtcInfoForDashboardDesign = function(choiceDashboardData) {
            // let designClass = UTIL.INFO.DESIGN_CLASS;
            // let dataCount = UTIL.INFO.DATA_COUNT;
            // let sortMethod = UTIL.INFO.DESIGN_SORT_METHOD; // column, row
            if (choiceDashboardData.hasOwnProperty(`monitorLayout`) === true && choiceDashboardData.monitorLayout !== null) {
                // 실제 클래스 값을 받아오는 코드 추가
                UTIL.INFO.DESIGN_CLASS = choiceDashboardData.monitorLayout.monitorLayoutName;
                UTIL.INFO.DATA_COUNT = choiceDashboardData.monitorLayout.width * choiceDashboardData.monitorLayout.height;
            }
            let startPt = 0;
            choiceDashboardData.parsingSickBedDatas = [];

            if (UTIL.IS_DYNAMIC_DASHBOARD() === false) {
                for (let i = 0; i < UTIL.INFO.DATA_COUNT; i++) {
                    if (choiceDashboardData._sickBedDatas.hasOwnProperty(i) === true) {
                        choiceDashboardData.parsingSickBedDatas[i] = choiceDashboardData._sickBedDatas[i];
                    }
                    else {
                        choiceDashboardData.parsingSickBedDatas[i] = null;
                    }
                }
            }
            else {
                let pt = 0;
                // for (let i = 0; i < UTIL.INFO.DATA_COUNT; i++) {
                //     if (choiceDashboardData._sickBedDatas.hasOwnProperty(i) === true) {
                //         choiceDashboardData.parsingSickBedDatas[pt] = choiceDashboardData._sickBedDatas[i];
                //         pt++;
                //     }
                // }
                // for (let i = 0; i < UTIL.INFO.DATA_COUNT; i++) {
                //     choiceDashboardData.parsingSickBedDatas[pt] = null;
                //     pt++;
                // }

                for (let key in choiceDashboardData._sickBedDatas) {
                    if (choiceDashboardData._sickBedDatas[key].measurement !== null) {
                        choiceDashboardData.parsingSickBedDatas[pt] = choiceDashboardData._sickBedDatas[key];
                        pt++;
                    }
                }
                for (let i = 0; i < UTIL.INFO.DATA_COUNT; i++) {
                    choiceDashboardData.parsingSickBedDatas[pt] = null;
                    pt++;
                }
            }

            // choiceDashboardData.parsingSickBedDatas = null;
            // if (choiceDashboardData.sickBedDatas !== null) {
            //     startPt = choiceDashboardData.sickBedDatas.length;
            //     if (startPt >= UTIL.INFO.DATA_COUNT) {
            //         choiceDashboardData.parsingSickBedDatas = choiceDashboardData.sickBedDatas.slice(0, UTIL.INFO.DATA_COUNT - 1);
            //     }
            // }
            // if (startPt < UTIL.INFO.DATA_COUNT) {
            //     if (startPt === 0) {
            //         choiceDashboardData.parsingSickBedDatas = [];
            //     }
            //     else {
            //         choiceDashboardData.parsingSickBedDatas = Array.deepCopy(choiceDashboardData.sickBedDatas);
            //     }
            //     for (let i = startPt; i < UTIL.INFO.DATA_COUNT; i++) {
            //         choiceDashboardData.parsingSickBedDatas[i] = null;
            //     }
            // }
            // return {designClass, sortMethod};
        }
        const _existMeasurement = function(choiceDashboardData) {
            let result = false;
            for (let i = 0; i < choiceDashboardData.sickBedDatas.length; i++) {
                if (choiceDashboardData.sickBedDatas[i].measurement !== null) {
                    result = true;
                    break;
                }
            }
            return result;
        }
        const _parsingBedDataForDynamic = function() {
            let result = null;


        }
        const _findDashboard = function() {
            let choice = null;
            for (let i = 0; i < _t.length; i++) {
                if (_t[i].displayCode === choiceDashboard) {
                    choice = _t[i];
                }
            }
            return choice
        }
        let objHtml = design;
        let choiceDashboardData = UTIL.FIND_DASHBOARD(choiceDashboard);
        _getEtcInfoForDashboardDesign(choiceDashboardData);
        if (choiceDashboardData.sickBedDatas === null) {
            // custom.etc.customAlertForError(_language.FULL_MONITORING.MESSAGE.NOT_EXIST_DATA, [
            //     {
            //         name: etc.windowClose,
            //         params: [null]
            //     }
            // ], {
            //     'ok': `<button type="button" class="custom-button customAlertButtonForOk" style="width: auto; margin: 5px;"><span class="span">${_language.BASE.BUTTON.OK}</span></button>`
            // });
            custom.etc.customToastForError(_language.FULL_MONITORING.MESSAGE.NOT_EXIST_DATA);
        }
        // // 왜 사용했는지 모르겠음
        // let _m = choiceDashboardData.sickBedDatas;
        // if (_m !== null) {
        //     for (let i = 0; i < _m.length; i++) {
        //         if (_m[i] !== null) {
        //             _m[i].selected = false;
        //             if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
        //                 let _code = null;
        //                 if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`) !== null) {
        //                     _code = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`).measurementCode;
        //                     if (_code === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
        //                         _m[i].selected = true;
        //                     }
        //                 }
        //                 // for (let type in CUSTOM.CHART.CONFIG) {
        //                 //     if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
        //                 //         if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(_code) === true) {
        //                 //             let minMax = CUSTOM.CHART.CONFIG[type].chartObject[_code].d3.getMinMax();
        //                 //             SOCKET_D3.CHART.setInitD3ChartForNew(_code, type, "line", null, minMax);
        //                 //         }
        //                 //     }
        //                 // }
        //             }
        //         }
        //     }
        // }
        $("#monitoringListView").html(``);
        etc.setHtmlParsing($("#monitoringListView"), objHtml, {
            choiceDashboard: choiceDashboardData,
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
            // CHART_TERM: DASHBOARD_CONST.GET_DASHBOARD_CHART_TERM(choiceDashboardData.monitorLayout.monitorLayoutName)
            CHART_TERM: DASHBOARD_CONST.GET_DASHBOARD_CHART_INFO(choiceDashboardData.monitorLayout.monitorLayoutName, `list`, `term`),
            CHART_VOLT: DASHBOARD_CONST.GET_DASHBOARD_CHART_INFO(choiceDashboardData.monitorLayout.monitorLayoutName, `list`, `volt`)
        });

        // 순서 변경(자동형일경우) - 최근 등록 순으로
        if (choiceDashboardData.displayType === DASHBOARD_DISPLAY_TYPE_CONST.TYPE.DYNAMIC) {
            const items = $(`.layout-cont.thync-measurement-monitor.measurementIng`);
            const nonItems = $(`.layout-cont.none`);
            items.sort(function(a, b) {
                return b.getAttribute('data-create-timestamp') - a.getAttribute('data-create-timestamp');
            });
            $("#monitoringListView").html(``);
            items.each(function(index, item) {
                $("#monitoringListView").append(item);
            });
            nonItems.each(function(index, nonItem) {
                $("#monitoringListView").append(nonItem);
            });
        }

        // 테마 클래스 변경
        $(`.dashboard-layout-wrap`).removeClass(Object.values(DASHBOARD_CONST.DESIGN_CLASS)); // 모든 가능한 클래스를 삭제한다.
        $(`.dashboard-layout-wrap`).addClass(UTIL.INFO.DESIGN_CLASS);
        // 측정 정렬 방향 설정
        $(`.dashboard-main-cont`).css(`flex-direction`, UTIL.INFO.DESIGN_SORT_METHOD);
        // for(let key in CUSTOM.MEASUREMENT_INFO.list) {
        //     for (let type in CUSTOM.CHART.CONFIG) {
        //         if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
        //             if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(key) === true) {
        //                 let minMax = CUSTOM.CHART.CONFIG[type].chartObject[key].d3.getMinMax();
        //                 SOCKET_D3.CHART.setInitD3Chart(key, type, "line", null, minMax);
        //             }
        //         }
        //     }
        // }
        UTIL.SET_MONITORING_COUNT(choiceDashboardData);
        if (choiceDashboardData.sickBedDatas !== null && _existMeasurement(choiceDashboardData) === true) {
            DASHBOARD_EVENT.INIT(choiceDashboardData);
        }

        // 낙상 사용시 처리
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
            Seers.Loader.moduleLoad("fall-bed", "index", {type: `init`});

            // if (GBL.ACCOUNT.INFO.isZaid === true) {
            //     const places = [`연구소`, `자이드책상`, `화장실`];
            //     const classes = [`warning`, `normal`];
            //     const _fireEvents = function() {
            //         setTimeout(function() {
            //             FALL_BED_LOCATION_EXAMPLE.RUN(`THYNC_2410071303_0669`, {'serialNumber': Array.random(`value`, places), 'etc': null});
            //             FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2410071303_0669`, Array.random(`value`, classes));
            //             _fireEvents();
            //         } , 1000 * 3);
            //     }
            //     _fireEvents();
            // }
        }
    },
    FOCUS_DESIGN_SHOW_CHANGE: function(mode = `show`, runDetail = true) {
        $(`.thync-measurement-monitor-for-focus #chart-ecg`).show();
        $(`.thync-measurement-monitor-for-focus #chart-spo2`).show();
        if(runDetail === true) {
            $(`#contentsByDetail`).show();
        }
        if(mode === "hide") {
            $(`.thync-measurement-monitor-for-focus #chart-ecg`).hide();
            $(`.thync-measurement-monitor-for-focus #chart-spo2`).hide();
            if(runDetail === true) {
                $(`#contentsByDetail`).hide();
            }
        }
    },
    PRE_CHANGE_CHOICE_DETAIL: function(mode = `show`) {
        if (mode === `show`) {
            $(`.thync-dashboard-main-cont`).removeClass(`focus-off`);
            $(`.thync-dashboard-main-cont`).addClass(`focus-on`);
        }
        else if (mode === `hide`) {
            $(`.thync-dashboard-main-cont`).removeClass(`focus-on`);
            $(`.thync-dashboard-main-cont`).addClass(`focus-off`);
            $(`.layout-cont`).removeClass(`selected`);
        }
    },
    FOCUS_CLOSE: function() {
        UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD("close");
        $(`#contentsByDetail`).hide();
        $(`#vital`).hide();
        $(`#contentsByDetail`).html(``);
        UTIL.PRE_CHANGE_CHOICE_DETAIL(`hide`);
        // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "endChartForFocus"});
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "endChartForFocus"});
        UTIL.ECG_CHART_SIZE_CHANGE_NEW(`original`);
        // $(`#div${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)} .thync-measurement-info .emergency-text`).css(`display`, `flex`);
        GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.SELECTED.CODE`);
    },
    ECG_CHART_SIZE_CHANGE_NEW: function() {
        const type = `ECG`;
        const objectName = `chartObject`;
        $(`.layout-cont`).each(function(index, item) {
            let _m = $(item).find(`.thync-measurement-info`).attr(`data-unique-id`);
            if (CHART_BASE_CONST.CONFIG[type][objectName].hasOwnProperty(_m) === true) {
                let minMax = CHART_BASE_CONST.CONFIG[type][objectName][_m].d3.getMinMax();
                let svgId = CHART_BASE_CONST.CONFIG[type][objectName][_m].d3.svgObj.org.attr("id");
                // 작아질때 챠트 사이즈가 이미 영역보다 커져있어, 그 사이즈 가로로 반환되어, 편법으로 사이즈를 줄여, 변경된 사이즈를 확인한다.
                $(`#${svgId}`).css(`width`, `0px`).css(`height`, `0px`);
                setTimeout(function() {
                    let newSize = {
                        innerWidth: $(`#div${_m}`).find(`#chart-ecg`).innerWidth(),
                        innerHeight: $(`#div${_m}`).find(`#chart-ecg`).innerHeight(),
                    }
                    $(`#${svgId}`).css(`width`, `${newSize.innerWidth}px`).css(`height`, `${newSize.innerHeight}px`);
                    CHART_BASE_CONST.CONFIG[type][objectName][_m].d3.reSetSize(newSize.innerWidth, newSize.innerHeight);
                    CHART_BASE_CONST.CONFIG[type][objectName][_m].d3.reSetMinMax(minMax, [`x`, `y`]);
                    // 그리드를 다시 그린다.
                    if(GBL.ACCOUNT.INFO.isZaid === true) {
                        $(item).find(`.${BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.WIDTH.MAIN}`).remove();
                        $(item).find(`.${BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.WIDTH.SUB}`).remove();
                        $(item).find(`.${BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.HEIGHT.MAIN}`).remove();
                        $(item).find(`.${BIO_CHART_10_CONST.BACKGROUND.CHART.CLASS.HEIGHT.SUB}`).remove();
                        CHART_COMMON_UTIL._CREATE_BACKGROUND_LINE(CHART_BASE_CONST.CONFIG[type][objectName][_m], CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-ecg`, `background-line`), CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-ecg`, `term_for_vital`), CHART_COMMON_UTIL._GET_CHART_CUSTOM_OPTION(`#chart-ecg`, `volt`));
                        // SOCKET_D3.CHART.drawRealTimeBackgroundLine(CHART_BASE_CONST.CONFIG[type][objectName][_m], _m);
                    }
                }, 100);
            }
        });
    },
    // ECG_CHART_SIZE_CHANGE_NEW: function() {
    //     const type = `ECG`;
    //     const objectName = `chartObject`;
    //     $(`.layout-cont`).each(function(index, item) {
    //         let _m = $(item).find(`.thync-measurement-info`).attr(`data-unique-id`);
    //         if (CUSTOM.CHART.CONFIG[type][objectName].hasOwnProperty(_m) === true) {
    //             let minMax = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.getMinMax();
    //             let svgId = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.svgObj.org.attr("id");
    //             // 작아질때 챠트 사이즈가 이미 영역보다 커져있어, 그 사이즈 가로로 반환되어, 편법으로 사이즈를 줄여, 변경된 사이즈를 확인한다.
    //             $(`#${svgId}`).css(`width`, `0px`).css(`height`, `0px`);
    //             setTimeout(function() {
    //                 let newSize = {
    //                     innerWidth: $(`#div${_m}`).find(`#chart-ecg`).innerWidth(),
    //                     innerHeight: $(`#div${_m}`).find(`#chart-ecg`).innerHeight(),
    //                 }
    //                 $(`#${svgId}`).css(`width`, `${newSize.innerWidth}px`).css(`height`, `${newSize.innerHeight}px`);
    //                 CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetSize(newSize.innerWidth, newSize.innerHeight);
    //                 CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetMinMax(minMax, [`x`, `y`]);
    //                 // 그리드를 다시 그린다.
    //                 if(GBL.ACCOUNT.INFO.isZaid === true) {
    //                     $(item).find(`.xGridLine`).remove();
    //                     $(item).find(`.ySubGridLine`).remove();
    //                     $(item).find(`.yGridLine`).remove();
    //                     $(item).find(`.ySubGridLine`).remove();
    //                     SOCKET_D3.CHART.drawRealTimeBackgroundLine(CUSTOM.CHART.CONFIG[type][objectName][_m], _m);
    //                 }
    //             }, 100);
    //         }
    //     });
    // },
    ECG_CHART_SIZE_CHANGE: function(mode = `original`) {
        const type = `ECG`;
        const objectName = `chartObject`;
        $(`.layout-cont`).each(function(index, item) {
            let _m = $(item).find(`.thync-measurement-info`).attr(`data-unique-id`);
            if (CUSTOM.CHART.CONFIG[type][objectName].hasOwnProperty(_m) === true) {
                let minMax = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.getMinMax();
                let svgId = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.svgObj.org.attr("id");
                if (mode === `small`) {
                    $(`#${svgId}`).css(`width`, `${DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].small.width}px`).css(`height`, `${DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].small.height}px`);
                    CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetSize(DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].small.width, DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].small.height);
                }
                else {
                    $(`#${svgId}`).css(`width`, `${DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].original.width}px`).css(`height`, `${DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].original.height}px`);
                    CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetSize(DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].original.width, DASHBOARD_CONST.CHART_SIZE[UTIL.INFO.DESIGN_CLASS].original.height);
                }
                CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetMinMax(minMax, [`x`, `y`]);
                // 그리드를 다시 그린다.
                if(GBL.ACCOUNT.INFO.isZaid === true) {
                    $(item).find(`.xGridLine`).remove();
                    $(item).find(`.ySubGridLine`).remove();
                    $(item).find(`.yGridLine`).remove();
                    $(item).find(`.ySubGridLine`).remove();
                    SOCKET_D3.CHART.drawRealTimeBackgroundLine(CUSTOM.CHART.CONFIG[type][objectName][_m], _m);
                }
            }
        });
    },
    CHANGE_CHOICE_DETAIL: async function(choiceMeasurementCode) {
        UTIL.SUB_PROCESS.SET_DETAIL_CHOICE_MENU(``);
        // const __ecgChartSizeChange = function(mode = `original`) {
        //     const type = `ECG`;
        //     const objectName = `chartObject`;
        //     $(`.layout-cont`).each(function(index, item) {
        //         let _m = $(item).find(`.thync-measurement-info`).attr(`data-unique-id`);
        //         if (CUSTOM.CHART.CONFIG[type][objectName].hasOwnProperty(_m) === true) {
        //             let minMax = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.getMinMax();
        //             let svgId = CUSTOM.CHART.CONFIG[type][objectName][_m].d3.svgObj.org.attr("id");
        //             if (mode === `small`) {
        //                 $(`#${svgId}`).css(`width`, `344px`).css(`height`, `63px`);
        //                 CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetSize(344, 63);
        //             }
        //             else {
        //                 $(`#${svgId}`).css(`width`, `511px`).css(`height`, `63px`);
        //                 CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetSize(511, 63);
        //             }
        //             CUSTOM.CHART.CONFIG[type][objectName][_m].d3.reSetMinMax(minMax, [`x`, `y`]);
        //             // 그리드를 다시 그린다.
        //             if(GBL.ACCOUNT.INFO.isZaid === true) {
        //                 $(item).find(`.xGridLine`).remove();
        //                 $(item).find(`.ySubGridLine`).remove();
        //                 $(item).find(`.yGridLine`).remove();
        //                 $(item).find(`.ySubGridLine`).remove();
        //                 SOCKET_D3.CHART.drawRealTimeBackgroundLine(CUSTOM.CHART.CONFIG[type][objectName][_m], _m);
        //             }
        //         }
        //     });
        // }
        const __setAddEventForCloseButton = function() {
            CUSTOM.EVENT.HTML.push(".buttonForChangeOriginal");
            $('.buttonForChangeOriginal').off("click").on('click', function(e){
                etc.stopBubbling(e);
                UTIL.FOCUS_CLOSE();
                // UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD("close");
                // $(`#contentsByDetail`).hide();
                // $(`#viteal`).hide();
                // $(`#contentsByDetail`).html(``);
                // UTIL.PRE_CHANGE_CHOICE_DETAIL(`hide`);
                // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "endChartForFocus"});
                // UTIL.ECG_CHART_SIZE_CHANGE_NEW(`original`);
                // $(`#div${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)} .thync-measurement-info .emergency-text`).css(`display`, `flex`);
                // GBL.CONSTANTS.del(`GLOBAL.MEASUREMENT.SELECTED.CODE`);
                // // __runChangeForDashboardDataDesign();
            });
        }
        // const __setBaseInfo = function() {
        //     let cM = CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE;
        //     $(`#contentsByChoiceMeasurementInfo`).text(`${cM.name}.${cM.patientCode}(${cM.sickRoom}/ ${cM.sickBed})`);
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-unique-id`, cM.measurementCode);
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-red`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-hr`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-ews`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-resp`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-spo2`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-temp`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-hr`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-ews`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-resp`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-spo2`, "");
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-temp`, "");
        //     if(cM.emergencyInfo.red === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-red`, "yes");
        //     }
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-redProcess`, cM.emergencyInfo.redProcess);
        //     if(cM.emergencyInfo.yellowHr === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-hr`, "yes");
        //     }
        //     if(cM.emergencyInfo.yellowEws === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-ews`, "yes");
        //     }
        //     if(cM.emergencyInfo.yellowResp === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-resp`, "yes");
        //     }
        //     if(cM.emergencyInfo.yellowSpo2 === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-spo2`, "yes");
        //     }
        //     if(cM.emergencyInfo.yellowTemp === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-yellow-temp`, "yes");
        //     }
        //
        //     if(cM.emergencyInfo.blueHr === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-hr`, "yes");
        //     }
        //     if(cM.emergencyInfo.blueEws === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-ews`, "yes");
        //     }
        //     if(cM.emergencyInfo.blueResp === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-resp`, "yes");
        //     }
        //     if(cM.emergencyInfo.blueSpo2 === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-spo2`, "yes");
        //     }
        //     if(cM.emergencyInfo.blueTemp === true) {
        //         $(`#contentsByChoiceMeasurementInfo`).attr(`data-emergency-blue-temp`, "yes");
        //     }
        //     $(`#contentsByChoiceMeasurementInfo`).attr(`data-use-device`, cM.useDeviceList);
        // }
        // const __setEmergencyInfo = function(choiceMeasurement) {
        //     let measurementEmergency = CUSTOM.MEASUREMENT_INFO.list[choiceMeasurement.measurementCode].emergencyInfo;
        //     if(measurementEmergency.red === true) {
        //         // CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
        //         // if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode] !== "undefined") {
        //         //     CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode].stroke_color = "#ffffff";
        //         // }
        //         custom.etc.setChangeEcgChartColor(choiceMeasurement);
        //     }
        //     else {
        //         if(CUSTOM.CHART.CONFIG['ECG'].chartObject.hasOwnProperty("choiceMeasurement.measurementCode") === true) {
        //             // CUSTOM.CHART.CONFIG['ECG'].chartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
        //             // if(typeof CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode] !== "undefined") {
        //             //     CUSTOM.CHART.CONFIG['ECG'].cloneDetailChartObject[choiceMeasurement.measurementCode].stroke_color = "#74DF00";
        //             // }
        //             custom.etc.setChangeEcgChartColor(choiceMeasurement, "#74DF00");
        //         }
        //     }
        //
        //     let selectorName = {
        //         parent: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.PARENT,
        //         child: CUSTOM.MONITORING.EMERGENCY.SELECTOR.NAME.CHILD
        //     }
        //     let choiceObj = $(`#div${choiceMeasurement.measurementCode}`);
        //     EMERGENCY_CONST.EVENT.SET_INDEX(choiceObj, selectorName);
        // }
        // const __getFocusDeviceValue = function(measurementCode, type = `hr`, defaultValue = "-") {
        //     if($(`#div${measurementCode}`).find(`#value-${type}`).text() === ``) {
        //         return defaultValue
        //     }
        //     return $(`#div${measurementCode}`).find(`#value-${type}`).text();
        // }
        const __runChoiceDashboardData = function(reset = false) {
            UTIL.FOCUS_DESIGN_SHOW_CHANGE();
            let isChoice = false;
            $(`.layout-cont`).removeClass(`selected`);
            $(`.layout-cont`).each(function(index, item) {
                if($(item).find(`.thync-measurement-info`).attr(`data-unique-id`) === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
                    $(item).addClass(`selected`);
                    isChoice = true;
                }
            });
            UTIL.ECG_CHART_SIZE_CHANGE_NEW(`small`);
            if(isChoice === true) {
                // __setBaseInfo();

                // vital 탭 처리
                UTIL.SET_ADD_MENU_EVENT();
                UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD();
            }
        }
        // const __runChangeForDashboardDataDesign = async function() {
        //     const html = await import(`/template/${GBL.DESIGN.THEME}/content/full-monitoring.js${ver_string}`);
        //     const unit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
        //     $("#monitoringListView").html(unit.loading);
        //     UTIL.MONITORING_RENDERING(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`), html.dataTableForSmall);
        //     // let response = {
        //     //     measurementInfoSimpleList: [],
        //     //     ward: null,
        //     //     sickRoom: null,
        //     //     sickBed: null,
        //     //     choiceDashboardInfo: CONST.DATA.CHOICE.DASH_BOARD_INFO,
        //     //     choiceDisplayCode: CONST.DATA.CHOICE.DISPLAY_CODE,
        //     //     choiceSickRoom: CONST.DATA.CHOICE.SICK_ROOM,
        //     //     sickRoomList: CONST.DATA.SICK_BED_DATAS,
        //     //     MEASUREMENT_RESPONSE_CODE: CUSTOM.MEASUREMENT.RESPONSE.CODE,
        //     //     ARRHYTHMIA_WARNING_TYPE: CUSTOM.CHART.ARRHYTHMIA_WARNING_TYPE
        //     // };
        //     // if(CONST.DATA.SICK_BED_DATAS !== null) {
        //     //     for(let i = 0; i < CONST.DATA.SICK_BED_DATAS.length; i++) {
        //     //         let obj = {};
        //     //         for(let key in CUSTOM.MEASUREMENT_INFO.list) {
        //     //             if(CONST.DATA.SICK_BED_DATAS[i].sickBedCode == CUSTOM.MEASUREMENT_INFO.list[key].sickBedCode) {
        //     //                 obj = Array.deepCopy(CUSTOM.MEASUREMENT_INFO.list[key]);
        //     //                 break;
        //     //             }
        //     //         }
        //     //         obj.baseBedInfo = Array.deepCopy(CONST.DATA.SICK_BED_DATAS[i]);
        //     //         response.measurementInfoSimpleList.push(obj);
        //     //     }
        //     // }
        //     // let htmlObj = html.dataTableForSmall;
        //     // $(`#wrap_content`).attr(`data-mode`, "small");
        //     // if(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE === null) {
        //     //     htmlObj = html.dataTable;
        //     //     $(`#wrap_content`).attr(`data-mode`, "big");
        //     //     $(`#wrap_content`).css(`min-height`, "calc(100vh)");
        //     // }
        //     // else {
        //     //     $(`#wrap_content`).css(`min-height`, "calc(100vh - 435px)");
        //     // }
        //     // $(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`).html(``);
        //     // etc.setHtmlParsing($(`[data-content-name="${CONST.DATA.INFO.index.contentName}"]`), htmlObj, response);
        //     // // CUSTOM.CHART.CONFIG.INIT = false;
        //     // for(let key in CUSTOM.MEASUREMENT_INFO.list) {
        //     //     for (let type in CUSTOM.CHART.CONFIG) {
        //     //         if(CUSTOM.CHART.CONFIG[type].hasOwnProperty("use") === true && CUSTOM.CHART.CONFIG[type].use === true) {
        //     //             if(CUSTOM.CHART.CONFIG[type].chartObject.hasOwnProperty(key) === true) {
        //     //                 let minMax = CUSTOM.CHART.CONFIG[type].chartObject[key].d3.getMinMax();
        //     //                 SOCKET_D3.CHART.setInitD3ChartForNew(key, type, "line", null, minMax);
        //     //             }
        //     //         }
        //     //     }
        //     // }
        //     // CONST.EVENT.RUN_SET_ADD_EVENT_FOR_DATAS();
        // }
        const __runChangeForDashboardLayoutDesign = function() {
            $(`#contentsByDetail`).html(``);
            etc.setHtmlParsing($(`#contentsByDetail`), html.dataTableForDetailLayout, {});
            $(`#contentsByDetail`).show().css(`display`, `flex`);
            UTIL.PRE_CHANGE_CHOICE_DETAIL(`show`);
            // UTIL.SET_ADD_MENU_EVENT();
            __setAddEventForCloseButton();
        }

        // 같은 데이타 선택시 아무처리도 안하고 리턴
        if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) !== null) {
            if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === choiceMeasurementCode) {
                return void(0);
            }
            UTIL.FOCUS_DESIGN_SHOW_CHANGE("hide", false);
            // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "endChartForFocus"});
            custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "endChartForFocus"});
            UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD("close");
        }
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE`, choiceMeasurementCode, true);

        // 영역 디자인 처리
        let reset = true;
        if($(`#wrap`).attr(`data-mode`) === "big" || $(`#wrap`).attr(`data-mode`) === "small") {
            __runChangeForDashboardLayoutDesign();
            // __runChangeForDashboardDataDesign();
            reset = false;
        }

        // 선택된 데이타 처리
        __runChoiceDashboardData(reset);
    },
    SET_CHART_DIV_INIT_FOR_DASHBOARD: function(mode = "create") {
        for (let type in CHART_BASE_CONST.CONFIG) {
            if(type === DEVICE_CONST.TYPE.STR.ECG || type === DEVICE_CONST.TYPE.STR.SPO2_PPG) {
                if (mode === "close") {
                    if (CHART_BASE_CONST.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
                        if (CHART_BASE_CONST.CONFIG[type].cloneDetailChartObject.hasOwnProperty(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) === true) {
                            CHART_BASE_CONST.CONFIG[type].cloneDetailChartObject = {};
                            $(`.thync-measurement-monitor-for-focus chart-${type.toLowerCase()} > svg`).remove();
                        }
                    }
                }
                else {
                    BIO_CHART_REAL_TIME_BASE_UTIL.CHART.INIT(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), type, true, null);
                    // SOCKET_D3.CHART.setInitD3ChartForNew(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), type, "line", true);
                }
            }
        }
    },
    // SET_CHART_DIV_INIT_FOR_DASHBOARD: function(mode = "create") {
    //     for (let type in CUSTOM.CHART.CONFIG) {
    //         if(type === CUSTOM.DEVICE.TYPE.STR.ECG || type === CUSTOM.DEVICE.TYPE.STR.SPO2_PPG) {
    //             if (mode === "close") {
    //                 if (CUSTOM.CHART.CONFIG[type].hasOwnProperty("cloneDetailChartObject") === true) {
    //                     if (CUSTOM.CHART.CONFIG[type].cloneDetailChartObject.hasOwnProperty(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) === true) {
    //                         CUSTOM.CHART.CONFIG[type].cloneDetailChartObject = {};
    //                         $(`.thync-measurement-monitor-for-focus chart-${type.toLowerCase()} > svg`).remove();
    //                     }
    //                 }
    //             }
    //             else {
    //                 SOCKET_D3.CHART.setInitD3ChartForNew(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), type, "line", true);
    //             }
    //         }
    //     }
    // },
    SET_ADD_MENU_EVENT: function() {
        const __initMenuDesign = function() {
            $(`#vital`).show();
            $(".tab-list").each(function(index, item){
                let choiceObj = $(item);
                choiceObj.removeClass("selected");
                if(choiceObj.attr(`data-tab`) === `vital`) {
                    choiceObj.addClass("selected");
                }
            });
            // $(".tab-content").each(function(index, item) {
            //     let choiceObj = $(item);
            //     choiceObj.removeClass("current");
            //     choiceObj.html(``);
            //     if(choiceObj.attr(`id`) === `vital`) {
            //         choiceObj.addClass("current");
            //     }
            // });
        }
        let choiceTab = `vital`;
        __initMenuDesign();
        CUSTOM.EVENT.HTML.push(".tab-list");
        $(".tab-list").off("click").click(function (e) {
            // $(`.graph.ecg-chart-parent`).show();
            // $(`.btn.bl.btn_re`).show();
            etc.stopBubbling(e);
            let buttonObj = $(this);
            if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                // 바이탈(그래프를 생성하고, 다른 메뉴로 갔을때 그래프 삭제를 한다.)
                $(`#vital`).hide();
                $(`#vital`).html(``);
                $(`#review`).hide();
                $(`#review`).html(``);
                $(`#recording`).hide();
                $(`#recording`).html(``);
                if(buttonObj.attr(`data-tab`) !== `vital` && choiceTab === `vital`) {
                    UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD('close');
                    // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "endChartForFocus"});
                    custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "endChartForFocus"});
                }
                if(buttonObj.attr(`data-tab`) === `vital`) {
                    $(`#vital`).show();
                }
                else if(buttonObj.attr(`data-tab`) === `review`) {
                    $(`#review`).show();
                }
                else if(buttonObj.attr(`data-tab`) === `recording`) {
                    $(`#recording`).show();
                }
            }
            $(".tab-list").each(function(index, item){
                let choiceObj = $(item);
                choiceObj.removeClass(`selected`);
                if(choiceObj.attr(`data-tab`) === buttonObj.attr(`data-tab`)) {
                    choiceTab = buttonObj.attr(`data-tab`);
                    choiceObj.addClass("selected");
                    if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                        if(buttonObj.attr(`data-tab`) === `vital`) {
                            UTIL.SUB_PROCESS.VITAL_FOR_DASHBOARD();
                        }
                        else if(buttonObj.attr(`data-tab`) === "review") {
                            UTIL.SUB_PROCESS.REVIEW_FOR_DASHBOARD();
                        }
                        else if(buttonObj.attr(`data-tab`) === "recording") {
                            UTIL.SUB_PROCESS.RECORDING_FOR_DASHBOARD();
                        }
                    }
                    // else if(buttonObj.attr(`data-tab`) === "tab-2") {
                    //     CONST.UTIL.SUB_PROCESS.TABULAR();
                    // }
                    // else if(buttonObj.attr(`data-tab`) === "tab-3") {
                    //     let designName = "index";
                    //     if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    //         designName = "indexForDashboardClone";
                    //     }
                    //     console.log("designName", designName);
                    //     CONST.UTIL.SUB_PROCESS.GRAPHICAL(choiceMeasurement, designName);
                    // }
                    // else if(buttonObj.attr(`data-tab`) === "tab-4") {
                    //     CONST.UTIL.SUB_PROCESS.EVENT(choiceMeasurement);
                    // }
                    // else if(buttonObj.attr(`data-tab`) === "tab-5") {
                    //     if(GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER().indexOf("fullMonitoring") !== -1) {
                    //         CONST.UTIL.SUB_PROCESS.EVENT2(choiceMeasurement);
                    //     }
                    //     else {
                    //         $(`.graph.ecg-chart-parent`).hide();
                    //         $(`.btn.bl.btn_re`).hide();
                    //         CONST.UTIL.SUB_PROCESS.EVENT2(choiceMeasurement);
                    //     }
                    // }
                    // else if(buttonObj.attr(`data-tab`) === "tab-6") {
                    //     CONST.UTIL.SUB_PROCESS.REPORT(choiceMeasurement);
                    // }
                    // else if(buttonObj.attr(`data-tab`) === "tab-7") {
                    //     let designName = "index";
                    //     CONST.UTIL.SUB_PROCESS.GRAPHICAL_FOR_THYNC(choiceMeasurement, designName);
                    // }
                }
            });
        });
    },
    SUB_PROCESS: {
        SET_DETAIL_CHOICE_MENU: function(menu = `vital`) {
            $(`#dashboard-detail-choice-menu`).val(menu);
        },
        CHANGE_BACKGROUND: function(color = "#000000") {
            if($(`#contentsByDetailParent`).length > 0) {
                $(`#contentsByDetailParent`).css("background-color", color);
            }
        },
        VITAL_FOR_DASHBOARD: async function() {
            const {UTIL: D3_TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/d3-trend.js${ver_string}`);
            const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
            const {EVENT: DASHBOARD_EVENT} = await import(`/js/custom/constant/event/dashboard.js${ver_string}`);
            const {EVENT: MONITORING_LEAD_EVENT, UTIL: MONITORING_LEAD_UTIL} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
            const {DATA: MONITORING_TREND_INIT_DATA, UTIL: MONITORING_TREND_INIT_UTIL, EVENT: MONITORING_TREND_INIT_EVENT} = await import(`/js/custom/constant/event/monitoring/trend-init.js${ver_string}`);
            // UTIL.SUB_PROCESS.CHANGE_BACKGROUND();
            // 검토의 트렌드에서 처리를 하는데, 만약 현재 트렌드를 가지않으면, 이벤트에서 이값으로 조회를 해버린다.
            // 그래서 초기
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`, null, true);
            UTIL.SUB_PROCESS.SET_DETAIL_CHOICE_MENU(`vital`);
            const __setBaseEvent = function() {
                let alarmUpdating = false;
                CUSTOM.EVENT.HTML.push(`.device_mute_label`);
                $(`.device_mute_label`).off("click").click(function (e) {
                    $(this).prev(`.device_mute`).trigger("click");
                    etc.stopBubbling(e);
                });
                CUSTOM.EVENT.HTML.push(`.device_mute`);
                $(`.device_mute`).off("click").click(function (e) {
                    etc.stopBubbling(e);
                });
                CUSTOM.EVENT.HTML.push(`.device_mute`);
                $(`.device_mute`).off("change").change(function (e) {
                    etc.stopBubbling(e);
                    let buttonObj = $(this);
                    if(alarmUpdating === false) {
                        MEASUREMENT_CONST.DATA.FLAG.ALARM_UPDATE_ING = true;
                        let column = buttonObj.data("column");
                        let params = {
                            buttonObj: buttonObj
                        };
                        params[column] = buttonObj.is(':checked') === true ? 0 : 1;
                        MEASUREMENT_CONST.UTIL.SYNC_MEASUREMENT_ALARM_UPDATE(CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, params);
                    }
                    else {
                        buttonObj.prop('checked', !buttonObj.is(':checked'));
                        alert("처리중입니다. 기다려주세요!")
                    }
                });

                // 장치별 설정
                CUSTOM.EVENT.HTML.push(`.bell`);
                $(`.bell`).off("click").click(function (e) {
                    etc.stopBubbling(e);
                    if($(this).find(".bell_num").data("type") !== "" && $(this).find(".bell_num").data("type") !== "PVC") {
                        let etcStyleParams = {
                            ".layer_popup_container": {
                                transform: "translate(-50%, 25%)"
                            },
                            ".layer_popup": {
                                background: "rgba(0, 0, 0, 0.0)"
                            }
                        }
                        MEASUREMENT_CONST.UTIL.EVENT.MEASUREMENT_ALARM_ADD($(this).find(".bell_num"), htmlForVital.modalProcessForMeasurementAlarm, CUSTOM.CHART.CHOICE_MEASUREMENT_FOR_CLONE, etcStyleParams);
                    }
                });
            }
            const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
            const _e = custom.etc.getFunctionEnvironment();
            $(`#vital`).html(``);
            etc.setHtmlParsing($(`#vital`), html.dataTableForDetailVital, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST, TREND_VIEW_MODE: MONITORING_TREND_INIT_DATA._VIEW_MODE});
            DASHBOARD_EVENT.INIT();
            await MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY({sickBedList: [{measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}]});

            // 낙상 사용시 처리
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                if (GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                    await Seers.Loader.moduleLoad("fall-bed", "index", {type: `init`, selector: `.thync-measurement-monitor-for-focus`});
                    FALL_BED_UTIL.WARNING_RUN(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
                }
            }
            // SOCKET_MEASUREMENT_UTIL.DEVICE_CONNECT($(`#div${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).useDeviceList);
            // if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
            //     SOCKET_MEASUREMENT_UTIL.DEVICE_CONNECT($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).useDeviceList);
            // }
            DEVICE_CONNECT_UTIL.RUN(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));


            // 트렌드 데이타 조회
            setTimeout(function() {
                MONITORING_TREND_INIT_UTIL._SET_INIT(`DASHBOARD_VITAL`, TREND_UTIL.ASYNC_GET_TREND_DATA, `RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP`);
                MONITORING_TREND_INIT_EVENT.BUTTON_INIT();
                let range = {
                    start: null,
                    now: null,
                    end: null
                }
                let checkStart = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
                let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
                let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
                let checkNow = new Date(new Date().toString(`yyyy-MM-dd HH:59:59`));
                let startDate = range.now = new Date(new Date().add(-10).minute().toString('yyyy-MM-dd HH:mm:00'));
                checkNow = checkEndForMax < checkNow ? checkEndForMax : checkNow;
                // range.start = new Date(checkStart.toString(`yyyy-MM-dd HH:00:00`));
                // range.end = new Date(checkNow.toString(`yyyy-MM-dd HH:59:59`));

                if (checkStart > new Date(new Date().add(-3).minute().toString('yyyy-MM-dd HH:mm:00'))) {
                    range.end = checkStart;
                    range.now = checkStart;
                }
                else {
                    range.end = new Date(new Date().add(-3).minute().toString('yyyy-MM-dd HH:mm:00'));
                    range.now = new Date(new Date().add(-3).minute().toString('yyyy-MM-dd HH:mm:00'));
                }


                // TREND_UTIL.GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`));
                TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP`);
                // const RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP = function() {
                //     let selectorName = {
                //         forScrollParent: `trend-legend-scroll-svg`,
                //         parent: `trend-legend`,
                //         chart: `trend-legend-svg`,
                //     };
                //     D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: false, viewLegend: true, dividingLine: false, dividingTop: 15, legendHeight: 47});
                //     $(`#trend-legend-svg`).css(`height`, 47);
                //     selectorName = {
                //         forScrollParent: `trend-ecg-scroll-svg`,
                //         parent: `trend-ecg`,
                //         chart: `trend-ecg-svg`,
                //     };
                //     D3_TREND_UTIL.RUN_TREND(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hr, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                //     selectorName = {
                //         forScrollParent: `trend-resp-scroll-svg`,
                //         parent: `trend-resp`,
                //         chart: `trend-resp-svg`,
                //     };
                //     D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                //     selectorName = {
                //         forScrollParent: `trend-spo2-scroll-svg`,
                //         parent: `trend-spo2`,
                //         chart: `trend-spo2-svg`,
                //     };
                //     D3_TREND_UTIL.RUN_TREND(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                //     selectorName = {
                //         forScrollParent: `trend-temp-scroll-svg`,
                //         parent: `trend-temp`,
                //         chart: `trend-temp-svg`,
                //     };
                //     D3_TREND_UTIL.RUN_TREND(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).temp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                //
                //     $('.trend-legend-scroll-svg').css(`overflow-x`, `hidden`);
                //     setTimeout(function() {
                //         $(`.trend-ecg-scroll-svg`).scroll(function(){
                //             let scrollLeft = $('.trend-ecg-scroll-svg').scrollLeft();
                //             $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                //         });
                //         $(`.trend-resp-scroll-svg`).scroll(function(){
                //             let scrollLeft = $('.trend-resp-scroll-svg').scrollLeft();
                //             $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                //         });
                //         $(`.trend-spo2-scroll-svg`).scroll(function(){
                //             let scrollLeft = $('.trend-spo2-scroll-svg').scrollLeft();
                //             $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                //         });
                //         $(`.trend-temp-scroll-svg`).scroll(function(){
                //             let scrollLeft = $('.trend-temp-scroll-svg').scrollLeft();
                //             $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                //         });
                //     }, 300);
                // }
                // RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP();
                // let selectorName = {
                //     forScrollParent: `trend-legend-scroll-svg`,
                //     parent: `trend-legend`,
                //     chart: `trend-legend-svg`,
                // };
                // D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: false, viewLegend: true, dividingLine: false, dividingTop: 15, legendHeight: 47});
                // $(`#trend-legend-svg`).css(`height`, 47);
                // selectorName = {
                //     forScrollParent: `trend-ecg-scroll-svg`,
                //     parent: `trend-ecg`,
                //     chart: `trend-ecg-svg`,
                // };
                // D3_TREND_UTIL.RUN_TREND(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hr, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                // selectorName = {
                //     forScrollParent: `trend-resp-scroll-svg`,
                //     parent: `trend-resp`,
                //     chart: `trend-resp-svg`,
                // };
                // D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                // selectorName = {
                //     forScrollParent: `trend-spo2-scroll-svg`,
                //     parent: `trend-spo2`,
                //     chart: `trend-spo2-svg`,
                // };
                // D3_TREND_UTIL.RUN_TREND(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                // selectorName = {
                //     forScrollParent: `trend-temp-scroll-svg`,
                //     parent: `trend-temp`,
                //     chart: `trend-temp-svg`,
                // };
                // D3_TREND_UTIL.RUN_TREND(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).temp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55});
                //
                // // $('.trend-legend-scroll-svg').css(`overflow-x`, `hidden`);
                // // setTimeout(function() {
                // //     $(`.trend-ecg-scroll-svg`).scroll(function(){
                // //         let scrollLeft = $('.trend-ecg-scroll-svg').scrollLeft();
                // //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                // //     });
                // //     $(`.trend-resp-scroll-svg`).scroll(function(){
                // //         let scrollLeft = $('.trend-resp-scroll-svg').scrollLeft();
                // //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                // //     });
                // //     $(`.trend-spo2-scroll-svg`).scroll(function(){
                // //         let scrollLeft = $('.trend-spo2-scroll-svg').scrollLeft();
                // //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                // //     });
                // //     $(`.trend-temp-scroll-svg`).scroll(function(){
                // //         let scrollLeft = $('.trend-temp-scroll-svg').scrollLeft();
                // //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
                // //     });
                // // }, 300);

            }, 500)

            // etc.setHtmlParsing($(`#vital`), html.dataTableForDetailVital, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)}, true, null, `html`);
            //
            //
            // // 경보해제 버튼 클릭 이벤트 등록
            // CONST.EVENT.EMERGENCY_PROCESS_FOR_DETAIL();
            //
            // let choiceObject = $(`.monitoring_patient.patient_monitor`);
            // choiceObject.removeClass("active");
            // choiceObject.removeClass("yellow");
            // choiceObject.removeClass("blue");
            //
            // // 대시보드의 상세보기에서는 노출과 동시에 설정이 필요하기에
            // if(custom.etc.getEmergency(cM, "red") === "active") {
            //     choiceObject.addClass("active");
            // }
            // if(custom.etc.getEmergency(cM, "yellow") === "yellow") {
            //     choiceObject.addClass("yellow");
            // }
            // if(custom.etc.getEmergency(cM, "blue") === "blue") {
            //     choiceObject.addClass("blue");
            // }
            //
            // CONST.UTIL.FOCUS_DESING_SHOW_CHANGE("show");
            // __setBaseEvent();
            // CONST.UTIL.SET_USE_DEVICE();
            // // SOCKET_D3.DEVICE.deviceConnect($(`#contentsByChoiceMeasurementInfo`).closest(".monitoring_patient"), $(`#contentsByChoiceMeasurementInfo`).attr("data-use-device"));
            //
            UTIL.SET_CHART_DIV_INIT_FOR_DASHBOARD();
            // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "startChartForFocus", measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), timeSecondsForEcg: $(`#vital #chart-ecg`).attr(`data-time-seconds`), timeSecondsForSpo2: $(`#vital #chart-spo2_ppg`).attr(`data-time-seconds`)});
            custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "startChartForFocus", measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), timeSecondsForEcg: $(`#vital #chart-ecg`).attr(`data-time-seconds`), voltForEcg: $(`#vital #chart-ecg`).attr(`data-volt`), timeSecondsForSpo2: $(`#vital #chart-spo2_ppg`).attr(`data-time-seconds`), voltForSpo2: $(`#vital #chart-spo2_ppg`).attr(`data-volt`)});

            if (_e.MULTI_CHANNEL === true) {
                MONITORING_LEAD_UTIL.SET_FOCUS_LEAD(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));
                MONITORING_LEAD_EVENT.INIT(`#contentsByDetail`, `.contents-choice-lead`, `radio-box-lead`);
            }
        },
        REVIEW_FOR_DASHBOARD: async function() {
            const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
            const {EVENT: MONITORING_LEAD_EVENT, UTIL: MONITORING_LEAD_UTIL} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
            const _e = custom.etc.getFunctionEnvironment();
            UTIL.SUB_PROCESS.SET_DETAIL_CHOICE_MENU(`review`);
            $(`#review`).html(``);
            etc.setHtmlParsing($(`#review`), html.dataTableForDetailReview, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST});
            BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
            REVIEW_EVENT.BUTTON_INIT();
            const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
            let checkStart = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
            let now = null;
            if (checkStart > new Date(new Date().toString('yyyy-MM-dd HH:mm:00'))) {
                now = checkStart.addSeconds(5);
            }
            else {
                now = new Date(new Date().toString('yyyy-MM-dd HH:mm:00')).addSeconds(-5);
            }
            GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE`, now, true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE_OBJECT`, new Date(now), true); // 현재 측정중인 데이타의 마지막 시간으로 간주하고 처리
            // let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
            // let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
            // GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE`, checkEndForMax.toString('yyyy-MM-dd HH:59:59'), true);
            // GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE_OBJECT`, checkEndForMax, true);
            // 이제 측정중일때도 거의 실시간(아주 가끔 몇초가 늦음)으로 보여 현재 시간으로 설정
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE`, new Date().toString('yyyy-MM-dd HH:mm:00'), true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE_OBJECT`, new Date(new Date().toString('yyyy-MM-dd HH:mm:00')), true);

            // TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `RUN_TREND_CHART_ON_MONITORING_REVIEW`);
            // trend 챠트 하단에 부정맥 정보가 보이지 않는 문제 해결을 위해, 부정맥 데이타를 먼저 조회하고, 트렌드 데이타 조회하고, 같이 그리게 변경
            TREND_UTIL.ASYNC_GET_ARRHYTHMIA_DATA_FOR_NEW2(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));

            if (_e.MULTI_CHANNEL === true) {
                MONITORING_LEAD_EVENT.INIT(`#contentsByDetail`, `.contents-choice-lead`, `radio-box-lead`);
            }
        },
        RECORDING_FOR_DASHBOARD: async function() {
            const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
            const {UTIL: RECORDING_UTIL, EVENT: RECORDING_EVENT} = await import(`/js/custom/constant/util/monitoring/recording.js${ver_string}`);
            const {EVENT: MONITORING_LEAD_EVENT, UTIL: MONITORING_LEAD_UTIL} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
            const alarmCodeList = BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
            UTIL.SUB_PROCESS.SET_DETAIL_CHOICE_MENU(`recording`);
            $(`#recording`).html(``);
            etc.setHtmlParsing($(`#recording`), html.dataTableForDetailRecordingLayout, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), alarmCodeList: JSON.stringify(alarmCodeList)});
            REVIEW_EVENT.BUTTON_INIT();
            RECORDING_UTIL.INFO.DEFAULT_START_DATE = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));

            let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
            let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE`, checkEndForMax.toString('yyyy-MM-dd HH:59:59'), true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE_OBJECT`, checkEndForMax, true);

            RECORDING_EVENT.INDEX();

            RECORDING_UTIL.INFO.DATA_TABLE_SELECTOR = `.alarm-list-cont .recording-list`;
            RECORDING_UTIL.INFO.DATA_TABLE_DESIGN = html.dataTableForDetailRecording;
            RECORDING_UTIL.INFO.PAGE_PER_DATA_COUNT = 6;
            RECORDING_UTIL.INFO.PAGE_PER_PAGE_COUNT = 6;
            RECORDING_UTIL.INFO.ECG_CHART.COLOR.LINE = `#CCCCCC`;
            RECORDING_UTIL.INFO.ECG_CHART.COLOR.UNIT_LINE = `#CCCCCC`;
            RECORDING_UTIL.INFO.ECG_CHART.COLOR.UNIT_TEXT = `#CCCCCC`;
            RECORDING_UTIL.GET_DATA(RECORDING_UTIL.INFO.PAGE_PER_PAGE_COUNT);

            MONITORING_LEAD_EVENT.INIT(`#contentsByDetail`, `.contents-choice-lead`, `radio-box-lead`);
        }
    },
    IS_DYNAMIC_DASHBOARD: function() {
        let result = false;
        // GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`)
        // api 추가되면 해당 대시보드 정보 조회해서, 고정형/ 자동형 판단
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).DASHBOARD_DYNAMIC === true) {
            for (let i = 0; i < GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`).length; i++) {
                if (GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`)[i].displayCode === GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`)) {
                    if (GBL.CONSTANTS.get(`FULL-MONITORING.all-dashboard-datas`)[i].displayType === BASE_DASHBOARD_CONST.DISPLAY.TYPE.DYNAMIC) {
                        result = true;
                        break;
                    }
                }
            }
        }
        return result;
    },
    IS_BELONGS_DASHBOARD: function(sickBedCode) {
        const choiceDashBoard = UTIL.FIND_DASHBOARD(GBL.CONSTANTS.get(`FULL-MONITORING.DASHBOARD.SELECTED.CODE`));
        let result = false;
        if (choiceDashBoard !== null) {
            for (let i = 0; i < choiceDashBoard.sickBedDatas.length; i++) {
                if (choiceDashBoard.sickBedDatas[i].sickBedCode === sickBedCode) {
                    result = true;
                    break;
                }
            }
        }
        return result;
    }
}

// 대시보드 이벤트에서 유틸을 로딩하는 순환로딩이 발생ㅎ
// 해결책으로 event callback을 심어 처리
if (DASHBOARD_EVENT.CALL_BACK.UTIL.DASHBOARD.CHANGE_CHOICE_DETAIL === null) {
    DASHBOARD_EVENT.CALL_BACK.UTIL.DASHBOARD.CHANGE_CHOICE_DETAIL = UTIL.CHANGE_CHOICE_DETAIL;
}