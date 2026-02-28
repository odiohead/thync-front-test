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
 * @description 관리자설정 > 계정설정에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `EMR`,
        'EMR': `EMR 정보 설정`,
        'INTERFACE': `중계 서버 IP`,
        'INTERVAL': `연동 주기(분)`,
        'APPLY': `등록된 환자도 적용`,
    },
    'BUTTON': {
        'COMPLETE': `완료`,
    },
    'MESSAGE': {
        'INTERVAL_PLACEHOLDER': `입력 없으면 기본값 1`,
        'WAIT': `처리중입니다. 잠시만 기다려주세요.`,
    }
}