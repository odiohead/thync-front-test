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
        'MEASUREMENT_END': `{{PATIENT_NAME}}님의 측정을 종료하시겠습니까?\n<br>{{PATIENT_INFO}}님의 모든 정보가 모니터링 화면에서 제거됩니다.`,
        'MEASUREMENT_END_OK': `{{PATIENT_NAME}}님의 측정이 종료 되었습니다.`,
        'MEASUREMENT_END_FAIL': `{{PATIENT_NAME}}님의 측정이 종료에 실패하였습니다.`,
        'LEAD_CANNOT_MORE_ADD': `더 이상 추가할 수 없습니다.`,
        'WILL_BE_EMPTY_BED': `{{PATIENT_NAME}}님을 {{TO_BED_INFO}}에 배정하시겠습니까?<br/> {{FROM_BED_INFO}}은 빈 병상으로 변경됩니다.`,
        'WILL_BE_MEASUREMENT_EDIT': `{{FROM_PATIENT_NAME}}님을 {{TO_BED_INFO}}에 배정하시겠습니까?<br/> {{TO_PATIENT_NAME}}님을 {{TO_BED_INFO}}으로 변경됩니다.`,
        'CAN_NOT_SWAP_BED_CHANGE': `환자의 병상을 맞바꿀수는 없습니다.`,
        'PATIENT_COUNT_BIGGER': `병실에 남아있는 병상이 선택한 환자 수 보다 부족합니다.`,
        'ALERT_EMPTY_WARD': `병동을 선택해주세요.`,
        'ALERT_EMPTY_ROOM': `병실을 선택해주세요.`,
        'ALERT_EMPTY_BED': `병상을 선택해주세요.`,
        'DEVICE_CHANGED': `장치가 변경 되었습니다.`,
        'DEVICE_CHANGED_FAIL': `장치 변경에 실패하였습니다.`,
        'DEVICE_CHOICE': `장치를 선택해주세요.`,
        'PATIENT_DEVICE_CHANGED': `{{PATIENT_NAME}}님의 장치가 변경 되었습니다.`,
        'PATIENT_DEVICE_CHANGED_FAIL': `{{PATIENT_NAME}}님의 장치 변경에 실패하였습니다.`,
        'ADDITIONAL_LEAD_DELETE_TO_BASE_LEAD': `하위 리드 심전도를 먼저 삭제하셔야, 기본 심전도를 삭제 가능합니다.`,
        'PATIENT_DEVICE_DELETED': `{{PATIENT_NAME}}님의 장치가 삭제 되었습니다.`,
        'PATIENT_DEVICE_DELETED_FAIL': `{{PATIENT_NAME}}님의 장치 삭제에 실패하였습니다.`,
        'FIRST_DELETE_LEAD_TO_DEVICE': `장비를 먼저 제거 후 리드를 제거하세요`,
        'FIRST_ADDITIONAL_LEAD_TO_BASE_LEAD': `추가 {{ECG}}를 등록하기 위해서는 {{ECG}}2를 먼저 등록하셔야 합니다.`,
        'SERIAL_NUMBER_NOT_REGISTERED': `serial Number {{DEVICE}} 장치가 등록되어있지 않습니다.`,
        'MRN_ALREADY': `<p class="customAlertText">현재 측정중인 환자의 MRN입니다.<br>확인 후 다시 시도해 주세요.</p>`,
        'CANNOT_SAME_REGISTER': `같은 심전도를 중복해서 등록할 수 없습니다.`,
        'FIRST_RESISTER_LEAD2': `심전도 Lead II 를 등록하셔야 Lead I, III 을 등록 가능합니다.`,
        'CORRECT_BIRTH': `생년월일을 정확히 입력하세요!`,
        'NOT_SAVE_MOVE': `<p class="customAlertText">입력된 내용을 저장하지 않고 페이지를 이동 하시겠습니까?<br>입력된 내용이 모두 취소됩니다.</p>`,
        'DELETE_MEASUREMENT': `{{PATIENT_NAME}}님의 측정을 종료하시겠습니까?<br> {{PATIENT_ROOM_INFO}}병실, {{PATIENT_NAME2}}님의 모든 정보가 삭제됩니다.`,
        'MEASUREMENT_CHANGE_STATUS': `{{PATIENT_NAME}}님이 {{STATUS}} 모드로 전환되었습니다.`,
        'EDIT_OK': `변경이 완료 되었습니다.`,
        'EDIT_FAIL': `변경에 실패 하였습니다.`,
        'EXIST_MEASUREMENT': `측정 정보가 없습니다.<br>환자 리스트에서 환자를 다신 선택해주세요`,
        'COUNT_PATIENT_REGISTERED': `{{COUNT}}명의 환자가 등록 되었습니다.`,
        'REGISTER_ING': `측정 등록중입니다.<br>잠시만 기다려주세요.`,
        'REGISTER_FAIL': `측정 등록에 실패하였습니다.`,
        'REGISTER_FAIL2': `{{PATIENT_NAME}} 등록에 실패하였습니다.`,
        'PATIENT_NAME_REGISTERED': `{{PATIENT_NAME}}이 등록 되었습니다.`,
        'NOT_CORRECT_DATE': `측정 시작일이 측정 종료일 보다 큽니다. 검색 날짜를 확인해주세요.`,
        'NOT_CORRECT_SERIAL_NUMBER': `유효하지 않은 시리얼번호 입니다.<br>알파벳 A,C,P 와 숫자6자리로 구성된 시리얼 번호를 확인해주세요`,
        'HISTORY_MONITORING_VIEW': `종료된지 {{DAY}}일 이내의 측정만 검토가 가능합니다.`,
        'ROOM_HAS_NOT_BEEN_CREATED': `병실이 생성되지 않았습니다. 관리자에게 생성 요청하세요.`,
        'ALREADY_REGISTERED_BY_PATIENT': `{{PATIENT_NAME}}은 {{WARD}} 병동, {{SICK_ROOM}} 병실, {{SICK_BED}} 병상에 이미 등록돼있습니다.`,
        'SELECT_PATIENT': `환자를 선택하세요.`,
        'INSERT_FAIL_RING_BLOOD_PRESSURE': {
            'API': '등록하신 반지형 혈압계에 문제가 있어 등록에 실패했습니다.<br>잠시 후 다시 시도해주세요.',
            'LIMIT_EXCEED': '등록하신 반지형 혈압계 사용 횟수가 초과돼 등록에 실패했습니다.<br>관리자에게 문의하세요.'
        }
    },
    'TITLE': {
        'PATIENT_INFO': `환자정보`,
        'BASIC_INFO': `기본 정보`,
        'WEARABLE_DEVICE_REGISTRATION': `웨어러블 장치 등록`,
        'OTHER_INFO': `기타정보`,
        'VIEW_MEASUREMENT_HISTORY': `측정이력 조회`,
        'MEASUREMENT_INFO': `측정 정보`,
    },
    'WORD': {
        'SELECT_WARD': `병동 선택`,
        'SELECT_ROOM': `병실 선택`,
        'SELECT_ROOM2': `병실 선택`, // 측정 이력 검색 옵션 타이틀에서 사용함
        'SELECT_BED': `병상 선택`,
        'SELECT_BED2': `병상 선택`,
        'REGISTER_TO': `에 등록`,
        'PATIENT_LIST': `환자 목록`,
        'PATIENT_SEARCH': `환자 검색`,
        'PATIENT_SEARCH2': `환자 조회`,
        'ALL_PATIENTS': `모든 환자`,
        'WAITING_ASSIGNMENT': `병실 배정 대기 환자`,
        'ASSIGNED': `병실 배정 완료 환자`,
        'SELECTED_X1': `모두 <span id="selectPatientCount">0</span> 명의 환자를 `,
        'SELECTED_X2': `<p style="width: 12px;height: 32px;line-height: 32px;margin-left: 4px;">에</p> `,
        'NON_ASSIGNED': `미지정`,
        'X_BED_ROOM': ` 인실`,
        'STAND_BY': `Stand by`,
        'PATIENT_NAME': `환자명`,
        'MRN': `환자등록번호`,
        'MRNCODE': `환자등록번호`,
        'DATE_OF_BIRTH': `생년월일`,
        'YEAR': `년`,
        'MONTH': `월`,
        'DAY': `일`,
        'MIN': `분`,
        'GET_HIS': `HIS에서 환자정보 가져오기`,
        'CAN_HIS': `HIS 연동 시<br/ >사용 가능한 기능입니다.`,
        'SEARCH_TIME_START': `측정 시작`,
        'SEARCH_TIME_END': `측정 종료`,
        'MEASUREMENT_PERIOD': `측정기간`,
        'ROOM_NUMBER': `호실`,
        'NO_AVAILABLE_BEDS': '병상 없음',
        'TOTAL_USING_COUNT': '누적 사용 횟수',
        'TOTAL_USING_TIME': '누적 사용 시간',
        'USING_COUNT': '사용 횟수',
        'USING_TIME': '사용 시간',
        'ARRAY_DAYS': ['일', '월', '화', '수', '목', '금', '토'],
        'ARRAY_MONTHS': ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
        'SERIAL_NO': `시리얼 번호`,
        'BED_FALL': `낙상`,
        'USE': `사용`,
        'UNUSED': `비사용`,
        'MEASUREMENT_START_TIME': `측정 시작 시간`,
        'MEASUREMENT_ELAPSED_TIME': `측정 경과 시간`,
        'MEASUREMENT_INTERVAL': '측정 주기',
        'RESET_SEARCH': `검색 초기화`,
        'DATA_SYNCHRONIZATION_INTERVAL': `연동주기`,
        'AUTO': `자동`,
        'MANUAL': `수동`
    },
    'BUTTON': {
        'NEW_PATIENT': `신규 환자 등록`,
        'REGISTERED': `등록 완료`,
        'CANCEL': `취소`,
        'EDIT': `수정`,
        'MEASUREMENT_COMPLETED': `측정종료`,
        'ASSIGN': `지정`,
        'DEVICE_REGISTRATION': `장치 등록`,
        'MEASUREMENT_RESTART': `측정재시작`,
        'STAND_BY': `Stand by`,
        'SEARCH_DEVICE': `장치검색`,
        'CHANGE_DEVICE': `장치변경`,
        'REMOVE_DEVICE': `장치제거`,
        'SELECT_DEVICE': `장비선택`,
        'GET_PATIENT_INFO': `환자정보 가져오기`,
        'APPLY': `적용`,
        'MEASUREMENT_END': `네, 측정을 종료합니다.`,
        'MEASUREMENT_EDIT_OK': `네, 배정합니다.`,
        'NO_MOVE': `아니오, 완료하지 않고 페이지를 이동합니다`,
        'YES_MOVE': `네, 완료하지 않고 페이지를 이동합니다`,
        'TERMINATE_SELECTED_MEASUREMENTS': `선택 측정 종료`
    },
    'RADIO': {
        'NEW_REGISTRATION': `신규등록`,
        'RE_REGISTRATION': `재등록`,
        'ADULT': `Adult`,
        'PEDIATRIC': `Pediatric`,
        'NEONATAL': `Neonatal`
    },
    'CHECKBOX': {
        'PATIENT_PACED': `Patient Paced`,
        'DNR': `DNR`,
    },
    'MEASUREMENT_STATUS': {
        'NONE': CUSTOM.MEASUREMENT.STATUS.NAME.NONE,
        'WAITING': CUSTOM.MEASUREMENT.STATUS.NAME.WAITING,
        'RECODING_START': CUSTOM.MEASUREMENT.STATUS.NAME.RECODING_START,
        'RECODING_END': CUSTOM.MEASUREMENT.STATUS.NAME.RECODING_END,
        'COMPLETED': CUSTOM.MEASUREMENT.STATUS.NAME.COMPLETED,
        'DELETE': CUSTOM.MEASUREMENT.STATUS.NAME.DELETE,
    },
    'DEVICE': {
        'ECG': `심전계`,
        'SPO2': `펄스옥시미터`,
        'TEMP': `체온계`,
        'BLOOD_PRESSURE': `혈압계`,
        'RING_BLOOD_PRESSURE': `반지형 혈압계`,
        'CHARM_BLOOD_PRESSURE': `참케어 혈압계`,
    }
}
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.WAITING] = CONST.MEASUREMENT_STATUS.WAITING;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START] = CONST.MEASUREMENT_STATUS.RECODING_START;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END] = CONST.MEASUREMENT_STATUS.RECODING_END;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED] = CONST.MEASUREMENT_STATUS.COMPLETED;