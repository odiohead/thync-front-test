`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */


const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {EVENT: ADD_RHYTHM_EVENT} = await import(`/js/custom/constant/event/monitoring/add-rhythm.js${ver_string}`);
const {EVENT: MONITORING_TREND_INIT_EVENT, DATA: MONITORING_TREND_INIT_DATA} = await import(`/js/custom/constant/event/monitoring/trend-init.js${ver_string}`);
const {UTIL: D3_TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/d3-trend.js${ver_string}`);
const {UTIL: CHART_TIME_VALIDATE_UTIL} = await import(`/js/custom/constant/util/monitoring/chart-time-validate.js${ver_string}`);
const {UTIL: BIO_CHART_10_BASE_UTIL} = await import(`/js/custom/bio-chart/10.js${ver_string}`);
const {UTIL: BIO_CHART_MIDDLE_BASE_UTIL} = await import(`/js/custom/bio-chart/middle.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    /**
     * _runTrendChart 트렌드 챠트 생성 함수
     * @param {string} type 트렌드/부정맥 챠트를 동시에 처리하기에 구분값(trend/ arrhythmia)
     * @description 모니터링 > 검토 > 트렌드 챠트를 구현하는 함수
     * @returns {void}
     */
    RUN_TREND_CHART: async function(type = `trend`) {
        const {CONST: D3_TREND_CONST} = await import(`/js/custom/constant/monitoring/d3-trend.js${ver_string}`);
        let d3Options = {
            type: "line",
            divName: {
                forScrollParent: TREND_DATA.COMMON.divName[type].forScrollParent,
                parent: TREND_DATA.COMMON.divName[type].parent,
                chart: TREND_DATA.COMMON.divName[type].chart,
            },
            size: {
                width: TREND_DATA.COMMON.size.width,
                height: TREND_DATA.COMMON.size.height
            },
            margin: TREND_DATA.COMMON.margin,
            data: {
                datas: null,
                info: TREND_DATA.COMMON.column,
                minMax: TREND_DATA.COMMON.minMax
            },
            time: TREND_DATA.COMMON.time
        };
        TREND_DATA.COMMON.chartObj[type] = {
            d3: new customD3(d3Options),
            lineGenerator: null,
            path: null
        };
        TREND_DATA.COMMON.chartObj[type].d3.initChart();
        let svgSize = TREND_DATA.COMMON.chartObj[type].d3.getSvgSize();
        TREND_DATA.COMMON.size.realWidth = svgSize.width < TREND_DATA.COMMON.size.width ? TREND_DATA.COMMON.size.width : svgSize.width;

        // 구분선 그리기
        TREND_DATA.UTIL.createDividingLine(type);

        // x축 시간 표시
        TREND_DATA.UTIL.createLegend(type);

        // 트렌드 챠트 그리기
        let isExistForData = false;
        let allHeight = 0;
        for (let i = 0; i < TREND_DATA[type.toUpperCase()].length; i++) {
            if (TREND_DATA[type.toUpperCase()][i].type === "line") {
                let _minMax = Array.deepCopy(TREND_DATA.COMMON.minMax);
                // _minMax.y = [TREND_DATA[type.toUpperCase()][i].value.min, TREND_DATA[type.toUpperCase()][i].value.max]
                let [max, min, unit] = TREND_DATA.UTIL.getDeviceMinMax(TREND_DATA[type.toUpperCase()][i]);
                _minMax.y = [min - unit, max + unit];
                let _data = {
                    datas: TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name],
                    info: TREND_DATA.COMMON.column,
                    minMax: _minMax,
                    time: null
                }
                allHeight = allHeight + TREND_DATA[type.toUpperCase()][i - 1].size.height;
                TREND_DATA.COMMON.chartObj[type].d3.reSetNewChartInfo({data: _data, margin: TREND_DATA[type.toUpperCase()][i].margin});
                TREND_DATA.UTIL.createTrend(TREND_DATA[type.toUpperCase()][i], type, allHeight);
                // D3_TREND_UTIL.CREATE_TREND(TREND_DATA.COMMON.chartObj[type], TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name], D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                // 트렌트 데이타 여부에 따라서 마우스 액션 처리를 해준다.
                if (TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name].length > 0) {
                    isExistForData = true;
                }
            }
            else if (TREND_DATA[type.toUpperCase()][i].type === "arrhythmia") {
                await TREND_DATA.UTIL.createArrhythmia(TREND_DATA[type.toUpperCase()][i], type);
            }
        }

        // 마우스 액션 처리
        if (isExistForData === true) {
            TREND_DATA.UTIL.createMouseAction(type);
        }

        //
    },
    RUN_TREND_CHART_FOR_CANDLE: async function(type = `trend`) {
        const {CONST: D3_TREND_CONST} = await import(`/js/custom/constant/monitoring/d3-trend.js${ver_string}`);
        let d3Options = {
            type: "line",
            divName: {
                forScrollParent: TREND_DATA.COMMON.divName[type].forScrollParent,
                parent: TREND_DATA.COMMON.divName[type].parent,
                chart: TREND_DATA.COMMON.divName[type].chart,
            },
            size: {
                width: TREND_DATA.COMMON.size.width,
                height: TREND_DATA.COMMON.size.height
            },
            margin: TREND_DATA.COMMON.margin,
            data: {
                datas: null,
                info: TREND_DATA.COMMON.column,
                minMax: TREND_DATA.COMMON.minMax
            },
            time: TREND_DATA.COMMON.time
        };
        TREND_DATA.COMMON.chartObj[type] = {
            d3: new customD3(d3Options),
            lineGenerator: null,
            path: null
        };
        TREND_DATA.COMMON.chartObj[type].d3.initChart();

        // if (type === `trend`) {
        //     const _op = Array.deepCopy(d3Options);
        //     _op.time.duration = _op.time.checkDuration;
        //     _op.divName = {
        //         forScrollParent: null,
        //         parent: `${TREND_DATA.COMMON.divName[type]}`,
        //         chart: `${TREND_DATA.COMMON.divName[type]}_back`
        //     },
        //     TREND_DATA.COMMON.chartObj[`trendGuide`] = {
        //         d3: new customD3(_op),
        //         lineGenerator: null,
        //         path: null
        //     };
        //     TREND_DATA.COMMON.chartObj[`trendGuide`].d3.initChart();
        // }

        let svgSize = TREND_DATA.COMMON.chartObj[type].d3.getSvgSize();
        TREND_DATA.COMMON.size.realWidth = svgSize.width < TREND_DATA.COMMON.size.width ? TREND_DATA.COMMON.size.width : svgSize.width;

        // 구분선 그리기
        TREND_DATA.UTIL.createDividingLine(type);

        // x축 시간 표시
        TREND_DATA.UTIL.createLegend(type);

        // 트렌드 챠트 그리기
        let isExistForData = false;
        let allHeight = 0;
        for (let i = 0; i < TREND_DATA[type.toUpperCase()].length; i++) {
            if (TREND_DATA[type.toUpperCase()][i].type === "line") {
                let _minMax = Array.deepCopy(TREND_DATA.COMMON.minMax);
                // _minMax.y = [TREND_DATA[type.toUpperCase()][i].value.min, TREND_DATA[type.toUpperCase()][i].value.max]
                let [max, min, unit] = TREND_DATA.UTIL.getDeviceMinMax(TREND_DATA[type.toUpperCase()][i]);
                _minMax.y = [min - unit, max + unit];
                if (TREND_DATA[type.toUpperCase()][i].name === `hr` || TREND_DATA[type.toUpperCase()][i].name === `nbp`) {
                    _minMax.y = [0, 200];
                }
                else if (TREND_DATA[type.toUpperCase()][i].name === `resp`) {
                    _minMax.y = [0, 40];
                }
                else if (TREND_DATA[type.toUpperCase()][i].name === `spo2`) {
                    _minMax.y = [80, 100];
                }
                else if (TREND_DATA[type.toUpperCase()][i].name === `temp`) {
                    _minMax.y = [33, 41];
                }
                let _data = {
                    datas: TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name],
                    info: TREND_DATA.COMMON.column,
                    minMax: _minMax,
                    time: null
                }
                allHeight = allHeight + TREND_DATA[type.toUpperCase()][i - 1].size.height;
                TREND_DATA.COMMON.chartObj[type].d3.reSetNewChartInfo({data: _data, margin: TREND_DATA[type.toUpperCase()][i].margin});

                TREND_DATA.UTIL.createTrendForCandle(TREND_DATA[type.toUpperCase()][i], type, allHeight, _data);
                // TREND_DATA.UTIL.createTrend(TREND_DATA[type.toUpperCase()][i], type, allHeight);
                // D3_TREND_UTIL.CREATE_TREND(TREND_DATA.COMMON.chartObj[type], TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name], D3_TREND_CONST.CHART_COMMON.COLUMN, D3_TREND_CONST.CHART_COMMON.COLOR[type], {max: max, min: min});
                // 트렌트 데이타 여부에 따라서 마우스 액션 처리를 해준다.
                if (TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name].length > 0) {
                    isExistForData = true;
                }
            }
            else if (TREND_DATA[type.toUpperCase()][i].type === "arrhythmia") {
                await TREND_DATA.UTIL.createArrhythmia(TREND_DATA[type.toUpperCase()][i], type);
            }
        }

        // 마우스 액션 처리
        if (isExistForData === true) {
            TREND_DATA.UTIL.createMouseAction(type);
        }

        //
    },
    RUN_TREND_CHART_ON_MONITORING_VITAL: async function(result) {
        // console.log("result::::::::::", result);
        const measurement = result.measurement;
        // const date = result.date;
        // const response = result.response;
        // if (response.result === true) {
        //     let resultDatas = {
        //         'startDateTime': measurement.startDateTime,
        //         'endDateTime': date.toString('yyyy-MM-dd HH:mm:ss'),
        //         'duration': Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss'))),
        //         'arrhythmia': [],
        //         'st': [],
        //         'hr': [],
        //         'spo2': [],
        //         'resp': [],
        //         'temp': [],
        //         'manual': [],
        //         'event': []
        //     };
        //     if(response.bioSignalsGraphicalTrendDataList != null) {
        //         if(response.bioSignalsGraphicalTrendDataList.length > 0) {
        //             for(let key in response.bioSignalsGraphicalTrendDataList) {
        //                 let choice = response.bioSignalsGraphicalTrendDataList[key];
        //                 choice.seconds = Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(choice.dateTime));
        //                 if(choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.TREND) {
        //                     choice.value = choice.hr;
        //                     resultDatas.hr.push(Array.deepCopy(choice));
        //                     choice.value = choice.resp;
        //                     resultDatas.resp.push(Array.deepCopy(choice));
        //                     choice.value = choice.spo2;
        //                     resultDatas.spo2.push(Array.deepCopy(choice));
        //                     choice.value = choice.temp;
        //                     resultDatas.temp.push(Array.deepCopy(choice));
        //                 }
        //                 // 시간대만 표시를 할거라서 값은 임으로 변경
        //                 else if(choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.EVENT) {
        //                     choice.value = 5;
        //                     resultDatas.event.push(Array.deepCopy(choice));
        //                 }
        //             }
        //         }
        //     }
        //     GBL.CONSTANTS.set(`MONITORING.TREND_DATA`, resultDatas, true);

        // hr trend
        let selectorName = {
            forScrollParent: `trend-ecg-scroll-svg`,
            parent: `trend-ecg`,
            chart: `trend-ecg-svg`,
        };

        // candle 챠트 구성이 가능한 api 호출이 이미됐으니, 해당 칼럼(hrCandle로 통일)이 있는것으로 구분하면 된다.
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hrCandle);
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hr);
        }
        // selectorName = {
        //     forScrollParent: `trend-resp-scroll-svg`,
        //     parent: `trend-resp`,
        //     chart: `trend-resp-svg`,
        // };
        // D3_TREND_UTIL.RUN_TREND_FOR_CANDLE2(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hrCandle);
        // selectorName = {
        //     forScrollParent: `trend-spo2-scroll-svg`,
        //     parent: `trend-spo2`,
        //     chart: `trend-spo2-svg`,
        // };
        // D3_TREND_UTIL.RUN_TREND_FOR_CANDLE3(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hrCandle);
        // selectorName = {
        //     forScrollParent: `trend-temp-scroll-svg`,
        //     parent: `trend-temp`,
        //     chart: `trend-temp-svg`,
        // };
        // D3_TREND_UTIL.RUN_TREND_FOR_CANDLE4(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hrCandle);

        // // resp trend
        selectorName = {
            forScrollParent: `trend-resp-scroll-svg`,
            parent: `trend-resp`,
            chart: `trend-resp-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).respCandle);
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp);
        }
        // spo2 trend
        selectorName = {
            forScrollParent: `trend-spo2-scroll-svg`,
            parent: `trend-spo2`,
            chart: `trend-spo2-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2Candle);
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2);
        }
        // nbp trend
        selectorName = {
            forScrollParent: `trend-nbp-scroll-svg`,
            parent: `trend-nbp`,
            chart: `trend-nbp-svg`
        };
        // nbp는 기존 방식 그대로 처리(그렇지만 가이드 표시가 달라 구분 필요, 데이타는 동일)
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `NBP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).nbp);
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `NBP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).nbp);
        }
        // temp trend
        selectorName = {
            forScrollParent: `trend-temp-scroll-svg`,
            parent: `trend-temp`,
            chart: `trend-temp-svg`
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).tempCandle);
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).temp);
        }
        EVENT.SET_SCROLL_FOR_VITAL();
        // }
    },
    RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP: async function(result) {
        const measurement = result.measurement;
        let selectorName = {
            forScrollParent: `trend-legend-scroll-svg`,
            parent: `trend-legend`,
            chart: `trend-legend-svg`,
        };
        D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: false, viewLegend: true, dividingLine: false, dividingTop: 0, legendHeight: 47, scrollHeight: 8});
        $(`#trend-legend-svg`).css(`height`, 47);

        selectorName = {
            forScrollParent: `trend-ecg-scroll-svg`,
            parent: `trend-ecg`,
            chart: `trend-ecg-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hrCandle, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `HR`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).hr, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        selectorName = {
            forScrollParent: `trend-resp-scroll-svg`,
            parent: `trend-resp`,
            chart: `trend-resp-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).respCandle, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `RESP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).resp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        selectorName = {
            forScrollParent: `trend-spo2-scroll-svg`,
            parent: `trend-spo2`,
            chart: `trend-spo2-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2Candle, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `SPO2`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).spo2, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        selectorName = {
            forScrollParent: `trend-temp-scroll-svg`,
            parent: `trend-temp`,
            chart: `trend-temp-svg`,
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).tempCandle, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `TEMP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).temp, {viewChart: true, viewLegend: false, dividingLine: true, dividingTop: 55, scrollHeight: 8});
        }
        // nbp trend
        selectorName = {
            forScrollParent: `trend-nbp-scroll-svg`,
            parent: `trend-nbp`,
            chart: `trend-nbp-svg`
        };
        if (custom.etc.isTrendCandle() === true) {
            D3_TREND_UTIL.RUN_TREND_FOR_CANDLE(selectorName, `NBP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).nbp, {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 52, scrollHeight: 8});
        }
        else {
            D3_TREND_UTIL.RUN_TREND(selectorName, `NBP`, GBL.CONSTANTS.get(`MONITORING.TREND_DATA`).nbp, {viewChart: true, viewLegend: true, dividingLine: true, dividingTop: 52, scrollHeight: 8});
        }
        EVENT.SET_SCROLL_FOR_VITAL();
        // $('.trend-legend-scroll-svg').css(`overflow-x`, `hidden`);
        // setTimeout(function() {
        //     $(`.trend-ecg-scroll-svg`).scroll(function() {
        //         let scrollLeft = $('.trend-ecg-scroll-svg').scrollLeft();
        //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
        //     });
        //     $(`.trend-resp-scroll-svg`).scroll(function() {
        //         let scrollLeft = $('.trend-resp-scroll-svg').scrollLeft();
        //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
        //     });
        //     $(`.trend-spo2-scroll-svg`).scroll(function() {
        //         let scrollLeft = $('.trend-spo2-scroll-svg').scrollLeft();
        //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
        //     });
        //     $(`.trend-temp-scroll-svg`).scroll(function() {
        //         let scrollLeft = $('.trend-temp-scroll-svg').scrollLeft();
        //         $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
        //     });
        // }, 300);
    },
    RUN_TREND_CHART_ON_MONITORING_REVIEW: async function(result) {
        const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
        const measurement = result.measurement;


        /**
         * drawTrendChart 트렌드 챠트 생성에 필요한 정보 설정
         * @param {object} trendDatas 심전도 등 모델에서 가공한 정보
         * @description 모니터링 > 검토 > 트렌드 챠트를 구현하기 위해 필요한 정보를 설정하고, 실 차트를 그리는 함수를 호출한다.
         * @returns {void}
         */
        const _drawTrendChart = async function(trendDatas, arrhythmiaDatas = null) {
            TREND_DATA.COMMON.time.startDateTime = trendDatas.startDateTime;
            TREND_DATA.COMMON.time.endDateTime = trendDatas.endDateTime;
            let checkStart = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
            let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
            // 종료 시간은 무조건 59:59초로 맞춘다.
            let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
            let checkNow = new Date(new Date().toString(`yyyy-MM-dd HH:59:59`));
            checkNow = checkEndForMax < checkNow ? checkEndForMax : checkNow;
            // 딱! 00:00에 시작을 하는게 아니라, 00:00으로 챠를 맞추기 위해(시작/ 종료를 모두 1시간 단위로 처리를 한다.)
            TREND_DATA.COMMON.time.calcStartDate = new Date(checkStart.toString(`yyyy-MM-dd HH:00:00`));
            let calcDuration = (checkNow - TREND_DATA.COMMON.time.calcStartDate) / 1000;
            let durationHour = TREND_DATA.COMMON.time.durationHour;
            let unitHourForSecond = TREND_DATA.COMMON.time.unitHourForSecond;
            TREND_DATA.COMMON.time.calcStart = (checkStart - TREND_DATA.COMMON.time.calcStartDate) / 1000;
            TREND_DATA.COMMON.time.duration = calcDuration < unitHourForSecond * durationHour ? (unitHourForSecond * durationHour) + 1 : calcDuration;
            // 화면에 표시하는 기본시간(12시간)
            TREND_DATA.COMMON.time.checkDuration = unitHourForSecond * durationHour;
            TREND_DATA.COMMON.size.width = $(`#${TREND_DATA.COMMON.divName.trend.parent}`).innerWidth();
            TREND_DATA.COMMON.size.height = $(`#${TREND_DATA.COMMON.divName.trend.parent}`).innerHeight();
            TREND_DATA.COMMON.trendDatas = trendDatas;
            TREND_DATA.COMMON.arrhythmiaDatas = arrhythmiaDatas;
            TREND_DATA.COMMON.arrhythmiaColor = ARRHYTHMIA_CONST.INFO;
            TREND_DATA.COMMON.minMax = {
                x: [0 - TREND_DATA.COMMON.time.calcStart, TREND_DATA.COMMON.time.duration - TREND_DATA.COMMON.time.calcStart],
                y: [0, 100]
            };
            // TREND_DATA.MOUSE.action.click.callback = _drawForUnderStrip;
            TREND_DATA.MOUSE.action.click.callback = UTIL.RUN_DRAW_FOR_UNDER_STRIP;


            if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                TREND_DATA.UTIL.commonReset(`TREND`, `line`, `hr`, {size: {height: 80}, margin: {left: 0, right: 0, top: 24, bottom: 230}});
                TREND_DATA.UTIL.commonReset(`TREND`, `line`, `resp`, {size: {height: 49}, margin: {left: 0, right: 0, top: 104, bottom: 182}});
                TREND_DATA.UTIL.commonReset(`TREND`, `line`, `spo2`, {size: {height: 49}, margin: {left: 0, right: 0, top: 153, bottom: 133}});
                TREND_DATA.UTIL.commonReset(`TREND`, `line`, `temp`, {size: {height: 49}, margin: {left: 0, right: 0, top: 202, bottom: 84}});
                TREND_DATA.UTIL.commonReset(`TREND`, `line`, `nbp`, {size: {height: 49}, margin: {left: 0, right: 0, top: 251, bottom: 35}});
                TREND_DATA.UTIL.commonReset(`TREND`, `arrhythmia`, `arrhythmia`, {size: {height: 30}, margin: {left: 0, right: 0, top: 305, bottom: 5}});
            }
            _initForUnderStrip();

            // _runTrendChart(`trend`);
            // candle 챠트 구성이 가능한 api 호출이 이미됐으니, 해당 칼럼(hrCandle로 통일)이 있는것으로 구분하면 된다.
            if (custom.etc.isTrendCandle() === true) {
                UTIL.RUN_TREND_CHART_FOR_CANDLE(`trend`);
            }
            else {
                UTIL.RUN_TREND_CHART(`trend`);
            }
            const _clickTrigger = function() {
                let clickSeconds = Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE_OBJECT`));
                UTIL.CLICK_TRIGGER_FOR_TREND(`trend`, clickSeconds, TREND_DATA.MOUSE.action);
            }
            if (arrhythmiaDatas !== null) {
                setTimeout(function() {
                    UTIL.RUN_TREND_CHART(`arrhythmia`);
                    // if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) === -1) {
                    //     UTIL.RUN_TREND_CHART(`arrhythmia`);
                    // }
                    // // drawStripFor10();
                    // let clickSeconds = Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE`));
                    //
                    // // let clickSeconds = Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date(`2023-03-21 01:09:39`));
                    // UTIL.CLICK_TRIGGER_FOR_TREND(`trend`, clickSeconds, TREND_DATA.MOUSE.action);
                    // // $('#trend-chart-for-parent .chartScrollParent').scrollLeft($(`#${TREND_DATA.COMMON.divName.trend.chart}`).innerWidth());
                    // 챠트 트렌드 이벤트가 완료되지 않고, 클릭을 시도 방지를 위해 시간 여유주기
                    // 문제가 그래도 생기면 더 늘리
                    setTimeout(function() {
                        _clickTrigger();
                    }, 100);
                }, 10);
            }
            else {
                setTimeout(function() {
                    _clickTrigger();
                }, 100);
            }
        }
        /**
         * _runTrendChart 트렌드 챠트 생성 함수
         * @param {string} type 트렌드/부정맥 챠트를 동시에 처리하기에 구분값(trend/ arrhythmia)
         * @description 모니터링 > 검토 > 트렌드 챠트를 구현하는 함수
         * @returns {void}
         */
        const _runTrendChart = function(type = `trend`) {
            let d3Options = {
                type: "line",
                divName: {
                    forScrollParent: `${TREND_DATA.COMMON.divName[type].parent}ForScroll`,
                    parent: TREND_DATA.COMMON.divName[type].parent,
                    chart: TREND_DATA.COMMON.divName[type].chart,
                },
                size: {
                    width: TREND_DATA.COMMON.size.width,
                    height: TREND_DATA.COMMON.size.height
                },
                margin: TREND_DATA.COMMON.margin,
                data: {
                    datas: null,
                    info: TREND_DATA.COMMON.column,
                    minMax: TREND_DATA.COMMON.minMax
                },
                time: TREND_DATA.COMMON.time
            };
            TREND_DATA.COMMON.chartObj[type] = {
                d3: new customD3(d3Options),
                lineGenerator: null,
                path: null
            };
            TREND_DATA.COMMON.chartObj[type].d3.initChart();
            let svgSize = TREND_DATA.COMMON.chartObj[type].d3.getSvgSize();
            TREND_DATA.COMMON.size.realWidth = svgSize.width < TREND_DATA.COMMON.size.width ? TREND_DATA.COMMON.size.width : svgSize.width;

            // 구분선 그리기
            TREND_DATA.UTIL.createDividingLine(type);

            // x축 시간 표시
            TREND_DATA.UTIL.createLegend(type);

            // 트렌드 챠트 그리기
            let allHeight = 0;
            for (let i = 0; i < TREND_DATA[type.toUpperCase()].length; i++) {
                if (TREND_DATA[type.toUpperCase()][i].type === "line") {
                    let _minMax = Array.deepCopy(TREND_DATA.COMMON.minMax);
                    // _minMax.y = [TREND_DATA[type.toUpperCase()][i].value.min, TREND_DATA[type.toUpperCase()][i].value.max]
                    let [max, min, unit] = TREND_DATA.UTIL.getDeviceMinMax(TREND_DATA[type.toUpperCase()][i]);
                    _minMax.y = [min - unit, max + unit];
                    let _data = {
                        datas: TREND_DATA.COMMON.trendDatas[TREND_DATA[type.toUpperCase()][i].name],
                        info: TREND_DATA.COMMON.column,
                        minMax: _minMax,
                        time: null
                    }
                    allHeight = allHeight + TREND_DATA[type.toUpperCase()][i - 1].size.height;
                    TREND_DATA.COMMON.chartObj[type].d3.reSetNewChartInfo({data: _data, margin: TREND_DATA[type.toUpperCase()][i].margin});
                    TREND_DATA.UTIL.createTrend(TREND_DATA[type.toUpperCase()][i], type, allHeight);
                }
                else if (TREND_DATA[type.toUpperCase()][i].type === "arrhythmia") {
                    TREND_DATA.UTIL.createArrhythmia(TREND_DATA[type.toUpperCase()][i], type);
                }
            }

            // 마우스 액션 처리
            TREND_DATA.UTIL.createMouseAction(type);

            //
        }
        // const _drawForUnderStrip = function(clickSeconds, afterAction = true) {
        //     D3_FOR_STRIP_UTIL.runEcgForMiddleDraw({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, clickSeconds);
        // }
        // const _isValidDatetime = function(choiceDatetime) {
        //     let endDateObj = new Date();
        //     let choiceDateObj = new Date(choiceDatetime);
        //     if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END) {
        //         endDateObj = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
        //     }
        //     if(choiceDateObj > endDateObj) {
        //         custom.etc.customAlertForError(`선택 시간은 ${endDateObj.toString("yyyy-MM-dd HH:mm:ss")} 이전으로 하세요.`);
        //         return false;
        //     }
        //     return true;
        // }
        // const _clickTriggerForTrend = function(type, clickSeconds, mouseAction = TREND_DATA.MOUSE.action) {
        //     let clickDateTime = new Date(Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds).toString("yyyy-MM-dd HH:mm:ss"));
        //     if(_isValidDatetime(clickDateTime) === true) {
        //         TREND_DATA.UTIL.selectedLine(`trend`, `click`, {seconds: clickSeconds}, true, true, `#date-move`);
        //         TREND_DATA.UTIL.selectedLine(`arrhythmia`, `click`, {seconds: clickSeconds}, true, true, `#date-move`);
        //         mouseAction.click.callback(clickSeconds);
        //     }
        // }
        // 아래 미들, 10초 스트립 설정
        const _initForUnderStrip = function() {
            let initInfo = {
                'stripChoiceSeconds.for10': 0,
                'stripChoiceSeconds.forMiddle': 0,
                'search.startDateTime': TREND_DATA.COMMON.time.startDateTime,
                'search.endDateTime': TREND_DATA.COMMON.time.endDateTime,
                'ecgFor10FindDataTerm': 10,
                'ecgForMiddleFindDataTerm': 180,
                'ecgForMiddleCount': 3,
                'ecgBaseline': 0,
                'type': CUSTOM.DEVICE.TYPE.STR.ECG,
                'nowMv': 10,
                'chartOption.background.useImage': false,
                'chartOption.color.line': `#2d2d2d`,
                'chartOption.color.unitLine': `#2d2d2d`,
                'chartOption.color.unitText': `#2d2d2d`,
                'ecgFor10Edit.mode': null,
                'ecgFor10Edit.action': null,
                'ecgFor10Edit.caliper.start': -1,
                'ecgFor10Edit.caliper.end': -1,
                'ecgFor10Edit.addRhythm.start': -1,
                'ecgFor10Edit.addRhythm.end': -1,
                'ecgFor10Edit.endCallback': null,
                'arrhythmiaInfo': ARRHYTHMIA_CONST.INFO,
                'arrhythmiaDatas': GBL.CONSTANTS.get(`MONITORING.ARRHYTHMIA_DATA`),
                '_clickTriggerForTrend': UTIL.CLICK_TRIGGER_FOR_TREND,
                'trend.util.selectedLine': TREND_DATA.UTIL.selectedLine,
                '_clickArrhythmiaEditOn10': ADD_RHYTHM_EVENT.MODIFY_BUTTON_EVENT,
                '_clickSeconds': null
            }
            GBL.CONSTANTS.multiSet(`STRIP_INFO`, initInfo);
        }
        _drawTrendChart(GBL.CONSTANTS.get(`MONITORING.TREND_DATA`), GBL.CONSTANTS.get(`MONITORING.ARRHYTHMIA_DATA`));
        // _drawTrendChart(GBL.CONSTANTS.get(`MONITORING.TREND_DATA`));


        if(MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) === -1) {
            UTIL.RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW();
        }
    },
    RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW: async function() {
        TREND_DATA.COMMON.arrhythmiaDatas = GBL.CONSTANTS.get(`MONITORING.ARRHYTHMIA_DATA`);
        GBL.CONSTANTS.set(`STRIP_INFO.arrhythmiaDatas`, TREND_DATA.COMMON.arrhythmiaDatas, true);
        $(`#trendChartForArrhythmia svg`).html(``);
        UTIL.RUN_TREND_CHART(`arrhythmia`);

        setTimeout(function() {
            UTIL.CLICK_TRIGGER_FOR_TREND(`trend`, GBL.CONSTANTS.get(`STRIP_INFO._clickSeconds`), TREND_DATA.MOUSE.action, false);
        }, 100);
    },
    RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW2: async function() {
        TREND_DATA.COMMON.arrhythmiaDatas = GBL.CONSTANTS.get(`MONITORING.ARRHYTHMIA_DATA`);
        GBL.CONSTANTS.set(`STRIP_INFO.arrhythmiaDatas`, TREND_DATA.COMMON.arrhythmiaDatas, true);
        UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `RUN_TREND_CHART_ON_MONITORING_REVIEW`);
    },
    ASYNC_GET_ARRHYTHMIA_DATA_RESULT: function(result) {
        const measurement = result.measurement;
        const date = result.date;
        const response = result.response;
        if (response.result === true) {
            GBL.CONSTANTS.set(`MONITORING.ARRHYTHMIA_DATA`, response.arrhythmiaEventList, true)
            UTIL[result.PROCESS_TYPE]();
        }
        else {
            console.log("ASYNC_GET_ARRHYTHMIA_DATA::::FAIL");
        }
    },
    ASYNC_GET_ARRHYTHMIA_DATA_NEW_RESULT: function(result) {
        // console.log("ASYNC_GET_ARRHYTHMIA_DATA_NEW_RESULT:::", result);
        const measurement = result.measurement;
        const date = result.date;
        const response = result.response;
        if (response.result === true) {
            GBL.CONSTANTS.set(`MONITORING.ARRHYTHMIA_DATA_${response.lead}`, response.arrhythmiaEventList === null ? [] : response.arrhythmiaEventList, true)
            GBL.CONSTANTS.set(`MONITORING.ARRHYTHMIA_DATA`, GBL.CONSTANTS.get(`MONITORING.ARRHYTHMIA_DATA_${response.lead}`), true)
            UTIL[result.PROCESS_TYPE](response.lead);
        }
        else {
            console.log("ASYNC_GET_ARRHYTHMIA_DATA_NEW::::FAIL");
        }
    },
    ASYNC_GET_ARRHYTHMIA_DATA: async function(result) {
        const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
        const duration = Date.elapsedSeconds(new Date(result.measurement.startDateTime), new Date(result.date.toString('yyyy-MM-dd HH:mm:ss')))
        const passingParams = {
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: result.measurement.measurementCode,
                startSeconds: 0,
                endSeconds: duration,
                // arrhythmiaCodeList: [ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.VT, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.BRADY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.TACHY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.AFIB, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.ASYSTOLE]
                limit: 999999
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${MEASUREMENT_API.SELECT_ARRHYTHMIA_EVENT_LIST}`,
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'measurement': result.measurement,
                'sendTimeStamp': result.date.getTime(),
                'date': result.date,
                'lead': 2
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': `RUN_TREND_CHART_ON_MONITORING_REVIEW`
        }
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.ASYNC_GET_ARRHYTHMIA_DATA_RESULT, passingParams, `RUN_TREND_CHART_ON_MONITORING_REVIEW`);
    },
    ASYNC_GET_ARRHYTHMIA_DATA_FOR_NEW: async function(measurement, measurementCode, lead = 2, endDate = null, processCallbackName = `RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW`) {
        const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`, measurementCode, true);
        let date = new Date();
        if (endDate !== null) {
            date = endDate;
        }
        const duration = Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss')))
        const passingParams = {
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode,
                startSeconds: 0,
                endSeconds: duration,
                // arrhythmiaCodeList: [ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.VT, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.BRADY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.TACHY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.AFIB, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.ASYSTOLE]
                limit: 999999
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${MEASUREMENT_API.SELECT_ARRHYTHMIA_EVENT_LIST}`,
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'measurement': measurement,
                'sendTimeStamp': date.getTime(),
                'date': date,
                'lead': lead
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': processCallbackName,
        }
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.ASYNC_GET_ARRHYTHMIA_DATA_NEW_RESULT, passingParams, processCallbackName, true);
    },
    ASYNC_GET_ARRHYTHMIA_DATA_FOR_NEW2: async function(measurement, measurementCode, lead = 2, endDate = null, processCallbackName = `RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW2`) {
        const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
        GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.SELECTED.CODE_FOR_LEAD`, measurementCode, true);
        let date = new Date();
        if (endDate !== null) {
            date = endDate;
        }
        const duration = Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss')));
        const passingParams = {
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurementCode,
                startSeconds: 0,
                endSeconds: duration < 0 ? 1 : duration, // 가끔 utc 가 다른 지역에서 데이타를 볼때
                // arrhythmiaCodeList: [ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.VT, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.BRADY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.TACHY, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.AFIB, ARRHYTHMIA_CONST.ARRHYTHMIA.CODE.ASYSTOLE]
                limit: 999999
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${MEASUREMENT_API.SELECT_ARRHYTHMIA_EVENT_LIST}`,
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'measurement': measurement,
                'sendTimeStamp': date.getTime(),
                'date': date,
                'lead': lead
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': processCallbackName,
        }
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.ASYNC_GET_ARRHYTHMIA_DATA_NEW_RESULT, passingParams, processCallbackName, true);
    },
    ASYNC_GET_TREND_DATA_RESULT: function(result) {
        const generateMinMaxFromAverage = function(datas, keyName = `hr`, step = 30) {
            return datas[keyName].map(data => {
                let delta = Math.floor(Math.random() * step); // 0 ~ 30
                let direction = Math.random() < 0.5 ? -1 : 1;

                let min = Math.round(data.hr - delta * direction);
                let max = Math.round(data[keyName] + delta * direction);

                // 평균 다시 조정
                min = data[keyName] * 2 - max;
                max = data[keyName] * 2 - min;

                // 범위 제한 (aver ± 30)
                min = Math.max(min, data[keyName] - step);
                min = Math.min(min, data[keyName] + step);
                max = Math.max(max, data[keyName] - step);
                max = Math.min(max, data[keyName] + step);

                // 보정 (정확한 평균 유지)
                let finalAver = Math.round((min + max) / 2);

                return {
                    min: min,
                    max: max,
                    value: finalAver,
                    seconds: data.seconds
                };
            });
        }
        const measurement = result.measurement;
        const date = result.date;
        const response = result.response;
        if (response.result === true) {
            let resultDatas = {
                'startDateTime': measurement.startDateTime,
                'endDateTime': date.toString('yyyy-MM-dd HH:mm:ss'),
                'duration': Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss'))),
                'arrhythmia': [],
                'st': [],
                'hr': [],
                'hrCandle': [],
                'spo2': [],
                'spo2Candle': [],
                'resp': [],
                'respCandle': [],
                'temp': [],
                'tempCandle': [],
                'manual': [],
                'event': [],
                'nbp': {
                    'systolic': [],
                    'diastolic': [],
                    'pulse': []
                }
                // 'nbp_candle': {
                //     'pulse': [],
                //     'max': [],
                //     'min': [],
                //     'value': [],
                //     'seconds': []
                // }
            };
            if (response.bioSignalsGraphicalTrendDataList != null) {
                if (response.bioSignalsGraphicalTrendDataList.length > 0) {
                    for (let key in response.bioSignalsGraphicalTrendDataList) {
                        let choice = response.bioSignalsGraphicalTrendDataList[key];
                        if (choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.TREND) {
                            choice.value = choice.hr;
                            resultDatas.hr.push(Array.deepCopy(choice));
                            choice.value = choice.resp;
                            resultDatas.resp.push(Array.deepCopy(choice));
                            choice.value = choice.spo2;
                            resultDatas.spo2.push(Array.deepCopy(choice));
                            choice.value = choice.temp;
                            resultDatas.temp.push(Array.deepCopy(choice));
                            choice.value = choice.systolic;
                            resultDatas.nbp.systolic.push(Array.deepCopy(choice));
                            choice.value = choice.diastolic;
                            resultDatas.nbp.diastolic.push(Array.deepCopy(choice));
                            choice.value = choice.pulse;
                            resultDatas.nbp.pulse.push(Array.deepCopy(choice));
                            if (choice.hasOwnProperty(`hrCandle`) === true) {
                                resultDatas.hrCandle.push(Array.deepCopy(choice.hrCandle));
                                resultDatas.spo2Candle.push(Array.deepCopy(choice.spo2Candle));
                                resultDatas.respCandle.push(Array.deepCopy(choice.respCandle));
                                resultDatas.tempCandle.push(Array.deepCopy(choice.tempCandle));
                            }
                        }
                        // 시간대만 표시를 할거라서 값은 임으로 변경
                        else if (choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.EVENT) {
                            choice.value = 5;
                            resultDatas.event.push(Array.deepCopy(choice));
                        }
                    }
                }
            }
            // resultDatas.hrCandle = generateMinMaxFromAverage(resultDatas, `hr`, 30);
            // resultDatas.respCandle = generateMinMaxFromAverage(resultDatas, `resp`, 10);
            // resultDatas.hrCandle = generateMinMaxFromAverage(resultDatas, `hr`, 30);
            // resultDatas.spo2Candle = generateMinMaxFromAverage(resultDatas, `spo2`, 5);
            // resultDatas.tempCandle = generateMinMaxFromAverage(resultDatas, `temp`, 3);
            GBL.CONSTANTS.set(`MONITORING.TREND_DATA`, resultDatas, true);
            UTIL[result.PROCESS_TYPE](result);
        }
        else {
            console.log("ASYNC_GET_TREND_DATA::::FAIL");
        }
    },
    ASYNC_GET_TREND_DATA: async function(measurement, endDate = null, processCallbackName = `RUN_TREND_CHART_ON_MONITORING_VITAL`) {
        const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        let date = new Date();
        let startDate = new Date();
        if (endDate !== null) {
            date = endDate;
        }
        const passingParams = {
            // 하루씩 조회
            'parameter': Object.assign(custom.request.getDefaultParam(true), {
                requester: GBL.ACCOUNT.INFO.userCode,
                measurementCode: measurement.measurementCode,
                // startDateTime: measurement.startDateTime,
                // endDateTime: date.toString('yyyy-MM-dd HH:mm:ss')
                startDateTime: MONITORING_TREND_INIT_DATA._SEARCH.START.toString('yyyy-MM-dd HH:mm:ss'),
                endDateTime: MONITORING_TREND_INIT_DATA._SEARCH.END.toString('yyyy-MM-dd HH:mm:ss')
            }),
            'info': {
                'apiUrl': `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_TREND_LIST}`,
                'token': GBL.ACCOUNT.TOKEN
            },
            'receiveParams': {
                'measurement': measurement,
                'sendTimeStamp': date.getTime(),
                'date': date
            },
            'ver_string': ver_string,
            'PROCESS_TYPE': processCallbackName
        }
        if (custom.etc.isTrendCandle() === true) {
            passingParams.info.apiUrl = `${GBL.API.BASE_URL}${BIO_SIGNAL_API.SELECT_TREND_SUMMARY_LIST}`;
        }
        // if (MONITORING_TREND_INIT_DATA._VIEW_MODE === `24`) {
        //     passingParams.parameter.startDateTime = MONITORING_TREND_INIT_DATA._PT.END.toString('yyyy-MM-dd 00:00:00');
        // }
        if (processCallbackName !== `RUN_TREND_CHART_ON_MONITORING_VITAL` && processCallbackName !== `RUN_TREND_CHART_ON_MONITORING_VITAL_POPUP`) {
            passingParams.parameter.startDateTime = measurement.startDateTime;
            passingParams.parameter.endDateTime = date.toString('yyyy-MM-dd HH:mm:ss');
        }
        custom.etc.workerChart.run(GBL.CONSTANTS.get(`GLOBAL.WORKER.API`), UTIL.ASYNC_GET_TREND_DATA_RESULT, passingParams, processCallbackName, {useClose: false, functionCreate: custom.process.setWorkerApi, workerKey: `GLOBAL.WORKER.API`});
    },
    GET_TREND_DATA: function(measurement, endDate = null) {
        let date = new Date();
        if (endDate !== null) {
            date = endDate;
        }
        let passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurement.measurementCode,
            startDateTime: measurement.startDateTime,
            endDateTime: date.toString('yyyy-MM-dd HH:mm:ss')
        }
        let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_TREND_LIST, passingParams);
        // let resultDatas = {
        //     'startDateTime': measurement.startDateTime,
        //     'endDateTime': date.toString('yyyy-MM-dd HH:mm:ss'),
        //     'duration': Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(date.toString('yyyy-MM-dd HH:mm:ss'))),
        //     'arrhythmia': [],
        //     'st': [],
        //     'hr': [],
        //     'spo2': [],
        //     'resp': [],
        //     'temp': [],
        //     'manual': [],
        //     'event': []
        // };
        // if(response.bioSignalsGraphicalTrendDataList != null) {
        //     if(response.bioSignalsGraphicalTrendDataList.length > 0) {
        //         for(let key in response.bioSignalsGraphicalTrendDataList) {
        //             let choice = response.bioSignalsGraphicalTrendDataList[key];
        //             choice.seconds = Date.elapsedSeconds(new Date(measurement.startDateTime), new Date(choice.dateTime));
        //             if(choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.TREND) {
        //                 choice.value = choice.hr;
        //                 resultDatas.hr.push(Array.deepCopy(choice));
        //                 choice.value = choice.resp;
        //                 resultDatas.resp.push(Array.deepCopy(choice));
        //                 choice.value = choice.spo2;
        //                 resultDatas.spo2.push(Array.deepCopy(choice));
        //                 choice.value = choice.temp;
        //                 resultDatas.temp.push(Array.deepCopy(choice));
        //             }
        //             // 시간대만 표시를 할거라서 값은 임으로 변경
        //             else if(choice.dataType === SOCKET_MEASUREMENT_CONST.BIO_SIGNAL.DATA_TYPE.EVENT) {
        //                 choice.value = 5;
        //                 resultDatas.event.push(Array.deepCopy(choice));
        //             }
        //         }
        //     }
        // }
        // GBL.CONSTANTS.set(`MONITORING.TREND_DATA`, resultDatas, true);


        const result = {
            measurement: measurement,
            date: date,
            response: response,
            PROCESS_TYPE: `RUN_TREND_CHART_ON_MONITORING_VITAL`
        }
        UTIL.ASYNC_GET_TREND_DATA_RESULT(result);
    },
    RUN_DRAW_FOR_UNDER_STRIP: async function(clickSeconds, afterAction = true) {
        let clickDateTime = new Date(Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds)).toString("yyyy-MM-dd HH:mm:ss");
        if(CHART_TIME_VALIDATE_UTIL.IS_VALID_DATETIME(clickDateTime, UTIL.CLICK_TRIGGER_FOR_TREND) === true) {
            const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
            if (GBL.CONSTANTS.get(`REVIEW.FIND.ARRHYTHMIA`) === false) {
                REVIEW_UTIL.VIEW_LAST_BIO_SIGNAL();
            }
            else {
                GBL.CONSTANTS.set(`REVIEW.FIND.ARRHYTHMIA`, false, true);
            }

            let term = null;
            let choiceDateObj = Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds);
            if (CHART_TIME_VALIDATE_UTIL.IS_LESS_FIRST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)) === true) {
                term = {
                    startSeconds: 0,
                    endSeconds: GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)
                }
            }
            else if (CHART_TIME_VALIDATE_UTIL.IS_MORE_LAST(choiceDateObj, GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`)) === true) {
                let _l = CHART_TIME_VALIDATE_UTIL.GET_LAST_SECONDS(GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`), `real`);
                term = {
                    startSeconds: _l - GBL.CONSTANTS.get(`STRIP_INFO.ecgForMiddleFindDataTerm`),
                    endSeconds: _l
                }
            }
            BIO_CHART_MIDDLE_BASE_UTIL.RUN({parentId: `stripForMiddle`, paramChartIdForPrefix: `ecgStripChartForMiddle`}, clickSeconds, term);
            BIO_CHART_10_BASE_UTIL.RUN({parentId: `stripFor10`, paramChartIdForPrefix: `ecgStripChartFor10`}, clickSeconds);
        }
    },
    CLICK_TRIGGER_FOR_TREND: function(type, clickSeconds, mouseAction = TREND_DATA.MOUSE.action, runCallback = true) {
        GBL.CONSTANTS.set(`STRIP_INFO._clickSeconds`, clickSeconds, true);
        let clickDateTime = new Date(Date.addSeconds(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime, clickSeconds)).toString("yyyy-MM-dd HH:mm:ss");
        if(CHART_TIME_VALIDATE_UTIL.IS_VALID_DATETIME(clickDateTime, UTIL.CLICK_TRIGGER_FOR_TREND) === true) {
            TREND_DATA.UTIL.selectedLine(`trend`, `click`, {seconds: clickSeconds}, true, true, `#date-move`);
            TREND_DATA.UTIL.selectedLine(`arrhythmia`, `click`, {seconds: clickSeconds}, true, true, `#date-move`);
            if (runCallback === true) {
                mouseAction.click.callback(clickSeconds);
            }
        }
    },
    'RUN_CHANGE_SCROLL': function(scrollLeft = 0) {
        $('.trend-ecg-scroll-svg').scrollLeft(scrollLeft);
        $('.trend-resp-scroll-svg').scrollLeft(scrollLeft);
        $('.trend-spo2-scroll-svg').scrollLeft(scrollLeft);
        $('.trend-temp-scroll-svg').scrollLeft(scrollLeft);
        $('.trend-nbp-scroll-svg').scrollLeft(scrollLeft);
        if ($('.trend-legend-scroll-svg').length > 0) {
            $('.trend-legend-scroll-svg').scrollLeft(scrollLeft);
        }
    }
}
export const EVENT = {
    'SET_SCROLL_FOR_VITAL': function() {
        if ($('.trend-legend-scroll-svg').length > 0) {
            $('.trend-legend-scroll-svg').css(`overflow-x`, `hidden`);
        }
        setTimeout(function() {
            $(`.trend-ecg-scroll-svg`).scroll(function() {
                // $(`.trend-ecg-scroll-svg`).on(`mouseup`, function(e) {
                //     UTIL.RUN_CHANGE_SCROLL($('.trend-ecg-scroll-svg').scrollLeft());
                // });
                UTIL.RUN_CHANGE_SCROLL($('.trend-ecg-scroll-svg').scrollLeft());
            });
            $(`.trend-resp-scroll-svg`).scroll(function() {
                // $(`.trend-resp-scroll-svg`).on(`mouseup`, function(e) {
                //     UTIL.RUN_CHANGE_SCROLL($('.trend-resp-scroll-svg').scrollLeft());
                // });
                UTIL.RUN_CHANGE_SCROLL($('.trend-resp-scroll-svg').scrollLeft());
            });
            $(`.trend-spo2-scroll-svg`).scroll(function() {
                // $(`.trend-spo2-scroll-svg`).on(`mouseup`, function(e) {
                //     UTIL.RUN_CHANGE_SCROLL($('.trend-spo2-scroll-svg').scrollLeft());
                // });
                UTIL.RUN_CHANGE_SCROLL($('.trend-spo2-scroll-svg').scrollLeft());
            });
            $(`.trend-temp-scroll-svg`).scroll(function() {
                // $(`.trend-temp-scroll-svg`).on(`mouseup`, function(e) {
                //     UTIL.RUN_CHANGE_SCROLL($('.trend-temp-scroll-svg').scrollLeft());
                // });
                UTIL.RUN_CHANGE_SCROLL($('.trend-temp-scroll-svg').scrollLeft());
            });
            $(`.trend-nbp-scroll-svg`).scroll(function() {
                // $(`.trend-nbp-scroll-svg`).on(`mouseup`, function(e) {
                //     UTIL.RUN_CHANGE_SCROLL($('.trend-nbp-scroll-svg').scrollLeft());
                // });
                UTIL.RUN_CHANGE_SCROLL($('.trend-nbp-scroll-svg').scrollLeft());
            });
            // 가장 우측으로 보내기
            // UTIL.RUN_CHANGE_SCROLL($('#trend-ecg-svg').width());
        }, 300);
    }
}