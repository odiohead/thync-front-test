"use strict";
/**
 * @file 모니터링 > 바이탈 > 수동입력조회
 * @version 0.0.1
 * @description 모니터링 > 바이탈 > 수동입력조회에서 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 수동입력조회에서 처리하는 한글을 정의한다.
 */
export const CONST = {
    'VIEW': {
        'SORT': `수동입력정보 선택`,
        'SORT_METHOD': {
            'TEMPERATURE': `체온 수동입력`,
            'SPO2': `산소포화도 수동입력`,
            'BP': `혈압 수동입력`,
        },
        'SEARCH': {
            'SELECT_PERIOD': `조회기간 선택`,
            'FROM': `부터`,
            'TO': `까지`,
        },
        'PAGING_SORT_METHOD': `페이지에 표시되는 내용의 갯수`,
        'LAST_TIME': `마지막 수정시간`,
        'WRITER': `작성자`,
        'NO_DATA': `조회된 내역이 없습니다.`,
        'PAGING_SORT_METHOD_10': `10개씩 표시`,
        'PAGING_SORT_METHOD_15': `15개씩 표시`,
        'PAGING_SORT_METHOD_20': `20개씩 표시`,
    },
    'BUTTON': {
        'VITAL': `바이탈 모니터`,
        'SEARCH': `조회`,
        'EDIT': `수정`,
        'DELETE': `삭제`,
        'COMPLETED': `완료`,
    },
    'MESSAGE': {
        'ASK_STOP' : `정말 수정중인 작업을 멈추시겠습니까?`,
        'NO' : `아니오`,
        'YES' : `확인`,
        'ASK_DELETE' : `정말 삭제하시겠습니까?`,
        'YES_DELETE' : `네, 삭제합니다.`,
        'INPUT_DATE_AGAIN' : `날짜를 다시 입력해주세요.`,
        'CANCEL' : `취소`,
    },
}