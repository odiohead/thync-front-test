"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */
const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/socket-subscribe/util/bio-signal.js${ver_string}`);

export const EVENT = {
    ///////////////
    // 호출
    // const callBackSelectBoxLead = function(selectItem){
    //     const dataCode = Number(selectItem.attr(`data-code`));
    //     const dataUniqueId = selectItem.attr(`data-unique-id`);
    //     const dataName = selectItem.text();
    //     const backLeadValue = Number($(`#contents-choice-lead-${dataUniqueId}`).text());
    //     console.log(`dataCode, dataUniqueId, dataName:::::::${dataCode}, ${dataUniqueId}, ${dataName}`);
    //     $(`#contents-choice-lead-${dataUniqueId}`).text(dataName);
    //     $(`#contents-choice-lead-${dataUniqueId}`).show();
    //     $(`#contents-choice-lead-${dataUniqueId}`).siblings(`.parent-select-box-lead`).hide();
    //
    //     if (backLeadValue !== dataCode) {
    //         // 해당 측정코드의 리드 구독 삭제(챠트도 지우기)
    //         // 새로운 리드 구독 시작
    //     }
    // }
    // MONITORING_LEAD_EVENT.INIT(`.thync-measurement-info`, `.contents-choice-lead`, `radio-box-lead`, callBackSelectBoxLead);
    ///////////////
    // 'INIT': async function(superParentSelector = `.thync-measurement-info`, contentsLeadSelector = `.contents-choice-lead`, postFix = `select-box-lead`, callBackFunc = null) {
    //     const callBackSelectBoxLead = function(selectItem){
    //         const dataCode = Number(selectItem.attr(`data-code`));
    //         const dataUniqueId = selectItem.attr(`data-unique-id`);
    //         const dataName = selectItem.text();
    //         const backLeadValue = Number($(`#contents-choice-lead-${dataUniqueId}`).text());
    //         console.log(`dataCode, dataUniqueId, dataName:::::::${dataCode}, ${dataUniqueId}, ${dataName}`);
    //         $(`#contents-choice-lead-${dataUniqueId}`).text(dataName);
    //         $(`#contents-choice-lead-${dataUniqueId}`).show();
    //         $(`#contents-choice-lead-${dataUniqueId}`).siblings(`.parent-select-box-lead`).hide();
    //
    //         if (backLeadValue !== dataCode) {
    //             // 해당 측정코드의 리드 구독 삭제(챠트도 지우기)
    //             // 새로운 리드 구독 시작
    //         }
    //     }
    //     let _c = callBackSelectBoxLead;
    //     if (callBackFunc !== null) {
    //         _c = callBackFunc;
    //     }
    //
    //     SELECT_BOX_EVENT.ON_CLICK(`${superParentSelector} .parent-${postFix}`, `${superParentSelector} .option-list-${postFix}`, `${superParentSelector} .option-list-item-${postFix}`, `${superParentSelector} .label-${postFix}`,"selected", _c);
    //
    //     CUSTOM.EVENT.HTML.push(contentsLeadSelector);
    //     $(contentsLeadSelector).off("click").on('click', function(e){
    //         etc.stopBubbling(e);
    //         $(this).hide();
    //         $(this).siblings(`.parent-${postFix}`).show();
    //         $(this).siblings(`.parent-${postFix}`).trigger(`click`);
    //     });
    // }
    'POST_PROCESS': null,
    'INIT': async function(superParentSelector = `.thync-measurement-info`, contentsLeadSelector = `.contents-choice-lead`, postFix = `radio-box-lead`) {
        CUSTOM.EVENT.HTML.push(contentsLeadSelector);
        $(contentsLeadSelector).off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).hide();
            $(this).siblings(`.parent-${postFix}`).css({'display': `flex`});
        });

        CUSTOM.EVENT.HTML.push(`${superParentSelector} .option-${postFix}`);
        $(`${superParentSelector} .option-${postFix}`).off("click").on('click', function(e){
            // etc.stopBubbling(e);
            e.stopPropagation();
            const dataCode = Number($(this).attr(`data-code`));
            const dataUniqueId = $(this).attr(`data-unique-id`);
            const dataName = $(this).attr(`data-name`);
            const dataIsFocus = $(this).attr(`data-is-focus`) === undefined ? false : JSON.parse($(this).attr(`data-is-focus`));
            const backLeadValue = Number($(`${superParentSelector} #lead-${dataUniqueId}`).val());
            const backLeadMeasurementCodeValue = $(`${superParentSelector} #lead-measurement-code-${dataUniqueId}`).val();
            const parentMeasurementCodeValue = $(`${superParentSelector} #lead-parent-measurement-code-${dataUniqueId}`).val();
            // 해당 리드를 사용하는지 확인하고, 아래 부분을 처리
            const choiceLeadMeasurementCode = UTIL.EXIST_LEAD(dataUniqueId, dataCode);
            if (backLeadValue !== dataCode && choiceLeadMeasurementCode !== null) {
                UTIL.CHANGE_LEAD(postFix, superParentSelector, dataUniqueId, dataCode, dataName, $(this), choiceLeadMeasurementCode);

                // 현재 측정의 리드 구독 삭제하고, 선택한 구독으로.
                // 구독 주소는 선택한 리드로 하고, worker-chart에서 데이타를 처리할때 키는 부모측정코드로 하여 단순화 시킴
                const _s = GBL.CONSTANTS.get(`GLOBAL.WEB_SOCKET`);
                _s.runUnsubscribe(`${SOCKET_SUBSCRIBE_CONST.CONNECT.KEY.SUBSCRIBE.MEASUREMENT_BIO_SIGNAL}${backLeadMeasurementCodeValue}`, {measurementCode: parentMeasurementCodeValue});
                GBL.CONSTANTS.set(`GLOBAL.WEB_SOCKET`, _s, true);
                // SOCKET_D3.CHART.setDataUnsubscribeForUnit(backLeadMeasurementCodeValue, parentMeasurementCodeValue);
                SOCKET_D3.CHART.setEcgChartDataInitForNew(UTIL.GET_PARENT_SELECTOR_FOR_ECG_CHART(parentMeasurementCodeValue, dataIsFocus));
                custom.etc.runSubscribe(choiceLeadMeasurementCode, `detail`, parentMeasurementCodeValue);

                if (EVENT.POST_PROCESS !== null) {
                    if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                        if (MONITORING_CONST.ACTION.MONITORING.REVIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                            EVENT.POST_PROCESS(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), choiceLeadMeasurementCode, dataCode);
                        }
                    }
                }

                // 대시보드 집중보기시
                if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === dataUniqueId) {
                        // 상세보기가 열리면, 선택된 측정에는 선택 레이어가 위로 올라가서, 리드 선택을 할 수는 없지만, 처리함
                        // 상세보기에서 처리해야 함.
                        if (superParentSelector !== `#contentsByDetail`) {
                            // UTIL.CHANGE_LEAD(postFix, `#contentsByDetail`, dataUniqueId, dataName);
                        }
                        else {
                            // 목록 부분을 바꿔준다.
                            if ($(`#dashboard-detail-choice-menu`).val() === `vital`) {
                                const radioObject = UTIL.GET_RADIO_LEAD_CHOICE_OPTION(dataUniqueId, `#contentsByDetail`, `#div${dataUniqueId}`);
                                UTIL.CHANGE_LEAD(postFix, `.thync-measurement-monitor`, dataUniqueId, dataCode, dataName, radioObject);

                                SOCKET_D3.CHART.setEcgChartDataInitForNew(`#div${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
                                let type = `ECG`;
                                SOCKET_D3.CHART.setInitD3ChartForNew(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), type, "line", true);
                                // custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), SOCKET_D3.CHART.getChartDataByIntervalD3ForNew, {processType: "startChartForFocus", measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), timeSecondsForEcg: $(`#vital #chart-ecg`).attr(`data-time-seconds`), timeSecondsForSpo2: $(`#contentsByDetailParent #chart-spo2`).attr(`data-time-seconds`)});
                                custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.CHART`), BIO_SIGNAL_UTIL._INTERVAL_RECEIVE, {processType: "startChartForFocus", measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`), timeSecondsForEcg: $(`#vital #chart-ecg`).attr(`data-time-seconds`), timeSecondsForSpo2: $(`#vital #chart-spo2_ppg`).attr(`data-time-seconds`)});
                            }
                        }
                    }
                }
            }
            else {
                if (backLeadValue !== dataCode) {
                    let passingParameter = {
                        time: 3000,
                        heading: `확인`,
                        text: `선택하신 리드에는 심전도 장치가 등록되어 있지 않습니다.`,
                        icon: `error`,
                        loader: false
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    UTIL.CHANGE_LEAD(postFix, superParentSelector, dataUniqueId, 2, `II`, $(`${superParentSelector} .parent-radio-box-lead p:nth-child(2)`));
                }
                else {
                    UTIL.CHANGE_LEAD(postFix, superParentSelector, dataUniqueId, dataCode, dataName, $(this));
                }
            }
        });
    }
}

