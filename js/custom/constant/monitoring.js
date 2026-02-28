"use strict";
/**
 * @file 모니터링, 대시보드 에서 사용되는 정보 정의
 * @version 0.0.1
 * @description 모니터링, 대시보드 에서 사용되는 정보 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    MENU: {
        NAME: {
            MONITORING: [`monitoring`],
            DASHBOARD: [`full-monitoring`],
            PATIENT: [`patient`],
            DEVICE: [`device`],
            DASHBOARD_SETTING: [`dashboard-setting`],
            ADMIN_SETTING: [`admin-setting`],
            DASHBOARD_ALARM: [`alarm-monitoring`],
            DASHBOARD_SIMPLE: [`simple-monitoring`],
        }
    },
    ACTION: {
        MONITORING: {
            LIST: [`index`],
            VIEW: [`vital`],
            REVIEW: [`review`]
        },
        DASHBOARD: {
            VIEW: [`select`]
        },
        DASHBOARD_SIMPLE: {
            VIEW: [`select`]
        },
        PATIENT: {
            LIST: [`index`],
            ADD: [`register`],
        }
    },
    INIT: function() {

    }
}
CONST.INIT();