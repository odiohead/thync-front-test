"use strict";
/**
 * @file 관리자설정 > 장치관리
 * @version 0.0.1
 * @description 관리자설정 > 장치관리 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 장치관리에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `장치관리`,
        'SELECT_WARD': `병동선택`,
        'SEARCH': `장치 검색`,
        'SEARCH_PLACEHOLDER': `장치의 serial no 를 입력해주세요.`,
    },
    'DEVICE': {
        'ECG': `심전도 측정장치`,
        'PULSE': `산소포화도 측정장치`,
        'TEMPERATURE': `체온 측정장치`,
        'BLOOD_PRESSURE': `혈압 측정장치`,
    },
    'REGISTER': {
        'TITLE': `장치추가`,
        'REGISTER_NEW': `신규장치 등록`,
        'REGISTER_TEXT': `바코드 리더기로 장치를 등록하거나, 직접 시리얼 넘버를 입력하여 장치를 등록합니다.`,
        'NO_DEVICE': `등록된 장치 없음`,
        'NO_DEVICE_TEXT': `등록된 장치가 없습니다.`,
    },
    'BUTTON': {
        'ADD_NEW': `신규장치 추가`,
        'ALL': `전체`,
        'MOVE': `이동`,
        'RESET': `초기화`,
        'DELETE': `삭제`,
        'ACTIVATE': `활성화`,
        'TIME': `누적 사용시간`,
        'COUNT': `누적 사용횟수`,
        'CANCEL': `취소`,
        'COMPLETE': `등록완료`,
    },
    'MESSAGE': {
        'ASK_SELECTED_RESET_DEVICE': `Serial-{{dataInfo.serialNumber}} 장치를 초기화하시겠습니까?<br>장치의 사용시간과 횟수가 초기화 됩니다.`,
        'ASK_CANCEL': `신규장치 등록을 취소하고 장치관리 페이지로 이동하시겠습니까?<br>모든 장치등록 대기목록이 초기화 됩니다.`,
        'NO': `아니요`,
        'YES_CANCEL': `네, 등록을 취소하고 이동합니다.`,
        'ASK_DELETE_DEVICE': `Serial {{dataInfo}} 장치를 삭제하시겠습니까?`,
        'DELETE_DEVICE': `네, 삭제합니다.`,
        'ASK_SELECTED_RESET': `선택한 {{count}}개의 장치를 모두 초기화하시겠습니까?<br>장치의 사용 시간과 횟수가 모두 초기화 됩니다.`,
        'ASK_SELECTED_DELETE': `선택한 {{count}}개의 장치를 모두 삭제하시겠습니까?<br>장치의 사용 시간과 횟수가 모두 삭제 됩니다.`,
        'RESET_DEVICE': `네, 장치를 초기화합니다.`,
        'DEVICE_DELETED': `장치가 삭제 되었습니다.`,
        'COUNT_DELETED': `개의 장치가 정상적으로 삭제 되었습니다.`,
        'DEVICE_RESET': `장치가 초기화되었습니다.`,
        'SELECTED_COUNT_RESET_DEVICE': `선택한 {{successCount}}개의 장치가 초기화되었습니다.`,
        'ADD_REGISTERED': `개의 장치가 추가 되었습니다.`,
        'FAILED_REGISTER': `{{insertResult.failCount}}개의 장치 등록에 실패하였습니다.`,
        'MOVE_COUNT_TO_WARD': `{{successCount}}개의 장치가 '{{dataInfo}}'로 이동 되었습니다.`,
        'MOVE_DEVICE_TO_WARD': `SerialNo-{{params.serialNumber}} 장치가 '{{dataInfo}}'로 이동 되었습니다.`,
        'SERIAL_NUMBER_ERROR': `시리얼 번호 오류`,
        'INVALID_SERIAL_NUMBER': `유효하지 않은 시리얼번호 입니다.<br>알파벳 A,C,P 와 숫자6자리로 구성된 시리얼 번호를 확인해주세요`,
        'DEVICE_REGISTRATION_ERROR': `장치 등록 오류`,
        'DEVICE_REGISTRATION_DUPLICATED': `장치 중복 등록`,
        'SELECT_ONE_OR_MORE_DEVICE': `장치리스트에서 준비중인 장치를 한개이상 선택해주세요.`,
        'FAILED_DELETE': `장치 삭제에 실패하였습니다.`,
        'FAILED_CHANGED': `SerialNo-{{params.serialNumber}} 장치의 병동 변경이 실패하였습니다.`,
        'REGISTER_NEW_DEVICE': `신규장치 등록`,
        'FAILED_RESET': `SerialNo-{{params.serialNumber}} 장치 초기화에 실패하였습니다.`,
    },
}