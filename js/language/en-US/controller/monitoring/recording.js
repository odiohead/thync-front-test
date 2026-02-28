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
        'ADD': `Do you want to include this event to report?`,
        'ADD_OK': `Successfully added to report.`,
        'DELETE_OK': `Successfully removed from report.`,
        'WANT_DELETE': `Do you want to delete this event?`,
        'WAITING_SHORTLY': `Please wait a moment. Confirmation will be available shortly.`
    },
    'WORD': {
        'SELECT_ALL': 'Select all',
        'ALL_SELECTED_ALARM': `Selected items`,
        'ADD_TO_REPORT': `Add to report`,
        'ADDED_TO_REPORT': `Remove`,
        'VIEW_ALL_RED_ALARMS': `View all red alarms`,
        'VIEW_ALL_YELLOW_ALARMS': `View all yellow alarms`,
        'VIEW_FALL_ACCIDENT_ALARMS': `View fall accident`,
        'OPEN_ECG_STRIP': `Open ECG strip`,
        'PRINT_ALARM': 'Print alarm',
        'EDIT_ALARM': 'Edit alarm',

        'SEARCH_PERIOD': `Period`, // base 에 복사
        'TOTAL_PERIOD': `Total`, // base 에 복사
    },
    'BUTTON': {
        'ALARM_LIST': 'Alarm list',
        'DELETE_PRESENT_ALARM': 'Delete present alarm',
        'EDIT_ALARM2': 'Edit alarm',
        'YES_ADD': 'Yes',
    }
}