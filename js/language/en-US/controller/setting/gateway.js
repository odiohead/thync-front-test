"use strict";
/**
 * @file 관리자설정 > 게이트웨이
 * @version 0.0.1
 * @description 관리자설정 > 게이트웨이 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 게이트웨이에서 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Gateway information`,
        'ORGANIZATION': `Organization`,
        'SELECT': `Select organization`,
        'Floor': `Location (Floor)`,
        'Floor_PLACEHOLDER': `ex) Front, ward 13, room 13031`,
        'LOCATION_X': `Location (X)`,
        'X_COORDINATE': `X-coordinate`,
        'LOCATION_Y': `Location (Y)`,
        'Y_COORDINATE': `Y-coordiante`,
        'DETAILS': `Details`,
        'GATEWAY_DETAILS': `Gateway details`,
        'LIST_TITLE': `Gateway list`,
        'NUMBER': `No.`,
        'STATUS': `Status`,
        'CODE': `Organization code`,
        'UPDATE_DATE': `Update date`,
        'REMARK': `Remark`,
        'FIRMWARE': `Firmware version`,
    },
    'BUTTON': {
        'RESET': `Reset`,
        'DELETE': `Delete`,
        'EDIT': `Edit`,
        'REGISTER': `Register`,
    },
    'MESSAGE': {
        'DELETE': `Gateway has been deleted.`,
        'FAIL_DELETE': `Failed to delete the gateway.`,
        'REGISTER': `Gateway has been registered.`,
        'FAIL_REGISTER': `Failed to register th gateway.`,
    }
}