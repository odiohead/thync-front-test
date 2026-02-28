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
 * @description 관리자설정 > 테마설정에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `테마 설정`,
        'SORT': {
            'THYNC': `thynC 기본테마 사용`,
            'CUSTOM': `사용자 지정 테마 사용`,
        },
        'DESCRIPTION': `사용자 지정 색상 설정,사용자 지정 그라데이션 색상 설정,기관 로고를 테마에 적용할수 있습니다.`,
        'CUSTOM': `사용자 지정 색상`,
        'SET_COLOR': `기관 고유의 색상을 지정해주세요.`,
        'CUSTOM_GRADIENT': `사용자 그라데이션 색상`,
        'GRADIENT_TIP': `기관 고유의 색상 계열에서 살짝 어두운색과 많이 어두운색으로 조합하는 것을 권장합니다.`,
        'PREVIEW': `미리보기`,
        'PREVIEW_MENU': {
            'ORGANIZATION': `기관 정보`,
            'ACCOUNT': `계정설정`,
            'WARD': `병동설정`,
            'THEME': `테마설정`,
        }
    },
    'BUTTON': {
        'RESET': `초기화`,
        'APPLY': `적용`,
        'SET_COLOR': `색상지정`,
        'SET_COLOR_LEFT': `색상지정.1`,
        'SET_COLOR_RIGHT': `색상지정.2`,
    },
    'MESSAGE': {
        'CHANGED_OK': `테마 설정이 변경되었습니다. 잠시후 재시작 됩니다.`,
        'CHANGED_FAIL': `테마 설정 변경에 실패하였습니다.`
    }
}