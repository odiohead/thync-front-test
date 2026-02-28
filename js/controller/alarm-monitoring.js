"use strict";

const promise = async() => {

    // const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    // const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
    // const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    // const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    // const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);
    // const {EVENT: DASHBOARD_EVENT} = await import(`/js/custom/constant/event/dashboard.js${ver_string}`);
    // const {EVENT: BEEP_EVENT, UTIL: BEEP_UTIL} = await import(`/js/custom/constant/util/monitoring/beep.js${ver_string}`);
    // const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);

    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/alarm-monitoring.js${ver_string}`);
    const ignoreAuthAction = [];
    const _selectedInfo = {
        wardCode: null
    }

    const _setAddEvent = async function(contentName = null) {
        if (contentName === null) {
            CUSTOM.EVENT.HTML.push(`.full-screen`);
            $(`.full-screen`).off(`mouseover`).mouseover(function (e) {
                etc.stopBubbling(e);
                $(`.full-screen .square`).css(`color`, `#ffffff`);

            });
            $(`.full-screen`).off(`mouseout`).mouseout(function (e) {
                etc.stopBubbling(e);
                $(`.full-screen .square`).css(`color`, `#000000`);
            });

            CUSTOM.EVENT.HTML.push(`.full-screen .square`);
            $(`.full-screen .square`).off(`click`).click(function (e) {
                etc.stopBubbling(e);
                etc.windowFullScreen(`#app`);
            });

            BEEP_MULTI_UTIL.INIT_ICON();
            BEEP_MULTI_UTIL.INIT_VOLUME_BAR();
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.CHECK_ARRHYTHMIA.IS_CUSTOM === true) {
                BEEP_MULTI_UTIL.INIT(null, 3 * 1000, GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.CHECK_ARRHYTHMIA.VALUE, {state: `ON`, volume: 50});
            }
            else {
                BEEP_MULTI_UTIL.INIT();
            }
            BEEP_MULTI_EVENT.INIT();
        }
    }

    /**
     * 액션안에서의 랜더링 처리 함수
     * @description 액션안에서의 랜더링 처리 함수
     *              가끔 소켓 연결이 지연되는 경우가 있어, 최종 연결이 될때까지 기다림
     * @returns {void}
     */
    const _runDataRendering = function() {
        let objHtml = html.dataTableForHidden;
        let parsingAllBedDatas = GBL.CONSTANTS.get(`MONITORING.allBedDatas`);
        let _t = {
            'ZZZZZ': { // 가상의 룸
                'type': 'all',
                'sickRoomCode': 'all',
                'sickRoom': 'Monitoring',
                'sickRoomBedCount': null,
                'sickBedList': parsingAllBedDatas
            }
        };
        $(`.alarm-hidden-layer`).html(``);
        etc.setHtmlParsing($(`.alarm-hidden-layer`), objHtml, {datas: _t, SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST});

        // 데이타를 순회하여, 경보가 있는지 확인하여 경보 표시 처리를 한다.
        for (let key in _t) {
            MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY(_t[key]);
        }

        // setAddEvent();
        custom.etc.removeLoading();
        // custom.etc._arrhythmiaCreate(`SEERS_2409291645_28D2`, 2000, {type: `Pause`, level: 1});
        //
        // custom.etc._arrhythmiaCreate(`SEERS_2410040829_4S00`, 4000, {type: `Pause`, level: 1});
        // custom.etc._arrhythmiaCreate(`SEERS_2409250912_56XT`, 6000, {type: `Pause`, level: 1});
        // setTimeout(function() {
        //     // 기존 부정맥 경고를 모두 제거
        //     MONITORING_MEASUREMENT_UTIL.SET_EMERGENCY_HIDE(`SEERS_2409181007_SH6S`);
        //     // 상단에 추가한 div 제거
        //     $(`#emergency-divSEERS_2409181007_SH6S`).remove();
        //
        //     // 수량 표시
        //     const emergencyCount = $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container .alarm-data`).length;
        //     $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).find(`.alarm-data .left .count`).text(emergencyCount);
        //     $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).removeClass(`alarm-none alarm-exist`);
        //     if (emergencyCount > 0) {
        //         $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).addClass(`alarm-exist`);
        //     }
        //     else {
        //         $(`${GBL.DESIGN.MAIN_DIV_NAME} .alarm-monitoring-layout .main .container`).addClass(`alarm-none`);
        //     }
        // }, 6000);

    }
    const _selectMeasurementInfoList = async function(renderingCallback) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
            if (custom.etc.isNurse() === true) {
                const _t = GBL.CONSTANTS.get(`GLOBAL.ALL_BED_DATAS`);
                let _a = new Array();
                for (let i = 0; i < _t.length; i++) {
                    // if (_t[i].wardCode === GBL.ACCOUNT.INFO.wardSimple.wardCode) {
                    if (_t[i].wardCode === _selectedInfo.wardCode) {
                        _a.push(_t[i]);
                    }
                }
                GBL.CONSTANTS.set(`MONITORING.allBedDatas`, _a, true);
            }
            else {
                GBL.CONSTANTS.set(`MONITORING.allBedDatas`, GBL.CONSTANTS.get(`GLOBAL.ALL_BED_DATAS`), true);
            }
        }
        if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) !== null) {
            let _m = GBL.CONSTANTS.get(`MONITORING.allBedDatas`);
            for (let i = 0; i < _m.length; i++) {
                _m[i].measurement = null;
                if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                    // let __m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                    // // 측정이력에서 완료된 측정을 선택하여, 상세보기로 갔을때, 해당 정보가 전역변수에 세팅되서 문제발생
                    // // 현재 측정중이라면, 종료된 측정으로 바뀔것이고, 측정이 없다면, 종료된 측정이 보이게 된다.
                    // 방식을 변경(2024.08.16)
                    // bed_code 에 직접 업데이트를 하지 않고, GLOBAL.HISTORY.MEASUREMENT.SICK_BED 에 업데이트를 하고, 측정정보는 기존 방식으로 한다.
                    // 기존 데이타를 접속할 수 있는 모니터링, 환자관리에서 직접 지우게 처리를 변경한다.
                    // if (__m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.RECODING_END || __m.measurementStatus === MEASUREMENT_CONST.STATUS.CODE.COMPLETED) {
                    //     SOCKET_MEASUREMENT_UTIL.CHANGE_MEASUREMENT_INFO(__m);
                    // }
                    _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                }
                if (GBL.CONSTANTS.has(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                    let __m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.HISTORY.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                    SOCKET_MEASUREMENT_UTIL.DELETE_HISTORY_MEASUREMENT_INFO(__m);
                }
            }
            GBL.CONSTANTS.set(`MONITORING.allBedDatas`, _m, true);
        }

        MONITORING_MEASUREMENT_UTIL.CALC_MEASUREMENT_STATUS();
        renderingCallback();
    }
    const index = function(params = null) {
        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }

        $(`${GBL.DESIGN.MAIN_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.MAIN_DIV_NAME}`), html.index, {});

        // 데이타 조회 순서
        // 모든 대시보드 조회, 무조건 측정중인 모든 데이타 조회
        setTimeout(function() {
            // 모든 구독 제거
            // custom.etc.runUnsubscribe();
            // 소켓 연결 확인후 처리 시작
            // 소켓인 init 에서 연결하는것으로 처리
            // SOCKET_MEASUREMENT_UTIL.RUN_CONNECT_STREAM(_selectMeasurementInfoList, [_runDataRendering]);
            _selectMeasurementInfoList(_runDataRendering);
            _setAddEvent();
        }, 100);
    }

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    };
};

export { promise }