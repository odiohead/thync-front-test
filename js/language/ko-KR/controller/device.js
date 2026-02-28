"use strict";
/**
 * @file 웨어러블장치관리
 * @version 0.0.1
 * @description 웨어러블장치관리 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 수동입력조회에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'HEADER': {
        'TITLE': `의료기기 관리`,
        'SORT': `장치종류`,
        'SEARCH': `장치 검색`,
        'SEARCH_PLACEHOLDER': `장치의 Serial No 를 입력해주세요.`
    },
    'LIST':{
        'SORT': {
            'ECG': `심전계`,
            'TEMPERATURE': `체온계`,
            'PULSE': `펄스옥시미터`,
            'BLOOD_PRESSURE': `혈압계`,
            'RING_BLOOD_PRESSURE': `반지형 혈압계`,
            'CHARM_BLOOD_PRESSURE': `참케어 혈압계`
        },
        'COUNT': {
            'TOTAl': `전체 개수`,
            'USE': `사용 중`,
            'WAITING': `대기중`,
        },
        'ROOM': `호실`,
        'USING_TIME': `누적 사용시간`,
        'HISTORY': {
            'TITLE': '사용이력조회',
            'TOTAL': `총 사용시간`,
            'START': `측정시작`,
            'END': `측정종료`,
            'USING': `사용시간`,
            'PATIENT': `환자`,
            'ORGANIZATION': `사용기관`,
            'WARD': `병동`,
            'BED': `병상`,
            'RESET': `사용시간 초기화`,
        },
        'NO_DATA': `조회된 데이터가 없습니다.`,
    },
    'BUTTON': {
        'HISTORY': `사용이력 조회`,
        'CLOSE': `확인`,
    },
    'WORD': {
        'MEASUREMENT_INTERVAL': `주기`
    }
}