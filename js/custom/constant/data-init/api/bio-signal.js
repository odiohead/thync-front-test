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
    'SELECT_TREND_PAGE': `/BioSignal/SelectBioSignalsTrendDataPage`,
    'SELECT_TREND_LIST': `/BioSignal/SelectBioSignalsGraphicalTrendDataList`,
    'SELECT_TREND_SUMMARY_PAGE': `/BioSignal/SelectBioSignalsSummaryTrendDataPage`,
    'SELECT_TREND_SUMMARY_LIST': `/BioSignal/SelectBioSignalsGraphicalSummaryTrendDataList`,
    'SELECT_EVENT_PAGE': `/BioSignal/SelectBioSignalEventSimplePage`,
    'SELECT_EVENT_PAGE_FOR_ORGAN_FOR_LIST': `/BioSignal/SelectOrganBioSignalEventSimpleList`,
    'SELECT_EVENT_PAGE_FOR_ORGAN_FOR_PAGE': `/BioSignal/SelectOrganBioSignalEventSimplePage`,
    'SELECT_TEMP_ROW_LIST': `/BioSignal/SelectTemperatureList`,
    'SELECT_EVENT_INFO': `/BioSignal/SelectBioSignalEvent`,
    'DELETE_EVENT_INFO': `/BioSignal/DeleteBioSignalEvent`,
    'UPDATE_EVENT_INFO': `/BioSignal/UpdateBioSignalEvent`,
    'UPDATE_EVENT_DATA': `/BioSignal/UpdateBioSignalEventData`,
    'INSERT_EVENT_INFO': `/BioSignal/InsertBioSignalEvent`,
    'SELECT_MERGE_DATA_PAGE': `/BioSignal/SelectBioSignalsMergePage`,
    'SELECT_ALARM_LEVEL_LIST': `/BioSignal/SelectBioSignalAlarmLevelList`,
    'SELECT_ARRHYTHMIA_CATEGORY_LIST': `/Measurement/SelectArrhythmiaCategoryList`,
    'SELECT_RECENT_ST_SEGMENT_INFO': '/BioSignal/SelectRecentStSegmentInfo',
    'SELECT_RECENT_MULTI_ST_SEGMENT_INFO': '/BioSignal/SelectRecentMultiStSegmentInfo',
}