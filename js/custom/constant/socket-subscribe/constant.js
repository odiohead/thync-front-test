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
    EVENT_TYPE: {
        CODE: {
            MEASUREMENT: 10,
            WARD: 20,
            MEASUREMENT_ALARM: 30,
            PAUSE_ALARM: 50,
            NOTICE_ALARM: 60,
            DEVICE_ALARM: 80,
            FALL_RESPONSE: 101,
            CENTRAL_MONITOR: {
                LAYOUT: {
                    ADD: 200,
                    UPDATE: 201,
                    DELETE: 202
                },
                BED: {
                    ADD: 203,
                    UPDATE: 203,
                    DELETE: 204
                }
            }
        },
        OBJ_NAME: {}
    },
    CONNECT: {
        KEY: {
            STREAM: {
                MAIN: `STREAM-SERVER`,
            },
            SUBSCRIBE: {
                MEASUREMENT_EVENT: `MEASUREMENT-EVENT`,
                MEASUREMENT_BIO_SIGNAL: `MEASUREMENT-BIO-SIGNAL::`,
            }
        },
        URL: {
            SUBSCRIBE: {
                MEASUREMENT_BIO_SIGNAL: {
                    SIMPLE: `/topic/public/allLeads/bioSignalSimpleData/`,
                    DEFAULT: `/topic/public/allLeads/bioSignalData/`
                },
            }
        },
        TYPE: {
            CODE: {
                WEB: 2,
                EVENT: 1
            }
        },
        API_ROUTE: `GWS-1`
    }
}