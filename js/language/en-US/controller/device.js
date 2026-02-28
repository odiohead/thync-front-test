"use strict";
/**
 * @file 웨어러블장치관리
 * @version 0.0.1
 * @description 웨어러블장치관리 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 수동입력조회에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'HEADER': {
        'TITLE': `Medical device management`,
        'SORT': `Type`,
        'SEARCH': `Search`,
        'SEARCH_PLACEHOLDER': `Search by serial no.`
    },
    'LIST':{
        'SORT': {
            'ECG': `ECG sensor`,
            'TEMPERATURE': `Temperature sensor`,
            'PULSE': `Pulse oximeter`,
            'BLOOD_PRESSURE': `Blood pressure`,
            'RING_BLOOD_PRESSURE': `Ring blood pressure`,
            'CHARM_BLOOD_PRESSURE': `Charm blood pressure`
        },
        'COUNT': {
            'TOTAl': `Total`,
            'USE': `Using`,
            'WAITING': `Waiting`,
        },
        'ROOM': `Room`,
        'USING_TIME': `Total using time`,
        'HISTORY': {
            'TITLE': 'View History',
            'TOTAL': `Total using time`,
            'START': `Start time`,
            'END': `End time`,
            'USING': `Using time`,
            'PATIENT': `Patient`,
            'ORGANIZATION': `Location`,
            'WARD': `ward`,
            'BED': `Bed`,
            'RESET': `Reset using time`,
        },
        'NO_DATA': `No data`,
    },
    'BUTTON': {
        'HISTORY': `View history`,
        'CLOSE': `Close`,
    },
    'WORD': {
        'MEASUREMENT_INTERVAL': `Interval`
    }
}