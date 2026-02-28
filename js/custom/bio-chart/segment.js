"use strict";

/**
 * @file ST segment 그래프 차트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author ella
 */

const {CONST: CHART_BASE_CONST} = await import(`/js/custom/bio-chart/constant/chart-base.js${ver_string}`);
const {CONST: ARRHYTHMIA_CONST} = await import(`/js/custom/constant/monitoring/arrhythmia.js${ver_string}`);
const {UTIL: BIO_CHART_SEGMENT_UTIL} = await import(`/js/custom/bio-chart/util/segment/chart.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} MEASUREMENT 현재 선택된 측정 정보(챠트 내에서 사용을 위해)
 * @property {object} UTIL 트렌드 챠트에서 사용되는 함수
 * @property {object} MOUSE 트렌드 챠트내에서의 사용되는 마우스 액션 관련 정의
 * @property {object} COMMON 트렌드 챠트 생성에 필요한 공통 정보 정의
 * @property {object} TREND 트렌드 챠트에서 사용되는 챠트별 정보 정의
 * @property {object} ARRHYTHMIA 부정맥 챠트에서 사용되는 챠트별 정보 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const UTIL = {
    'RUN': function(divName, eventDetail) {
        if(eventDetail.length>0){
            let newArray = eventDetail.filter(function(arr){
                return arr.leadInfo === divName.leadInfo
            })
            if(newArray[0] !== undefined) {
                const value= {
                    "heartRate": newArray[0].heartRate,
                    "stValue": newArray[0].value,
                    "iso": newArray[0].iso,
                    "jPoint": newArray[0].jPoint
                }
                BIO_CHART_SEGMENT_UTIL._RUN(newArray[0].stDataList, divName, value);
            }
        }
    }
}