"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'MESSAGE': {
        'NOT_PRINT': `출력할 부정맥이 없습니다. 기록실로 이동합니다.`,
    },
    'WORD': {
        'ALL_SELECTED_STRIP': '선택한 스트립 모두',
        'DELETE_FROM_REPORT': `보고서에서 제거`,
        'PRINT_REPORT': `보고서 인쇄`,
        'FORMAT': `유형선택`,
        'RECORDING': `측정중`,
    },
    'BUTTON': {
        'SAVE': `저장`,
        'PRINT': `출력`,
    }
}