export const UTIL = {
    'GET_PARENT_MEASUREMENT': function(measurementCode, parentMeasurementCode) {
        let parsingMeasurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        if (parsingMeasurement === null) {
            parsingMeasurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${parentMeasurementCode}`);
            parsingMeasurement.measurementCode = parentMeasurementCode;
        }
        return parsingMeasurement;
    },
    'EXIST_LEAD': function(measurementCode, lead = 1) {
        let result = null;
        if (lead === 2) {
            result = measurementCode;
        }
        else {
            const choiceMeasurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
            if (choiceMeasurement !== null && choiceMeasurement.measurementInfoLeadSimpleList !== null) {
                for (let i = 0; i < choiceMeasurement.deviceInfoList.length; i++) {
                    if (choiceMeasurement.deviceInfoList[i].lead === lead) {
                        result = choiceMeasurement.deviceInfoList[i].measurementCode;
                        break;
                    }
                }
            }
        }
        return result;
    },
    'GET_PARENT_SELECTOR_FOR_ECG_CHART': function(measurementCode, isFocus) {
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            return `#div${measurementCode}`;
        }
        else if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            if (isFocus === false) {
                return `#div${measurementCode}`;
            }
            else {
                return `#contentsByDetail`;
            }
            // if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === message.measurementCode) {
            //     __process($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`));
            // }
        }
    },
    'CHANGE_LEAD': function(leadPostFix, detailSuperParentSelector, measurementCode, dataCode, leadName, radioObject, choiceLeadMeasurementCode) {
        radioObject.siblings().removeClass('selected');
        // radioObject.closest(`.${leadPostFix}`).siblings().find(`.option-${leadPostFix}`).css({'background-color': `var(--white)`});
        // radioObject.closest(`.${leadPostFix}`).siblings().find(`.option-${leadPostFix}`).css({'border-color': `var(--disabled)`});
        radioObject.addClass(`selected`);
        // radioObject.css({'background-color': `var(--primary)`});
        // radioObject.css({'border-color': `var(--primary)`});
        $(`${detailSuperParentSelector} #contents-choice-lead-${measurementCode}`).text(leadName);
        $(`${detailSuperParentSelector} #lead-${measurementCode}`).val(dataCode);
        $(`${detailSuperParentSelector} #lead-measurement-code-${measurementCode}`).val(choiceLeadMeasurementCode);
        $(`${detailSuperParentSelector} #contents-choice-lead-${measurementCode}`).show();
        $(`${detailSuperParentSelector} #contents-choice-lead-${measurementCode}`).siblings(`.parent-${leadPostFix}`).hide();
    },
    'SET_FOCUS_LEAD': function(measurementCode, superParentSelector = `#contentsByDetail`, postFix = `radio-box-lead`) {
        const dataCode = Number($(`#div${measurementCode} #lead-${measurementCode}`).val());
        const dataName = $(`#div${measurementCode} #contents-choice-lead-${measurementCode}`).text();
        const radioObject = UTIL.GET_RADIO_LEAD_CHOICE_OPTION(measurementCode, `#div${measurementCode}`, `#contentsByDetail`);
        const choiceLeadMeasurementCode = UTIL.EXIST_LEAD(measurementCode, dataCode);
        UTIL.CHANGE_LEAD(postFix, superParentSelector, measurementCode, dataCode, dataName, radioObject, choiceLeadMeasurementCode);
    },
    'GET_RADIO_LEAD_CHOICE_OPTION': function(measurementCode, superParentSelector = `#contentsByDetail`, targetSuperParentSelector = `#contentsByDetail`, postFix = `radio-box-lead`) {
        // id="div{{measurement.measurementCode}}"
        // #contentsByDetail
        let choiceObject = null;
        let choiceValue = null;
        $(`${superParentSelector} .option-${postFix}`).each(function(index, item) {
            if ($(item).hasClass(`selected`) === true) {
                choiceValue = Number($(item).attr(`data-code`));
                return false;
            }
        });
        $(`${targetSuperParentSelector} .option-${postFix}`).each(function(index, item) {
            if (Number($(item).attr(`data-code`)) === choiceValue) {
                choiceObject = $(item);
                return false;
            }
        });
        return choiceObject;
    }
}