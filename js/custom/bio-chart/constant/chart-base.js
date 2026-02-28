"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'CONFIG': {
        'ECG': {
            /**
             * @type {string}
             * @description 스트림에서 심전도 데이타 키 명
             */
            'receiveVariable': "ecgDataList",
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            'chartObject': {},
            'chartObjectForFocus': {},
            'sensitivity': {
                /**
                 * @type {object}
                 * @description 심전도 표준 범위(최초값 설정시 사용)
                 */
                'default': {
                    'min': -1,
                    'max': +3
                }
            }
        },
        'SPO2_PPG': {
            /**
             * @type {string}
             * @description 스트림에서 심전도 데이타 키 명
             */
            'receiveVariable': "ppgDataList",
            /**
             * @type {object}
             * @description 측정별 d3 객체
             */
            'chartObject': {},
            'chartObjectForFocus': {},
            'sensitivity': {
                /**
                 * @type {object}
                 * @description 심전도 표준 범위(최초값 설정시 사용)
                 */
                'default': {
                    'min': -1,
                    'max': +3
                }
            }
        }
    },
    /**
     * @type {object}
     * @description 심전도에서 (seconds, value, 페이스메이커) 에 해당하는 칼럼명 정의
     */
    'USE_COLUMN': {
        /**
         * @type {boolean}
         * @description 심전도 단축명 사용 여부
         */
        'IS_USE_SHORT': true,
        /**
         * @type {object}
         * @description 심전도 일반 칼럼명
         */
        'NORMAL': {
            'SECONDS': "seconds",
            'VALUE': "value",
            'PACE_MAKER': "p"
        },
        /**
         * @type {object}
         * @description 심전도 단축 칼럼명
         */
        'SHORT': {
            'SECONDS': "s",
            'VALUE': "v",
            'PACE_MAKER': "p"
        },
        /**
         * @type {string}
         * @description 심전도 최종 시간 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        'SECONDS': "seconds",
        /**
         * @type {string}
         * @description 심전도 최종 값 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        'VALUE': "value",
        /**
         * @type {string}
         * @description 심전도 최종 페이스메이커 칼럼명(서버 체크시 사용여부 확인하여, 최종 사용할 값을 저장한다)
         */
        'PACE_MAKER': "p"
    },
    /**
     * @type {boolean}
     * @description 페이스메이커 표시 유무
     */
    'USE_PACEMAKER_LINE': true,
    'BASELINE_ZERO': 0,
    'OFFSET': {
        '5': {
            'MIN': 3,
            'MAX': 5
        },
        '10': {
            'MIN': 1.5,
            'MAX': 2.5
        },
        '20': {
            'MIN': 0.75,
            'MAX': 1.25
        }
    }
}
if (CONST.USE_COLUMN.IS_USE_SHORT === true) {
    CONST.USE_COLUMN.VALUE = CONST.USE_COLUMN.SHORT.VALUE;
    CONST.USE_COLUMN.SECONDS = CONST.USE_COLUMN.SHORT.SECONDS;
    CONST.USE_COLUMN.PACE_MAKER = CONST.USE_COLUMN.SHORT.PACE_MAKER;
}