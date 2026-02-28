"use strict";
/**
 * @file 중앙모니터링 대시보드 설정
 * @version 0.0.1
 * @description 중앙모니터링 대시보드 설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 중앙모니터링 대시보드 설정에서 한글을 정의한다.
 */
export const CONST = {
    'VIEW': {
        'SPARE_BEDS': `여유병상`,
        'MONITORED': `모니터링 중`,
    },
    'BUTTON': {
        'VITAL': `바이탈`,
        'REVIEW': `검토`,
        'RECORD': `이벤트`,
        'CLOSE': `닫기`,
    },
    'MESSAGE': {
        'NOT_SETTED': `아직 중앙모니터를 설정하지 않았습니다. 중앙모니터를 등록 후 사용하세요`,
        'NOT_EXIST_DATA': `모니터링하려는 병상이 등록되지 않았습니다!`,
        'CHANGE_REFRESH': `중앙모니터 설정이 변경되어 잠시 후 새로고침 됩니다!`,
    }
}