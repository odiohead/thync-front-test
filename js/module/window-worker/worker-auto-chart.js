"use strict";
importScripts("/js/util/util.js");

/**
 * @constant
 * @typedef {object} WORKER_CHART
 * @property {number} SCALE_AUTO 자동설정 스케일 값 정의
 * @property {object} CHART_COLUMN 심전도에서 (seconds, value, 페이스메이커) 에 해당하는 칼럼명 정의
 * @property {object} STACK 그래프를 그릴때 구간을 그린 후 이전 구간의 데이타를 남겨, 지워지게하기 위한 처리 정의, 향후 무조건 사용으로 변경할 수 있다.
 * @property {object} CONFIG 그래프 종류별 설정을 정의
 * @description 스트림을 가공할때 사용하는 조건의 값을 정의하는 상수(1차 까지만 설명, 2차 부터는 object 안에 직접 설명)
 */
const WORKER_AUTO_CHART = {

    CHART_COLUMN: {
        /**
         * @type {string}
         * @description seconds에 대한 칼럼명
         */
        SECONDS: null,
        /**
         * @type {string}
         * @description value에 대한 칼럼명
         */
        VALUE: null,
        /**
         * @type {string}
         * @description 페이스메이커에 대한 컬럼명
         */
        PACE_MAKER: null
    },
    PLAY: {
        START_SECONDS: 0,
        END_SECONDS: 0,
        TYPE: null,
        RECEIVE_DATAS: null,
        NOW_DATAS: null,
        NOW_CLICK_SECONDS: null,
        SPEED: 1,
        TERM: 10,
        MIN: 0,
        MAX: 0
    },
    INTERVAL_TERM: 0.04,
    SEARCH_TERM: 10,
    API: null,
    IS_RUN_API: false
}


/**
 * @constant
 * @typedef {object} PROCESS
 * @property {object} UTIL 메인 쓰레드(UI Thread)에서 사용하는 util 함수 복사(worker 에서는 import가 안된다.)
 * @property {function} INIT 초기 처리용 함수(아직 사용 안함)
 * @property {function} GET_SCALE_INFO 심전도의 감도 범위 전달 함수
 * @property {function} IS_VALID_TERM_ECG_DATA 심전도의 스트림 데이타가 정상적인지 판단하는 함수
 * @property {function} CHANGE 심전도의 메인 쓰레드(UI Thread)에서 감도 변경시, 그에 맞게 min/max를 변경하는 함수
 * @property {function} ECG_AUTO_CHANGE_MIN_MAX 심전도의 min/max를 자동으로 설정하는 함수
 * @property {function} UNIT_INIT 측정별 데이타 초기값 설정하는 함수
 * @property {function} UNIT_INIT_FOR_SAME_10 대시보드에서 특정 클릭하여 상세보기 부분의 데이타 초기값 설정하는 함수
 * @property {function} DATA_INIT 측정별 데이타 초기값 설정을 위한 unit_init 부모 함수
 * @property {function} DATA_INIT_FOR_SAME_10 대시보드에서 특정 클릭하여 상세보기 부분 데이타 초기값 설정을 위한 unit_init_for_same_10 부모 함수
 * @property {function} RECEIVE 메인 쓰레드(UI Thread)에서 전달받은 수신데이타를 초기 가공하는 함수
 * @property {function} RECEIVE_COPY_FOR_SAME_10 대시보드에서 특정 클릭하여 상세보기 부분 데이타의 초기 설정 함수
 * @property {function} INTERVAL 챠트를 그리기위한 반복처리(interval) 함수(변수의 격리화, 성능 향상을 기대함, 다만! 정확하게 느끼지는 못함)
 * @description 처리 관련된 함수 모음(function property 세부 설명은 해당 함수에서 처리함)
 */
