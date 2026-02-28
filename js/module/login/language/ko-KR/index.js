"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'MESSAGE': {
        'PLACEHOLDER': {
            'ID': `아이디를 입력해 주세요`,
            'PASSWORD': `비밀번호를 입력해 주세요`,
        },
        'SAVE_ID': `아이디 기억`,
        'WELCOME': `{{name}} 환영합니니다.`,
        'PASSWORD_CHANGE_ALERT': `비밀번호를 변경한지 {{DAYS}}일이 지났습니다. 지금 비밀번호를 변경하시겠습니까?`,
        'AFTER_XX_DAYS': `{{DAYS}}일 뒤에`,
        'LOGIN_FAIL': {
            'NULL': "계정이 존재하지 않습니다. 아이디와 비밀번호를 정확하게 입력하세요!",
            'INCORRECT': "비밀번호가 정확하지 않습니다. 비밀번호를 정확하게 입력하세요!",
            'ORGANIZATION_LOCKED': "사용이 종료됐습니다. 관리자에게 문의하세요!",
            'ACCOUNT_LOCKED': "잘못된 비밀번호를 {{COUNT}}회 입력하여, 계정이 잠겼습니다. 관리자에게 문의하세요!",
            'NORMAL': `로그인에 실패했습니다. 아이디와 비밀번호를 정확하게 입력하세요!`,
            'ONLY_NOT_MANAGER': `시스템 관리자는 접속할 수 없습니다!`,
            'NOT_ALLOWED_IP': `허용되지 않은 IP 라 접속할 수 없습니다!`,
        }
    },
    'BUTTON': {
        'LOGIN': `로그인`,
    }
}
// 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
///////////////////////////////////////////////////////////////////////////////////////////////////////////
CONST.MESSAGE.WELCOME = `정상적으로 로그인되었습니다. 기본정보를 로딩중입니다. 잠시만 기다리세요.`
///////////////////////////////////////////////////////////////////////////////////////////////////////////