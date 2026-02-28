"use strict";
/**
 * @file 관리자설정 > 병동설정
 * @version 0.0.1
 * @description 관리자설정 > 병동설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 관리자설정 > 병동설정에서 한글을 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `병동 설정`,
        'OPERATION': `운용중`,
        'OUT_OF_OPERATION': `비운용중`,
        'ROOMS': `개 병실`,
        'BEDS': `개의 병상`,
        'ROOM': `
            <span class="sickbed-info">{{sickRoom}} 호실</span>
        `,
        'CLICK': `새로운 병동을 추가하려면 클릭하세요.`,
        'BED': `인실`,
        'NUMBER_BED': `병상 수`,
        'WARD': `병동`,
        'NEW_WARD': `신규병동`,
        'NEW_BED': `신규병상`,
    },
    'BUTTON': {
        'WARD': `신규병동 추가`,
        'ROOM': `병실 추가`,
        'DELETE_WARD': `병동삭제`,
        'CHANGE_NAME': `이름변경`,
        'NAME': `수정`,
        'SAVE': `저장`,
        'DELETE_ROOM': `병실삭제`,
    },
    'MESSAGE': {
        'NOT_ROOM_DELETE': `현재 모니터링이 진행중인 병실입니다.<br>삭제를 원하시면 모든 측정을 종료 후 다시 시도해 주세요.`,
        'ASK_BED_DELETE': `현재 모니터링이 진행중인 병상입니다.<br>지금 삭제하면 측정중인 모든 데이터가 초기화 됩니다.<br>삭제하시겠습니까?`,
        'NO': `아니오`,
        'YES_DELETED': `네, 삭제합니다.`,
        'RESTART': `알 수 없는 오류가 발생하였습니다. 잠시후 재시작 됩니다.`,
        'REGISTERED': `병동이 등록 되었습니다.`,
        'FAILED_REGISTER': `{{passingParam.ward}} 병동 등록에 실패하였습니다.`,
        'NOT_WARD_DELETE': `현재 모니터링이 진행중인 병동입니다.<br>삭제를 원하시면 모든 측정을 종료 후 다시 시도해 주세요.`,
        'ASK_WARD_DELETE': `현재 모니터링이 진행중인 병동입니다.<br>지금 삭제하면 측정중인 모든 데이터가 초기화 됩니다.<br>삭제하시겠습니까?`,
        'WARD_DELETED': `병동이 삭제 되었습니다.`,
        'FAILED_DELETED': `{{ward}} 병동 삭제에 실패하였습니다.`,
        'WARD_EDITED': `{{selectObj.data().ward}} 병동이 {{updateWard}}로 수정 되었습니다.`,
        'FAILED_WARD_EDITED': `{{selectObj.data().ward}} 병동 수정에 실패하였습니다.`,
        'BEDS_REGISTERED': `병상이 등록 되었습니다.`,
        'FAILED_BEDS_REGISTER': `{{passingParam.sickRoom}} 병상 등록에 실패하였습니다.`,
        'DELETED': `이 삭제 되었습니다.`,
        'FAILED_DELETE': `{{params.ward}} {{params.sickRoom}} 삭제에 실패하였습니다.`,
        'SUCCESS_EDITED': `수정 되었습니다.`,
        'FAILED_EDIT': `수정에 실패하였습니다.`,
        'INPUT_ROOM_NAME': `병실명을 입력해 주세요.`,
        'INPUT_WARD_NAME': `병동명을 입력해 주세요.`,
    },
}