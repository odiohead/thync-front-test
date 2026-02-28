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
 * @description 관리자설정 > 병동설정에서 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Ward settings`,
        'OPERATION': `Operating`,
        'OUT_OF_OPERATION': `Not operating`,
        'ROOMS': `rooms`,
        'BEDS': `beds`,
        'ROOM': `
            <span class="sickbed-info">Room {{sickRoom}}</span>
        `,
        'CLICK': `Click to add new ward`,
        'BED': `bed room`,
        'NUMBER_BED': `Room type`,
        'WARD': `ward`,
        'NEW_WARD': `New ward`,
        'NEW_BED': `New bed`,
    },
    'BUTTON': {
        'WARD': `Add new ward`,
        'ROOM': `Add`,
        'DELETE_WARD': `Delete`,
        'CHANGE_NAME': `Edit name`,
        'NAME': `Edit`,
        'SAVE': `Save`,
        'DELETE_ROOM': `Delete`,
    },
    'MESSAGE': {
        'NOT_ROOM_DELETE': `This bed is currently being monitored.<br>If you wish to delete, please stop all measurements and try again.`,
        'ASK_BED_DELETE': `This bed is currently being monitored.<br>If you delete the bed, all measurement data will be resetted.<br>Do you want to delete the bed?`,
        'NO': `No`,
        'YES_DELETED': `Yes`,
        'RESTART': `An unknown error occurred. The system will restart soon.`,
        'REGISTERED': `ward has been registered.`,
        'FAILED_REGISTER': `Failed to register {{passingParam.ward}} ward.`,
        'NOT_WARD_DELETE': `This ward is currently being monitored.<br>If you wish to delete, please stop all measurements and try again.`,
        'ASK_WARD_DELETE': `This ward is currently being monitored.<br>If you delete the bed, all measurement data will be resetted.<br>Do you want to delete the ward?`,
        'WARD_DELETED': `ward has been deleted.`,
        'FAILED_DELETED': `Failed to delete {{ward}} ward.`,
        'WARD_EDITED': `{{selectObj.data().ward}} ward has been edited to {{updateWard}}.`,
        'FAILED_WARD_EDITED': `Failed to edit {{selectObj.data().ward}} ward.`,
        'BEDS_REGISTERED': `beds are registered.`,
        'FAILED_BEDS_REGISTER': `Failed to register {{passingParam.sickRoom}} beds.`,
        'DELETED': `이 삭제 되었습니다.`,
        'FAILED_DELETE': `Failed to delete {{params.ward}} {{params.sickRoom}}`,
        'SUCCESS_EDITED': `Edited successfully.`,
        'FAILED_EDIT': `Failed to edit.`,
        'INPUT_ROOM_NAME': `Please input the room name.`,
        'INPUT_WARD_NAME': `Please input the ward name.`,
    },
}