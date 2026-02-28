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
 * @property {object} MEASUREMENT 현재 선택된 측정 정보(챠트 내에서 사용을 위해)
 * @property {object} UTIL 트렌드 챠트에서 사용되는 함수
 * @property {object} MOUSE 트렌드 챠트내에서의 사용되는 마우스 액션 관련 정의
 * @property {object} COMMON 트렌드 챠트 생성에 필요한 공통 정보 정의
 * @property {object} TREND 트렌드 챠트에서 사용되는 챠트별 정보 정의
 * @property {object} ARRHYTHMIA 부정맥 챠트에서 사용되는 챠트별 정보 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    CHART_COMMON: {
        LINE: {
            'stroke-width': 2,
        },
        COLUMN: {
            x: `seconds`,
            y: `value`
        },
        MARGIN: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
        },
        COLOR: {
            LEGEND: {
                MONITORING: [`#024`, `#048`, `#bbb`, `#08f`] // 배경색(첫번째, 두번째), 글자색(세번째), 날짜구분선
            },
            HR: {
                range: `#5aaa01`,
                legend: `#74DF00`,
                line: `#74DF00`
            },
            RESP: {
                range: `#747400`,
                legend: `#ff0`,
                line: `#ff0`
            },
            SPO2: {
                range: `#016666`,
                legend: `#0ff`,
                line: `#0ff`
            },
            NBP: {
                range: `#680108`,
                legend: `#ff6c75`,
                line: `#ff6c75`
            },
            TEMP: {
                range: `#632863`,
                legend: `#f6f`,
                line: `#f6f`
            }
        },
        HEIGHT: {
            LEGEND: 23
        },
        BUBBLE: {
            IS_USE: true,
            SIZE: 1
        }
    },
    UNIT: {
        HOUR_FOR_SECOND: 3600 * 6, // 1칸의 간격(3600 * 12 기본), trend-init > DATA._VIEW_MODE 값과 같이 변경해야한다.
        DURATION_HOUR: {
            DEFAULT: 3, // 화면에 보여지는 간격의 개수
            MONITORING: {
                VITAL: 4
            }
        }
    },
    '_INIT': function() {
        CONST.UNIT.HOUR_FOR_SECOND = 3600 * Number(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.TREND.LEGEND_TERM);
    }
};
CONST._INIT();