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
    RESPONSE: {
        CODE: {
            NONE: 0,
            COUNTERACT: 1,
            END: 2,
            STAND_BY: 5,
            NONE_DEVICE: 999
        },
        TITLE: {}
    },
    TYPE: {
        EMERGENCY: "ET",
        MONITORING: "BM"
    },
    RESPOND: {
        CODE: {
            NONE: 0,
            ING: 1,
            END: 2
        },
        LEVEL: {
            RED: 1,
            ORANGE: 2,
            YELLOW: 3
        }
    },
    SELECTOR: {
        MEASUREMENT: {
            NAME: {
                PARENT: [`.thync-measurement-monitor`, `.thync-measurement-monitor-for-header`, `.thync-measurement-monitor-for-focus`],
                CHILD: `.thync-measurement-info`,
                FOCUS: `.thync-measurement-monitor-for-focus`,
                MONITORING_VIEW_HEADER: `.thync-measurement-monitor-for-header`
            }
        }
    },
    BIO_SIGNAL: {
        DATA_TYPE: {
            TREND: 0,
            EVENT: 1
        },
        EVENT_TYPE: {
            MANUAL: 10,
            ARRHYTHMIA_MANUAL: 20
        }
    },
    'ECG': {
        'CHART': {
            'SCALE': {
                'SMALL': 5,
                'NORMAL': 10,
                'BIG': 20,
                'AUTO': 0
            }
        }
    }
}
CONST.RESPONSE.TITLE[CONST.RESPONSE.CODE.COUNTERACT] = ``;
CONST.RESPONSE.TITLE[CONST.RESPONSE.CODE.NONE] = `Monitoring`;
CONST.RESPONSE.TITLE[CONST.RESPONSE.CODE.STAND_BY] = `Stand By`;
CONST.RESPONSE.TITLE[CONST.RESPONSE.CODE.END] = `Monitoring`;
CONST.RESPONSE.TITLE[CONST.RESPONSE.CODE.NONE_DEVICE] = `의료기기 없음`;
CONST.RESPONSE.TITLE[`NONE_DEVICE_ENG`] = `Not Registerd`;