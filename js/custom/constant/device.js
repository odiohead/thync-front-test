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
    DATA: {
        HEADER: {
            MESSAGE: {
                TITLE: "관리",
                INFO: "장치를 관리합니다."
            }
        },
        CONTENT_NAME: {
            index: "datas",
            deviceList : "deviceList",
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "device",
                    "name": "SelectDeviceRegisterPage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null,
                "type": "normal"
            }
        }
    },
    DESIGN_STATUS: {
        ECG: {
            'on': `online-mc`,
            'off': `offline-mc`,
            'low-battery': `low-battery-mc`,
            'lead-off': `lead-off-mc`,
            'disconnect': `disconnect-mc`,
            'selector': `.mc200m`
        },
        SPO2: {
            'on': `online-mp`,
            'off': `offline-mp`,
            'low-battery': `low-battery-mp`,
            'lead-off': `lead-off-mp`,
            'disconnect': `disconnect-mp`,
            'selector': `.mp100`
        },
        TEMP: {
            'on': `online-mt`,
            'off': `offline-mt`,
            'low-battery': `low-battery-mt`,
            'lead-off': `lead-off-mt`,
            'disconnect': `disconnect-mt`,
            'selector': `.mt100`
        },
        RING_BLOOD_PRESSURE: {
            'on': `online-sl`,
            'off': `offline-sl`,
            'low-battery': `low-battery-sl`,
            'lead-off': `lead-off-sl`,
            'disconnect': `disconnect-sl`,
            'selector': `.skylabs`
        },
        CHARM_BLOOD_PRESSURE: {
            'on': `online-sl`,
            'off': `offline-sl`,
            'low-battery': `low-battery-sl`,
            'lead-off': `lead-off-sl`,
            'disconnect': `disconnect-sl`,
            'selector': `.charm`
        }
    },
    INIT: function() {
        CONST.DATA.INFO.index.contentName = CONST.DATA.CONTENT_NAME.index;
    }
}
CONST.INIT();