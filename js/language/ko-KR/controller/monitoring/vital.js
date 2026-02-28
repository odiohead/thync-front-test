"use strict";
/**
 * @file 모니터링 > 바이탈 메뉴에서 사용되는 초기 정보
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 바이탈에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'WORD': {
        'RECORD_CURRENT_ECG': `현재 파형 기록`,
        'MANUAL_INPUT': `수동입력`,
        'TEMPERATURE': `체온`,
        'SPO2': `산소포화도`,
        'BP': `혈압`,
        'SYS': `SYS`,
        'DIA': `DIA`,
        'MAP': `MAP`,
    },
    'MANNUAL': {
        'SORT': `수동입력정보 선택`,
        'SORT_METHOD': {
            'TEMPERATURE': `체온 수동입력`,
            'SPO2': `산소포화도 수동입력`,
            'BP': `혈압 수동입력`,
        },
    },
    'BUTTON': {
        'MANNUAL': `수동 입력 정보 조회`,
        'RECORDING': `레코딩`,
        'ALARM_DEACTIVATION': `경보해제`,
        'ALARM_CONFIRMATION': `알람확인`,
    }
}