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
    DESIGN: `
            <div style="width: 7%; color: var(--selected); display: flex; justify-content: center; align-items: center; background-color: #e0dede; height: 100%; border-right: 1px solid #abc; border-top-left-radius: 4px; border-bottom-left-radius: 4px;">
                <div style="height: 100%; display: flex; flex-direction: column; justify-content: center;">
                    <p id="contentsByStripDate{{pt}}" style="width: 100%; font-size: 11px;">{{parsingForDate}}</p>
                    <p id="contentsByStripDate{{pt}}" style="font-size: 13px;">{{parsingForTime}}</p>
                </div>
            </div>
            <div id="{{graphId}}" style="width: 93%; height: 100%; border: 1px solid white; color: white; border-top-right-radius: 4px; border-bottom-right-radius: 4px;" data-volt="4" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
    `
}