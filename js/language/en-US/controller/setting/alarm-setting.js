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
 * @description 관리자설정 > 알람설정에서 처리하는 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Alarm`,
        'SORT': `Select ward`,
        'SORT_METHOD': {
            'HR': `HR`,
            'RESP': `RESP`,
            'SPO2': `SpO2`,
            'TEMP': `TEMP`,
            'BP': `BP`,
            'ARRHYTHMIA': `Arrhythmia`,
            'ST': `ST`,
        },
        'RELEASE_TIME': `Pause alarm duration`,
        'RELEASE_MONITORING': `Apply now`,
        'MIN': `min.`,
        'TOGGLE_SETTING': {
            'HR': `HR alarm on`,
            'RESP': `RESP alarm on`,
            'SPO2': `SpO2 alarm on`,
            'TEMP': `Temp alarm on`,
            'BP': `BP alarm on`,
            'RED': `Red alarm settings`,
            'YELLOW': `Yellow alarm settings`,
            'ST': `ST alarm on`,
        },
        'TOGGLE': {
            'OFF': `OFF`,
            'ON': `ON`,
        },
        'MEASURE': `Measure`,
    },
    'BUTTON': {
        'CANCEL': `Cancel`,
        'COMPLETE': `Complete`,
    },
    'MESSAGE': {
        'CHANGE_RESET': `The changed value will be reset to the value set by the administrator.`,
        'PAGE_MOVE': `Do you want to leave the page without saving?<br>All changes will be canceled.`,
        'MOVE': `Yes`,
        'NO': `No`,
        'SETTING_COMPLETED': `Settings change has been completed.`,
        'SETTING_FAILED': `Failed to change settings.`,
        'MAX_VALUE_100': `Values cannot exceed 100.`,
    },
}