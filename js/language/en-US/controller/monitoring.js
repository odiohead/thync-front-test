"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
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
    'MESSAGE': {
        'LOADING_PATIENT_INFORMATION': `Loading member information...`,
        'CANNOT_VIEW_LATEST_ALARM': `Only designated nurse or doctor can check.`,
        'CANNOT_VIEW_THIS_MENU_LATEST_ALARM': `Recent alarm is not provided from this menu.`
    },
    'WORD': {
        'SORT': `Sort`,
        'SORT_METHOD': {
            'REAL_TIME': `by High risk`,
            'ROOM': `by Room`
        },
        'VIEW': `View Mode`,
    },
    'BUTTON': {
        'ALL_ALARMS': `All alarms`,
        'RECENT_ALARMS': `Recent alarms`,
        // 'RECENT_ALARMS': `<div style="display: flex; flex-direction: column;">Recent<span style="font-size: 10px; margin-left: 20px; margin-top: -5px;">alarms</span></div>`,
        'PAUSE': `Pause`,
        'ALARM_SETTINGS': `Settings`,
        // 'ALARM_SETTINGS': `<div style="display: flex; flex-direction: column;">Alarm<span style="font-size: 10px; margin-left: 25px; margin-top: -5px;">settings</span></div>`,
        // 'EDIT_PATIENT_INFORMATION': `<span style="font-size: 13px; margin-left: 2px;">Edit patient</span><span style="font-size: 7px; margin-left: 2px;">information</span>`,
        'EDIT_PATIENT_INFORMATION': `Patient info`,
        // 'EDIT_PATIENT_INFORMATION': `<div style="display: flex; flex-direction: column;">Edit patient<span style="font-size: 10px; margin-left: 50px; margin-top: -5px;">information</span></div>`,
    }
}