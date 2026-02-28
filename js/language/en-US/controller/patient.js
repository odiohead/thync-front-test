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
        'MEASUREMENT_END': `Do you want to end {{PATIENT_NAME}}'s measurement?\n<br>{{PATIENT_INFO}}'s information will be all deleted.`,
        'MEASUREMENT_END_OK': `{{PATIENT_NAME}}'s measurement has ended.`,
        'MEASUREMENT_END_FAIL': `Failed to end {{PATIENT_NAME}}'s measurement.`,
        'LEAD_CANNOT_MORE_ADD': `Not available to add more lead.`,
        'WILL_BE_EMPTY_BED': `Assign {{PATIENT_NAME}} to {{TO_BED_INFO}}?<br/> {{FROM_BED_INFO}} will be changed to empty bed.`,
        'WILL_BE_MEASUREMENT_EDIT': `Do you want to assign {{FROM_PATIENT_NAME}} to {{TO_BED_INFO}}?<br/> {{TO_PATIENT_NAME}} will be changed to {{PATIENT_NAME}}.`,
        'CAN_NOT_SWAP_BED_CHANGE': `Beds cannot be exchanged.`,
        'PATIENT_COUNT_BIGGER': `Number of patients are bigger than available beds in the room.`,
        'ALERT_EMPTY_WARD': `Please select the ward.`,
        'ALERT_EMPTY_ROOM': `Please select the room.`,
        'ALERT_EMPTY_BED': `Please select the bed.`,
        'DEVICE_CHANGED': `Device changed.`,
        'DEVICE_CHANGED_FAIL': `Failed to change the device.`,
        'DEVICE_CHOICE': `Please select the device.`,
        'PATIENT_DEVICE_CHANGED': `{{PATIENT_NAME}}'s device has changed.`,
        'PATIENT_DEVICE_CHANGED_FAIL': `Failed to change {{PATIENT_NAME}}'s device.`,
        'ADDITIONAL_LEAD_DELETE_TO_BASE_LEAD': `Please remove the additional lead first to delete the base lead.`,
        'PATIENT_DEVICE_DELETED': `{{PATIENT_NAME}}'s device has deleted.`,
        'PATIENT_DEVICE_DELETED_FAIL': `Failed to delete {{PATIENT_NAME}}'s device.`,
        'FIRST_DELETE_LEAD_TO_DEVICE': `Please remove the device first and then remove the lead.`,
        'FIRST_ADDITIONAL_LEAD_TO_BASE_LEAD': `You need to register {{ECG}}2 first To register additional {{ECG}}.`,
        'SERIAL_NUMBER_NOT_REGISTERED': `Serial number {{DEVICE}} device is not registered.`,
        'MRN_ALREADY': `<p class="customAlertText">This patient MRN is already being monitored.<br>Please check again.</p>`,
        'CANNOT_SAME_REGISTER': `Not allowed to register same ECG device.`,
        'FIRST_RESISTER_LEAD2': `Lead II should be registered first to register lead I, III.`,
        'CORRECT_BIRTH': `Please input correct date of birth`,
        'NOT_SAVE_MOVE': `<p class="customAlertText">Do you want to leave the page without saving the data?<br>All edited data will be deleted</p>`,
        'DELETE_MEASUREMENT': `Do you want to end Darnell {{PATIENT_NAME}}'s measurement?<br>{{PATIENT_ROOM_INFO}} {{PATIENT_NAME2}}'s information will be all deleted.`,
        'MEASUREMENT_CHANGE_STATUS': `{{PATIENT_NAME}}'s status has changed to {{STATUS}}.`,
        'EDIT_OK': `Completed to change.`,
        'EDIT_FAIL': `Failed to change.`,
        'EXIST_MEASUREMENT': `Measurement data does not exist..<br>Please select the patient again from the list.`,
        'COUNT_PATIENT_REGISTERED': `{{COUNT}}patients are registered.`,
        'REGISTER_ING': `Measurement registration on progress.<br>Please wait.`,
        'REGISTER_FAIL': `Failed to register the measurement.`,
        'REGISTER_FAIL2': `{{PATIENT_NAME}} failed to registered`,
        'PATIENT_NAME_REGISTERED': `{{PATIENT_NAME}} is registered.`,
        'NOT_CORRECT_DATE': `End date is later than start date. Please check.`,
        'NOT_CORRECT_SERIAL_NUMBER': `Invalid serial number.<br>Please check the serial number with letter A,C,P and 6digit numbers.`,
        'HISTORY_MONITORING_VIEW': `The measurements can only be reviewed within {{DAY}} days after completion.`,
        'ROOM_HAS_NOT_BEEN_CREATED': `Room has not been created. Please contact the administrator to request creation.`,
        'ALREADY_REGISTERED_BY_PATIENT': `{{PATIENT_NAME}} has already been registered in Ward {{WARD}}, Room {{SICK_ROOM}}, Bed {{SICK_BED}}.`,
        'SELECT_PATIENT': `Please select a patient.`,
        'INSERT_FAIL_RING_BLOOD_PRESSURE': {
            'API': 'There was an issue with the registered ring-type blood pressure monitor, and registration has failed. Please try again later',
            'LIMIT_EXCEED': 'The usage limit of the registered ring-type blood pressure monitor has been exceeded, and registration has failed. Please contact the administrator'
        }
    },
    'TITLE': {
        'PATIENT_INFO': `Patient information`,
        // 'PATIENT_INFO': `Patient<span style="font-size: 9px; margin-left: 2px;">information</span>`,
        'BASIC_INFO': `Basic information`,
        'WEARABLE_DEVICE_REGISTRATION': `Wearable device registration`,
        'OTHER_INFO': `Other information`,
        'VIEW_MEASUREMENT_HISTORY': `Measuerment history`,
        'MEASUREMENT_INFO': `Measurement Information`,
    },
    'WORD': {
        'SELECT_WARD': `Select ward`,
        'SELECT_ROOM': `Room selection`,
        'SELECT_ROOM2': `Select`,
        // 'SELECT_BED': `Registering to bed selection`,
        // 'SELECT_BED': `Registering to`,
        'SELECT_BED': `Select room`,
        'SELECT_BED2': `Bed selection`,
        'REGISTER_TO': ``,
        'PATIENT_LIST': `List`,
        'PATIENT_SEARCH': `Search`,
        'PATIENT_SEARCH2': `Search`,
        'ALL_PATIENTS': `All patients`,
        'WAITING_ASSIGNMENT': `Waiting patients`,
        'ASSIGNED': `Assigned patients`,
        'SELECTED_X1': `selected <span id="selectPatientCount">0</span> patients to `,
        'SELECTED_X2': ``,
        'NON_ASSIGNED': `Non assigned`,
        'X_BED_ROOM': ` bed room`,
        'STAND_BY': `Stand by`,
        'PATIENT_NAME': `Name`,
        'MRN': `Patient code`,
        'MRNCODE': `Patient code`,
        'DATE_OF_BIRTH': `Date of birth`,
        'YEAR': `Year`,
        'MONTH': `Month`,
        'DAY': `Day`,
        'MIN': `Min`,
        'GET_HIS': `HIS patient information`,
        'CAN_HIS': `Available to use after<bR>HIS integration`,
        'SEARCH_TIME_START': `From`,
        'SEARCH_TIME_END': `To`,
        'MEASUREMENT_PERIOD': `Measurement period`,
        'ROOM_NUMBER': `Room`,
        'NO_AVAILABLE_BEDS': 'No beds',
        'TOTAL_USING_COUNT': 'Total using time',
        'TOTAL_USING_TIME': 'Total using hours',
        'USING_COUNT': 'Using time',
        'USING_TIME': 'Using hours',
        'ARRAY_DAYS': ['Sn', 'Mn', 'Te', 'Wd', 'Tu', 'Fi', 'St'],
        'ARRAY_MONTHS': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        'SERIAL_NO': `Serial no`,
        'BED_FALL': `Bed fall`,
        'USE': `Use`,
        'UNUSED': `Unused`,
        'MEASUREMENT_START_TIME': `Measurement Start Time`,
        'MEASUREMENT_ELAPSED_TIME': `Elapsed Measurement Time`,
        'MEASUREMENT_INTERVAL': 'Measurement interval',
        'RESET_SEARCH': `Reset Search`,
        'DATA_SYNCHRONIZATION_INTERVAL': `Data synchronization interval`,
        'AUTO': `AUTO`,
        'MANUAL': `MANUAL`
    },
    'BUTTON': {
        'NEW_PATIENT': `Register`,
        'REGISTERED': `Complete`,
        'CANCEL': `Cancel`,
        'EDIT': `Edit`,
        'MEASUREMENT_COMPLETED': `Completed`,
        'ASSIGN': `Assign`,
        'MEASUREMENT_RESTART': `Restart`,
        'DEVICE_REGISTRATION': `Device registration`,
        'SEARCH_DEVICE': `Search device`,
        'CHANGE_DEVICE': `Change`,
        'REMOVE_DEVICE': `Remove`,
        'SELECT_DEVICE': `Select device`,
        'GET_PATIENT_INFO': `Get patient information`,
        'APPLY': `Apply`,
        'MEASUREMENT_END': `Yes, completed the measurement.`,
        'MEASUREMENT_EDIT_OK': `Yes`,
        'NO_MOVE': `No, I will leave without saving.`,
        'YES_MOVE': `Yes, I will leave without saving`,
        'TERMINATE_SELECTED_MEASUREMENTS': `Terminate Selected Measurements`
    },
    'RADIO': {
        'NEW_REGISTRATION': `New registration`,
        'RE_REGISTRATION': `Re-registration`,
        // 'NEW_REGISTRATION': `New<span style="font-size: 8px; margin-left: 2px;">registration</span>`,
        // 'RE_REGISTRATION': `Re<span style="font-size: 8px; margin-left: 2px;">registration</span>`,
    },
    'CHECKBOX': {
        'PATIENT_PACED': `Patient Paced`,
        'DNR': `DNR`,
        'ADULT': `Adult`,
        'PEDIATRIC': `Pediatric`,
        'NEONATAL': `Neonatal`
    },
    'MEASUREMENT_STATUS': {
        'NONE': `NONE`,
        'WAITING': `Waiting`,
        'RECODING_START': `Recording`,
        'RECODING_END': `Ended`,
        'COMPLETED': `Completed`,
        'DELETE': `Deleted`,
    },
    'DEVICE': {
        'ECG': `ECG`,
        'SPO2': `SpO2`,
        'TEMP': `Temp`,
        'BLOOD_PRESSURE': `Bp`,
        'RING_BLOOD_PRESSURE': `Ring Bp`,
        'CHARM_BLOOD_PRESSURE': `Charm Bp`,
    }
}
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.WAITING] = CONST.MEASUREMENT_STATUS.WAITING;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_START] = CONST.MEASUREMENT_STATUS.RECODING_START;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.RECODING_END] = CONST.MEASUREMENT_STATUS.RECODING_END;
CUSTOM.MEASUREMENT.STATUS.TITLE[CUSTOM.MEASUREMENT.STATUS.CODE.COMPLETED] = CONST.MEASUREMENT_STATUS.COMPLETED;