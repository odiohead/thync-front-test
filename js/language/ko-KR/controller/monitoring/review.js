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
            'IN': `확대`,
            'OUT': `축소`
        },
        'MOUSE_WHEEL': `마우스 휠`,
        'MOVE_TO': `날짜 이동`,
        'ARRHYTHMIA_TIMELINE': `부정맥 타임라인`,
        'ARRHYTHMIA_CATEGORY': `부정맥 카테고리`,
        'SEARCH_PAST_RECORDINGS': `측정 이력 조회`,
        'RECORDING_DATE': `측정일`,
        'PRESENT': `현재`,
        'MOVE_TO_CLOSE_ALARM': `가까운 알람으로 이동`,
        'MOVE_STRIP': `Strip 이동`,
        'MOVE_WITH': `이동키`,
        'MOVE_MID_STRIP': `Mid Strip 이동`,
    },
    'MESSAGE': {
        'CAN_NOT_USE_ON_AUTO': '자동 이동중에는 사용할 수 없습니다.',
        'FIRST': '처음입니다',
        'LAST': '마지막입니다',
        'CLICK_STOP': '정지를 누른 후 다른 방향을 누르세요',
        'SAME_ACTION': '이미 같은 동작을 수행중입니다.'
    }
}