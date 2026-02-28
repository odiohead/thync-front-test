"use strict";
export const CONST = {
    VERSION: `0.1.0`,
    DESIGN: {
        THEME: `default`,
        SELECTOR: {
            PARENT: {
                MONITORING: {
                    INDEX: `.hospital-info`,
                    VITAL: `.hr-cont .vital-wave`
                },
                DASHBOARD: {
                    INDEX: `.wave-cont`,
                    FOCUS: `.thync-measurement-info .left`
                }
            },
            MARGIN: {
                MONITORING: {
                    INDEX: {
                        TOP: 0,
                        BOTTOM: 0,
                        RIGHT: 0,
                        LEFT: 0
                    },
                    VITAL: {
                        TOP: 48,
                        BOTTOM: 0,
                        RIGHT: 1,
                        LEFT: 0
                    },
                },
                DASHBOARD: {
                    INDEX: {
                        TOP: 0,
                        BOTTOM: 0,
                        RIGHT: 0,
                        LEFT: 0
                    },
                    FOCUS: {
                        TOP: 49,
                        BOTTOM: 0,
                        RIGHT: 1,
                        LEFT: 0
                    },
                }
            }
        }
    },
    STATUS: {
        CODE: {
            USE: 1,
            UNUSED: 0
        }
    },

    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // 사이트별 모듈에서 상이하게 처리해야 할 부분은 init 에 추가를 하던가? 아니면 새로운 함수를 추가하여 활용한다.
    // 이 모듈은 socket에서 측정에 대한 이벤트 처리시 사용하는 모듈이다.
    // 측정 이벤트 처리시 꼭 필요한다.
    // INIT : config 값 변경시 사용
    // POST_PROCESS: 해당 모듈의 액션 처리 후 진행해야 할 부분이 있다면 추가
    // 예시 - init)
    // // 버전은 기본 버전 뒤에 .0부터 올린다.
    // CONST.VERSION = `${CONST.VERSION}.0`;
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    INIT: function() {
        // 아래 영역에 코드 작성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // 버전은 기본 버전 뒤에 .0부터 올린다.
        CONST.VERSION = `${CONST.VERSION}.0`;
        CONST.DESIGN.THEME = GBL.DESIGN.THEME;
        CONST.DESIGN.SELECTOR.PARENT.MONITORING.INDEX = `.hospital-info`;
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    UTIL: {

    },
    EVENT : {

    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
CONST.INIT();