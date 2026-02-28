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
 * @description 개인 계정설정 처리하는 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Account settings`,
        'INFORMATION': `Account information`,
        'ID': `ID`,
        'NAME': `Account name`,
        'NAME_PLACEHOLDER': `Please enter account name`,
        'EMAIL': `e-mail`,
        'EMAIL_PLACEHOLDER': `Please enter e-mail`,
        'EMAIL_CHECK': `Please enter a correct e-mail`,
        'CURRENT': `Current password`,
        'CURRENT_PLACEHOLDER': `Plaese enter current password`,
        'WARD': `Ward`,
        'AUTHORIZATION': `Authorization`,
        'AUTHORIZATION_SORT': {
            'PATIENT': `PATIENT`,
            'NURSE': `NURSE`,
            'DOCTOR': `DOCTOR`,
            'MANAGER': `MANAGER`,
            'ADMINISTRATOR': `ADMINISTRATOR`,
        },
        'NEW': `New password`,
        'PASSWORD_INPUT': `Please input password (8digits including alphabet and numbers)`,
        'CONFIRM_NEW': `Confirm new password`,
        'PASSWORD_AGAIN': `Please enter password again`,
        'PASSWORD_ALPHABETS_NUMBER': `Password should be 8digits or more including alphabets and numbers`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `Password should br 8digits or more including alphabets and numbers`,
        'PASSWORD_INCORRECT': `Incorrect password`,
    },
    'BUTTON': {
        'CANCEL': `Cancel`,
        'COMPLETE': `Complete`,
    },
    'MESSAGE': {
        'INPUT_PASSWORD_AGAIN': `Please input password again (8digits or more including alphabets and numbers)`,
        'INCORRECT_REPEAT_PASSWORD': `Incorrect password repeat.`,
        'ACCOUNT_ERROR': `Account error`,
        'PASSWORD_EDIT': `Password has been edited.`,
        'FAILED_PASSWORD_EDIT': `Failed to edit password.`,
        'ACCOUNT_EDITED': `Account has been edited.`,
        'FAILED_ACCOUNT_EDIT': `Failed to edit the account information.`,
        'PASSWORD_SAME_AS_CURRENT': `The new password cannot be the same as the current password.<br>Please choose a different password.`,
        'PASSWORD_CONFIRM_MISMATCH': `The new password and the confirmation password do not match.`
    },
    'INIT': function() {
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            CONST.SETTING.PASSWORD_INPUT = `Please input password (8digits including alphabets, numbers, and special characters)`;
            CONST.MESSAGE.INPUT_PASSWORD_AGAIN = `Please input password again (8–20 characters, including alphabets, numbers, and special characters).`;
        }
    },
}