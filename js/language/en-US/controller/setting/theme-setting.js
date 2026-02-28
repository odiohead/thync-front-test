"use strict";
/**
 * @file 관리자설정 > 테마설정
 * @version 0.0.1
 * @description 관리자설정 > 테마설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 테마설정에서 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Theme`,
        'SORT': {
            'THYNC': `Basic`,
            'CUSTOM': `Custom`,
        },
        'DESCRIPTION': `Apply custom color/gradient color settings and add logo`,
        'CUSTOM': `Custom color`,
        'SET_COLOR': `set the main color`,
        'CUSTOM_GRADIENT': `Cutom gradient color`,
        'GRADIENT_TIP': `Combine slightly dark and very dark color from the main color setting`,
        'PREVIEW': `Preview`,
        'PREVIEW_MENU': {
            'ORGANIZATION': `Organization settings`,
            'ACCOUNT': `Account settings`,
            'WARD': `Ward settings`,
            'THEME': `Theme settings`,
        }
    },
    'BUTTON': {
        'RESET': `Reset`,
        'APPLY': `Apply`,
        'SET_COLOR': `Set color`,
        'SET_COLOR_LEFT': `Set color.1`,
        'SET_COLOR_RIGHT': `Set color.2`,
    },
    'MESSAGE': {
        'CHANGED_OK': `The theme has changed. System will restart soon.`,
        'CHANGED_FAIL': `Failed to change the theme settings.`
    }
}