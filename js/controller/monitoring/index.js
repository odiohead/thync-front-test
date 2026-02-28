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
    const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);
    const {UTIL: SICK_BED_UTIL} = await import(`/js/custom/constant/util/sick-bed.js${ver_string}`);
    const {UTIL: SOCKET_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/socket-measurement.js${ver_string}`);
    const {UTIL: MONITORING_MEASUREMENT_UTIL} = await import(`/js/custom/constant/util/monitoring/measurement.js${ver_string}`);
    const {EVENT: MONITORING_INDEX_EVENT} = await import(`/js/custom/constant/event/monitoring/index.js${ver_string}`);
    const {EXAMPLE: EMERGENCY_EXAMPLE} = await import(`/js/custom/constant/example/emergency.js${ver_string}`);
    const {EXAMPLE: NOTICE_EXAMPLE} = await import(`/js/custom/constant/example/notice.js${ver_string}`);
    const {EXAMPLE: FALL_BED_LOCATION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-location.js${ver_string}`);
    const {EXAMPLE: FALL_BED_ACTION_EXAMPLE} = await import(`/js/custom/constant/example/fall-bed-action.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/index.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    // 화순용 처리
    await import(`/js/custom/constant/util/monitoring/checking-disconnect-temp.js${ver_string}`);

    const _selectedInfo = {
        wardCode: null
    }
    const setAddEvent = function(content ="datas") {
        if (content === `datas`) {
            CUSTOM.EVENT.HTML.push(".toggle-list");
            $('.toggle-list .toggle-button').off("click").on('click', function(e){
                etc.stopBubbling(e);
                $(this).parent().toggleClass("selected");
                $(this).siblings(".option-list").toggle();
            });

            // 환자등록, 바이탈로 이동
            MONITORING_INDEX_EVENT.PATIENT_ADD();
            MONITORING_INDEX_EVENT.MOVE_VITAL();
            MONITORING_INDEX_EVENT.PAUSE();
            MONITORING_INDEX_EVENT.PAUSE_CHECK();

            // 낙상 사용시 처리
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.IS_USE === true) {
                Seers.Loader.moduleLoad("fall-bed", "index", {type: `init`});
                // setTimeout(function() {
                //     FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2502100921_1638`, `dangerous`); // , THYNC_2410171406_9873
                //     // custom.etc._arrhythmiaCreate(`THYNC_2411011531_2U79`, 2000, {type: `Pause`, level: 1});
                //     // custom.etc._arrhythmiaCreate(`THYNC_2410171406_9873`, 5000, {type: `Pause`, level: 1});
                //     // setTimeout(function() {
                //     //     FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_2410171406_9873`, `warning`); // , THYNC_2410171406_9873
                //     // }, 7000);
                // }, 5000);
                // if (GBL.ACCOUNT.INFO.isZaid === true) {
                //     const places = [`연구소`, `자이드책상`, `화장실`];
                //     const classes = [`warning`, `normal`];
                //     const _fireEvents = function() {
                //         setTimeout(function() {
                //             // FALL_BED_LOCATION_EXAMPLE.RUN(`THYNC_SICK_ROOM_K3M6`, {'serialNumber': Array.random(`value`, places), 'etc': null});
                //             FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_SICK_ROOM_K3M6`, Array.random(`value`, classes));
                //             // _fireEvents();
                //         } , 1000 * 3);
                //     }
                //     _fireEvents();
                //     setTimeout(function() {
                //         FALL_BED_ACTION_EXAMPLE.RUN(`THYNC_SICK_ROOM_K3M6`, `warning`);
                //     }, 2000);
                // }
            }

            // custom.etc._arrhythmiaCreate(`THYNC_2410171406_9873`, 3000, {type: `Pause`, level: 1});

            // setTimeout(function() {
            //     console.log("1");
            //     EMERGENCY_EXAMPLE.RUN([`THYNC_2406120925_BEGI`], `red`, {type: `Missed Beat2`, level: 3});
            //     setTimeout(function() {
            //         console.log("2");
            //         EMERGENCY_EXAMPLE.RUN([`THYNC_2406120925_BEGI`], `red`, {type: `Missed Beat`, level: 3});
            //     } , 1000 * 1);
            // } , 1000 * 1);

            // setTimeout(function() {
            //     EMERGENCY_EXAMPLE.RUN([`SEERS_2409241101_EWUR`], `yellow`);
            //     setTimeout(async function() {
            //         EMERGENCY_EXAMPLE.RUN([`SEERS_2409241101_EWUR`], `yellow-off`);
            //     }, 1000 * 3);
            // }, 1000 * 2);
            // custom.etc._arrhythmiaCreate(`THYNC_2410171406_9873`, 2000, {type: `Pause`, level: 1});
            // setTimeout(function() {
            //     EMERGENCY_EXAMPLE.RUN([`SEERS_2402081302_5G92`], `yellow`, {type: `Pause`, level: 3});
            //     // EMERGENCY_EXAMPLE.RUN([`SEERS_2401101031_3Q8C`], `low-battery`);
            //     // setTimeout(function() {
            //     //     EMERGENCY_EXAMPLE.RUN([`SEERS_2406110902_CP8G`], `red`, {type: `Missed Beat`, level: 3});
            //     // //     setTimeout(function() {
            //     // //         // EMERGENCY_EXAMPLE.RUN([`SEERS_2302241420_NQU4`], `yellow-off`);
            //     // //         EMERGENCY_EXAMPLE.RUN([`SEERS_2302241347_AYJX`], `lead-off`);
            //     // //         EMERGENCY_EXAMPLE.RUN([`SEERS_2302241347_AYJX`], `low-battery`);
            //     // //     }, 800);
            //     // }, 500);
            // }, 1000 * 16);
            // // setInterval(function() {
            // //     EMERGENCY_EXAMPLE.RUN([`SEERS_2305181301_78A4`], `red`, {type: `Pause`, level: 1});
            // // }, 3000);

            // setTimeout(function() {
            //     NOTICE_EXAMPLE.RUN();
            // } , 1000 * 1);

            // 자동 레포트 다운도드 처리를 위해서 > 페이지 로딩 완료 여부를 확인하기 위해
            $(`.monitoring-cont`).addClass(`rendering-done`);
        }
    }
    const index = function(params = null) {

        if (params !== null && params.hasOwnProperty(`wardCode`) === true && params.wardCode !== null) {
            _selectedInfo.wardCode = params.wardCode;
        }
        else {
            _selectedInfo.wardCode = GBL.ACCOUNT.INFO.wardSimple.wardCode;
        }

        // 처리 순서
        // 모든 구독제거 메뉴의 헤더/ 좌측메뉴 출력(로딩중 표시) > 소켓연결 여부 확인 > 측정중인 데이타 조회 > 전체 병상(병실별 병상) 출력
        // > 출력하면서 해당 병상에 등록된 측정 표시(하면서 소켓을 개별적으로 연결한다, helper에서 처리하게 한다.)
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index);
        setTimeout(function() {
            // 모든 구독 제거
            // custom.etc.runUnsubscribe();
            // 소켓 연결 확인후 처리 시작
            // 소켓인 init 에서 연결하는것으로 처리
            // SOCKET_MEASUREMENT_UTIL.RUN_CONNECT_STREAM(_selectMeasurementInfoList, [_runDataRendering]);
            _selectMeasurementInfoList(_runDataRendering);
        }, 100);
    }
    /**
     * 액션안에서의 랜더링 처리 함수
     * @description 액션안에서의 랜더링 처리 함수
     *              가끔 소켓 연결이 지연되는 경우가 있어, 최종 연결이 될때까지 기다림
     * @returns {void}
     */
    const _runDataRendering = function() {
        let dataInfo = {
            width: {
                name: 86,
                ews: 74
            },
            title: {
                ews: ``
            }
        };
        let parsingData = null;
        let objHtml = html.dataTableForCard;
        // 카드형/ 목록형에 맞는 클래스 세팅
        $(`#monitoringListView .monitoringList`).removeClass(`patient-card-list font-size-12`);
        if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).mode === `card`) {
            $(`#monitoringListView .monitoringList`).addClass(`patient-card-list`);
        }
        else {
            $(`#monitoringListView .monitoringList`).addClass(`font-size-12`);
            objHtml = html.dataTableForList;
        }

        let parsingAllBedDatas = GBL.CONSTANTS.get(`MONITORING.allBedDatas`);
        let _t = {};
        // 병상별 보기 데이타 구조로 전체 데이타를 가공 처리를 한다.
        if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).view === `all`) {
            _t = {
                'ZZZZZ': { // 가상의 룸
                    'type': 'all',
                    'sickRoomCode': 'all',
                    'sickRoom': 'Monitoring',
                    'sickRoomBedCount': null,
                    'sickBedList': parsingAllBedDatas
                }
            };
        }
        // 병상별 보기일때 출력을 위한 가공 처리를 한다.
        else if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).view === `bed`) {
            let _length = parsingAllBedDatas.length;
            for (let i = 0; i < _length; i++) {
                if (_t.hasOwnProperty(parsingAllBedDatas[i].sickRoomCode) === false) {
                    _t[parsingAllBedDatas[i].sickRoomCode] = {
                        'type': 'bed',
                        'sickRoomCode': parsingAllBedDatas[i].sickRoomCode,
                        'sickRoom': parsingAllBedDatas[i].sickRoom,
                        'sickRoomBedCount': 0,
                        'sickBedList': []
                    };
                }
                _t[parsingAllBedDatas[i].sickRoomCode].sickRoomBedCount++;
                _t[parsingAllBedDatas[i].sickRoomCode].sickBedList.push(parsingAllBedDatas[i]);
            }
        }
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
        parsingData = {
            datas: _t,
            SOCKET_MEASUREMENT_CONST: SOCKET_MEASUREMENT_CONST,
            dataInfo: dataInfo
        }
        $("#monitoringListView").html("");
        etc.setHtmlParsing($("#monitoringListView"), objHtml, parsingData);

        // 데이타를 순회하여, 경보가 있는지 확인하여 경보 표시 처리를 한다.
        for (let key in _t) {
            MONITORING_MEASUREMENT_UTIL.CHECK_EMERGENCY(_t[key]);
        }

        // $(`${GBL.DESIGN.PAGE_PARENT_DIV_NAME}`).css(`height`, $(`.monitoring-cont`).innerHeight());
        setAddEvent();
        custom.etc.removeLoading();
    }
    /**
     * 액션안에서의 데이타 조회 및 파싱 함수
     * @description 액션안에서의 데이타 조회 및 파싱 함수
     * @returns {void}
     */
    const _selectMeasurementInfoList_old = async function(renderingCallback) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        if (GBL.WINDOW_HISTORY_STATE.URL.length === 1 || GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true || GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
            let _r = await MONITORING_MEASUREMENT_UTIL.GET_ALL_MONITORING_MEASUREMENT();
            /*
             * 데이타는 전체 병상/ 병실별 병상으로 구하여 미리 구해놓는다.
             * 현재 페이지를 로딩하면, 해당시에는 병실이 추가/수정/삭제가 되지 않는다고 가정한다.
             * 카드형/ 목록형만 구분하여 처리를 한다.
             * 측정 정보는 계속해서 업데이트가 되고 있는 상태다. 그래서 해당 변수를 이용하여 계속 사용한다.
             */
            if (_r.result === true) {
                // 기본 데이타 설정
                if (_r.measurementInfoSimpleList !== null) {
                    for (let j = 0; j < _r.measurementInfoSimpleList.length; j++) {
                        SOCKET_MEASUREMENT_UTIL.GET_DEFAULT_MEASUREMENT_INFO(_r.measurementInfoSimpleList[j], DEVICE_CONST);
                    }
                }
                /*
                 * 전체 병상을 조회하여, 병실별 보기에도 이용을 한다.
                 */
                if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).view === `all`) {
                    if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
                        if (custom.etc.isNurse() === true) {
                            GBL.CONSTANTS.set(`MONITORING.allBedDatas`, SICK_BED_UTIL.SYNC_GET_BED_LIST(GBL.ACCOUNT.INFO.wardSimple.wardCode, "list", false, "wardCode"), true);
                        }
                        else {
                            GBL.CONSTANTS.set(`MONITORING.allBedDatas`, SICK_BED_UTIL.SYNC_GET_BED_LIST("ALL", "list"), true);
                        }
                    }
                    if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
                        // 병실을 등록하라고 이동시킨다.
                        const _processEnd = function () {
                            if(GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER){
                                etc.move(`/login`);
                            }else{
                                etc.move(`/admin-setting/ward`);
                            }
                            return false;
                        }
                        let msg = `아직 병실 등록이 되지 않았습니다.<br>병실 등록 후 이용하세요`;
                        if(GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER){
                            msg =`아직 병실이 등록 되지 않았습니다.<br>관리자에게 문의후 사용해주세요.`;
                        }
                        custom.etc.customAlertForError(msg, [
                            {
                                name: _processEnd,
                                params: [null]
                            }
                        ]);
                    }
                    else {
                        if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) !== null) {
                            let _m = GBL.CONSTANTS.get(`MONITORING.allBedDatas`);
                            for (let i = 0; i < _m.length; i++) {
                                _m[i].measurement = null;
                                if (GBL.CONSTANTS.has(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`) === true) {
                                    _m[i].measurement = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SICK_BED.${_m[i].sickBedCode}`)}`);
                                }
                            }
                            GBL.CONSTANTS.set(`MONITORING.allBedDatas`, _m, true);
                        }
                    }
                }
            }
        }

        MONITORING_MEASUREMENT_UTIL.CALC_MEASUREMENT_STATUS();
        renderingCallback();
    }
    const _selectMeasurementInfoList = async function(renderingCallback) {
        const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);
        if (GBL.WINDOW_HISTORY_STATE.URL.length === 1 || GBL.WINDOW_HISTORY_STATE.IS_CHANGE() === true || GBL.WINDOW_HISTORY_STATE.IS_SUB_CHANGE() === true || GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
            // 병실별 보기로 바꾼후 상세보기 이동, 뒤로가기로 다시 모니터링으로 오면, .view === bed 가 돼서 조건은 주석처리, 2025-05-08, zaid
            // if (GBL.CONSTANTS.get(`MONITORING.monitoringInfo`).view === `all`) {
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
                if (GBL.CONSTANTS.get(`MONITORING.allBedDatas`) === null) {
                    // 병실을 등록하라고 이동시킨다.
                    const _processEnd = function () {
                        if (GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER) {
                            etc.move(`/login`);
                        }
                        else {
                            etc.move(`/admin-setting/ward`);
                        }
                        return false;
                    }
                    let msg = `아직 병실 등록이 되지 않았습니다.<br>병실 등록 후 이용하세요`;
                    if (GBL.ACCOUNT.INFO.level < USER_CONST.LEVEL.CODE.MANAGER) {
                        msg =`아직 병실이 등록 되지 않았습니다.<br>관리자에게 문의후 사용해주세요.`;
                    }
                    custom.etc.customAlertForError(msg, [
                        {
                            name: _processEnd,
                            params: [null]
                        }
                    ]);
                }
                else {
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
                }
            // }
        }

        MONITORING_MEASUREMENT_UTIL.CALC_MEASUREMENT_STATUS();
        renderingCallback();
    }

    return {
        index: index,
        _runDataRendering: _runDataRendering
    };
};

export { promise }