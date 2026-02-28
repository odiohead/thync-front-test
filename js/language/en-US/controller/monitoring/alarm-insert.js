"use strict";
/**
 * @file 모니터링 > 바이탈 > 수동입력조회
 * @version 0.0.1
 * @description 모니터링 > 바이탈 > 수동입력조회에서 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 수동입력조회에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'VIEW': {
        'SORT': `Select`,
        'SORT_METHOD': {
            'TEMPERATURE': `Input temperature`,
            'SPO2': `Input SpO2`,
            'BP': `Input BP`,
        },
        'SEARCH': {
            'SELECT_PERIOD': `Select period`,
            'FROM': `from`,
            'TO': `to`,
        },
        'PAGING_SORT_METHOD': `Number of display`,
        'LAST_TIME': `time`,
        'WRITER': `by`,
        'NO_DATA': `No data`,
        'PAGING_SORT_METHOD_10': `10`,
        'PAGING_SORT_METHOD_15': `15`,
        'PAGING_SORT_METHOD_20': `20`,
    },
    'BUTTON': {
        'VITAL': `Vital Monitor`,
        'SEARCH': `View`,
        'EDIT': `Edit`,
        'DELETE': `Delete`,
        'COMPLETED': `Complete`,
    },
    'MESSAGE': {
        'ASK_STOP' : `Do you want to stop editing?`,
        'NO' : `No`,
        'YES' : `Yes`,
        'ASK_DELETE' : `Do you want to delete?`,
        'YES_DELETE' : `Yes`,
        'INPUT_DATE_AGAIN' : `Please input the date again.`,
        'CANCEL' : `Cancel`,
    },
}