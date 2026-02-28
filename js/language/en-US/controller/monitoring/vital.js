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
 * @description 모니터링 > 바이탈에서 처리하는 영어를 정의한다.
 */
export const CONST = {
    'WORD': {
        'RECORD_CURRENT_ECG': `Record ECG`,
        'MANUAL_INPUT': `Manual Input`,
        'TEMPERATURE': `Temperature`,
        'SPO2': `SpO2`,
        'BP': `BP`,
        'SYS': `SYS`,
        'DIA': `DIA`,
        'MAP': `MAP`,
    },
    'MANNUAL': {
        'SORT_METHOD': {
            'TEMPERATURE': `Temperature`,
            'SPO2': `SpO2`,
            'BP': `BP`,
        },
    },
    'BUTTON': {
        'MANNUAL': `Manual data history`,
        'RECORDING': `Recording`,
        'ALARM_DEACTIVATION': `Released`,
        'ALARM_CONFIRMATION': `Confirmed`,
        // 'ALARM_DEACTIVATION': `<div style="display: flex; flex-direction: column;">Alarm<span style="font-size: 10px; margin-left: 5px; margin-top: -5px;">deactivation</span></div>`,
        // 'ALARM_CONFIRMATION': `<div style="display: flex; flex-direction: column;">Alarm<span style="font-size: 10px; margin-left: 5px; margin-top: -5px;">confirmation</span></div>`,
    }
}