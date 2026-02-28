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
    'WORD': {
        'ZOOM': {
            'IN': `Zoom in`,
            'OUT': `out`
        },
        'MOUSE_WHEEL': `Mouse wheel`,
        'MOVE_TO': `Move to`,
        'ARRHYTHMIA_TIMELINE': `Arrhythmia timeline`,
        'ARRHYTHMIA_CATEGORY': `Select type`,
        'SEARCH_PAST_RECORDINGS': `History`,
        'RECORDING_DATE': `Recording date`,
        'PRESENT': `Present`,
        'MOVE_TO_CLOSE_ALARM': `Move to close alarm`,
        'MOVE_STRIP': `Move Strip`,
        'MOVE_WITH': `<span style="font-size: 9px">Move with</span>`,
        'MOVE_MID_STRIP': `Move mid strip`,
    },
    'MESSAGE': {
        'CAN_NOT_USE_ON_AUTO': 'Not available to use during automatic review.',
        'FIRST': 'Start of the data',
        'LAST': 'End of the data',
        'CLICK_STOP': 'Press stop and then click the direction.',
        'SAME_ACTION': 'The same action is already in progress.'
    }
}