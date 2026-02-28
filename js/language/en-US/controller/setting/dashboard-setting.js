"use strict";
/**
 * @file 관리자설정 > 대시보드
 * @version 0.0.1
 * @description 관리자설정 > 대시보드 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 대시보드에서 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Dashboard layout`,
        'SETTING': `Dashboard layout settings`,
        'WARD_CLASSIFICATION': `Ward`,
        'SELECT_WARD': `Select ward`,
        'NAME': `Layout name`,
        'NAME_PLACEHOLDER': `Please input layout name`,
        'ORDER': `Layout order`,
        'ORDER_PLACEHOLDER': `Please input layout order`,
        'HORIZONTAL': `Horizontal`,
        'HORIZONTAL_PLACEHOLDER': `Horizontal display number`,
        'VERTICAL': `Vertical`,
        'VERTICAL_PLACEHOLDER': `Vertical display number`,
        'DIRECTION': `Layout direction`,
        'DIRECTION_PLACEHOLDER': `Please decide layout direction`,
        'LIST_TITLE': `Dashboard layout list`,
        'NUMBER': `No.`,
        'LAYOUT_CODE': `Layout code`,
        'WARD': `Ward`,
        'SORTING': `Sorting order`,
        'HORIZONTAL_SIZE': `Horizontal size`,
        'VERTICAL_SIZE': `Vertical size`,
    },
    'BUTTON': {
        'DELETE': `Delete`,
        'EDIT': `Edit`,
        'REGISTER': `Register`,
    },
    'MESSAGE': {
        'REGISTER': `layout has registered.`,
        'FAIL': `Failed to register layout`,
        'DELETE': `Layout has been deleted.`,
        'FAIL_DELETE': `Failed to delete the layout.`,
        'EDIT': `Layout has been edited.`,
        'FAIL_EDIT': `Failed to edit the layout.`,
    }
}