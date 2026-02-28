"use strict";
/**
 * @file 중앙모니터 설정
 * @version 0.0.1
 * @description 중앙모니터 설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 중앙모니터 설정에서 한글을 정의한다.
 */
export const CONST = {
    'ALIGNMENT': {
        'TITLE': `중앙모니터 설정`,
        'SELECT_WARD': `병동 선택`,
        'OPEN': `새창에서 중앙모니터 열기`,
        'ALIGNMENT': `중앙 모니터 정렬`,
        'ALL_SELECTED': `선택한 대상 모두`,
        'MONITOR_LAYOUT': `모니터 레이아웃`,
        'ITEMS': `인`,
        'DRAG_DROP': `목록에서 환자를 끌어다 놓으세요`,
        'DYNAMIC': `자동형`
    },
    'PATIENT': {
        'LIST': `환자 병실`,
        'WARD': `병동`,
        'ROOM': `병실`,
        'SEARCH': `환자 검색`,
        'SEARCH_PLACEHOLDER': `환자명 혹은 환자코드를 입력해 주세요`,
        'ITEMS': `명을`,
        'INCLUDING': `이미 모니터에 등록된 환자도 목록에 표시`,
    },
    'BUTTON': {
        'MONITOR': `중앙모니터`,
        'COMPLETE': `설정완료`,
        'CANCEL': `설정취소`,
        'ALL_SELECTED': `전체선택`,
        'REMOVE': `제거`,
        'ALL': `모두`,
        'VERTICAL': `세로정렬`,
        'HORIZONTAL': `가로정렬`,
        'ADD_MONITOR': `모니터 추가`,
        'DELETE': `네, 모니터를 제거합니다.`
    },
    'MESSAGE': {
        'WANT_DELETE': '현재 운용중인 모니터 입니다. {{MONITOR}}번 모니터를 제거하시겠습니까?<br>{{MONITOR}}번 모니터의 모든설정이 삭제됩니다.',
        'REMOVE_OK': `모니터가 제거 되었습니다.`,
        'REMOVE_FAIL': `모니터 삭제에 실패하였습니다.`,
        'ADD_PATIENT_DASHBORD_OK': `대시보드에 환자가 등록되었습니다.`,
        'ADD_PATIENT_DASHBORD_FAIL': `환자 등록에 실패하였습니다.`,
        'DELETE_PATIENT_DASHBORD_OK': `대시보드에 환자가 삭제되었습니다.`,
        'DELETE_PATIENT_DASHBORD_FAIL': `환자 삭제에 실패하였습니다.`,
        'IMPOSSIBLE_ADD_PATIENT': `화면에 등록된 환자가 선택한 대쉬보드 레이아웃의 크기보다 많습니다. <br>등록된 환자수를 삭제후 다시 선택해주세요.`,
        'ADD_MONITOR_OK': `모니터가 추가 되었습니다.`,
        'ADD_MONITOR_FAIL': `환자 등록에 실패하였습니다.`,
        'DELETE_PATIENT_FROM_DASHBOARD': `중앙모니터에서 병상을 삭제하시겠습니까?`,
        'ADD_PATIENT_MONITOR_OVER': `선택한 환자가 대시보드에 남은 칸보다 많습니다.`,
        'CHANGE_SETTING_OK': `설정이 변경되었습니다.`,
        'CHANGE_SETTING_FAIL': `설정 변경에 실패하였습니다.`,
    }
}