"use strict";
/**
 * @file 관리자설정 > 기관정보
 * @version 0.0.1
 * @description 관리자설정 > 기관정보 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 기관정보에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `기관 정보`,
        'ORGANIZATION': `기관 정보 설정`,
        'NAME': `기관 명칭`,
        'ORGANIZATION_PLACEHOLDER': `기관이름을 입력해주세요`,
        'DETAIL': `세부 정보`,
        'DETAIL_PLACEHOLDER': `세부정보를 입력해주세요`,
        'HIS': `HIS 연동`,
        'HIS_SORT': {
            'OK': `HIS 연동기관`,
            'NO': `HIS 연동하지 않음`,
        },
        'DEVICE': `장치관리 구분`,
        'DEVICE_SORT': {
            'SEERS': `SEERS 관리`,
            'HOSPITAL': `병원 관리`,
        },
        'SYSTEM_TITLE': `시스템 담당자 설정`,
        'SYSTEM_NAME': `시스템 담당자`,
        'SYSTEM_PLACEHOLDER': `시스템 담당자의 E-Mail 주소를 입력해주세요.`,
        'LOGO_TITLE': `기관로고 등록`,
        'LOGO_NAME': `로고 등록`,
        'LOGO_INFO': `가로:세로(10:2.5 비율, 최소 280X70), (SVG 또는 PNG), 최대 1mb`,
        'FILE_PLACEHOLDER': `파일을 선택해주세요`,
        'PREVIEW': `미리보기`,
    },
    'BUTTON': {
        'COMPLETE': `완료`,
        'FIND': `파일찾기`,
        'UPLOAD': `업로드`,
    },
    'MESSAGE': {
        'LOGO_CHANGE': `로고 이미지가 변경되었습니다. 잠시후 재시작 됩니다.`,
        'FAILED_LOGO': `로고 이미지 변경에 실패하였습니다.`,
        'EDITION_ERROR': `기관정보 수정 오류`,
        'ERROR': `기관정보 수정중 오류가 발생하였습니다.`,
        'EDITION_COMPLETED': `기관정보 수정 완료`,
        'COMPLETED': `기관정보 수정이 완료되었습니다. 잠시후 웹 사이트가 새로고침 됩니다.`,
        'SYSTEM_ERROR': `시스템 오류`,
    },
}