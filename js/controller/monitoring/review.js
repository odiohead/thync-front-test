`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
    const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
    const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
    const {UTIL: PRE_DESIGN_UTIL} = await import(`/js/custom/constant/util/pre-design.js${ver_string}`);
    const {UTIL: SICK_BED_UTIL} = await import(`/js/custom/constant/util/sick-bed.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/measurement.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {DATA: MONITORING_TREND_INIT_DATA, UTIL: MONITORING_TREND_INIT_UTIL, EVENT: MONITORING_TREND_INIT_EVENT} = await import(`/js/custom/constant/event/monitoring/trend-init.js${ver_string}`);
    const {DATA_INIT: TREND_DATA} = await import(`/js/custom/constant/data-init/monitoring/review.js${ver_string}`);
    const {UTIL: ARTERIOTONY_UTIL} = await import(`/js/custom/constant/util/arteriotony.js${ver_string}`);
    const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {UTIL: TREND_UTIL} = await import(`/js/custom/constant/util/monitoring/trend.js${ver_string}`);
    const {UTIL: REVIEW_UTIL} = await import(`/js/custom/constant/util/monitoring/review.js${ver_string}`);
    const {UTIL: BIO_SIGNAL_UTIL} = await import(`/js/custom/constant/util/monitoring/bio-signal.js${ver_string}`);
    const {EVENT: REVIEW_EVENT} = await import(`/js/custom/constant/event/monitoring/review.js${ver_string}`);
    const {EVENT: ADD_RHYTHM_EVENT} = await import(`/js/custom/constant/event/monitoring/add-rhythm.js${ver_string}`);
    const {EVENT: MONITORING_LEAD_EVENT} = await import(`/js/custom/constant/event/monitoring/lead.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/review.js${ver_string}`);
    const htmlForReview = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/review.js${ver_string}`);
    const htmlForCommon = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/common.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/review.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'MONITORING_REVIEW': LANGUAGE}, true);

    let _m = null;
    const setAddEvent = function(content = `index`) {
        if (content === `index`) {
            const selectBoxCallback = function(selectedItem) {
                if (selectedItem.attr(`data-type`) === `arrhythmia-category`) {
                    selectedItem.parent().parent(".select-box").find(".label").attr(`data-code`, selectedItem.attr(`data-code`));
                    TREND_UTIL.RUN_ARRHYTHMIA_TREND_CHART_ON_MONITORING_REVIEW();
                }
                else if (selectedItem.attr(`data-type`) === `measurement-history`) {
                    etc.move(`/monitoring/review?measurementCode=${selectedItem.attr(`data-code`)}`)
                }
            }
            SELECT_BOX_EVENT.ON_CLICK("#arrhythmia-category-select-box.select-box", ".option-list", ".option-item", ".label", "selected", selectBoxCallback);
            SELECT_BOX_EVENT.ON_CLICK("#measurement-history-select-box.select-box", ".option-list", ".option-item", ".label", "selected", selectBoxCallback);
            // 부정맥 트렌드로 변경시가 아닌경우(최초시작)
            if(!$("#button-for-arrhythmia").is(":checked")){
                $("#arrhythmia-category-select-box.select-box").addClass("disabled");
            }

            let range = {
                start: null,
                now: null,
                end: null
            }
            let checkStart = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
            let checkEnd = new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).endDateTime);
            let checkEndForMax = new Date(checkEnd.toString(`yyyy-MM-dd HH:59:59`));
            // let checkNow = new Date(new Date().toString(`yyyy-MM-dd HH:59:59`));
            // checkNow = checkEndForMax < checkNow ? checkEndForMax : checkNow;
            range.start = new Date(checkStart.toString(`yyyy-MM-dd HH:00:00`));
            // range.end = new Date(checkNow.toString(`yyyy-MM-dd HH:59:59`));
            // 이제 측정중일때도 거의 실시간(아주 가끔 몇초가 늦음)으로 보여 현재 시간으로 설정
            if (checkStart > new Date(new Date().toString('yyyy-MM-dd HH:mm:00'))) {
                range.end = checkStart;
                range.now = checkStart;
            }
            else {
                range.end = new Date(new Date().toString('yyyy-MM-dd HH:mm:00'));
                range.now = new Date(new Date().toString('yyyy-MM-dd HH:mm:00'));
            }
            if (_m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || _m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
                range.now = new Date(_m.startDateTime).addSeconds(5);
                range.end = checkEnd;
            }
            else {
                if (checkStart > new Date(new Date().toString('yyyy-MM-dd HH:mm:00'))) {
                    range.now = range.now.addSeconds(5);
                }
                else {
                    range.now = range.now.addSeconds(-5);
                }
            }
            // 어떤 이유에서 한건지 기억이 안나서 사용안함
            // 측정 이력 조회 후 다시 현재 측정일경우에는 이 값으로 인해 문제가 생긴다.(24.08.16 zaid)
            // else if (GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE`) !== null) {
            //     range.now = GBL.CONSTANTS.get(`MONITORING.REVIEW.START_DATE`);
            // }
            // let startDate = range.now = new Date(new Date().add(-10).minute().toString('yyyy-MM-dd HH:mm:00'));
            GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE`, range.now, true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.START_DATE_OBJECT`, new Date(range.now), true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE`, range.end.toString('yyyy-MM-dd HH:mm:00'), true);
            GBL.CONSTANTS.set(`MONITORING.REVIEW.END_DATE_OBJECT`, range.end, true);
            MONITORING_TREND_INIT_UTIL._SET_INIT(`MONITORING_VITAL`, TREND_UTIL.ASYNC_GET_TREND_DATA);
            REVIEW_EVENT.BUTTON_INIT(range);
            MONITORING_LEAD_EVENT.INIT(`.examine-review-cont`, `.contents-choice-lead`, `radio-box-lead`);
            if(GBL.ACCOUNT.INFO.isZaid !== true) {
                REVIEW_EVENT.HOTKEY_INIT();
            }
            ADD_RHYTHM_EVENT.ADD_BUTTON_EVENT();
            // TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `ASYNC_GET_ARRHYTHMIA_DATA`);

            // TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `RUN_TREND_CHART_ON_MONITORING_REVIEW`);
            //
            // // 부정맥 차트 데이타 조회 후 그리기(디폴트 리드)
            // REVIEW_UTIL.RUN_ARRHYTHMIA_TREND(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));

            // TREND_UTIL.ASYNC_GET_TREND_DATA(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, `RUN_TREND_CHART_ON_MONITORING_REVIEW`);

            // 부정맥 차트 데이타 조회 후 그리기(디폴트 리드)
            // trend 챠트 하단에 부정맥 정보가 보이지 않는 문제 해결을 위해, 부정맥 데이타를 먼저 조회하고, 트렌드 데이타 조회하고, 같이 그리게 변경
            TREND_UTIL.ASYNC_GET_ARRHYTHMIA_DATA_FOR_NEW2(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`));

            // 리드 변경시 추가로 처리해야 하는 함수 등록
            MONITORING_LEAD_EVENT.POST_PROCESS = REVIEW_UTIL.RUN_ARRHYTHMIA_TREND;

            // 트렌드가 정방향일 경우 스크롤을 우측 끝으로 이동(js/custom/constant/util/monitoring/trend.js > SET_SCROLL_FOR_VITAL 함수 하단 주석 풀기

            // 10초 스트립 캡쳐 기능 활성화 관련(트렌드 등등 로딩이 필요해.. 이곳에서 1초 후 실행)
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).SPECIAL.UNIT_ECG_CAPTURE === true) {
                setTimeout(async function() {
                    $(`#wrap`).attr(`data-html2canvas-ignore`, `true`);
                    const {UTIL: REPORT_TO_MODAL_UTIL} = await import(`/js/custom/constant/util/monitoring/report-to-modal.js${ver_string}`);
                    REPORT_TO_MODAL_UTIL.RUN_REVIEW();
                }, 1000);
            }
        }
    }
    const _afterForHeader = function() {
        // // 회원 정보 표시
        // if (GBL.WINDOW_HISTORY_STATE.GET_BACK_ACTION() === `index` ) {
        //     $(`.sub-patient-detail-info`).html(``);
        //     etc.setHtmlParsing($(`.sub-patient-detail-info`), htmlForCommon.dataTableForHeader, {measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`)})
        // }
    }
    const index = function(params = null) {
        // 검토 페이지로 왔을때 초기화가 필요한 값
        TREND_DATA.COMMON.time.durationHour = 6;

        // 부정맥 카테고리를 api에서 받아서 세팅한다.
        BIO_SIGNAL_UTIL.SYNC_GET_ALARM_CATEGORY_LIST(ARRHYTHMIA_CONST);

        // 해당 측정의 환자코드로 등록된 1년 이내의 모든 측정을 찾는다.
        _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        const [historyMeasurements, choiceMeasurement, sftpSetting] = MONITORING_MEASUREMENT_UTIL.GET_HISTORY_MEASUREMENT();
        GBL.CONSTANTS.set(`MONITORING.REVIEW.SFTP_SETTING`, sftpSetting);
        // let choiceMeasurement = null;
        // const historyMeasurements = new Object();
        // const _p = {
        //     startDateTime: new Date().add(-365).day().toString('yyyy-MM-dd 00:00:00'),
        //     endDateTime: new Date().toString('yyyy-MM-dd 23:59:59'),
        //     measurementType: MEASUREMENT_CONST.TYPE.MONITORING,
        //     measurementStatusList: [MEASUREMENT_CONST.STATUS.CODE.WAITING, MEASUREMENT_CONST.STATUS.CODE.RECODING_START, MEASUREMENT_CONST.STATUS.CODE.RECODING_END, MEASUREMENT_CONST.STATUS.CODE.COMPLETED],
        //     search: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).patientCode
        // }
        // const _r =  MEASUREMENT_UTIL.GET_MEASUREMENT_LIST(_p);
        // if (_r.result === true) {
        //     if (_r.measurementInfoSimpleList.length > 0) {
        //         for (let i = 0; i < _r.measurementInfoSimpleList.length; i++) {
        //             if (_r.measurementInfoSimpleList[i].measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.RECODING_END && _r.measurementInfoSimpleList[i].measurementStatus !== MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
        //                 _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(`2099-12-31 23:59:59`).getTime();
        //                 _r.measurementInfoSimpleList[i].parsingEndDateTime = `현재`;
        //             }
        //             else {
        //                 _r.measurementInfoSimpleList[i].parsingEndDateTimeKey = new Date(_r.measurementInfoSimpleList[i].endDateTime).getTime();
        //                 _r.measurementInfoSimpleList[i].parsingEndDateTime = _r.measurementInfoSimpleList[i].endDateTime;
        //             }
        //             if ( _r.measurementInfoSimpleList[i].measurementCode === GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)) {
        //                 choiceMeasurement = _r.measurementInfoSimpleList[i]
        //             }
        //             historyMeasurements[_r.measurementInfoSimpleList[i].parsingEndDateTimeKey] = _r.measurementInfoSimpleList[i];
        //         }
        //     }
        // }
        // 처리 순서
        // 모든 구독제거 > 기본 로딩중 이미지 출력 > 기본데이타 처리(트렌드 정보도 조회) > 메뉴 헤더의 환자정보 표시  > 페이지 기본 정보 처리(하면서 구독 시작)
        // > 트렌드 그래프 시작 > 이후 구독에 따라 챠트는 개별적으로 생성
        GBL.CONSTANTS.del(`STRIP_INFO.ecgBaseLine`); // 베이스라인 초기화
        GBL.CONSTANTS.del(`STRIP_INFO.run.moveForBaseLine`); // 베이스라인 변경한것을 원위치로
        GBL.CONSTANTS.set(`REVIEW.FIND.ARRHYTHMIA`, false, true); // 트렌드 챠트에서 부정맥 찾기 이동하여, 발견 여부
        GBL.CONSTANTS.set(`CONSTANTS`, ARRHYTHMIA_CONST, true); // 트렌드 챠트에서 부정맥 찾기 이동하여, 발견 여부
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), htmlForReview.index, {
            measurement: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`),
            historyMeasurements: historyMeasurements,
            choiceMeasurement: choiceMeasurement
        });

        BIO_SIGNAL_UTIL.SYNC_GET_ALARM_LIST();
        setAddEvent();
        custom.etc.removeLoading();
    }

    return {
        index: index,
    };
};

export { promise }