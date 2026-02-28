"use strict";
/**
 * @file 중앙모니터 설정
 * @version 0.0.1
 * @description 중앙모니터 설정 정의하는 파일
 * @author ella
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 중앙모니터 설정에서 한글을 정의한다.
 */
export const CONST = {
    'ALIGNMENT': {
        'TITLE': `Central monitor`,
        'SELECT_WARD': `Select ward`,
        'OPEN': `Open in new window`,
        'ALIGNMENT': `Central monitor alignment`,
        'ALL_SELECTED': `All selected items`,
        'MONITOR_LAYOUT': `Monitor layout`,
        'ITEMS': `items`,
        'DRAG_DROP': `Drag&Drop the patient from the list`,
        'DYNAMIC': `Auto`
    },
    'PATIENT': {
        'LIST': `List`,
        'WARD': `Ward`,
        'ROOM': `Room`,
        'SEARCH': `Search`,
        'SEARCH_PLACEHOLDER': `Please enter patient name or patient code`,
        'ITEMS': `items`,
        'INCLUDING': `Include registered patients`,
    },
    'BUTTON': {
        'MONITOR': `Central monitor`,
        'COMPLETE': `Complete`,
        'CANCEL': `Cancel`,
        'ALL_SELECTED': `Select all`,
        'REMOVE': `Remove`,
        'ALL': `All`,
        'VERTICAL': `align vertically`,
        'HORIZONTAL': `align horizontally`,
        'ADD_MONITOR': `Add monitor`,
        'DELETE': `Yes`
    },
    'MESSAGE': {
        'WANT_DELETE': 'This monitor is currently in use. Do you want to remove the monitor {{MONITOR}}?<br>All settings of monitor {{MONITOR}} will be deleted.',
        'REMOVE_OK': `The monitor has been removed.`,
        'REMOVE_FAIL': `Failed to delete the monitor.`,
        'ADD_PATIENT_DASHBORD_OK': `A patient is registered on the dashboard.`,
        'ADD_PATIENT_DASHBORD_FAIL': `Failed to register the patient.`,
        'DELETE_PATIENT_DASHBORD_OK': `A patient is deleted from the dashboard.`,
        'DELETE_PATIENT_DASHBORD_FAIL': `Failed to delete the patient.`,
        'IMPOSSIBLE_ADD_PATIENT': `The number of patients are more than the number of layout. <br>Please adjust the number of patients and try again.`,
        'ADD_MONITOR_OK': `New monitor added.`,
        'ADD_MONITOR_FAIL': `Failed to add monitor.`,
        'DELETE_PATIENT_FROM_DASHBOARD': `Do you want to delete the bed from Central monitor?`,
        'ADD_PATIENT_MONITOR_OVER': `Number of selected patients are more than available columns.`,
        'CHANGE_SETTING_OK': `Settings have changed.`,
        'CHANGE_SETTING_FAIL': `Failed to change the settings.`,
    }
}