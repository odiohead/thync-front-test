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
 * @description 관리자설정 > 기관정보에서 처리하는 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Organization`,
        'ORGANIZATION': `Organization settings`,
        'NAME': `Organization name`,
        'ORGANIZATION_PLACEHOLDER': `Please enter organization name`,
        'DETAIL': `Memo`,
        'DETAIL_PLACEHOLDER': `Please enter detailed information`,
        'HIS': `HIS integration`,
        'HIS_SORT': {
            'OK': `Yes`,
            'NO': `No`,
        },
        'DEVICE': `Device management`,
        'DEVICE_SORT': {
            'SEERS': `by Seers`,
            'HOSPITAL': `by Hospital`,
        },
        'SYSTEM_TITLE': `System administrator`,
        'SYSTEM_NAME': `System administrator`,
        'SYSTEM_PLACEHOLDER': `System administrator e-mail`,
        'LOGO_TITLE': `Logo`,
        'LOGO_NAME': `Register Logo`,
        'LOGO_INFO': `Aspect ratio (10:2.5, minimum 280x70), (SVG or PNG), maximum 1mb`,
        'FILE_PLACEHOLDER': `Please select file`,
        'PREVIEW': `Preview`,
    },
    'BUTTON': {
        'COMPLETE': `Complete`,
        'FIND': `Search`,
        'UPLOAD': `Upload`,
    },
    'MESSAGE': {
        'LOGO_CHANGE': `Logo has changed. The system will restart soon.`,
        'FAILED_LOGO': `Failed to change the logo.`,
        'EDITION_ERROR': `Edition error`,
        'ERROR': `An error has ben occurred during editing.`,
        'EDITION_COMPLETED': `Edition completed`,
        'COMPLETED': `Edition has been completed. The website will be reloaded soon.`,
        'SYSTEM_ERROR': `System error`,
    },
}