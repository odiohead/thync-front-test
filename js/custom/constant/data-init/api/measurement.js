"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const API = {
    'SELECT_MEASUREMENT_INFO_PAGE': "/Measurement/SelectMeasurementInfoPage",
    'SELECT_MEASUREMENT_INFO_LIST': "/Measurement/SelectMeasurementInfoList",
    'SELECT_MEASUREMENT_INFO_DETAIL': "/Measurement/SelectMeasurementInfoDetail",
    'SELECT_MEASUREMENT_ALARM': "/Measurement/SelectAlarmSettingMeasurement",
    'INSERT_MEASUREMENT_INFO': "/Measurement/InsertMeasurementInfo",
    'DELETE_MEASUREMENT_INFO': "/Measurement/DeleteMeasurementInfo",
    'UPDATE_MEASUREMENT_INFO': "/Measurement/UpdateMeasurementInfo",
    'UPDATE_MEASUREMENT_INFO_STATUS': "/Measurement/UpdateMeasurementInfoStatus",
    'UPDATE_MEASUREMENT_ALARM': "/Measurement/UpdateAlarmSettingMeasurement",
    'UPDATE_MEASUREMENT_RESPOND': "/Measurement/UpdateMeasurementInfoResponseStatus",
    'UPDATE_MEASUREMENT_ALARM_STATUS': "/Measurement/UpdateMeasurementInfoAlarmStatus",
    'INSERT_MEASUREMENT_INSERT_DEVICE_INFO': "/Measurement/InsertDeviceInfo",
    'INSERT_MEASUREMENT_UPDATE_DEVICE_INFO': "/Measurement/UpdateDeviceInfo",
    'INSERT_MEASUREMENT_DELETE_DEVICE_INFO': "/Measurement/DeleteDeviceInfo",
    'SELECT_INTEGRATED_DATA_INFO_LIST': "/Measurement/SelectIntegratedDataInfoList",
    'SELECT_INTEGRATED_DATA_INFO_PAGE': "/Measurement/SelectIntegratedDataInfoPage",
    'SELECT_INTEGRATED_DATA_INFO_DETAIL': "/Measurement/SelectIntegratedDataInfoDetail",
    'SELECT_ACTIVITY_LEVEL_LIST': "/Measurement/SelectActivityLevelList",
    'SELECT_HEART_RATE_LIST': "/Measurement/SelectHeartRateList",
    'SELECT_EWS_LIST': "/Measurement/SelectEwsList",
    'SELECT_TEMPERATURE_LIST': "/Measurement/SelectTemperatureList",
    'SELECT_SPO2_LIST': "/Measurement/SelectSpO2List",
    'SELECT_RESP_LIST': "/Measurement/SelectRespList",
    'SELECT_DEVICE_LAST_DATA': "/Measurement/SelectDeviceLastData",
    'SELECT_ROOM_PATIENT_LIST': "/Measurement/SelectSickRoomPatientList",
    'SELECT_ARRHYTHMIA_DESCRIPTION_LIST': "/Measurement/SelectArrhythmiaDescriptionList",
    'SELECT_ARRHYTHMIA_EVENT_LIST': "/Measurement/SelectArrhythmiaEventList",
    'SELECT_ARRHYTHMIA_ALARM_SETTING': "/Measurement/SelectArrhythmiaAlarmSetting",
    'UPDATE_ARRHYTHMIA_ALARM_SETTING': "/Measurement/UpdateArrhythmiaAlarmSetting",
    'SELECT_ARRHYTHMIA_SETTING_INFO': "/Measurement/SelectArrhythmiaSettingInfo",
    'UPDATE_ARRHYTHMIA_SETTING_INFO': "/Measurement/UpdateArrhythmiaSettingInfo",
    'SELECT_ARRHYTHMIA_ALARM_PARAM_LIST': "/Measurement/SelectArrhythmiaAlarmParamList",
    'SELECT_ARRHYTHMIA_ALARM_LIST': "/Measurement/SelectArrhythmiaAlarmList",
    'UPDATE_ARRHYTHMIA_ALARM': "/Measurement/UpdateArrhythmiaAlarm",
    'SELECT_ORG_ARRHYTHMIA_ALARM_LIST': "/Measurement/SelectOrgArrhythmiaAlarmList",
    'UPDATE_ORG_ARRHYTHMIA_ALARM_LIST': "/Measurement/UpdateOrgArrhythmiaAlarm",
    'SELECT_ALARM_SETTING_ORG': "/Measurement/SelectAlarmSettingOrg",
    'UPDATE_ALARM_SETTING_ORG': "/Measurement/UpdateAlarmSettingOrg",
    'SELECT_ALARM_CLEAR_STATUS': "/Measurement/SelectAlarmClearStatus",
    'UPDATE_ALARM_CLEAR_STATUS': "/Measurement/UpdateAlarmClearStatus",
    'SELECT_ALARM_CLEAR_ORG': "/Measurement/SelectAlarmClearOrg",
    'UPDATE_ALARM_CLEAR_ORG': "/Measurement/UpdateAlarmClearOrg",
    'GLOBAL': {
        'SELECT': "/Global/SelectGlobalSetting",
        'INSERT': "/Global/InsertGlobalSetting",
        'UPDATE': "/Global/UpdateGlobalSetting"
    },
}