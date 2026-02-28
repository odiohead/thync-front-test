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
        'TITLE': `계정 설정`,
        'ALL': `선택계정 모두`,
        'SEARCH': `계정검색`,
        'SEARCH_PLACEHOLDER': `계정명 혹은 ID,소속을 입력해주세요`,
        'NEW_TITLE': `신규 계정 등록`,
        'EDIT_TITLE': `계정 수정`,
        'ID': `계정명(ID)`,
        'ID_PLACEHOLDER': `ID는 영문자,숫자만 사용해주세요.(5자이상 15자이하)`,
        'ID_PLACEHOLDER2': `ID는 영문자(시작),숫자,점(.)만 사용해주세요.(5자이상 15자이하)`,
        'NAME': `계정명(닉네임)`,
        'NAME_PLACEHOLDER': `닉네임을 입력해주세요.`,
        'DEPARTMENT': `소속/부서`,
        'DEPARTMENT_PLACEHOLDER': `부서 정보를 입력해주세요.`,
        'EMAIL': `이메일`,
        'EMAIL_PLACEHOLDER': `이메일 정보를 입력해주세요.`,
        'EMAIL_CHECK': `이메일 형식으로 적어주세요`,
        'WARD': `소속 병동 선택`,
        'AUTHORIZATION': `계정 권한`,
        'AUTHORIZATION_SORT': {
            'PATIENT': `환자`,
            'NURSE': `간호사`,
            'DOCTOR': `의사`,
            'MANAGER': `매니저`,
            'ADMINISTRATOR': `관리자`,
        },
        'RESET': '비밀번호 초기화',
        'RESET_PLACEHOLDER': '비밀번호 초기화 시 계정에 등록된 이메일로 임시비밀번호가 발송됩니다.',
        'PASSWORD_INPUT': `비밀번호를 입력해주세요.(알파벳,숫자 포함 8자이상)`,
        'PASSWORD_AGAIN': `비밀번호를 다시 한번 입력해주세요.`,
        'PASSWORD_NUMBER': `비밀번호는 최소 8자 이상이여야 합니다.`,
        'PASSWORD_ALPHABETS_NUMBER': `비밀번호는 영문, 숫자로 혼합된 8자 이상이여야 합니다.`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `비밀번호는 알파벳 + 숫자로 혼합된 8자 이상이여야 합니다.`,
        'PASSWORD_INCORRECT': `비밀번호가 일치하지 않습니다.`,
        'REQUIRE': `필수입력 항목 입니다.`,
        'NO_DATA': `조회된 데이터가 없습니다.`,
    },
    'BUTTON': {
        'NEW': `신규계정 생성`,
        'ALL': `전체선택`,
        'DELETE': `삭제`,
        'EDIT': `수정`,
        'ACCOUNT_DELETE': `계정삭제`,
        'RESET': `비밀번호 초기화`,
        'CANCEL': `취소`,
        'COMPLETE': `등록완료`,
    },
    'MESSAGE': {
        'DELETE_ACCOUNT': `계정을 정말 삭제하시겠습니까?`,
        'NO': `아니오`,
        'YES_DELETE': `네, 삭제합니다.`,
        'PASSWORD_NUMBER': `비밀번호는 최소 8자 이상이여야 합니다.`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `비밀번호는 알파벳 + 숫자로 혼합된 8자 이상이여야 합니다.`,
        'ACCOUNTS_DELETED': `개 계정이 삭제되었습니다.`,
        'DELETION_ERROR': `계정 삭제 오류`,
        'ACCOUNT_DELETION': `계정 삭제중 오류가 발생하였습니다.`,
        'ACCOUNT_DELETED': `계정이 삭제되었습니다.`,
        'CHECK_ID': `계정명(ID)을 확인해주세요.`,
        'CHECK_ACCOUNT_NAME': `계정명(닉네임)을 확인해주세요.`,
        'CHECK_EMAIL': `이메일을 확인해주세요.`,
        'ACCOUNT_ERROR': `계정 정보 입력 오류`,
        'INPUT_PASSWORD': `비밀번호를 입력해주세요.`,
        'INPUT_PASSWORD_AGAIN': `비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳)`,
        'INCORRECT_REPEAT_PASSWORD': `비밀번호 재입력 값이 다릅니다.`,
        'ACCOUNT_EDITED': `계정이 수정 되었습니다.`,
        'ACCOUNT_CREATED': `계정이 생성 되었습니다.`,
        'FAILED_ACCOUNT_EDIT': `계정 정보 수정에 실패하였습니다.`,
        'FAILED_ACCOUNT_CREAT': `계정 생성에 실패하였습니다.`,
        'PASSWORD_ALPHABETS_NUMBER': `비밀번호는 영문, 숫자로 혼합된 8자 이상이여야 합니다.`,
        'FAILED_PASSWORD_EDIT': `비밀번호 수정에 실패하였습니다.`,
        'SUCCESS_PASSWORD_EDIT': `비밀번호 수정에 성공하였습니다.`,
    },
    'WARD': {
        'NICK_NAME': `닉네임`,
        'ID': `아이디`,
        'EMAIL': `이메일`,
        'ORGANIZATION': `기관`,
        'PERMISSION': `권한`,
        'ETC': `비고`
    },
    INIT: function(USER_CONST) {
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.PATIENT] = `환자`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.NURSE] = `간호사`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.DOCTOR] = `의사`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.MANAGER] = `매니저`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.ADMIN] = `관리자`;

        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            CONST.SETTING.PASSWORD_INPUT = `비밀번호를 입력해주세요.(알파벳,숫자,특수문자 포함 8자이상)`;
            CONST.SETTING.PASSWORD_ALPHABETS_NUMBER = `비밀번호는 영문, 숫자, 특수문자로 혼합된 8자 이상이여야 합니다.`;
            CONST.MESSAGE.INPUT_PASSWORD_AGAIN = `비밀번호를 다시 입력해주세요.(최소 8자리 , 숫자+알파벳+특수문자)`;
            CONST.MESSAGE.PASSWORD_ALPHABETS_NUMBER = `비밀번호는 영문, 숫자, 특수문자로 혼합된 8자 이상이여야 합니다.`;
        }
    }
}