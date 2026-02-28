"use strict";
/**
 * @file 관리자설정 > 알람설정
 * @version 0.0.1
 * @description 관리자설정 > 알람설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 알람설정에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `알람설정`,
        'SORT': `병동 선택`,
        'SORT_METHOD': {
            'HR': `HR`,
            'RESP': `RESP`,
            'SPO2': `SpO2`,
            'TEMP': `TEMP`,
            'BP': `BP`,
            'ARRHYTHMIA': `부정맥`,
            'ST': `ST`,
        },
        'RELEASE_TIME': `경보해제 시간설정`,
        'RELEASE_MONITORING': `경보해제 시간 현재 모니터링에 적용`,
        'MIN': `분`,
        'TOGGLE_SETTING': {
            'HR': `HR 알람 켜기`,
            'RESP': `RESP 알람 켜기`,
            'SPO2': `SpO2 알람 켜기`,
            'TEMP': `Temp 알람 켜기`,
            'BP': `BP 알람 켜기`,
            'RED': `적색 부정맥 알람`,
            'YELLOW': `황색 부정맥 알람`,
            'ST': `ST 알람 켜기`,
        },
        'TOGGLE': {
            'OFF': `끄기`,
            'ON': `켜기`,
        },
        'MEASURE': `단위`,
    },
    'BUTTON': {
        'CANCEL': `취소`,
        'COMPLETE': `설정완료`,
    },
    'MESSAGE': {
        'CHANGE_RESET': `변경한 값이 관리자에서 설정된 값으로 초기화됩니다.`,
        'PAGE_MOVE': `변경된 내용을 저장하지 않고 페이지를 이동 하시겠습니까?<br>설정변경된 사항이 모두 취소됩니다.`,
        'MOVE': `네, 변경사항을 저장하지 않고 페이지를 이동합니다.`,
        'NO': `아니오`,
        'SETTING_COMPLETED': `설정변경이 완료 되었습니다.`,
        'SETTING_FAILED': `설정변경을 실패하였습니다.`,
        'MAX_VALUE_100': `100을 초과해서 입력할 수 없습니다.`,
    },
}