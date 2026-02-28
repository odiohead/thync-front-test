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
 * @description 관리자설정 > 대시보드에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `대시보드 LAYOUT 정보`,
        'SETTING': `대시보드 LAYOUT 설정`,
        'WARD_CLASSIFICATION': `병동 구분`,
        'SELECT_WARD': `병동선택`,
        'NAME': `레이아웃 이름`,
        'NAME_PLACEHOLDER': `레이아웃명을 입력해주세요`,
        'ORDER': `레이아웃 정렬 순서`,
        'ORDER_PLACEHOLDER': `정렬 순서를 입력해주세요`,
        'HORIZONTAL': `가로`,
        'HORIZONTAL_PLACEHOLDER': `가로 크기를 입력해주세요`,
        'VERTICAL': `세로`,
        'VERTICAL_PLACEHOLDER': `세로 크기를 입력해주세요`,
        'DIRECTION': `정렬 방법`,
        'DIRECTION_PLACEHOLDER': `정렬 방법을 입력해주세요`,
        'LIST_TITLE': `대시보드 LAYOUT 리스트`,
        'NUMBER': `순번`,
        'LAYOUT_CODE': `레이아웃 코드`,
        'WARD': `병동`,
        'SORTING': `정렬 순서`,
        'HORIZONTAL_SIZE': `가로 크기`,
        'VERTICAL_SIZE': `세로 크기`,
    },
    'BUTTON': {
        'DELETE': `삭제`,
        'EDIT': `수정`,
        'REGISTER': `등록`,
    },
    'MESSAGE': {
        'REGISTER': `레이아웃이 등록되었습니다.`,
        'FAIL': `레이아웃 등록이 실패하였습니다.`,
        'DELETE': `레이아웃이 정상적으로 삭제되었습니다.`,
        'FAIL_DELETE': `레이아웃이 삭제에 실패하였습니다.`,
        'EDIT': `레이아웃이 정상적으로 수정되었습니다.`,
        'FAIL_EDIT': `레이아웃이 수정에 실패하였습니다.`,
    }
}