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
 * @description 관리자설정 > 게이트웨이에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `게이트웨이 정보`,
        'ORGANIZATION': `기관 구분`,
        'SELECT': `기관선택`,
        'Floor': `설치 장소(층)`,
        'Floor_PLACEHOLDER': `ex) 13병동 1301호 앞`,
        'LOCATION_X': `설치 장소(X)`,
        'X_COORDINATE': `X 좌표`,
        'LOCATION_Y': `설치 장소(Y)`,
        'Y_COORDINATE': `Y 좌표`,
        'DETAILS': `설명`,
        'GATEWAY_DETAILS': `게이트웨이 설명`,
        'LIST_TITLE': `게이트웨이 리스트`,
        'NUMBER': `순번`,
        'STATUS': `연결상태`,
        'CODE': `기관코드`,
        'UPDATE_DATE': `업데이트날짜`,
        'REMARK': `비고`,
        'FIRMWARE': `펌웨어 버전`,
    },
    'BUTTON': {
        'RESET': `리셋`,
        'DELETE': `삭제`,
        'EDIT': `수정`,
        'REGISTER': `등록`,
    },
    'MESSAGE': {
        'DELETE': `게이트웨이가 정상적으로 삭제되었습니다.`,
        'FAIL_DELETE': `게이트웨이 삭제에 실패하였습니다.`,
        'REGISTER': `게이트웨이가 정상적으로 등록되었습니다.`,
        'FAIL_REGISTER': `게이트웨이 등록에 실패하였습니다.`,
    }
}