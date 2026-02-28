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
        'TITLE': `전체 알람`,
        'FROM': `부터`,
        'TO': `까지`,
        'TOTAL': `총`,
        'ITEMS': `건`,
        'LOADING': `데이터 조회 중입니다.`,
    },
    'RECENT_ALARM': {
        'TITLE': `최근 알람`,
        'VIEW_24': `24시간 이내의 알람이 표시됩니다.`,
    },
    'BUTTON': {
        'VIEW': `조회`,
        'CLOSE': `확인`,
    }
}