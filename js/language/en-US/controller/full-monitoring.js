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
 * @description 중앙모니터링 대시보드 설정에서 영어를 정의한다.
 */
export const CONST = {
    'VIEW': {
        'SPARE_BEDS': `Spare beds`,
        'MONITORED': `monitored`,
    },
    'BUTTON': {
        'VITAL': `Vital`,
        'REVIEW': `Review`,
        'RECORD': `Event`,
        'CLOSE': `Close`,
    },
    'MESSAGE': {
        'NOT_SETTED': `The central monitor is not yet setted. Please register the central monitor and try again.`,
        'NOT_EXIST_DATA': `This dashboard has no data! `,
        'CHANGE_REFRESH': `The central monitor settings have been changed and the page will refresh shortly!`,
    }
}