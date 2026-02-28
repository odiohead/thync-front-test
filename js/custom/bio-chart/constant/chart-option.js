"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'DEFAULT': {
        'STROKE': {
            'CHART': `#74DF00`,
            'BACKGROUND_LINE': `#CCCCCC`,
            'UNIT_LINE': `#3D3D3D`
        },
        'STROKE_WIDTH': {
            'CHART': 1,
            'BACKGROUND_LINE': 0.5,
            'UNIT_LINE': 1
        },
        'OPACITY': {
            'CHART': 1,
            'BACKGROUND_LINE': 0.5,
            'UNIT_LINE': 1
        },
        'UNIT': {
            'FONT_SIZE': 9,
            'FONT_WEIGHT': 500,
            'FONT_FAMILY': `sans-serif`,
            'FONT_COLOR': `#3D3D3D`
        },
        'TERM': {
            'PER_BY_SECONDS_COUNT': 5,  // 초당 가로 개수
            'PER_BY_VOLT_COUNT': 2,  // 1mv 세로 개수
            'DETAIL_SECONDS': 10, // 상세보기 10초
            'MIDDLE_SECONDS': 60, // 미들스트립 기본 60초
            'LIST_SECONDS': 4, // 목록 4초
            'DETAIL_VOLT': 4, // 상세보기 4mv
            'LIST_VOLT': 4, // 목록 4mv
            'DEFAULT_VOLT': 4 // 기본 4mv
        }
    }
}