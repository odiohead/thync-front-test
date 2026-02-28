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
    'SUB_MENU': {
        'MONITORING': {
            'VITAL': `모니터링`,
            'REVIEW': `검토`,
            'RECORDING': `이벤트`,
            'REPORT': `보고서`,
            'DOWNLOAD': `다운로드`,
            'TEMP': `체온데이터`,
        },
        'PATIENT': {
            'BED': `병상 설정`,
            'NEW': `환자 등록`,
            'HISTORY': `측정이력`,
        },
        'ADMIN': {
            'ORGANIZATION': `기관 정보`,
            'ACCOUNT': `계정설정`,
            'WARD': `병동설정`,
            'ALARM': `알람설정`,
            'DEVICE': `장치관리`,
            'THEME': `테마설정`,
            'DASHBOARD': `대시보드`,
            'GATEWAY': `게이트웨이`,
            'EMR': `EMR`,
        },
    }
}