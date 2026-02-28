"use strict";
/**
 * @file 모니터링에서 사용될 테스트 경보 발생 정의
 * @version 0.0.1
 * @description 모니터링에서 사용될 테스트 경보 발생 정의 하는 파일
 * @author zaid
 */


/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const EXAMPLE = {
    'RUN': function(measurementCode, gateway = null) {
        const params = {
            type: `change-location`,
            measurementCode: measurementCode,
            gateway: {
                serialNumber: `기본장소`,
                etc: null,
            }
        };
        if (gateway !== null) {
            params.gateway = gateway;
        }
        Seers.Loader.moduleLoad(`fall-bed`, `index`, params);

    }
}