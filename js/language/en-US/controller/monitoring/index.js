"use strict";
/**
 * @file 모니터링 > index 에서 사용되는 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > index 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'ALL_ALARM': {
        'TITLE': `ALL alarms`,
        'FROM': `form`,
        'TO': `to`,
        'TOTAL': `Total`,
        'ITEMS': ` items`,
        'LOADING': `Loading data`,
    },
    'RECENT_ALARM': {
        'TITLE': `Recent alarm`,
        'VIEW_24': `Alarms within 24hours`,
    },
    'BUTTON': {
        'VIEW': `Search`,
        'CLOSE': `Close`,
    }
}