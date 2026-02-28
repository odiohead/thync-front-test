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
            'ID': `Please enter the ID`,
            'PASSWORD': `Please enter the Password`,
        },
        'SAVE_ID': `Remember ID`,
        'WELCOME': `Hi {{name}}.`,
        'PASSWORD_CHANGE_ALERT': `It has been {{DAYS}} days since your last password change.<br>Would you like to change your password now?`,
        'AFTER_XX_DAYS': `after {{DAYS}} days`,
        'LOGIN_FAIL': {
            'NULL': "The account does not exist. Please enter your ID and password correctly!",
            'INCORRECT': "The password is incorrect. Please enter your password correctly!",
            'ORGANIZATION_LOCKED': "Your access has been terminated. Please contact the administrator!",
            'ACCOUNT_LOCKED': "Your account has been locked after {{COUNT}} incorrect password attempts. Please contact the administrator.",
            'NORMAL': `Login failed. Please enter your ID and password correctly!`,
            'ONLY_NOT_MANAGER': `System administrator access is not allowed!`,
            'NOT_ALLOWED_IP': `Access is denied because the IP address is not allowed!`,
        }
    },
    'BUTTON': {
        'LOGIN': `Log in`,
    }
}
// 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
///////////////////////////////////////////////////////////////////////////////////////////////////////////
CONST.MESSAGE.WELCOME = `Log in succeeded. Please wait while loading the data.`
///////////////////////////////////////////////////////////////////////////////////////////////////////////