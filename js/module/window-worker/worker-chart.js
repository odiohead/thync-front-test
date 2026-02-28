"use strict";

/**
 * @file 심전도(산소포화도 포함) 유형의 스트림을 가공하여 그래프를 그리기 위한 데이타로 가공한다.
 * @author zaid
 * @description 심전도 기준으로 처리를 하며, 현재는 심전도의 같은 형식의 챠트만 처리를 하는것으로 가정한다.
 */

/**
 * @type {string}
 * @description 대시보드에서 특정 측정을 클릭 후 해당 측정의 measurementCode 를 저장하는 변수
 */
let MEASUREMENT_CODE_FOR_SAME_10 = null;

/**
 * @constant
 * @typedef {object} WORKER_CHART
 * @property {number} SCALE_AUTO 자동설정 스케일 값 정의
 * @property {object} CHART_COLUMN 심전도에서 (seconds, value, 페이스메이커) 에 해당하는 칼럼명 정의
 * @property {object} STACK 그래프를 그릴때 구간을 그린 후 이전 구간의 데이타를 남겨, 지워지게하기 위한 처리 정의, 향후 무조건 사용으로 변경할 수 있다.
 * @property {object} CONFIG 그래프 종류별 설정을 정의
 * @description 스트림을 가공할때 사용하는 조건의 값을 정의하는 상수(1차 까지만 설명, 2차 부터는 object 안에 직접 설명)
 */
