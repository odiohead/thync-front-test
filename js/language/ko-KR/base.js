"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'MESSAGE': {
        'LOGIN': {
            'AFTER': `{{name}} 환영합니니다.`,
        },
        'CONFIRM': {
            'DELETE': `삭제를 하면 복구가 불가능합니다.<Br />정말 삭제하시겠습니까?`
        },
        'SUCCESS': {
            'DELETE': `정상적으로 삭제됐습니다.`,
            'PROCESS': `정상적으로 {{PROCESS}} 됐습니다.`
        },
        'FAIL': {
            'DELETE': `삭제에 실패했습니다. 잠시 후 다시 시도하세요.`,
            'PROCESS': `{{PROCESS}}에 실패했습니다. 잠시 후 다시 시도해주세요.`
        },
        'SEARCH': {
            'PATIENT': `환자명 혹은 환자코드를 입력해 주세요.`,
            'DEVICE': `장치의 시리얼 번호를 입력해주세요.`,
            'INCORRECT_DURATION': `검색 기간이 올바르지 않습니다! 정확히 입력하세요!`,
        },
        'SELECT': {
            'LEAST_ONE': `알람은 하나라도 선택하셔야 합니다`
        },
        'PATIENT_SEARCH': `환자명 혹은 환자등록번호를 입력해 주세요.`,
        'PAGING_SORT_METHOD': `페이지에 표시되는 내용의 갯수`,
        'NO_DATA': `조회된 데이터가 없습니다`,
        'LOADING_DATA': `데이터 조회 중입니다.`,
        'NOT_ARRHYTHMIA': '부정맥 정보가 등록되지 않았습니다. 관리자에게 문의하세요!',
        'INPUT_SYMPTOMS': '증상을 입력해주세요',
        'ERROR_ARRHYTHMIA': '부정맥(Arrhythia) 종류 선택 또는 직접 입력하세요!',
        'EDIT_ALARM_ARRHYTHMIA': '추가한 부정맥 또는 HR/RESP는 수정이 안됩니다.',
        'ARRHYTHMIA': {
            'ASK_ADMINISTRATOR': `부정맥 정보가 등록되지 않았습니다. 관리자에게 문의하세요!`,
        },
        'INVALID_REQUEST': `잘못된 요청입니다. 잠시 후 창이 종료됩니다.`,
        'ERROR': {
            'UNKNOWN_ERROR_RESTART': '알 수 없는 오류가 발생하였습니다. 잠시후 재시작 됩니다.',
        },
        'POSITION': {
            'FIRST': '처음입니다',
            'LAST': '마지막입니다',
        },
        'ADMIN_ONLY': `관리자만 접속이 가능합니다.`,
        'NOT_ALLOW_MENU': `해당 메뉴에 접속할 수 없습니다.`
    },
    'BUTTON': {
        'DELETE': `네. 삭제합니다.`,
        'DELETE2': `삭제`,
        'CANCEL': `취소`,
        'CANCEL2': `취소`,
        'CANCEL3': `아니요`,
        'EDIT': `수정`,
        'EDIT2': `수정`,
        'OK': `확인`,
        'OK2': `네`,
        'LOG_OUT': `로그아웃`,
        'NEW_PATIENT': `신규환자 등록`,
        'NEW_PATIENT2': `신규환자 등록`,
        'SEARCH': `검색`,
        'SEARCH2': `조회`,
        'SAVE': `저장`
    },
    'WORD': {
        'MONITORING_STATUS': `모니터링 현황`,
        'NO': `번호`,
        'WARD': `병동`,
        'ROOM': `병실`,
        'BED': `병상`,
        'BED2': `병상`,
        'NAME': `이름`,
        'AGE': `나이`,
        'TIME': `시간`,
        'HOUR': `시간`,
        'MIN': `분`,
        'SELECT': `선택`,
        'SELECT_ALL': '전체 선택',
        'PAGING_SORT_METHOD_10': `10개씩 표시`,
        'PAGING_SORT_METHOD_15': `15개씩 표시`,
        'PAGING_SORT_METHOD_25': `25개씩 표시`,
        'ALL': `전체`,
        'NO_DATA': `정보 없음`,
        'TIMES': '회',
        'NON_ASSIGNED': `미지정`,
        'SEARCH_PAST_RECORDINGS': `측정 이력 조회`,
        'SELECT_PERIOD': `조회기간 선택`,
        'SELECT_PERIOD2': `직접선택`,
        'SELECT_PERIOD_TODAY': `오늘`,
        'SELECT_PERIOD_2': `2일`,
        'SELECT_PERIOD_3': `3일`,
        'RECORDING_DATE': `측정일`,
        'MOVE_STRIP': `Strip 이동`,
        'MOVE_WITH': `이동키`,
        'MOVE_MID_STRIP': `mid Strip 이동`,
        'SEARCH_PERIOD': `조회기간`, // base 에 복사
        'TOTAL_PERIOD': `전체기간`, // base 에 복사
        'ARRHYTHMIA': `부정맥(Arrhythmia)`,
        'TITLE': '레코드',
        'SELECT_SYMPTOM': '증상 선택',
        'ALERT_SYSTEM': '시스템 알림',
        'BED_ROOM': `인실`,
        'PROCESS': {
            'ADD1': `등록`,
            'ADD2': `등록`,
            'UPDATE1': `수정`,
            'UPDATE2': `수정`,
            'DELETE1': `삭제`,
            'DELETE2': `삭제`,
        },
        'CALENDAR': {
            'ARRAY_DAYS': ['일', '월', '화', '수', '목', '금', '토'],
            'ARRAY_MONTHS': ['1월.', '2월.', '3월.', '4월.', '5월.', '6월.', '7월.', '8월.', '9월.', '10월.', '11월.', '12월.'],
            'YEAR': `년`,
            'MONTH': `월`,
            'DAY': `일`,
        }
    },
    'GENDER': {
        'TITLE': `성별`,
        'MALE': `남`,
        'FEMALE': `여`,
    },
    'DEVICE': {
        'ECG': `심전도 측정장치`,
        'TEMPERATURE': `체온 측정장치`,
        'PULSE': `산소포화도 측정장치`,
        'BLOOD_PRESSURE': `혈압 측정장치`,
        'RING_BLOOD_PRESSURE': `반지형 혈압 측정장치`,
        'CHARM_BLOOD_PRESSURE': `참케어 혈압 측정장치`
    }
}