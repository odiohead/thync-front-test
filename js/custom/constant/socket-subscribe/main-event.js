"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: SOCKET_SUBSCRIBE_CONST} = await import(`/js/custom/constant/socket-subscribe/constant.js${ver_string}`);
const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
const {UTIL: DEVICE_CONNECT_UTIL} = await import(`/js/custom/constant/util/monitoring/device-connect.js${ver_string}`);
const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
const {UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
const {CONST: FALL_BED_CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const SUBSCRIBE_FUNC = function(message) {
    if(message.hasOwnProperty("eventType") === true) {
        // /**
        //  * 병동 이벤트
        //  */
        // if (message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.WARD) {
        //     /**
        //      * 초기 병동/병실/병상 등록, 수정, 삭제 후 전달되는 푸시 처리, 현재는 거의 사용 안하는 상태
        //      */
        //     Seers.Loader.moduleLoad("ward-room-bed-change", "index", message.wardList);
        // }



        /**
         * 측정 이벤트(빨강 경보 해제 포함)
         */
        if (message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.MEASUREMENT) {
            /**
             * 모니터링, 대시보드에서 측정 등록, 수정, 삭제 후 전달되는 푸시 처리
             * 속도 개선을 위해서, 전 메뉴에서 처리를 한다.
             */
            Seers.Loader.moduleLoad("measurement-change", "index", message.measurementInfo);
        }
        /**
         * 병동/병실/병상 이벤트
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.WARD) {
            /**
             * 초기 병동/병실/병상 등록, 수정, 삭제 후 전달되는 푸시 처리, 현재는 거의 사용 안하는 상태
             */
            Seers.Loader.moduleLoad("ward-room-bed-change", "index", message.wardList);
        }
        /**
         * 알람 이벤트
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.MEASUREMENT_ALARM) {
            /**
             * 측정의 각종 설정 후 전달되는 푸시 처리
             */
            // if (url.getNowController().toLowerCase().indexOf("monitoring") !== -1) {
                Seers.Loader.moduleLoad(`alarm-change`, `index`, message.measurementAlarmSetting);
            // }
        }
        /**
         * 알람해제 관련 이벤트
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.PAUSE_ALARM) {
            Seers.Loader.moduleLoad(`pause-change`, `index`, message.alarmClearStatus);
        }
        /**
         * 공지 관련 이벤트
         */
        else if(GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).NOTICE.IS_USE === true && message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.NOTICE_ALARM) {
            Seers.Loader.moduleLoad(`socket-for-notice`, `index`, message.notice);
            /*
{
   "eventType":60,
   "apiServerInfoList":null,
   "gatewayFwInfo":null,
   "measurementInfo":null,
   "wardList":null,
   "measurementAlarmSetting":null,
   "arrhythmiaSettingInfo":null,
   "alarmClearStatus":null,
   "serialNumber":null,
   "organization":null,
   "notice":{
      "noticeId":0,
      "noticeCode":"THYNC_NOTICE_240724152449_V4W0",
      "organizationCode":"THYNC",
      "recordUserCode":"THYNC_sa.zaid.yoon2",
      "title":"긴급 서버 점검",
      "body":"\n                        일시: 2024-07-24 ~ 2024-07-25\n                        내용: 서버 업데이트\n                    ",
      "targetType":1,
      "dateTime":"2024-07-24 15:24:48",
      "modifyDateTime":null,
      "organizationName":null,
      "recordUserName":null,
      "noticeStartDateTime":"2024-07-23 00:00:00",
      "noticeEndDateTime":"2024-07-24 00:00:00"
   },
   "bloodPressureDeviceInfoList":null,
   "bloodPressureSetting":null
}
             */
        }

        /**
         * 장비 상태변경 관련 이벤트
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.DEVICE_ALARM) {
            if (message.hasOwnProperty("deviceStatusInfo") === true && message.deviceStatusInfo !== null) {
                DEVICE_CONNECT_UTIL.RUN_CHANGE(message.deviceStatusInfo);
            }
        }

        /**
         * 중앙모니터 설정 - 레이아웃 정보 변경, 1차 버전 페이지 새로고침, 2차(예정) 해당 영역만 바꿔 새로고침 최소화되게..
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.LAYOUT.ADD || message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.LAYOUT.UPDATE || message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.LAYOUT.DELETE) {
            const _t = String.getUrlParam(location.search);
            const wardCode = _t.hasOwnProperty(`wardCode`) === true ? _t.wardCode : null;
            if (message.displayInfo.organizationCode === GBL.ACCOUNT.INFO.organizationCode) {
                if (MONITORING_CONST.MENU.NAME.DASHBOARD_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    GBL.CONSTANTS.set(`FULL_MONITORING.RELOAD_TIME_STAMP`, Date.getNowStamp(), true);
                }
                if (message.displayInfo.wardCode === wardCode && MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                    Seers.Loader.directControllerLoadForNonePre(`full-monitoring`, `reloadForSelect`);
                }
            }
        }

        /**
         * 중앙모니터 설정 - 병상 정보 변경, 1차 버전 페이지 새로고침, 2차(예정) 해당 영역만 바꿔 새로고침 최소화되게..
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.BED.ADD || message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.BED.UPDATE || message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.CENTRAL_MONITOR.BED.DELETE) {
            const _backProcessDateStamp = GBL.CONSTANTS.get(`FULL_MONITORING.RELOAD_TIME_STAMP`, Date.getNowStamp(), true);
            // 현재 중앙모니터 설정에서 설정완료 시, 레이아웃 변경과 병상 정보를 동시에 처리를 하고 있어 둘다 실행이 되지 않게 예외를 둠.
            // 둘다 처리가 되는 부분인 병상 순위 변경에 대한 부분 처리를 어떻게 할지? 고민이 필요.
            // 이때는 동시에 두개가 처리가 되는 현상이 발생됨(대응시 사전 정보를 알기위해 정리)
            if (_backProcessDateStamp === null || _backProcessDateStamp + 100 < Date.getNowStamp() || (message.sickBedDisplayCodeList !== null && message.sickBedDisplayCodeList.length > 1)
            ) {
                Seers.Loader.directControllerLoadForNonePre(`full-monitoring`, `reloadForSelectOnCheck`, message);

            }
        }
        /**
         * 낙상 해제 이벤ㄷ
         */
        else if(message.eventType === SOCKET_SUBSCRIBE_CONST.EVENT_TYPE.CODE.FALL_RESPONSE) {
            // 다른 기관에서 처리된 측정의 낙상 정보 이벤트가 모든 기관에 뿌려진다.
            // 그래서 예외처리가 필요하다.
            const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${message.measurementCode}`);
            if (String.isNullOrWhitespace(_m) === false) {
                if (_m.fallUseInfo === FALL_BED_CONST_ADD.ACTIVE_TYPE.YES) {
                    if (message.fallEventStatus === SOCKET_MEASUREMENT_CONST.RESPOND.CODE.ING) {
                        FALL_BED_UTIL.DEACTIVATE_RUN(message.measurementCode);
                    }
                }
            }
        }
    }

    // 아래 데이타는 signal 구독시 오는 정보인데, stompOnMessageReceived 에서 담아둔 큐에서 실행시 여기로도 오기에 성격도 맞고 해서 주가했던것임
    // 운영서버 반영이 backend 가 되기 전까지는 유지한다.
    if (message.hasOwnProperty("deviceStatusInfo") === true && message.deviceStatusInfo !== null) {
        DEVICE_CONNECT_UTIL.RUN_CHANGE(message.deviceStatusInfo);
    }
}