const PROCESS = {
    /**
     * @type {object}
     * @description 메인 쓰레드(UI Thread)에서 사용하는 util 함수 복사(worker 에서는 import가 안된다.)
     */
    UTIL: {
        /**
         * @type {object}
         * @description interval 처리를 위한 함수
         */
        interval: {
            /**
             * interval 시작 함수
             * @param {boolean} immediately callback 함수 바로 실행 여부
             * @param {function} callback interval에서 처리해야하는 함수
             * @param {number} milliSeconds interval 간격(ms)
             * @description interval 함수는 특정시간 후 부터 실행이 되는데, 바로 실행을 할 수 있는 옵션을 넣은 custom 함수
             * @returns {object} setInterval 결과값
             */
            start: function(immediately = false, callback, milliSeconds) {
                if (immediately === true) {
                    callback();
                }
                return setInterval(callback, milliSeconds)
            },
            /**
             * interval 종료 함수
             * @param {object} setInterval 로 생성된 객체
             * @param {number} milliSeconds clearInterval를 실행하기 위한 시간(ms)
             * @description interval 종료시 바로 종료할지, 일정 시간 후에 할지 옵션을 넣은 custom 함수
             * @returns {void}
             */
            end: function(intervalObj, milliSeconds = null) {
                if (milliSeconds == null) {
                    clearInterval(intervalObj);
                }
                else {
                    setTimeout(function() {
                        clearInterval(intervalObj);
                    }, milliSeconds);
                }
            }
        },

        /**
         * @type {object}
         * @description main 스레드에서 사용하는 Array 객체에 등록된 함수 복사
         */
        Array: {
            /**
             * 깊은 복사 함수
             * @param {object} targetArray 복사가 필요한 object
             * @param {function} callback interval에서 처리해야하는 함수
             * @description structuredClone 함수는 브라우저에 따라 지원 여부가 다르다.
             * @returns {object} structuredClone 결과값
             */
            deepCopy: function (targetArray) {
                return structuredClone(targetArray);
            },
            /**
             * 숫자로 구성된 배열의 평균을 구하는 함수
             * @param {object} array 숫자로 구성된 배열
             * @description 숫자로 구선된 배열의 평균을 반환한다.
             * @returns {number} 평균값
             */
            average: function(array) {
                return array.reduce((sum, current) => sum + current, 0) / array.length;
            }
        },

        /**
         * @type {object}
         * @description main 스레드에서 사용하는 Number 객체에 등록된 함수 복사
         */
        Number: {
            /**
             * 파라미터로 제공된 두개의 숫자(0보다 큰수)의 최소 공배수를 구하는 함수
             * @param {number} num1 숫자1
             * @param {number} num2 숫자2
             * @param {number} scale 소수점 이하일 경우 0보다 크게 하기 위한 값(예: 0.05, 0.125 = 100)
             * @description 제공된 두개의 숫자의 최소 공배수를 반환한다.
             * @returns {number} 최소공배수
             */
            lcm: function (num1, num2, scale = 1) {
                let tNum1 = num1 * scale;
                let tNum2 = num2 * scale;
                // 최대공약수
                let gcd = function(minNum, maxNum){
                    return (minNum % maxNum) === 0 ? maxNum : gcd(maxNum, minNum % maxNum);
                }
                // 최소공배수
                let lcm = function(minNum, maxNum){
                    return minNum * maxNum / gcd(minNum, maxNum);
                }

                let minNum = Math.min(tNum1, tNum2);
                let maxNum = Math.max(tNum1, tNum2);
                let tGcd = gcd(minNum, maxNum);
                let tLcm = lcm(minNum, maxNum);
                return tLcm / scale;
            }
        },

        /**
         * 파라미터로 데이타 객체 array min/ max 를 구하는 함수
         * @param {object[]} data min/ max 를 구하고자하는 객체 array
         * @param {string} type 구하려는 min/max
         * @param {string} column 객체 array에서 어떤 항목의 min/ max를 구하려고 하는 키 명
         * @description 파라미터로 받은 데이타 객체에서의 min/ max를 반환하는 함수
         * @returns {number} 구해진 min 또는 max 값
         */
        getMinMax: function(data, type = "max", column = "value") {
            return data.reduce( (prev, value) => {
                if (value[column] !== -100) {
                    if (type === "max") {
                        return (prev !== null && prev !== undefined) && prev[column] >= value[column] ? prev : value
                    }
                    else {
                        return (prev !== null && prev !== undefined) && prev[column] <= value[column] ? prev : value
                    }
                }
            })
        }
    },

    /**
     * 초기 처리용 함수(아직 사용 안함)
     * @description 데이타 가공전에 선행 처리해야 할 것을 모아서 처리하려는 목적
     * @returns {void}
     */
    INIT: function() {
        WORKER_AUTO_CHART.PLAY = {
            START_SECONDS: 0,
            END_SECONDS: 0,
            TYPE: null,
            RECEIVE_DATAS: null,
            NOW_DATAS: null,
            NOW_CLICK_SECONDS: null,
            SPEED: 1,
            TERM: 10,
            MIN: 0,
            MAX: 0,
            SEARCH: {
                MIN: 0,
                MAX: 0,
            }
        }
    },
    INIT_SET: function(params = null) {
        if (params !== null) {
            let _t = WORKER_AUTO_CHART.PLAY.TERM;
            if (params.playType === `left`) {
                _t = WORKER_AUTO_CHART.PLAY.TERM * -1;
            }
            WORKER_AUTO_CHART.PLAY = {
                START_SECONDS: params.startSeconds,
                END_SECONDS: params.endSeconds,
                TYPE: params.playType,
                RECEIVE_DATAS: params.nowEcgData,
                NOW_DATAS: params.nowEcgData,
                NOW_CLICK_SECONDS: params.nowClickSeconds + _t, // 다음 데이타 조회를 위한
                SPEED: params.playSpeed,
                MIN: (params.nowClickSeconds) - (params.playTerm / 2), // 현재 표시를 위한
                MAX: params.nowClickSeconds + (params.playTerm / 2),
                SEARCH: {
                    MIN: (params.nowClickSeconds) - (params.playTerm / 2), // 현재 표시를 위한
                    MAX: params.nowClickSeconds + (params.playTerm / 2),
                },
                TERM: params.playTerm
            }
            WORKER_AUTO_CHART.API = params.api;
        }
    },
    GET_API_ECG_DATAS: function(termType = `clickSeconds`, endCallback = null) { // clickSeconds, lastSeconds
        WORKER_AUTO_CHART.IS_RUN_API = true;
        const _setSearchTimes = function(params = {}) {
            if (termType === `clickSeconds`) {
                params.startSeconds = WORKER_AUTO_CHART.PLAY.NOW_CLICK_SECONDS - (WORKER_AUTO_CHART.SEARCH_TERM / 2);
                params.endSeconds = WORKER_AUTO_CHART.PLAY.NOW_CLICK_SECONDS + (WORKER_AUTO_CHART.SEARCH_TERM / 2);
            }
            else if (termType === `lastSeconds`) {
                if (WORKER_AUTO_CHART.PLAY.TYPE === `right`) {
                    // params.startSeconds = WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.length - 1][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS];
                    // params.endSeconds = WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.length - 1][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] + WORKER_AUTO_CHART.SEARCH_TERM;
                    params.startSeconds = WORKER_AUTO_CHART.PLAY.SEARCH.MAX;
                    params.endSeconds = WORKER_AUTO_CHART.PLAY.SEARCH.MAX + WORKER_AUTO_CHART.SEARCH_TERM;
                }
                else if (WORKER_AUTO_CHART.PLAY.TYPE === `left`) {
                    // params.startSeconds = WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[0][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] - WORKER_AUTO_CHART.SEARCH_TERM;
                    // params.endSeconds = WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[0][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS];
                    params.startSeconds = WORKER_AUTO_CHART.PLAY.SEARCH.MIN - WORKER_AUTO_CHART.SEARCH_TERM;
                    params.endSeconds = WORKER_AUTO_CHART.PLAY.SEARCH.MIN;
                }
            }
            return params;
        }
        let params = _setSearchTimes(WORKER_AUTO_CHART.API.parameter);
        WORKER_AUTO_CHART.PLAY.SEARCH.MAX = params.endSeconds;
        WORKER_AUTO_CHART.PLAY.SEARCH.MIN = params.startSeconds;

        if (WORKER_AUTO_CHART.PLAY.START_SECONDS <= WORKER_AUTO_CHART.PLAY.MIN && WORKER_AUTO_CHART.PLAY.END_SECONDS >= WORKER_AUTO_CHART.PLAY.MAX) {
            let options = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json;charset=UTF-8",
                    'SX-Auth-Token': WORKER_AUTO_CHART.API.info.token,
                    'SX-Client-IP': null
                },
                body: JSON.stringify(params),
            }
            fetch(WORKER_AUTO_CHART.API.info.apiUrl, options)
                .then(
                    async (response) => {
                        const parsingResponse = await response.json();
                        if (parsingResponse.result === true) {
                            // 데이타 없을때 안오비게 처리를 위해 가상의 데이타 넣기
                            if (parsingResponse.ecgRawDataSimpleList === null) {
                                parsingResponse.ecgRawDataSimpleList = new Array();
                                let _t = {};
                                _t[WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] = params.startSeconds;
                                _t[WORKER_AUTO_CHART.CHART_COLUMN.VALUE] = -100;
                                parsingResponse.ecgRawDataSimpleList.push(_t);
                                _t = {};
                                _t[WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] = params.endSeconds;
                                _t[WORKER_AUTO_CHART.CHART_COLUMN.VALUE] = -100;
                                parsingResponse.ecgRawDataSimpleList.push(_t);
                            }
                            parsingResponse.ecgRawDataSimpleList = parsingResponse.ecgRawDataSimpleList.filter(item => item !== null);
                            if (WORKER_AUTO_CHART.PLAY.TYPE === `right`) {
                                WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS = WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.concat(parsingResponse.ecgRawDataSimpleList);
                            }
                            else {
                                WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS = parsingResponse.ecgRawDataSimpleList.concat(WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS);
                            }
                        }
                        WORKER_AUTO_CHART.IS_RUN_API = false;
                        if (endCallback !== null) {
                            endCallback();
                        }
                    }
                )
                .catch(
                    (error) => {
                        console.log("error:", error);
                        postMessage(error);
                    }
                );
        }
    },
    GET_ECG_DATAS: function() {
        let _t = {};
        if (WORKER_AUTO_CHART.PLAY.TYPE !== `pause` && WORKER_AUTO_CHART.PLAY.TYPE !== null) {
            let deleteCount = 0;
            let type = `ing`;
            let apiRun = false;
            if (WORKER_AUTO_CHART.PLAY.TYPE === `left`) {
                WORKER_AUTO_CHART.PLAY.MIN = WORKER_AUTO_CHART.PLAY.MIN - (WORKER_AUTO_CHART.INTERVAL_TERM * WORKER_AUTO_CHART.PLAY.SPEED);
                WORKER_AUTO_CHART.PLAY.MAX = WORKER_AUTO_CHART.PLAY.MAX - (WORKER_AUTO_CHART.INTERVAL_TERM * WORKER_AUTO_CHART.PLAY.SPEED);
                if (WORKER_AUTO_CHART.PLAY.MIN - WORKER_AUTO_CHART.PLAY.SEARCH.MIN < WORKER_AUTO_CHART.PLAY.TERM) {
                    apiRun = true;
                }
            }
            else if (WORKER_AUTO_CHART.PLAY.TYPE === `right`) {
                WORKER_AUTO_CHART.PLAY.MIN = WORKER_AUTO_CHART.PLAY.MIN + (WORKER_AUTO_CHART.INTERVAL_TERM * WORKER_AUTO_CHART.PLAY.SPEED);
                WORKER_AUTO_CHART.PLAY.MAX = WORKER_AUTO_CHART.PLAY.MAX + (WORKER_AUTO_CHART.INTERVAL_TERM * WORKER_AUTO_CHART.PLAY.SPEED);
                if (WORKER_AUTO_CHART.PLAY.SEARCH.MAX - WORKER_AUTO_CHART.PLAY.MAX < WORKER_AUTO_CHART.PLAY.TERM) {
                    apiRun = true;
                }
            }
            WORKER_AUTO_CHART.PLAY.NOW_DATAS = [];
            for (let i = 0; i < WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.length; i++) {
                if (WORKER_AUTO_CHART.PLAY.MIN <= WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[i][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] && WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[i][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] <= WORKER_AUTO_CHART.PLAY.MAX) {
                    WORKER_AUTO_CHART.PLAY.NOW_DATAS.push(WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[i]);
                }
                if (WORKER_AUTO_CHART.PLAY.TYPE === `right` && WORKER_AUTO_CHART.PLAY.MIN > WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[i][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS]) {
                    deleteCount++;
                }
                else if (WORKER_AUTO_CHART.PLAY.TYPE === `left` && WORKER_AUTO_CHART.PLAY.MAX < WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[i][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS]) {
                    deleteCount = i;
                    break;
                }
            }
            if (WORKER_AUTO_CHART.PLAY.NOW_DATAS.length <= 0) {
                _t[WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] = Number(WORKER_AUTO_CHART.PLAY.MIN.toFixed(3));
                _t[WORKER_AUTO_CHART.CHART_COLUMN.VALUE] = -100;
                WORKER_AUTO_CHART.PLAY.NOW_DATAS.push(_t);
                _t = {};
                _t[WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] = Number(WORKER_AUTO_CHART.PLAY.MAX.toFixed(3));
                _t[WORKER_AUTO_CHART.CHART_COLUMN.VALUE] = -100;
                WORKER_AUTO_CHART.PLAY.NOW_DATAS.push(_t);
            }
            if (deleteCount > 0) {
                if (WORKER_AUTO_CHART.PLAY.TYPE === `right`) {
                    WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.splice(0, deleteCount);
                }
                else if (WORKER_AUTO_CHART.PLAY.TYPE === `left`) {
                    WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.splice(deleteCount);
                }
            }

            // 남은 초가 10초 이내일 경우 ecg 데이타 추가 조회
            // 새로 추가한 search.min/max 로 처리하기
            //    > 좌/우 확인해서 min/max 랑 비교하기
            // if (WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.length > 0 && WORKER_AUTO_CHART.PLAY.TERM > (WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS.length - 1][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS] - WORKER_AUTO_CHART.PLAY.RECEIVE_DATAS[0][WORKER_AUTO_CHART.CHART_COLUMN.SECONDS]) && WORKER_AUTO_CHART.IS_RUN_API === false) {
            //     PROCESS.GET_API_ECG_DATAS(`lastSeconds`);
            // }
            if (apiRun === true && (WORKER_AUTO_CHART.PLAY.START_SECONDS <= WORKER_AUTO_CHART.PLAY.MIN && WORKER_AUTO_CHART.PLAY.END_SECONDS >= WORKER_AUTO_CHART.PLAY.MAX)) {
                PROCESS.GET_API_ECG_DATAS(`lastSeconds`);
            }
            if (WORKER_AUTO_CHART.PLAY.TYPE === `left` && WORKER_AUTO_CHART.PLAY.START_SECONDS > WORKER_AUTO_CHART.PLAY.MIN) {
                type = `first`;
            }
            else if(WORKER_AUTO_CHART.PLAY.TYPE === `right` && WORKER_AUTO_CHART.PLAY.END_SECONDS < WORKER_AUTO_CHART.PLAY.MAX) {
                type = `end`;
            }
            PROCESS.SEND_MESSAGE(type);
        }
    },

    SEND_MESSAGE: function(type = `ing`) { // ing(데이타 남아있음), first, end
        const passParams = {
            type: type,
            chartData: WORKER_AUTO_CHART.PLAY.NOW_DATAS,
            minMax: [Number(WORKER_AUTO_CHART.PLAY.MIN.toFixed(3)), Number(WORKER_AUTO_CHART.PLAY.MAX.toFixed(3))],
            clickSeconds: Number(((WORKER_AUTO_CHART.PLAY.MIN + WORKER_AUTO_CHART.PLAY.MAX) / 2).toFixed(3))
        }
        _tCount++;
        // console.log("_tCount:::", _tCount);
        postMessage(passParams);
        if (WORKER_AUTO_CHART.PLAY.TYPE !== `pause` && type === `ing` && WORKER_AUTO_CHART.PLAY.TYPE !== null) {
            setTimeout(function() {
                // if (_tCount < 2) {
                    PROCESS.GET_ECG_DATAS();
                // }
            }, WORKER_AUTO_CHART.INTERVAL_TERM * 1000);
        }
    },




}
let _tCount = 0;

