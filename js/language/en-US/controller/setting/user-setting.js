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
        'TITLE': `Account settings`,
        'ALL': `All selected items`,
        'SEARCH': `Search account`,
        'SEARCH_PLACEHOLDER': `ID는 영문자,숫자만 사용해주세요.(5자이상 15자이하)`,
        'NEW_TITLE': `Register`,
        'EDIT_TITLE': `Edit account`,
        'ID': `ID`,
        'ID_PLACEHOLDER': `Please input ID (5 digits or more)`,
        'ID_PLACEHOLDER2': `Please use only letters (starting with a letter), numbers, and periods (.) for the ID (5 to 15 characters)`,
        'NAME': `Account name`,
        'NAME_PLACEHOLDER': `Please enter account name`,
        'DEPARTMENT': `Department`,
        'DEPARTMENT_PLACEHOLDER': `Please enter department`,
        'EMAIL': `e-mail`,
        'EMAIL_PLACEHOLDER': `Please enter e-mail`,
        'EMAIL_CHECK': `Please enter a correct e-mail`,
        'WARD': `Ward`,
        'AUTHORIZATION': `Classification`,
        'AUTHORIZATION_SORT': {
            'PATIENT': `PATIENT`,
            'NURSE': `NURSE`,
            'DOCTOR': `DOCTOR`,
            'MANAGER': `MANAGER`,
            'ADMINISTRATOR': `ADMINISTRATOR`,
        },
        'RESET': 'Reset password',
        'RESET_PLACEHOLDER': 'Temporary password will be sent to registered e-mail',
        'PASSWORD_INPUT': `Please input password (8digits including letters and numbers)`,
        'PASSWORD_AGAIN': `Please enter password again`,
        'PASSWORD_NUMBER': `Password should be 8 digits or more`,
        'PASSWORD_ALPHABETS_NUMBER': `Password should be 8digits or more including alphabets and numbers`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `Password should br 8digits or more including alphabets and numbers.`,
        'PASSWORD_INCORRECT': `Incorrect password`,
        'REQUIRE': `Please input data`,
        'NO_DATA': `No data`,
    },
    'BUTTON': {
        'NEW': `Create new account`,
        'ALL': `Select all`,
        'DELETE': `Delete`,
        'EDIT': `Edit`,
        'ACCOUNT_DELETE': `Delete`,
        'RESET': `Reset password`,
        'CANCEL': `Cancel`,
        'COMPLETE': `Complete`,
    },
    'MESSAGE': {
        'DELETE_ACCOUNT': `Do you really want to delete the account?`,
        'NO': `No`,
        'YES_DELETE': `Yes`,
        'PASSWORD_NUMBER': `Password should be 8digits or more.`,
        'PASSWORD_ALPHABETS_OR_NUMBER': `Password should br 8digits or more including alphabets and numbers.`,
        'ACCOUNTS_DELETED': `n accounts has been deleted.`,
        'DELETION_ERROR': `Account deletion error`,
        'ACCOUNT_DELETION': `An error has been occurred during account deletion`,
        'ACCOUNT_DELETED': `The account has been deleted.`,
        'CHECK_ID': `Please check the ID.`,
        'CHECK_ACCOUNT_NAME': `Please check the account name.`,
        'CHECK_EMAIL': `Please check the e-mail.`,
        'ACCOUNT_ERROR': `Account error`,
        'INPUT_PASSWORD': `Please input password.`,
        'INPUT_PASSWORD_AGAIN': `Please input password again (8digits or more including alphabets and numbers)`,
        'INCORRECT_REPEAT_PASSWORD': `Incorrect password repeat.`,
        'ACCOUNT_EDITED': `Account has been edited`,
        'ACCOUNT_CREATED': `Account has been created`,
        'FAILED_ACCOUNT_EDIT': `Failed to edit the account information.`,
        'FAILED_ACCOUNT_CREAT': `Failed to create the account.`,
        'PASSWORD_ALPHABETS_NUMBER': `Password should be 8digits or more including alphabets and numbers.`,
        'FAILED_PASSWORD_EDIT': `Failed to edit password.`,
        'SUCCESS_PASSWORD_EDIT': `Password has been edited successfully.`,
    },
    'WARD': {
        'NICK_NAME': `Nickname`,
        'ID': `ID`,
        'EMAIL': `Email`,
        'ORGANIZATION': `Organization`,
        'PERMISSION': `Permission`,
        'MANAGEMENT': `Management`,
        'ETC': `Etc`
    },
    INIT: function(USER_CONST) {
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.PATIENT] = `Patient`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.NURSE] = `Nurse`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.DOCTOR] = `Doctor`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.MANAGER] = `Manager`;
        USER_CONST.LEVEL.STRING[USER_CONST.LEVEL.CODE.ADMIN] = `Administrator`;

        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            CONST.SETTING.PASSWORD_INPUT = `Please input password (at least 8 characters including letters, numbers, and special characters)`;
            CONST.SETTING.PASSWORD_ALPHABETS_NUMBER = `Password should be 8 characters or more including alphabets, numbers, and special characters.`;
            CONST.MESSAGE.INPUT_PASSWORD_AGAIN = `Please input password again (8 characters or more including alphabets, numbers, and special characters)`;
            CONST.MESSAGE.PASSWORD_ALPHABETS_NUMBER = `Password should be 8 characters or more including alphabets, numbers, and special characters.`;
        }
    }
}