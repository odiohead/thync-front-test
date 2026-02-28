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
    'TYPE': {
        'CODE': {
            'ECG': 1,
            'TEMPERATURE': 2,
            'SPO2': 3,
            'HEARTRATE': 4,
            'BLOOD_PRESSURE': 6,
            'TAG': 8,
            'DEVICE_STATUS': 9
        },
        'STR': {
            'ECG': "ECG",
            'TEMPERATURE': "TEMPERATURE",
            'TEMP': "TEMP",
            'TAG': "TAG",
            'SPO2': "SPO2",
            'SPO2_PPG': "SPO2_PPG"
        },
        'PREFIX_ADDRESS': {
            'ECG': "08:D5:C0:5",
            'TEMPERATURE': "08:D5:C0:6",
            'SPO2': "08:D5:C0:4", // 00:1C:05:FF:3A:CC, 08:D5:C0:00:74:A9
            'TAG': "08:D5:C0:1"
        },
        'TITLE': {}
    },
}