/**
 * worker 사용시 메인스레드에서 보낸 데이타를 수신하는 함수
 * @param {MessageEvent} e 메인스레드에서 보낸 정보
 * @returns {void}
 */
self.onmessage = function( e ) {

    if (e.data.processType === "init") {
        // 사용할 변수 초기화
        PROCESS.INIT();
    }
    else if (e.data.processType === "start") {
        console.log("e.data::::::::", e.data);
        // 현재 10초 데이타를 받고, 좌/우 방향의 10초 데이타를 수신
        // 실시간 챠트처럼 1초에 25번 부터 그려본다. 늦어지면 조금씩 회수를 줄인다.
        //    그리고 나서 필요없는 데이타는 지운다.
        // 남은 데이타가 5초 미만일 경우 다음 10초를 받는다.
        // 이후 계속 반복
        WORKER_AUTO_CHART.CHART_COLUMN.SECONDS = "seconds";
        WORKER_AUTO_CHART.CHART_COLUMN.VALUE = "value";
        WORKER_AUTO_CHART.CHART_COLUMN.PACE_MAKER = "p";
        if (e.data.columnInfo.IS_USE_SHORT === true) {
            WORKER_AUTO_CHART.CHART_COLUMN.SECONDS = e.data.columnInfo.SHORT.SECONDS;
            WORKER_AUTO_CHART.CHART_COLUMN.VALUE = e.data.columnInfo.SHORT.VALUE;
            WORKER_AUTO_CHART.CHART_COLUMN.PACE_MAKER = e.data.columnInfo.SHORT.PACE_MAKER;
        }
        PROCESS.INIT();
        PROCESS.INIT_SET(e.data);
        PROCESS.GET_API_ECG_DATAS(`clickSeconds`, PROCESS.GET_ECG_DATAS); // 최초 데이타를 수신 후 그래프 데이타를 보낸다.
        // PROCESS.GET_API_ECG_DATAS(`clickSeconds`); // 최초 데이타를 수신 후 그래프 데이타를 보낸다.
        // WORKER_AUTO_CHART
    }

    // 데이타 수신 처리
    else if (e.data.processType === "end") {
        // 처리중인 셋타임 아웃을 신행하지 않는다.
        WORKER_AUTO_CHART.PLAY.TYPE = e.data.playType;
    }

    // 데이타 수신 처리
    else if (e.data.processType === "terminate") {
        // 워커 끊기
    }
};