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
        'ADD': `해당 이벤트를 보고서에 포함 하시겠습니까?`,
        'ADD_OK': `정상적으로 보고서에 포함 됐습니다`,
        'DELETE_OK': `정상적으로 보고서에 제외 됐습니다`,
        'WANT_DELETE': `해당 이벤트를 삭제 하시겠습니까?`,
        'WAITING_SHORTLY': `잠시 후 확인 가능합니다.`
    },
    'WORD': {
        'SELECT_ALL': '전체 선택',
        'ALL_SELECTED_ALARM': `선택한 알람모두 `,
        'ADD_TO_REPORT': `보고서에 포함`,
        'ADDED_TO_REPORT': `보고서에서 제거`,
        'VIEW_ALL_RED_ALARMS': `모든 적색 알람 보기`,
        'VIEW_ALL_YELLOW_ALARMS': `모든 황색 알람 보기`,
        'VIEW_FALL_ACCIDENT_ALARMS': `낙상 알람 보기`,
        'OPEN_ECG_STRIP': `파형 펼치기`,
        'PRINT_ALARM': '알람 인쇄',
        'EDIT_ALARM': '알람 수정',

        'SEARCH_PERIOD': `조회기간`, // base 에 복사
        'TOTAL_PERIOD': `전체기간`, // base 에 복사
    },
    'BUTTON': {
        'ALARM_LIST': '알람목록',
        'DELETE_PRESENT_ALARM': '현재 알람 삭제',
        'EDIT_ALARM2': '알람 편집',
        'YES_ADD': 'Yes',
    }
}