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
        'LOADING_PATIENT_INFORMATION': `환자 정보 로딩중...`,
        'CANNOT_VIEW_LATEST_ALARM': `병동이 지정된 간호사 또는 의사만 확인 가능합니다.`,
        'CANNOT_VIEW_THIS_MENU_LATEST_ALARM': `해당 메뉴에서는 최근 알람 기능을 제공하지 않습니다.`
    },
    'WORD': {
        'SORT': `환자 정렬방식`,
        'SORT_METHOD': {
            'REAL_TIME': `실시간 위험도 순서로 정렬`,
            'ROOM': `병실별로 정렬`
        },
        'VIEW': `환자 보기방식`,
    },
    'BUTTON': {
        'ALL_ALARMS': `전체 알람`,
        'RECENT_ALARMS': `최근 알람`,
        'PAUSE': `일시정지`,
        'ALARM_SETTINGS': `알람설정`,
        'EDIT_PATIENT_INFORMATION': `환자정보 수정`
    }
}