const WORKER_CHART = {
    /**
     * @type {number}
     * @description 자동설정 스케일 값 정의
     */
    SCALE_AUTO: 0,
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
    /**
     * @type {object}
     * @description 그래프를 그릴때 구간을 그린 후 이전 구간의 데이타를 남겨, 지워지게하기 위한 처리 정의, 향후 무조건 사용으로 변경할 수 있다.
     */
    STACK: {
        /**
         * @type {boolean}
         * @description 사용 여부
         */
        IS_USE: true
    },
    /**
     * @type {object}
     * @description 그래프 종류별 설정을 정의
     */
    CONFIG: {
        /**
         * @type {object}
         * @description 심전도 설정
         */
        ECG: {
            /**
             * @type {string}
             * @description 현재 챠트의 구간(페이지 구분) 구별 정의
             */
            action: null,
            /**
             * @type {boolean}
             * @description 심전도 챠트 사용 여부 정의
             */
            use: true,
            /**
             * @type {object}
             * @description 측정별 챠트의 속도 정의 ( normal/ slow/ fast)
             */
            isSpeed: {},
            /**
             * @type {string}
             * @description 스트림에서 심전도 데이타 키 명
             */
            receiveVariable: "ecgDataList",
            /**
             * @type {object}
             * @description 챠트를 그리기위한 데이타 정의
             */
            data: {
                /**
                 * @type {object}
                 * @description 측정별 수신한 스트림 데이타 모음(구간을 그린 후 지난 데이타는 삭제한다.)
                 */
                receiveOrigin: {},
                /**
                 * @type {object}
                 * @description 측정별 현재 챠트 그리는 구간의 데이타
                 */
                chart: {}, //실제 차트에 쓰일 데이타
                /**
                 * @type {object}
                 * @description 측정별 바로 전단계까지 그린 데이타
                 */
                chartBack: {},
                /**
                 * @type {object}
                 * @description 측정별 현재 그려야할 데이타(charBack 데이타와 합쳐지만 최종 그리는 데이타(chart)가 된다.)
                 */
                chartStack: {}, //인터벌을 똘때마다 현재 데이타를 쌓은 임시 데이타
                /**
                 * @type {number}
                 * @description 짧은 구간(목록)에서의 구간 간격(단위: 초)
                 */
                listSecond: 4,
                /**
                 * @type {number}
                 * @description 긴 구간(상세)에서의 구간 간격(단위: 초)
                 */
                viewSecond: 10
            },
            /**
             * @type {object}
             * @description 측정별 y축 최소, 최대값 정의
             * - 자동: 데이타수신, 챠트최초그릴때, 구간이끝났을때
             * - 비자동: 챠트최초그릴때, 구간이끝났을때(baseline에 최소/최대 보정값을 처리한 범위)
             */
            minmaxArray: {},
            /**
             * @type {object}
             * @description 측정별 현재 남은 데이타의 평균값
             */
            baseline: {},
            /**
             * @type {object}
             * @description 챠트를 반복적으로 그리기 위한 정보
             */
            interval: {
                /**
                 * @type {number}
                 * @description 챠트 반복 시간(interval 간격), 밀리초
                 */
                term: 50,
                /**
                 * @type {number}
                 * @description 데이타 수신 주기, 초
                 */
                socketReceiveTerm: 3,
                // perSocketReceiveTermDataCount: 384, // 현재 필요없게 해야함
                /**
                 * @type {object}
                 * @description 데이타 수신 주기, 초
                 */
                newProcessTerm: {},
                /**
                 * @type {number}
                 * @description 챠트 반복 처리시 처리해야 할 데이타의 간격(기본), 초
                 */
                processTerm: 0.05,
                /**
                 * @type {number}
                 * @description 챠트 반복 처리시 처리해야 할 데이타의 간격(지연), 초
                 */
                doubleProcessTerm: 0.125,
                /**
                 * @type {object}
                 * @description 측정별 현재 챠트 진행 시간(newProcessTerm을 누적, 현재 페이지의 구간 시간과 비교하여 마지막인지 판다.)
                 */
                proceedTime: {},
                /**
                 * @type {object}
                 * @description 측정별 interval 객체
                 */
                obj: {},
                /**
                 * @type {object}
                 * @description 측정별 최초 처리 여부
                 */
                first: {},
                /**
                 * @type {object}
                 * @description 측정별 지연 여부
                 */
                socketReceiveDelay: {},
            },
            /**
             * @type {object}
             * @description 기본적인 y축의 최소, 최대 값(실질적으로 심전도에서는 의미가 없는 값)
             */
            chartMinmax: {
                minimum: 1800,
                maximum: 2600
            },
            /**
             * @type {object}
             * @description 구간 처리기 min < x <= max로 처리를 하는데, 해당 구간의 데이타를 찾으려면 시작하는 값을 포함해서 처리를 해야 되므로, 시작값에 보정을 하여 처리를 한다.
             */
            correct: {
                seconds: 0.0001
            },
            /**
             * @type {object}
             * @description 심전도 작게,보통,크게 사용시 평균의 min/max 처리를 위한 값(자동에서는 의미 없는 값)
             */
            chartOption: {
                sensitivity: {
                    /**
                     * @type {object}
                     * @description 심전도 표준 범위(최초값 설정시 사용)
                     */
                    default: {
                        min: -1,
                        max: +3
                    },
                    /**
                     * @type {object}
                     * @description 측정별 심전도 범위
                     */
                    measurement: {}
                }
            },
            /**
             * @type {object}
             * @description 대시보드에서 특정 측정을 클릭했을때 상세처리를 위한 정보 정의(기본 구조에서 필요한 부분만 사용)
             */
            cloneFor10: {
                data: {
                    receiveOrigin: {},
                    chart: {}, //실제 차트에 쓰일 데이타
                    chartBack: {}, //한바퀴가 돌고, 뒤에 데이타가 남아져있는 효과를 위한 이전 텀의 데이타
                    chartStack: {}, //인터벌을 똘때마다 현재 데이타를 쌓은 임시 데이타
                },
                interval: {
                    obj: {},
                    first: {},
                    proceedTime: {}
                },
                minmaxArray: {},
                baseline: {}
            },
            /**
             * @type {object}
             * @description 측정별로 사용하는 챠트의 길이
             */
            timeSeconds: {},
            timeSecondsForFocus: {},


            volt: {},
            voltForFocus: {},
        },
        /**
         * @type {object}
         * @description 산소포화도(그래프용) 설정
         */
        SPO2_PPG: {
            /**
             * @type {string}
             * @description 현재 챠트의 구간(페이지 구분) 구별 정의
             */
            action: null,
            /**
             * @type {boolean}
             * @description 심전도 챠트 사용 여부 정의
             */
            use: true,
            /**
             * @type {object}
             * @description 측정별 챠트의 속도 정의 ( normal/ slow/ fast)
             */
            isSpeed: {},
            /**
             * @type {string}
             * @description 스트림에서 산소포화도(그래프) 데이타 키 명
             */
            receiveVariable: "ppgDataList", // ppgDataList (그래프용)
            /**
             * @type {object}
             * @description 챠트를 그리기위한 데이타 정의
             */
            data: {
                /**
                 * @type {object}
                 * @description 측정별 수신한 스트림 데이타 모음(구간을 그린 후 지난 데이타는 삭제한다.)
                 */
                receiveOrigin: {},
                /**
                 * @type {object}
                 * @description 측정별 현재 챠트 그리는 구간의 데이타
                 */
                chart: {}, //실제 차트에 쓰일 데이타
                /**
                 * @type {object}
                 * @description 측정별 바로 전단계까지 그린 데이타
                 */
                chartBack: {},
                /**
                 * @type {object}
                 * @description 측정별 현재 그려야할 데이타(charBack 데이타와 합쳐지만 최종 그리는 데이타(chart)가 된다.)
                 */
                chartStack: {}, //인터벌을 똘때마다 현재 데이타를 쌓은 임시 데이타
                /**
                 * @type {number}
                 * @description 짧은 구간(목록)에서의 구간 간격(단위: 초)
                 */
                listSecond: 4,
                /**
                 * @type {number}
                 * @description 긴 구간(상세)에서의 구간 간격(단위: 초)
                 */
                viewSecond: 10
            },
            /**
             * @type {object}
             * @description 측정별 y축 최소, 최대값 정의
             * - 자동: 데이타수신, 챠트최초그릴때, 구간이끝났을때
             * - 비자동: 챠트최초그릴때, 구간이끝났을때(baseline에 최소/최대 보정값을 처리한 범위)
             */
            minmaxArray: {},
            /**
             * @type {object}
             * @description 측정별 현재 남은 데이타의 평균값
             */
            baseline: {},
            /**
             * @type {object}
             * @description 챠트를 반복적으로 그리기 위한 정보
             */
            interval: {
                /**
                 * @type {number}
                 * @description 챠트 반복 시간(interval 간격), 밀리초
                 */
                term: 50,
                /**
                 * @type {number}
                 * @description 데이타 수신 주기, 초
                 */
                socketReceiveTerm: 3,
                // perSocketReceiveTermDataCount: 96, // 현재 필요없게 해야함
                /**
                 * @type {object}
                 * @description 데이타 수신 주기, 초
                 */
                newProcessTerm: {},
                /**
                 * @type {number}
                 * @description 챠트 반복 처리시 처리해야 할 데이타의 간격(기본), 초
                 */
                processTerm: 0.05,
                /**
                 * @type {number}
                 * @description 챠트 반복 처리시 처리해야 할 데이타의 간격(지연), 초
                 */
                doubleProcessTerm: 0.125,
                /**
                 * @type {object}
                 * @description 측정별 현재 챠트 진행 시간(newProcessTerm을 누적, 현재 페이지의 구간 시간과 비교하여 마지막인지 판다.)
                 */
                proceedTime: {},
                /**
                 * @type {object}
                 * @description 측정별 interval 객체
                 */
                obj: {},
                /**
                 * @type {object}
                 * @description 측정별 최초 처리 여부
                 */
                first: {},
                /**
                 * @type {object}
                 * @description 측정별 지연 여부
                 */
                socketReceiveDelay: {},
            },
            chartMinmax: {
                minimum: 0,
                maximum: 100
            },
            correct: {
                seconds: 0.0001
            },
            chartOption: {
                sensitivity: {
                    default: { // 표준감도 범위 4mV
                        min: -1,
                        max: +3
                    },
                    measurement: {} // 측정별 감도 범위값
                }
            },
            /**
             * @type {object}
             * @description 대시보드에서 특정 측정을 클릭했을때 상세처리를 위한 정보 정의(기본 구조에서 필요한 부분만 사용)
             */
            cloneFor10: {
                data: {
                    receiveOrigin: {},
                    chart: {}, //실제 차트에 쓰일 데이타
                    chartBack: {}, //한바퀴가 돌고, 뒤에 데이타가 남아져있는 효과를 위한 이전 텀의 데이타
                    chartStack: {}, //인터벌을 똘때마다 현재 데이타를 쌓은 임시 데이타
                },
                interval: {
                    obj: {},
                    first: {},
                    proceedTime: {}
                },
                minmaxArray: {},
                baseline: {}
            },
            /**
             * @type {object}
             * @description 측정별로 사용하는 챠트의 길이
             */
            timeSeconds: {},
            timeSecondsForFocus: {},


            volt: {},
            voltForFocus: {}
        }
    }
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
    INIT: function() {},

    /**
     * 심전도의 감도 범위 전달 함수
     * @param {number} scale scale 값(5, 10, 20)
     * @description 파라미터로 받은 스케일에 해당하는 min/ max 보정값을 반환하는 함수
     * @returns {object[]} 보정 min/max array
     */
    GET_SCALE_INFO: function(scale) {
        if (scale === 5) {
            return [-2, +6];
        }
        else if (scale === 20) {
            return [-0.5, +1.5];
        }
        else {
            return [-1, +3];
        }
    },

    /**
     * 심전도의 스트림 데이타가 정상적인지 판단하는 함수
     * @param {object[]} datas 심전도 데이타 객체 array
     * @description 심전도 데이타 배열의 간격이 정상적인지 판단하는 함수
     * <br />; 현재는 비정상 범위를 알 수 없어, 해당 함수를 이용하여 응답이 false일때 처리하는 내용이 없다.
     * @returns {boolean} 정상 여부
     */
    IS_VALID_TERM_ECG_DATA: function(datas) {
        if (datas[datas.length - 1][WORKER_CHART.CHART_COLUMN.SECONDS] - datas[0][WORKER_CHART.CHART_COLUMN.SECONDS] >= WORKER_CHART.CONFIG['ECG'].interval.socketReceiveTerm) {
            return false;
        }
        return true;
    },

    /**
     * 심전도의 메인 쓰레드(UI Thread)에서 감도 변경시, 그에 맞게 min/max를 변경하는 함수
     * @param {string} type 종류(현재는 ECG만)
     * @param {object} change 변경하려는 측정의 정보
     * @description 심전도 스케일(작게,보통,크게)변경시 챠트의 y축 범위를 변경하는 함수
     * @returns {void}
     */
    CHANGE: function(type, change) {
        /**
         * 작게,보통,크게
         */
        if (WORKER_CHART.SCALE_AUTO !== change.scale) {
            let [min, max] = PROCESS.GET_SCALE_INFO(change.scale);
            let scale = null;
            if (WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].hasOwnProperty("setScale") === true) {
                scale = WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].scale;
            }
            WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode] = {min: min, max: max, scale: scale, receiveScale: change.scale, unit: null};

            WORKER_CHART.CONFIG[type].minmaxArray[change.measurementCode].y = [WORKER_CHART.CONFIG[type].baseline[change.measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].min, WORKER_CHART.CONFIG[type].baseline[change.measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].max];

            if (MEASUREMENT_CODE_FOR_SAME_10 === change.measurementCode) {
                WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[change.measurementCode].y = [WORKER_CHART.CONFIG[type].cloneFor10.baseline[change.measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].min, WORKER_CHART.CONFIG[type].cloneFor10.baseline[change.measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode].max];
            }
        }
        /**
         * 자동
         */
        else {
            let [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(change.measurementCode, WORKER_CHART.CONFIG[`ECG`].data.receiveOrigin[change.measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, true);
            if (scale !== null) {
                WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[change.measurementCode] = {
                    min: WORKER_CHART.CONFIG[type].chartOption.sensitivity.default.min,
                    max: WORKER_CHART.CONFIG[type].chartOption.sensitivity.default.max,
                    receiveScale: change.scale,
                    scale: scale,
                    unit: unit,
                }

                if (MEASUREMENT_CODE_FOR_SAME_10 === change.measurementCode) {
                    let [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(change.measurementCode, WORKER_CHART.CONFIG[`ECG`].cloneFor10.data.receiveOrigin[change.measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, true, true);
                    WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[change.measurementCode].scale = scale;
                    WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[change.measurementCode].unit = unit;
                }
            }
        }
    },

    /**
     * 심전도의 min/max를 자동으로 설정하는 함수
     * @param {string} measurementCode 측정 코드
     * @param {object[]} datas 처리해야 할 남은 데이타들
     * @param {string} column y축 칼럼명
     * @param {boolean} clone 대시보드 > 상세보기 처리 여부
     * @param {boolean} force 강제로 변경 여부
     * @description 남은 데이타중에서 min/max를 구해, 해당 범위를 5칸으로 간주하여, min(1칸),max(2칸) 보정하여 가운데에 표시될 수 있게 설정한다.
     * @returns {object} {scale, unit} 계산된 scale과 챠트에 표시될 unit 의 라인 크기
     */
    ECG_AUTO_CHANGE_MIN_MAX: function(measurementCode, datas, column = "value", clone = false, force = false) {
        let minmax = WORKER_CHART.CONFIG[`ECG`].minmaxArray[measurementCode];
        if (clone === true) {
            minmax = WORKER_CHART.CONFIG[`ECG`].cloneFor10.minmaxArray[measurementCode]
        }
        let max = PROCESS.UTIL.getMinMax(datas, "max", column);
        let min = PROCESS.UTIL.getMinMax(datas, "min", column);
        let term = Math.round((max[column] - min[column]) * 10000) / 10000; // 5등분으로 하여, 총 간격을 8칸으로 맞춘다.
        if (max[column] === 29.9 && term === 0) { // leadoff 같은 경우, 모든 값이 똑같다.
            return [null, null];
        }
        let scale = Math.round((term / 5) * 10000) / 10000;
        let unit = Math.round((1 / scale) * 10000) / 10000;
        let check = {
            min: false,
            max: false
        }
        if (minmax !== null) {
            if ((minmax.y[0] <= min[column] && min[column] <= minmax.y[1]) === false) {
                check.min = true;
            }
            if ((minmax.y[0] <= max[column] && max[column] <= minmax.y[1]) === false) {
                check.max = true;
            }
        }
        if (check.min === true || check.max === true || force === true) {
            if (minmax !== null) {
                minmax.y[0] = min[column] - scale;
                minmax.y[1] = max[column] + (scale * 2);
            }
            return [scale, unit];
        }
        scale = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale;
        // 사실상 사용하지 않는다.
        unit = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit;
        return [scale, unit];
    },

    /**
     * 측정별 데이타 초기값 설정하는 함수
     * @param {string} objKey 종류(ECG/ SPO2_PPG)
     * @param {string} measurementCode 측정코드
     * @description 측정 시작시 해당 측정의 변수를 초기화 한다.
     * @returns {voie}
     */
    UNIT_INIT: function(objKey, measurementCode) {
        WORKER_CHART.CONFIG[objKey].data.receiveOrigin[measurementCode] = [];
        WORKER_CHART.CONFIG[objKey].isSpeed[measurementCode] = "normal";
        WORKER_CHART.CONFIG[objKey].data.chart[measurementCode] = null;
        WORKER_CHART.CONFIG[objKey].data.chartBack[measurementCode] = null;
        WORKER_CHART.CONFIG[objKey].data.chartStack[measurementCode] = null;
        WORKER_CHART.CONFIG[objKey].interval.proceedTime[measurementCode] = 0;
        WORKER_CHART.CONFIG[objKey].interval.first[measurementCode] = true;
        WORKER_CHART.CONFIG[objKey].interval.newProcessTerm[measurementCode] = WORKER_CHART.CONFIG[objKey].interval.processTerm;
        WORKER_CHART.CONFIG[objKey].interval.socketReceiveDelay[measurementCode] = false;
        WORKER_CHART.CONFIG[objKey].minmaxArray[measurementCode] = null;
        WORKER_CHART.CONFIG[objKey].baseline[measurementCode] = 11;
        if (objKey === "ECG") {
            WORKER_CHART.CONFIG['ECG'].chartOption.sensitivity.measurement[measurementCode] = WORKER_CHART.CONFIG['ECG'].chartOption.sensitivity.default;
        }
        if (WORKER_CHART.CONFIG[objKey].interval.obj.hasOwnProperty(measurementCode) === true || WORKER_CHART.CONFIG[objKey].interval.obj[measurementCode] !== "undefined") {
            clearInterval(WORKER_CHART.CONFIG[objKey].interval.obj[measurementCode]);
            // WORKER_CHART.CONFIG[objKey].interval.obj[measurementCode] = null;
        }
        else {
            WORKER_CHART.CONFIG[objKey].interval.obj[measurementCode] = null;
        }
        PROCESS.UNIT_INIT_FOR_SAME_10(objKey, measurementCode);
    },

    /**
     * 대시보드에서 특정 클릭하여 상세보기 부분의 데이타 초기값 설정하는 함수
     * @param {string} objKey 종류(ECG/ SPO2_PPG)
     * @param {string} measurementCode 측정코드
     * @description 측정 시작시 해당 측정의 변수를 초기화 한다.
     * @returns {voie}
     */
    UNIT_INIT_FOR_SAME_10: function(objKey, measurementCode) {
        if (MEASUREMENT_CODE_FOR_SAME_10 === measurementCode) {
            WORKER_CHART.CONFIG[objKey].cloneFor10.data.receiveOrigin[measurementCode] = [];
            WORKER_CHART.CONFIG[objKey].cloneFor10.data.chart[measurementCode] = null;
            WORKER_CHART.CONFIG[objKey].cloneFor10.data.chartBack[measurementCode] = null;
            WORKER_CHART.CONFIG[objKey].cloneFor10.data.chartStack[measurementCode] = null;
            WORKER_CHART.CONFIG[objKey].cloneFor10.interval.proceedTime[measurementCode] = 0;
            WORKER_CHART.CONFIG[objKey].cloneFor10.interval.first[measurementCode] = true;
            WORKER_CHART.CONFIG[objKey].cloneFor10.minmaxArray[measurementCode] = null;
            WORKER_CHART.CONFIG[objKey].cloneFor10.baseline[measurementCode] = 11;
        }
    },

    /**
     * 측정별 데이타 초기값 설정을 위한 unit_init 부모 함수
     * @param {string} measurementCode 측정코드
     * @param {boolean} force 강제 실행 여부
     * @description UNIT_INIT을 실행하는 부모 함수
     * @returns {voie}
     */
    DATA_INIT: function(measurementCode, force = false, chkObjKey = null) {
        for (let objKey in WORKER_CHART.CONFIG) {
            if (WORKER_CHART.CONFIG[objKey].use === true && (chkObjKey === null || chkObjKey === objKey)) {
                if (typeof WORKER_CHART.CONFIG[objKey].data.receiveOrigin[measurementCode] === "undefined" || force === true) {
                    PROCESS.UNIT_INIT(objKey, measurementCode);
                }
            }
        }
        PROCESS.DATA_INIT_FOR_SAME_10(measurementCode, force);
    },

    /**
     * 대시보드에서 특정 클릭하여 상세보기 부분 데이타 초기값 설정을 위한 unit_init_for_same_10 부모 함수
     * @param {string} measurementCode 측정코드
     * @param {boolean} force 강제 실행 여부(UNIT_INIT 에서 사용)
     * @description UNIT_INIT_FOR_SAME_10을 실행하는 부모 함수
     * @returns {voie}
     */
    DATA_INIT_FOR_SAME_10: function(measurementCode, force = false) {
        if (MEASUREMENT_CODE_FOR_SAME_10 === measurementCode) {
            for (let objKey in WORKER_CHART.CONFIG) {
                if (WORKER_CHART.CONFIG[objKey].use === true) {
                    if (typeof WORKER_CHART.CONFIG[objKey].cloneFor10.data.receiveOrigin[measurementCode] === "undefined" || force === true) {
                        PROCESS.UNIT_INIT_FOR_SAME_10(objKey, measurementCode);
                    }
                }
            }
        }
    },

    /**
     * 메인 쓰레드(UI Thread)에서 전달받은 수신데이타를 초기 가공하는 함수
     * @param {string} type 종류(ECG/SPO2_PPG)
     * @param {object} streamPacket 가공할 데이타
     * @param {object} etc 가공시 필요한 추가 정보
     * @description 메인 쓰레드(UI Thread)에서 전달받은 수신데이타를 메인 쓰레드(UI Thread)에서 챠트를 그릴 수 있게 데이타를 가공한다.
     * @returns {void}
     */
    RECEIVE: function(type, streamPacket, etc) {
        // ecg 데이타의 간격 범위 이상일때의 처리 현재는 아무것도 없다.
        if (type === "ECG" && PROCESS.IS_VALID_TERM_ECG_DATA(streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']]) === false) {
            // 향후 처리가 필요한 부분 추가
        }
        // 현재 그래프가 그려지고 있는 페이지
        // WORKER_CHART.CONFIG[type].action = etc.params.action;

        // 초기화를 한다(수신시 매번실행하지만, 해당 함수에서 처음 한번만 실행한다.)
        PROCESS.DATA_INIT(streamPacket.parentMeasurementCode);

        // 측정별로 측정 시간을 수신때마다 처리를 한다.
        WORKER_CHART.CONFIG[type].timeSeconds[streamPacket.parentMeasurementCode] = Number(etc.params.timeSeconds);
        WORKER_CHART.CONFIG[type].volt[streamPacket.parentMeasurementCode] = Number(etc.params.volt);

        /**
         * 심전도 챠트 최초 처리시에 끊어진 데이타가 수신될 경우
         */
        if (type === "ECG" && WORKER_CHART.CONFIG[type].interval.first[streamPacket.parentMeasurementCode] === true) {
            // 최초 수신된 데이타가 끊기 데이타이면, 그래프가 이상하게 처리가 되어, 앞의 두개를 삭제한다.
            // 끊어진 데이타의 바로 뒤, 시작데이타의 바로 앞 이렇게 두개
            if (streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']][0][WORKER_CHART.CHART_COLUMN.VALUE] === -100) {
                console.log(":::::::::::::::끊긴 후 처음 받음::::::::::::::::::");
                console.log("measurementCode::::::::::::", streamPacket.parentMeasurementCode);
                console.log("0, 1:::::::::::", streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']][0], streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']][1]);
                streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']].splice(0, 2);
            }
        }

        // 수신된 데이타를 계속 쌓는다.
        WORKER_CHART.CONFIG[type].data.receiveOrigin[streamPacket.parentMeasurementCode] = WORKER_CHART.CONFIG[type].data.receiveOrigin[streamPacket.parentMeasurementCode].concat(streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']]);
        // 대시보드의 상세보기가 처리됐다면, 상세보기 처리쪽에도 계속 쌓는다.
        if (MEASUREMENT_CODE_FOR_SAME_10 === streamPacket.parentMeasurementCode) {
            WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[streamPacket.parentMeasurementCode] = WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[streamPacket.parentMeasurementCode].concat(streamPacket.bioSignalData[WORKER_CHART.CONFIG[type]['receiveVariable']]);
        }

        /**
         * 심전도일 경우에는 y축의 보정값을 새로 설정 한다. 위에 ECG 부분만 처리하는 부분이 있지만, 수신된 데이타를 가지고 처리해야해서 분리한다.
         */
        if (type === "ECG") {
            if (WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement.hasOwnProperty(streamPacket.parentMeasurementCode) === true) {
                if (WORKER_CHART.SCALE_AUTO !== etc.params.scale) {
                    let [min, max] = PROCESS.GET_SCALE_INFO(etc.params.scale);
                    WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[streamPacket.parentMeasurementCode] = {
                        min: min,
                        max: max,
                        receiveScale: etc.params.scale,
                        scale: etc.params.scale,
                        unit: null
                    };
                }
                else {
                    let [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(streamPacket.parentMeasurementCode, WORKER_CHART.CONFIG[`ECG`].data.receiveOrigin[streamPacket.parentMeasurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, WORKER_CHART.CONFIG[`ECG`].interval.first[streamPacket.parentMeasurementCode]);
                    WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[streamPacket.parentMeasurementCode] = {
                        min: WORKER_CHART.CONFIG[type].chartOption.sensitivity.default.min,
                        max: WORKER_CHART.CONFIG[type].chartOption.sensitivity.default.max,
                        receiveScale: etc.params.scale,
                        scale: scale,
                        unit: unit,
                    }
                }
            }
        }

        /**
         * 수신된 데이타 가공은 데이타를 반복적으로 그리는 주기만큰 interval을 설정하여 처리한다.
         */
        if (WORKER_CHART.CONFIG[type].interval.obj[streamPacket.parentMeasurementCode] == null) {
            WORKER_CHART.CONFIG[type].interval.obj[streamPacket.parentMeasurementCode] = PROCESS.UTIL.interval.start(true, function() {PROCESS.INTERVAL(type, streamPacket.parentMeasurementCode, streamPacket.parentMeasurementCode)}, WORKER_CHART.CONFIG[type].interval.term);
        }
    },

    /**
     * 대시보드에서 특정 클릭하여 상세보기 부분 데이타의 초기 설정 함수
     * @param {string} type 종류(ECG/SPO2_PPG)
     * @param {string} measurementCode 측정코드
     * @param {number} timeSeconds 챠트 표시 길이
     * @description 대시보드에서 특정 클릭하여 상세보기 부분 데이타의 초기 설정(데이타 초기값 설정, 현재 수신된 데이타 복사)
     * @returns {void}
     */
    RECEIVE_COPY_FOR_SAME_10: function(type, measurementCode, timeSeconds= 10, volt = 4) {
        PROCESS.DATA_INIT_FOR_SAME_10(measurementCode);
        WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode] = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode]);

        // 측정별로 측정 시간을 수신때마다 처리를 한다.
        WORKER_CHART.CONFIG[type].timeSecondsForFocus[measurementCode] = Number(timeSeconds);
        WORKER_CHART.CONFIG[type].voltForFocus[measurementCode] = Number(volt);
    },

    /**
     * worker 사용시 메인스레드에서 보낸 데이타를 수신하는 함수
     * @param {string} type 장치 종류(ECG, SPO2_PPG)
     * @param {string} measurementCode 측정 코드
     * @description 현재 처리 예정된 시간에 맞는 데이타를 찾아서 메인쓰레드(UI Thread)로 보낸다.
     * @returns {void}
     */
    INTERVAL: (function(type, measurementCode, parentMeasurementCode) {

        return (type, measurementCode, parentMeasurementCode) => {

            /**
             * @type {number}
             * @description 대시보드에서 특정 측정을 클릭하여, 상세보기 처리가 필요할 경우 사용되는 상세보기처 구간 간격
             */
            let checkViewSecond = WORKER_CHART.CONFIG[type].timeSecondsForFocus[measurementCode];
            let checkViewVolt = WORKER_CHART.CONFIG[type].voltForFocus[measurementCode];
            /**
             * @type {number}
             * @description 대시보드 > 목록의 구간 간격
             */
            let viewSecond = WORKER_CHART.CONFIG[type].timeSeconds[measurementCode];
            let viewVolt = WORKER_CHART.CONFIG[type].volt[measurementCode];

            /**
             * @type {number}
             * @description 데이타 처리시 현재 구간의 첫데이타
             */
            let firstMinData = 0;
            /**
             * @type {number}
             * @description 데이타 처리시 현재 interval 구간의 첫데이타
             */
            let startMinData = 0;
            /**
             * @type {boolean}
             * @description 현재 그려질 데이타가 있는지 여부
             */
            let chartDataExist = false;
            /**
             * 목록 챠트 데이타 처리하는 함수
             * @description 대시보드에서 특정 측정을 선택하면, 같은 데이타로 목록/상세보기를 보여줘야 해서 목록처리/ 상세보기 처리 구분한다.
             * <br/>; 처리 내용은 동일하여, 향후 중복되는 코들를 줄일 수 있는 방법을 찾아야 한다.
             * @returns {void}
             */
            const _runForList = function() {
                /**
                 * @type {object[]}
                 * @description 데이타 값의 공유를 막기위해, 깊은 복사된 임시 변수
                 */
                let tempChartBackDatas = [];
                /**
                 * 1. 현재 그려야 할 데이타가 있는지 판단
                 * <br />; 만약 데이타가 없다면, 수신이 지연되고 있다고 판단한다. 또는 누락되고 있다고 판단할 수 있다.
                 * 2. 데이타의 처리가 지연되고 있는지 판단
                 * <br />; 남은 데이타의 시간이 수신주기에 대략 1.5배 이상으로 남았다면 처리 지연으로 판단할 수 있다.
                 */
                // 최초 처리나, 데이타 구간을 다 그린 후 다시 시작할때
                if (WORKER_CHART.CONFIG[type].data.chartStack[measurementCode] === null) {
                    if (WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].length > 0) {
                        chartDataExist = true;
                    }
                }
                // 데이타의 구간을 처음이 아닌 구간을 처리할때
                else {
                    if (WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].length > 0 && WORKER_CHART.STACK.IS_USE === true) {
                        // 현재까지 처리된 데이타의 마지막 데이타를 확인하여, 다음 데이타가 있는지 확인한다.
                        let chartStackDataLength = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].length;
                        let checkFindDataMin = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode][chartStackDataLength - 1][`seconds`];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            checkFindDataMin = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode][chartStackDataLength - 1][WORKER_CHART.CHART_COLUMN.SECONDS];
                        }
                        chartDataExist = _checkChartDataExist(checkFindDataMin);

                        if (type === "ECG" || type === "SPO2_PPG") {
                            let checkProceedTime = Math.round(WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] * 1000) / 1000;
                            // 지연됨
                            if (_checkIntervalTime(checkFindDataMin) === true) {
                                if (WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode] != WORKER_CHART.CONFIG[type].interval.doubleProcessTerm) {
                                    // 구간끝까지 딱! 맞춰서 처리를 위해서는 최소공배수의 배수만큼 진행이 됐을때만 처리되게 한다.
                                    // 그냥 지연됐다고, double처리하면, 자칫 구간 범위를 넘어서 데이타를 처리하게 된다.
                                    // 다만! 넘어가더라도 문제는 없을것으로 보이나, 처음 처리했던 의도가 있을테니 향후 테스트로 문제가 없기전까지는 둔다.
                                    // if (checkProceedTime % PROCESS.UTIL.Number.lcm(WORKER_CHART.CONFIG[type].interval.processTerm, WORKER_CHART.CONFIG[type].interval.doubleProcessTerm, 100) == 0) {
                                    if (checkProceedTime % WORKER_CHART.CONFIG[type].interval.doubleProcessTerm === 0) {
                                        WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode] = WORKER_CHART.CONFIG[type].interval.doubleProcessTerm;
                                        WORKER_CHART.CONFIG[type].isSpeed[measurementCode] = "slow";
                                    }
                                }
                            }
                            // 지연안됨
                            else {
                                if (WORKER_CHART.CONFIG[type].isSpeed[measurementCode] === "normal" || WORKER_CHART.CONFIG[type].isSpeed[measurementCode] === "slow") {
                                    if (WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode] !== WORKER_CHART.CONFIG[type].interval.processTerm) {
                                        // if (checkProceedTime % PROCESS.UTIL.Number.lcm(WORKER_CHART.CONFIG[type].interval.processTerm, WORKER_CHART.CONFIG[type].interval.doubleProcessTerm, 100) == 0) {
                                        if (checkProceedTime % WORKER_CHART.CONFIG[type].interval.doubleProcessTerm === 0) {
                                            WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode] = WORKER_CHART.CONFIG[type].interval.processTerm;
                                            WORKER_CHART.CONFIG[type].isSpeed[measurementCode] = "normal";
                                        }
                                    }
                                }
                            }
                            checkProceedTime = null;
                        }
                        checkFindDataMin = null;
                        chartStackDataLength = null;
                    }
                }
                // 데이타가 없으면 수신이 지연됨(현재 이 처리 의미가 없음)
                if (chartDataExist === false) {
                    if (type === "ECG" || type === "SPO2_PPG") {
                        WORKER_CHART.CONFIG['ECG'].interval.socketReceiveDelay[measurementCode] = true;
                    }
                }
                else {
                    WORKER_CHART.CONFIG['ECG'].interval.socketReceiveDelay[measurementCode] = false;
                }

                /**
                 * 챠트 최초 처리시
                 */
                if (WORKER_CHART.CONFIG[type].interval.first[measurementCode] === true) {
                    // 챠트에 사용하는 변수 초기화를 한다.
                    WORKER_CHART.CONFIG[type].data.chart[measurementCode] = [];
                    WORKER_CHART.CONFIG[type].data.chartStack[measurementCode] = [];
                    // 현재 interval시 처리해야하는 구간
                    WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                    // 챠트이 x, y축 min/max 설정
                    let domainMin = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][0]['seconds'];
                    // 심전도는 칼럼명 줄이는 처리가 있어 확인한다.
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        domainMin = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][0][WORKER_CHART.CHART_COLUMN.SECONDS];
                        if (WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][0][WORKER_CHART.CHART_COLUMN.VALUE] === -100) {
                            console.log("measurementCode, datas:::::", measurementCode, WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode]);
                        }
                    }
                    let domainMax = domainMin + viewSecond;
                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode] = {
                        x: [domainMin, domainMax],
                        y: [WORKER_CHART.CONFIG[type].chartMinmax.minimum, WORKER_CHART.CONFIG[type].chartMinmax.maximum]
                    };
                    // 심전도일 경우에는 y축을 다시 설정한다.
                    if (type == "ECG") {
                        WORKER_CHART.CONFIG[type].baseline[measurementCode] = parseFloat(_getBaseline(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode]).toFixed(4));
                        // 자동이 아닐때(평균값에 현재 스케일의 min/max 보정값을 처리한다)
                        if (WORKER_CHART.SCALE_AUTO !== WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].receiveScale) {
                            const minMaxValue = _getDataMinMax(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, [29.999, -100]);
                            const median = _getMedian(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, [29.999, -100]);
                            const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 10) / 10;
                            const _checkVolt = Math.floor(viewVolt / 2 * 10) / 10;
                            const _checkVolt2 = Math.floor((viewVolt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
                            if (_checkRange > _checkVolt) {
                                const _cv = Math.floor(viewVolt / 5 * 10) / 10;
                                // WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - _checkVolt, median + _checkVolt];
                                if (median <= _checkRange) {
                                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - _cv, median + (_cv * 4)];
                                }
                                else {
                                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - (_cv * 4), median + _cv];
                                }
                            }
                            else {
                                WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
                            }
                            // WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [WORKER_CHART.CONFIG[type].baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].min, WORKER_CHART.CONFIG[type].baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].max];

                        }
                        // 자동일때(min/max 의 범위를 5칸으로 간주하고, min - 한칸, max + 두칸 처리한다)
                        else {
                            const [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(measurementCode, WORKER_CHART.CONFIG[`ECG`].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, true);
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale = scale;
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit = unit;
                        }
                    }

                    domainMin = null;
                    domainMax = null;
                }

                /**
                 * 구간의 끝까지 처리 후 다음 시작할때
                 */
                else if (WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] > viewSecond) {
                    // 현재 interval시 처리해야하는 구간
                    WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                    // 한 구간을 완료한 데이타는 지워지는 효과를 위해 남겨두고, 새로 추가되는 부분과 합쳐 사용을 한다.
                    tempChartBackDatas = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].data.chart[measurementCode]);
                    // 심전도는 칼럼명 줄이는 처리가 있어 확인한다.
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        for(let i = 0; i < tempChartBackDatas.length; i++) {
                            tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] = tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] + viewSecond;
                        }
                    }
                    else {
                        for(let i = 0; i < tempChartBackDatas.length; i++) {
                            tempChartBackDatas[i][`seconds`] = tempChartBackDatas[i][`seconds`] + viewSecond;
                        }
                    }
                    let backMinMax = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].minmaxArray[measurementCode]);
                    // 이전 구간의 마지막 데이타가 삭제 기준이 된다. 이 데이타보다 이전 데이타는 처리된 데이타이기에 모두 삭제한다.
                    let deleteConfirmSecond = backMinMax.x[1];
                    // 현재 페이지 기준의 구간 값을 더해서 새로운 구간을 설정한다.(x축)
                    let domainMin = backMinMax.x[0] + viewSecond;
                    let domainMax = backMinMax.x[1] + viewSecond;
                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode] = {
                        x: [domainMin, domainMax],
                        y: [backMinMax.y[0], backMinMax.y[1]]
                    };
                    // 새로 시작되는 구간이기에 챠트에 필요한 변수는 초기화 한다.
                    WORKER_CHART.CONFIG[type].data.chartBack[measurementCode] = tempChartBackDatas;
                    WORKER_CHART.CONFIG[type].data.chart[measurementCode] = [];
                    WORKER_CHART.CONFIG[type].data.chartStack[measurementCode] = [];
                    // 현재 남아 있는 데이타중에서 챠트에 사용한 데이타는 삭제한다.
                    // 향후 현재 그릴 데이타를 설정하는 부분에서 slice로 처리를 하면 이부분 작업이 없어지지 않을까?(테스트 필요)
                    let deleteCount = 0;
                    for(let i = 0; i < WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].length; i++) {
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            if (deleteConfirmSecond > WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][i][WORKER_CHART.CHART_COLUMN.SECONDS]) {
                                deleteCount++;
                            }
                            else {
                                break;
                            }
                        }
                        else {
                            if (deleteConfirmSecond >= WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][i][`seconds`]) {
                                deleteCount++;
                            }
                            else {
                                break;
                            }
                        }
                    }
                    if (deleteCount > 0) {
                        WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].splice(0, deleteCount);
                    }
                    // 심전도일 경우에는 y축을 다시 설정한다.
                    if (type == "ECG" && WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].length > 0) {
                        WORKER_CHART.CONFIG[type].baseline[measurementCode] = parseFloat(_getBaseline(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode]).toFixed(4));
                        if (WORKER_CHART.SCALE_AUTO !== WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].receiveScale) {
                            const minMaxValue = _getDataMinMax(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, [29.999, -100]);
                            const median = _getMedian(WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, [29.999, -100]);
                            const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 10) / 10;
                            const _checkVolt = Math.floor(viewVolt / 2 * 10) / 10;
                            const _checkVolt2 = Math.floor((viewVolt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
                            if (_checkRange > _checkVolt) {
                                const _cv = Math.floor(viewVolt / 5 * 10) / 10;
                                // WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - _checkVolt, median + _checkVolt];
                                if (median <= _checkRange) {
                                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - _cv, median + (_cv * 4)];
                                }
                                else {
                                    WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [median - (_cv * 4), median + _cv];
                                }
                            }
                            else {
                                WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
                            }
                            // WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].y = [WORKER_CHART.CONFIG[type].baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].min, WORKER_CHART.CONFIG[type].baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].max];
                        }
                        else {
                            const [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(measurementCode, WORKER_CHART.CONFIG[`ECG`].data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, true);
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale = scale;
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit = unit;
                        }
                    }
                    backMinMax = null;
                    domainMin = null;
                    domainMax = null;
                    deleteCount = null;
                    deleteConfirmSecond = null;
                }

                /**
                 * 새로 시작 후 한번 이상의 interval이 실행 된 경우 설정
                 */
                if (WORKER_CHART.CONFIG[type].data.chartBack[measurementCode] != null) {
                    // 현재 기억이 잘 나지 않지만, 그려진 데이타가 있는데, tempChartBackDatas에 값이 설정되지 않는 경우가 있었다.
                    // 그런 경우가 발생될때 처리를 위해 값을 다시 복사해준다.
                    if (tempChartBackDatas.length <= 0) {
                        tempChartBackDatas = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].data.chartBack[measurementCode]);
                    }
                    // 새로 그려질 부분은 기존 데이타를 삭제한다.
                    // 새 데이타와 흐르는것처럼 공백 부분을 표현하기 위해서
                    let min = WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].x[0];
                    let deletePoint = -1;
                    for(let i = 0; i < tempChartBackDatas.length; i++) {
                        let isCheck = tempChartBackDatas[i][`seconds`] > min + WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            isCheck = tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] > min + WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode];
                        }
                        if (isCheck === true && deletePoint === -1) {
                            deletePoint = i;
                            break;
                        }
                    }
                    if (deletePoint > -1) {
                        if (type === "ECG" || type === "SPO2_PPG") {
                            let tempMin = tempChartBackDatas[deletePoint][`seconds`] + WORKER_CHART.CONFIG[type].interval.doubleProcessTerm;
                            if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                                tempMin = tempChartBackDatas[deletePoint][WORKER_CHART.CHART_COLUMN.SECONDS] + WORKER_CHART.CONFIG[type].interval.doubleProcessTerm;
                            }
                            if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                                for(let i = deletePoint; i < tempChartBackDatas.length; i++) {
                                    if (typeof tempChartBackDatas[i] != "undefined") {
                                        if (tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] < tempMin) {
                                            tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.VALUE] = null;
                                        }
                                    }
                                }
                            }
                            else {
                                for(let i = deletePoint; i < tempChartBackDatas.length; i++) {
                                    if (typeof tempChartBackDatas[i] != "undefined") {
                                        if (tempChartBackDatas[i][`seconds`] < tempMin) {
                                            tempChartBackDatas[i].value = null;
                                        }
                                    }
                                }
                            }
                            tempMin = null;
                        }
                    }
                    else {
                        deletePoint = tempChartBackDatas.length;
                    }
                    tempChartBackDatas.splice(0, deletePoint);
                    deletePoint = null;
                    min = null;
                }

                /**
                 * interval 처리마다 해당 구간의 데이타를 가져오기
                 */
                // 해당 구간의 처음
                firstMinData = WORKER_CHART.CONFIG[type].minmaxArray[measurementCode].x[0] - WORKER_CHART.CONFIG[type].correct.seconds;
                // 해당 구간에서 interval을 돌때의 처음을 다시 설정한다.
                startMinData = firstMinData;
                // 기존 데이타를 표시 사용하지 않기를 하면, 기존 데이타는 날린다.(향후 무조건 사용으로 될것이기에 의미없는 부분으로 보임)
                if (WORKER_CHART.STACK.IS_USE === false) {
                    WORKER_CHART.CONFIG[type].data.chartStack[measurementCode] = [];
                }
                // 기존 데이타가 있을 경우 해당 구간의 첫 데이타는 다시 설정한다.
                // 처리된 데이타의 마지막 데이타가 새로 그려질 구간의 첫 비교 값이 된다.
                // 데이타는 역시 min < x <= max 로 처리한다.
                if (WORKER_CHART.CONFIG[type].data.chartStack[measurementCode] != null) {
                    if (WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].length > 0) {
                        let size = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].length;
                        startMinData = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode][size - 1][`seconds`];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            startMinData = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode][size - 1][WORKER_CHART.CHART_COLUMN.SECONDS];
                        }
                        size = null;
                    }
                }
                // 소수점 이하로 많은 자리수가 나올때가 있어, 4자리까지 처리를 해준다.
                WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] = Math.round(WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] * 100000) / 100000;
                // 현재 구간(interval) 의 데이타 설정
                _setD3ChartDataInsert(measurementCode, type, WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode], startMinData, firstMinData);
                // insert로 계속 누적된 데이타(stack)을 최종 처리할 chart에 넣어준다.
                WORKER_CHART.CONFIG[type].data.chart[measurementCode] = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].data.chartStack[measurementCode]);
                if (tempChartBackDatas.length > 0) {
                    // 전체 구간을 돈 후 이전 구간의 데이타(지워나가는 효과를 처리 한 후)가 있다면 그려야할 데이타와 합쳐준다.
                    WORKER_CHART.CONFIG[type].data.chart[measurementCode] = WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].concat(tempChartBackDatas);
                }
                // 메인 쓰레드(UI Thread) 에서 unit 표시를 위한 정보를 설정
                let scale = null;
                let unit = null;
                if (type === "ECG") {
                    scale = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale;
                    // 사실상 사용하지 않는다.
                    unit = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit;
                }
                // 메인 쓰레드(UI Thread)로 데이타를 보낸다.
                postMessage({
                    type: type,
                    measurementCode: measurementCode,
                    parentMeasurementCode: parentMeasurementCode,
                    chartData: WORKER_CHART.CONFIG[type].data.chart[measurementCode],
                    chartDataStack: WORKER_CHART.CONFIG[type].data.chartStack[measurementCode],
                    minMax: WORKER_CHART.CONFIG[type].minmaxArray[measurementCode],
                    first: WORKER_CHART.CONFIG[type].interval.first[measurementCode],
                    // action: action,
                    baseline: WORKER_CHART.CONFIG[type].baseline[measurementCode],
                    clone: false,
                    scale: {scale: scale, unit: unit}
                });
                // interval 을 한번 돈후, 다음 인터벌 구간을 더해서 앞으로 나아간다.
                WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode]) + Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                if (WORKER_CHART.CONFIG[type].interval.first[measurementCode] === true) {
                    WORKER_CHART.CONFIG[type].interval.first[measurementCode] = false;
                }
                tempChartBackDatas = null;
            };

            /**
             * 상세보기 챠트 데이타 처리하는 함수
             * @description 대시보드에서 특정 측정을 선택하면, 같은 데이타로 목록/상세보기를 보여줘야 해서 목록처리/ 상세보기 처리 구분한다.
             * <br/>; 처리 내용은 동일하여, 향후 중복되는 코들를 줄일 수 있는 방법을 찾아야 한다.
             * @returns {void}
             */
            const _runForView = function() {
                /**
                 * @type {object[]}
                 * @description 데이타 값의 공유를 막기위해, 깊은 복사된 임시 변수
                 */
                let tempChartBackDatas = [];
                /**
                 * 챠트 최초 처리시
                 */
                if (WORKER_CHART.CONFIG[type].cloneFor10.interval.first[measurementCode] === true) {
                    // 챠트에 사용하는 변수 초기화를 한다.
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode] = [];
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode] = [];
                    // 현재 interval시 처리해야하는 구간
                    WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode]) - Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                    // 챠트이 x, y축 min/max 설정
                    // if (measurementCode === `SEERS_2303211346_1V62`) {
                    //     console.log("WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode].length::::", WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode].length);
                    // }
                    let domainMin = WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode][0]['seconds'];
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        domainMin = WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode][0][WORKER_CHART.CHART_COLUMN.SECONDS];
                    }
                    let domainMax = domainMin + checkViewSecond;
                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode] = {
                        x: [domainMin, domainMax],
                        y: [WORKER_CHART.CONFIG[type].chartMinmax.minimum, WORKER_CHART.CONFIG[type].chartMinmax.maximum]
                    };
                    // 심전도일 경우에는 y축을 다시 설정한다.
                    if (type == "ECG") {
                        WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] = parseFloat(_getBaseline(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode]).toFixed(4));
                        // 자동이 아닐때(평균값에 현재 스케일의 min/max 보정값을 처리한다)
                        if (WORKER_CHART.SCALE_AUTO !== WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].receiveScale) {
                            const minMaxValue = _getDataMinMax(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, [29.999, -100]);
                            const median = _getMedian(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, [29.999, -100]);
                            const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 10) / 10;
                            const _checkVolt = Math.floor(checkViewVolt / 2 * 10) / 10;
                            const _checkVolt2 = Math.floor((checkViewVolt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
                            if (_checkRange > _checkVolt) {
                                const _cv = Math.floor(viewVolt / 5 * 10) / 10;
                                // WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - _checkVolt, median + _checkVolt];
                                if (median <= _checkRange) {
                                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - _cv, median + (_cv * 4)];
                                }
                                else {
                                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - (_cv * 4), median + _cv];
                                }
                            }
                            else {
                                WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
                            }
                            // WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].min, WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].max];
                        }
                        // 자동일때(min/max 의 범위를 5칸으로 간주하고, min - 한칸, max + 두칸 처리한다)
                        else {
                            let [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(measurementCode, WORKER_CHART.CONFIG[`ECG`].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, true, true);
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale = scale;
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit = unit;
                        }
                    }
                    domainMin = null;
                    domainMax = null;
                }

                /**
                 * 구간의 끝까지 처리 후 다음 시작할때
                 */
                else if (WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] > checkViewSecond) {
                    // 현재 interval시 처리해야하는 구간
                    WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                    // 한 구간을 완료한 데이타는 지워지는 효과를 위해 남겨두고, 새로 추가되는 부분과 합쳐 사용을 한다.
                    tempChartBackDatas = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode]);
                    // 심전도는 칼럼명 줄이는 처리가 있어 확인한다.
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        for(let i = 0; i < tempChartBackDatas.length; i++) {
                            tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] = tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] + checkViewSecond;
                        }
                    }
                    else {
                        for(let i = 0; i < tempChartBackDatas.length; i++) {
                            tempChartBackDatas[i][`seconds`] = tempChartBackDatas[i][`seconds`] + checkViewSecond;
                        }
                    }
                    let backMinMax = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode]);
                    // 이전 구간의 마지막 데이타가 삭제 기준이 된다. 이 데이타보다 이전 데이타는 처리된 데이타이기에 모두 삭제한다.
                    let deleteConfirmSecond = backMinMax.x[1];
                    // 현재 페이지 기준의 구간 값을 더해서 새로운 구간을 설정한다.(x축)
                    let domainMin = backMinMax.x[0] + checkViewSecond;
                    let domainMax = backMinMax.x[1] + checkViewSecond;
                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode] = {
                        x: [domainMin, domainMax],
                        y: [backMinMax.y[0], backMinMax.y[1]]
                    };
                    // 새로 시작되는 구간이기에 챠트에 필요한 변수는 초기화 한다.
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chartBack[measurementCode] = tempChartBackDatas;
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode] = [];
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode] = [];
                    // 현재 남아 있는 데이타중에서 챠트에 사용한 데이타는 삭제한다.
                    // 향후 현재 그릴 데이타를 설정하는 부분에서 slice로 처리를 하면 이부분 작업이 없어지지 않을까?(테스트 필요)
                    let deleteCount = 0;
                    for(let i = 0; i < WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode].length; i++) {
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            if (deleteConfirmSecond > WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode][i][WORKER_CHART.CHART_COLUMN.SECONDS]) {
                                deleteCount++;
                            }
                            else {
                                break;
                            }
                        }
                        else {
                            if (deleteConfirmSecond >= WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode][i][`seconds`]) {
                                deleteCount++;
                            }
                            else {
                                break;
                            }
                        }
                    }
                    if (deleteCount > 0) {
                        WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode].splice(0, deleteCount);
                    }
                    // 심전도일 경우에는 y축을 다시 설정한다.
                    if (type == "ECG" && WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode].length > 0) {
                        WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] = parseFloat(_getBaseline(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode]).toFixed(4));
                        if (WORKER_CHART.SCALE_AUTO !== WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].receiveScale) {
                            const minMaxValue = _getDataMinMax(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, false, [29.999, -100]);
                            const median = _getMedian(WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, [29.999, -100]);
                            const _checkRange = Math.floor((minMaxValue[1] - minMaxValue[0]) / 2 * 10) / 10;
                            const _checkVolt = Math.floor(checkViewVolt / 2 * 10) / 10;
                            const _checkVolt2 = Math.floor((checkViewVolt - (minMaxValue[1] - minMaxValue[0])) / 2 * 10) / 10;
                            if (_checkRange > _checkVolt) {
                                const _cv = Math.floor(viewVolt / 5 * 10) / 10;
                                // WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - _checkVolt, median + _checkVolt];
                                if (median <= _checkRange) {
                                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - _cv, median + (_cv * 4)];
                                }
                                else {
                                    WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [median - (_cv * 4), median + _cv];
                                }
                            }
                            else {
                                WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [minMaxValue[0] - _checkVolt2, minMaxValue[1] + _checkVolt2];
                            }
                            // WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].y = [WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].min, WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode] + WORKER_CHART.CONFIG[type].chartOption.sensitivity.measurement[measurementCode].max];
                        }
                        else {
                            const [scale, unit] = PROCESS.ECG_AUTO_CHANGE_MIN_MAX(measurementCode, WORKER_CHART.CONFIG[`ECG`].cloneFor10.data.receiveOrigin[measurementCode], WORKER_CHART.CHART_COLUMN.VALUE, true, true);
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale = scale;
                            WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit = unit;
                        }
                    }
                    backMinMax = null;
                    domainMin = null;
                    domainMax = null;
                    deleteCount = null;
                    deleteConfirmSecond = null;
                }

                /**
                 * 새로 시작 후 한번 이상의 interval이 실행 된 경우 설정
                 */
                if (WORKER_CHART.CONFIG[type].cloneFor10.data.chartBack[measurementCode] != null) {
                    // 현재 기억이 잘 나지 않지만, 그려진 데이타가 있는데, tempChartBackDatas에 값이 설정되지 않는 경우가 있었다.
                    // 그런 경우가 발생될때 처리를 위해 값을 다시 복사해준다.
                    if (tempChartBackDatas.length <= 0) {
                        tempChartBackDatas = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].cloneFor10.data.chartBack[measurementCode]);
                    }
                    // 새로 그려질 부분은 기존 데이타를 삭제한다.
                    // 새 데이타와 흐르는것처럼 공백 부분을 표현하기 위해서
                    let min = WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].x[0];

                    // 새로 그려질 부분은 기존 데이타를 삭제한다.
                    let deletePoint = -1;
                    for (let i = 0; i < tempChartBackDatas.length; i++) {
                        let isCheck = tempChartBackDatas[i][`seconds`] > min + WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            isCheck = tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] > min + WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode];
                        }
                        if (isCheck === true && deletePoint === -1) {
                            deletePoint = i;
                            break;
                        }
                    }
                    if (deletePoint > -1) {
                        if (type === "ECG" || type === "SPO2_PPG") {
                            let tempMin = tempChartBackDatas[deletePoint][`seconds`] + WORKER_CHART.CONFIG[type].interval.doubleProcessTerm;
                            if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                                tempMin = tempChartBackDatas[deletePoint][WORKER_CHART.CHART_COLUMN.SECONDS] + WORKER_CHART.CONFIG[type].interval.doubleProcessTerm;
                            }
                            if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                                for(let i = deletePoint; i < tempChartBackDatas.length; i++) {
                                    if (typeof tempChartBackDatas[i] != "undefined") {
                                        if (tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.SECONDS] < tempMin) {
                                            tempChartBackDatas[i][WORKER_CHART.CHART_COLUMN.VALUE] = null;
                                        }
                                    }
                                }
                            }
                            else {
                                for(let i = deletePoint; i < tempChartBackDatas.length; i++) {
                                    if (typeof tempChartBackDatas[i] != "undefined") {
                                        if (tempChartBackDatas[i][`seconds`] < tempMin) {
                                            tempChartBackDatas[i].value = null;
                                        }
                                    }
                                }
                            }
                            tempMin = null;
                        }
                    }
                    else {
                        deletePoint = tempChartBackDatas.length;
                    }
                    tempChartBackDatas.splice(0, deletePoint);
                    deletePoint = null;
                    min = null;
                }

                /**
                 * interval 처리마다 해당 구간의 데이타를 가져오기
                 */
                // 해당 구간의 처음
                firstMinData = WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode].x[0] - WORKER_CHART.CONFIG[type].correct.seconds;
                // 해당 구간에서 interval을 돌때의 처음을 다시 설정한다.
                startMinData = firstMinData;
                if (WORKER_CHART.STACK.IS_USE === false) {
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode] = [];
                }
                // 기존 데이타가 있을 경우 해당 구간의 첫 데이타는 다시 설정한다.
                // 처리된 데이타의 마지막 데이타가 새로 그려질 구간의 첫 비교 값이 된다.
                // 데이타는 역시 min < x <= max 로 처리한다.
                if (WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode] != null) {
                    if (WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode].length > 0) {
                        let size = WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode].length;
                        startMinData = WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode][size - 1][`seconds`];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            startMinData = WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode][size - 1][WORKER_CHART.CHART_COLUMN.SECONDS];
                        }
                        size = null;
                    }
                }
                else {
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode] = [];
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode] = [];
                }
                // 소수점 이하로 많은 자리수가 나올때가 있어, 4자리까지 처리를 해준다.
                WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] = Math.round(WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] * 100000) / 100000;
                // 현재 구간(interval) 의 데이타 설정
                _setD3ChartDataInsertForClone10(measurementCode, type, WORKER_CHART.CONFIG[type].cloneFor10.data.receiveOrigin[measurementCode], startMinData, firstMinData);
                // insert로 계속 누적된 데이타(stack)을 최종 처리할 chart에 넣어준다.
                WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode] = PROCESS.UTIL.Array.deepCopy(WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode]);
                if (tempChartBackDatas.length > 0) {
                    // 전체 구간을 돈 후 이전 구간의 데이타(지워나가는 효과를 처리 한 후)가 있다면 그려야할 데이타와 합쳐준다.
                    WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode] = WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode].concat(tempChartBackDatas);
                }
                // 메인 쓰레드(UI Thread) 에서 unit 표시를 위한 정보를 설정
                let unit = null;
                let scale = null;
                if (type === "ECG") {
                    scale = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].scale;
                    // 사실상 사용하지 않는다.
                    unit = WORKER_CHART.CONFIG[`ECG`].chartOption.sensitivity.measurement[measurementCode].unit;
                }
                // 메인 쓰레드(UI Thread)로 데이타를 보낸다.
                postMessage({
                    type: type,
                    measurementCode: measurementCode,
                    parentMeasurementCode: parentMeasurementCode,
                    chartData: WORKER_CHART.CONFIG[type].cloneFor10.data.chart[measurementCode],
                    chartDataStack: WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode],
                    minMax: WORKER_CHART.CONFIG[type].cloneFor10.minmaxArray[measurementCode],
                    first: WORKER_CHART.CONFIG[type].cloneFor10.interval.first[measurementCode],
                    // action: action,
                    baseline: WORKER_CHART.CONFIG[type].cloneFor10.baseline[measurementCode],
                    clone: true,
                    scale: {scale: scale, unit: unit}
                });
                // interval 을 한번 돈후, 다음 인터벌 구간을 더해서 앞으로 나아간다.
                WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode] = Number(WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode]) + Number(WORKER_CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                if (WORKER_CHART.CONFIG[type].cloneFor10.interval.first[measurementCode] === true) {
                    WORKER_CHART.CONFIG[type].cloneFor10.interval.first[measurementCode] = false;
                }
                tempChartBackDatas = null;
            };

            /**
             * 현재 구간(interval) 의 데이타를 설정한다.
             * @param {string} measurementCode 측정코드
             * @param {string} type 창치종류(ECG/SPO2_PPG)
             * @param {object[]} originDatas 현재 사용되지 않은 수신 데이타
             * @param {number} startMinData 현재 구간(interval) 의 첫 데이타
             * @param {number} firstMinData 현재 그려져야 할 전체 구간(interval) 의 첫 데이타
             * @description 현재 구간(interval) 의 데이타를 chartStack에 저장 후 데이타의 유무를 응답한다.
             * @returns {boolean} true/false
             */
            const _setD3ChartDataInsert = function(measurementCode, type, originDatas, startMinData, firstMinData) {
                let dataExist = false;
                let dataLength = originDatas.length;
                startMinData = Math.round(startMinData * 100000) / 100000; // 소수점 3자리까지 만들기
                firstMinData = Math.round(firstMinData * 100000) / 100000;
                let checkEndTime = Math.round((firstMinData + WORKER_CHART.CONFIG[type].interval.proceedTime[measurementCode]) * 100000) / 100000;
                for(let j = 0; j < dataLength; j++) {
                    let isCheck = startMinData < originDatas[j][`seconds`] && originDatas[j][`seconds`] <= checkEndTime;
                    let isCheck2 = originDatas[j][`seconds`] > checkEndTime;
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        isCheck = startMinData < originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] && originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] <= checkEndTime;
                        isCheck2 = originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] > checkEndTime;
                    }
                    if (isCheck === true) {
                        dataExist = true;
                        WORKER_CHART.CONFIG[type].data.chartStack[measurementCode].push(originDatas[j]);
                    }
                    else if (isCheck2 === true) {
                        break;
                    }
                }
                return dataExist;
            };

            /**
             * 현재 구간(interval) 의 데이타를 설정한다.(상세보기용)
             * @param {string} measurementCode 측정코드
             * @param {string} type 창치종류(ECG/SPO2_PPG)
             * @param {object[]} originDatas 현재 사용되지 않은 수신 데이타
             * @param {number} startMinData 현재 구간(interval) 의 첫 데이타
             * @param {number} firstMinData 현재 그려져야 할 전체 구간(interval) 의 첫 데이타
             * @description 현재 구간(interval) 의 데이타를 chartStack에 저장 후 데이타의 유무를 응답한다.(상세보기용)
             * @returns {boolean} true/false
             */
            const _setD3ChartDataInsertForClone10 = function(measurementCode, type, originDatas, startMinData, firstMinData) {
                let dataExist = false;
                let dataLength = originDatas.length;
                startMinData = Math.round(startMinData * 100000) / 100000;
                firstMinData = Math.round(firstMinData * 100000) / 100000;
                let checkEndTime = Math.round((firstMinData + WORKER_CHART.CONFIG[type].cloneFor10.interval.proceedTime[measurementCode]) * 100000) / 100000;
                for(let j = 0; j < dataLength; j++) {
                    let isCheck = startMinData < originDatas[j][`seconds`] && originDatas[j][`seconds`] <= checkEndTime;
                    let isCheck2 = originDatas[j][`seconds`] > checkEndTime;
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        isCheck = startMinData < originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] && originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] <= checkEndTime;
                        isCheck2 = originDatas[j][WORKER_CHART.CHART_COLUMN.SECONDS] > checkEndTime;
                    }
                    if (isCheck === true) {
                        dataExist = true;
                        WORKER_CHART.CONFIG[type].cloneFor10.data.chartStack[measurementCode].push(originDatas[j]);
                    }
                    else if (isCheck2 === true) {
                        break;
                    }
                }
                return dataExist;
            };

            /**
             * 파라미터로 받은 데이타의 평균값
             * @param {object[]} datas 현재 사용되지 않은 수신 데이타
             * @description 파라미터로 받은 데이타의 평균값
             * @returns {number} 평균값
             */
            const _getBaseline = function(datas) {
                let tempValueArray = [];
                let dataLength = datas.length;
                if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                    for (let j = 0; j < dataLength; j++) {
                        tempValueArray.push(datas[j][WORKER_CHART.CHART_COLUMN.VALUE]);
                    }
                }
                else {
                    for (let j = 0; j < dataLength; j++) {
                        tempValueArray.push(datas[j].value);
                    }
                }

                return PROCESS.UTIL.Array.average(tempValueArray);
            };

            const _getDataMinMax = function(datas, column, useZeroIgnore = false, ignoreValue = null) {
                let min = Infinity;
                let max = -Infinity;

                for (let i = 0; i < datas.length; i++) {
                    let value = datas[i][column];

                    if (useZeroIgnore === true) {
                        if (value <= 0) continue;
                    } else if (ignoreValue !== null) {
                        if (ignoreValue.indexOf(value) !== -1) continue;
                    }

                    // 유효한 값만 최소/최대 갱신
                    if (value < min) min = value;
                    if (value > max) max = value;
                }

                // 데이터가 하나도 없을 경우 처리
                if (min === Infinity || max === -Infinity) {
                    return [undefined, undefined];
                }

                return [min, max];
            }


            const _getMedian = function(dataArray, key, excludedValues = []) {
                if (Array.isArray(dataArray) && dataArray.length > 0) {
                    const excludeSet = new Set(excludedValues);

                    // key의 값만 추출 + 제외값 필터링
                    const filteredValues = dataArray
                        .map(obj => obj[key])
                        .filter(val => !excludeSet.has(val) && typeof val === "number");

                    if (filteredValues.length > 0) {
                        const sorted = filteredValues.sort((a, b) => a - b);
                        const mid = Math.floor(sorted.length / 2);

                        return sorted.length % 2 !== 0
                            ? sorted[mid]
                            : (sorted[mid - 1] + sorted[mid]) / 2;
                    }
                }
                return 0;
            }

            /**
             * 파라미터로 받은 시간 다음의 데이타가 있는지 확인하는 함수
             * @param {number} checkSecond 현재까지 그린 데이타 중 마지막 데이타의 시간
             * @returns {boolean} true/false
             */
            const _checkChartDataExist = function(checkSecond) {
                let checkDataLength = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].length;
                if (checkDataLength > 0) {
                    for (let i = 0; i < checkDataLength; i++) {
                        let isCheck = checkSecond < WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][i][`seconds`];
                        if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                            isCheck = checkSecond < WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][i][WORKER_CHART.CHART_COLUMN.SECONDS];
                        }
                        if (isCheck === true) {
                            checkDataLength = null;
                            return true;
                        }
                    }
                }
                checkDataLength = null;
                return false;
            };

            /**
             * 현재 챠트 데이타 처리가 지연이 되고 있는지 확인
             * @param {number} checkSecond 현재까지 그린 데이타 중 마지막 데이타의 시간
             * @description 수신된 데이타의 마지막과 파라미터로 전달된 시간 차이가 크면(대략 수신주기보다 1.5배) 지연으로 판단
             * @returns {boolean} true/false
             */
            let _checkIntervalTime = function(checkSecond) {
                let checkDataLength = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode].length;
                if (checkDataLength > 0) {
                    let lastSecond = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][checkDataLength - 1][`seconds`];
                    if (type === "ECG" && WORKER_CHART.CHART_COLUMN.SECONDS !== "seconds") {
                        lastSecond = WORKER_CHART.CONFIG[type].data.receiveOrigin[measurementCode][checkDataLength - 1][WORKER_CHART.CHART_COLUMN.SECONDS];
                    }
                    if (lastSecond - checkSecond > WORKER_CHART.CONFIG[type].interval.socketReceiveTerm * 1.5) {
                        checkDataLength = null;
                        return true;
                    }
                    else {
                        checkDataLength = null;
                        return false;
                    }
                }
                checkDataLength = null;
                return false;
            };

            // if (action == "view") {
            //     viewSecond = WORKER_CHART.CONFIG[type].data.viewSecond;
            // }

            _runForList();
            if (MEASUREMENT_CODE_FOR_SAME_10 === measurementCode) {
                _runForView();
            }
            viewSecond = null;
            firstMinData = null;
            startMinData = null;
            chartDataExist = null;
            // paramsProceedTime = null;

        }
    })()
}


