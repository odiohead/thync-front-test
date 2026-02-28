"use strict";
/**
 * @file 계정설정
 * @version 0.0.1
 * @description 계정설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 개인 계정설정 처리하는 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `계정 설정`,
        'INFORMATION': `계정 정보`,
        'ID': `계정명(ID)`,
        'NAME': `계정명(닉네임)`,
        'NAME_PLACEHOLDER': `닉네임을 입력해주세요.`,
        'EMAIL': `이메일`,
        'EMAIL_PLACEHOLDER': `이메일 정보를 입력해주세요.`,
        'EMAIL_CHECK': `이메일 형식으로 적어주세요`,
        'WARD': `소속 병동`,
        'AUTHORIZATION': `계정 권한`,
        'AUTHORIZATION_SORT': {
            'PATIENT': `환자`,
            'NURSE': `간호사`,
            'DOCTOR': `의사`,
            'MANAGER': `매니저`,
            'ADMINISTRATOR': `관리자`,
        },
        'CURRENT': `현재 비밀번호`,
        'CURRENT_PLACEHOLDER': `현재 비밀번호를 입력해주세요.`,
        'NEW': `새로운 비밀번호`,
        'PASSWORD_INPUT': `비밀번호를 입력해주세요.(알파벳,숫자 포함 8자이상)`,
        'CONFIRM_NEW': `새로운 비밀번호 재입력`,
        'PASSWORD_AGAIN': `비밀번호를 다시 한번 입력해주세요.`,
        'PASSWORD_ALPHABETS_NUMBER': `비밀번호는 영문, 숫자로 혼합된 8자 이상이여야 합니다.`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `비밀번호는 알파벳 + 숫자로 혼합된 8자 이상이여야 합니다.`,
        'PASSWORD_INCORRECT': `비밀번호가 일치하지 않습니다.`,
    },
    'BUTTON': {
        'CANCEL': `취소`,
        'COMPLETE': `완료`,
    },
    'MESSAGE': {
        'INPUT_PASSWORD_AGAIN': `비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳)`,
        'INCORRECT_REPEAT_PASSWORD': `비밀번호 재입력 값이 다릅니다.`,
        'ACCOUNT_ERROR': `계정 정보 입력 오류`,
        'PASSWORD_EDIT': `비밀번호가 수정 되었습니다.`,
        'FAILED_PASSWORD_EDIT': `비밀번호 수정에 실패하였습니다.`,
        'ACCOUNT_EDITED': `계정이 수정 되었습니다.`,
        'FAILED_ACCOUNT_EDIT': `계정 정보 수정에 실패하였습니다.`,
        'PASSWORD_SAME_AS_CURRENT': `'현재 비밀번호'와 '새로운 비밀번호'가 일치합니다.<br>'새로운 비밀번호'를 변경해주세요.`,
        'PASSWORD_CONFIRM_MISMATCH': `'새로운 비밀번호'와 '새로운 비밀번호 재입력'이 다릅니다.`
    },
    'INIT': function() {
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            CONST.SETTING.PASSWORD_INPUT = `비밀번호를 입력해주세요.(알파벳,숫자,특수문자 포함 8자이상)`;
            CONST.MESSAGE.INPUT_PASSWORD_AGAIN = `비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳+특수문자)`;
        }
    }
}
CONST.INIT();