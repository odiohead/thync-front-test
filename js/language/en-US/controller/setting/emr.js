"use strict";
/**
 * @file 관리자설정 > 계정설정
 * @version 0.0.1
 * @description 관리자설정 > 계정설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 계정설정에서 처리하는 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `EMR`,
        'EMR': `EMR settings`,
        'INTERFACE': `Interface server ip`,
        'INTERVAL': `Interval(Min)`,
        'APPLY': `Apply to existing patients`,
    },
    'BUTTON': {
        'COMPLETE': `Complete`,
    },
    'MESSAGE': {
        'INTERVAL_PLACEHOLDER': `Default to 1 when no input`,
        'WAIT': `Please wait while processing.`,
    }
}