/**
 * worker 사용시 메인스레드에서 보낸 데이타를 수신하는 함수
 * @param {MessageEvent} e 메인스레드에서 보낸 정보
 * @returns {void}
 */
self.onmessage = function( e ) {

    // 챠트 그리는거 초기화(데이타 초기화/ interval 초기화)
    if (e.data.processType === "init") {
        if (WORKER_CHART.CONFIG.hasOwnProperty(e.data.type) === true) {
            PROCESS.DATA_INIT(e.data.measurementCode, true, e.data.type);
            MEASUREMENT_CODE_FOR_SAME_10 = null;
            //화면 전환시 파형이 안보이는 문제가 있어서 임의로 수정해봄 2023.09.12 Teo.Kang
            WORKER_CHART.CONFIG[e.data.type].interval.obj[e.data.measurementCode] = null;
        }
    }

    // 데이타 수신 처리
    else if (e.data.processType === "receive") {
        WORKER_CHART.CHART_COLUMN.SECONDS = "seconds";
        WORKER_CHART.CHART_COLUMN.VALUE = "value";
        WORKER_CHART.CHART_COLUMN.PACE_MAKER = "p";
        if (e.data.etc.params.columnInfo.IS_USE_SHORT === true) {
            WORKER_CHART.CHART_COLUMN.SECONDS = e.data.etc.params.columnInfo.SHORT.SECONDS;
            WORKER_CHART.CHART_COLUMN.VALUE = e.data.etc.params.columnInfo.SHORT.VALUE;
            WORKER_CHART.CHART_COLUMN.PACE_MAKER = e.data.etc.params.columnInfo.SHORT.PACE_MAKER;

            // if (e.data.type === "ECG") {
            //     WORKER_CHART.CONFIG[e.data.type].interval.perSocketReceiveTermDataCount = 768;
            // }
        }

        // 데이터 메인스레드에서 수신 후 init 처리
        WORKER_CHART.CONFIG[e.data.type].interval.term = e.data.etc.params.hasOwnProperty(`intervalTerm`) === true ? e.data.etc.params.intervalTerm : 50;
        WORKER_CHART.CONFIG[e.data.type].interval.processTerm = (WORKER_CHART.CONFIG[e.data.type].interval.term) / 1000;
        WORKER_CHART.CONFIG[e.data.type].interval.doubleProcessTerm = WORKER_CHART.CONFIG[e.data.type].interval.processTerm * 2.5;

        PROCESS.RECEIVE(e.data.type, e.data.streamPacket, e.data.etc);
    }

    // 측정의 scale 변경(mV)
    else if (e.data.processType === "change") {
        PROCESS.CHANGE(e.data.type, e.data.change.params);
    }

    // 10초 챠트 시작
    else if (e.data.processType === "startChartForFocus") {
        MEASUREMENT_CODE_FOR_SAME_10 = e.data.measurementCode;
        PROCESS.RECEIVE_COPY_FOR_SAME_10("ECG", MEASUREMENT_CODE_FOR_SAME_10, e.data.timeSecondsForEcg, e.data.voltForEcg);
        PROCESS.RECEIVE_COPY_FOR_SAME_10("SPO2_PPG", MEASUREMENT_CODE_FOR_SAME_10, e.data.timeSecondsForSpo2, e.data.voltForSpo2);
    }

    // 10초 챠트 종료
    else if (e.data.processType === "endChartForFocus") {
        PROCESS.DATA_INIT_FOR_SAME_10(MEASUREMENT_CODE_FOR_SAME_10, true);
        MEASUREMENT_CODE_FOR_SAME_10 = null;
    }
};