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
 * @description 관리자설정 > 장치관리에서 영어를 정의한다.
 */
export const CONST = {
    'SETTING': {
        'TITLE': `Device`,
        'SELECT_WARD': `Select ward`,
        'SEARCH': `Search device`,
        'SEARCH_PLACEHOLDER': `Please enter the serial`,
    },
    'DEVICE': {
        'ECG': `ECG sensor`,
        'PULSE': `Pulse oximeter`,
        'TEMPERATURE': `Temperature sensor`,
        'BLOOD_PRESSURE': `Blood Pressure sensor`,
    },
    'REGISTER': {
        'TITLE': `Add device`,
        'REGISTER_NEW': `Register`,
        'REGISTER_TEXT': `Register device with barcode or manual input`,
        'NO_DEVICE': `No device registered`,
        'NO_DEVICE_TEXT': `No device registered`,
    },
    'BUTTON': {
        'ADD_NEW': `New device`,
        'ALL': `All`,
        'MOVE': `Move`,
        'RESET': `Reset`,
        'DELETE': `Delete`,
        'ACTIVATE': `Status`,
        'TIME': `Total using hours`,
        'COUNT': `Total using time`,
        'CANCEL': `Cancel`,
        'COMPLETE': `Complete`,
    },
    'MESSAGE': {
        'ASK_SELECTED_RESET_DEVICE': `Do you want to reset the serial-{{dataInfo.serialNumber}}?<br>The using time and counts of the device will be reset.`,
        'ASK_CANCEL': `"Do you want to cancel the new device registration and move to device management page?<br>All device registration waiting list will be reset."`,
        'YES_CANCEL': `Yes`,
        'ASK_DELETE_DEVICE': `Do you want to delete serial {{dataInfo}} device?`,
        'NO': `No`,
        'DELETE_DEVICE': `Yes`,
        'ASK_SELECTED_RESET': `Do you want to reset selected {{count}} devices?<br>The using time and counts will be reset.`,
        'ASK_SELECTED_DELETE': `Do you want to delete selected {{count}} devices?<br>The using time and counts will be deleted.`,
        'RESET_DEVICE': `Yes`,
        'DEVICE_DELETED': `The device has been deleted.`,
        'COUNT_DELETED': `devices has been deleted.`,
        'DEVICE_RESET': `device has reset.`,
        'SELECTED_COUNT_RESET_DEVICE': `Selected {{successCount}} devices has been reset.`,
        'ADD_REGISTERED': ` devices registered.`,
        'FAILED_REGISTER': `Failed to register {{insertResult.failCount}} devices.`,
        'MOVE_COUNT_TO_WARD': `{{successCount}} devices has been moved to {{dataInfo}} ward.`,
        'MOVE_DEVICE_TO_WARD': `SerialNo {{params.serialNumber}} has been moved to {{dataInfo}} ward.`,
        'SERIAL_NUMBER_ERROR': `Serial number error.`,
        'INVALID_SERIAL_NUMBER': `Invalid serial number.<br>Please check the serial number with letter A,C,P and 6digit numbers`,
        'DEVICE_REGISTRATION_ERROR': `Device registration error`,
        'DEVICE_REGISTRATION_DUPLICATED': `Device registration duplicated`,
        'SELECT_ONE_OR_MORE_DEVICE': `Select one or more devices from device waiting list.`,
        'FAILED_DELETE': `Failed to delete the device.`,
        'FAILED_CHANGED': `Failed to changed the ward for serial {{params.serialNumber}} device.`,
        'REGISTER_NEW_DEVICE': `register new device`,
        'FAILED_RESET': `Failed to reset the device for serial {{params.serialNumber}} device.`,
    },
}