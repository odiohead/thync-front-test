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
    'INFO': {
        '_S': {
            10: `25.0 mm/s`,
            20: `12.5 mm/s`,
            40: `6.25 mm/s`,
        },
        '_MV': {
            5: `5 mm/mv`,
            10: `10 mm/mv`,
            20: `20 mm/mv`,
        }
    },
    'BACKGROUND': {
        'CHART': {
            'CLASS': {
                'WIDTH': {
                    'MAIN': `background-width-main`,
                    'SUB': `background-width-sub`
                },
                'HEIGHT': {
                    'MAIN': `background-height-main`,
                    'SUB': `background-height-sub`
                }
            }
        }
    },
    'DESIGN': `
            <div style="text-align: left; height:100%; width: 100%;" id="{{graphId}}" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REVIEW.10.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REVIEW.10.volt}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
    `
}