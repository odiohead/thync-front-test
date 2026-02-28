"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/constant/data-init/pre-design.js${ver_string}${String.generateRandom(6)}`);

let leftMenuForMonitoring = [
    {
        'useAction': [`vital`, `review`, `recording`, `recording-detail`, `report`, `report2`, 'alarm-setting', 'alarm-insert', 'excel-download', 'temp-row-data'],
        'datas': [
            {
                'name': LANGUAGE.SUB_MENU.MONITORING.VITAL,
                'class': `vital`,
                'data': {
                    'info': `{"datas": ["vital", "alarm-insert", "alarm-setting"]}`,
                    'location': `/monitoring/vital`
                }
            },
            {
                'name': LANGUAGE.SUB_MENU.MONITORING.REVIEW,
                'class': `review`,
                'data': {
                    'info': `{"datas": ["review"]}`,
                    'location': `/monitoring/review`
                }
            },
            {
                'name': LANGUAGE.SUB_MENU.MONITORING.RECORDING,
                'class': `recording`,
                'data': {
                    'info': `{"datas": ["recording", "recording-detail"]}`,
                    'location': `/monitoring/recording`
                }
            },
            {
                'name': LANGUAGE.SUB_MENU.MONITORING.REPORT,
                'class': `report`,
                'data': {
                    'info': `{"datas": ["report"]}`,
                    'location': `/monitoring/report`
                }
            }
        ]
    }
];

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const DATA_INIT = {
    'design': {
        'menuDataTable': `
            <nav class="nav">
                <ul class="main_depth gnb" id="side-menu">
                    {{#each datas}}
                    {{#customIf viewCheck '===' true}}
                    <li class="gnb_list {{class}} {{selected}}" data-info="{{data.info}}" data-location="{{data.location}}">
                        <a class="link" style="cursor: pointer; {{background}}">
                            <span class="icon"></span>
                            <span>{{{name}}}</span>
                        </a>
                    </li>
                     {{/customIf}}
                    {{/each}}
                </ul>            
            </nav>        
        `
    },
    'controller': {
        /**
         * @type {object}
         * @description 회원메뉴에 대한 설정(첫 데이타만 상세 설명을 한다.)
         */
        'patient': {
            /**
             * @type {object[]}
             * @description 회원메뉴 > 좌측 메뉴에 대한 설정
             */
            'leftMenu': [
                {
                    /**
                     * @type {string[]}
                     * @description 좌측메뉴가 보여져야할 메뉴명 리스트
                     */
                    'useAction': [`index`, `register`,`history`],
                    /**
                     * @type {object[]}
                     * @description 좌측메뉴 정보 리스트
                     */
                    'datas': [
                        {
                            /**
                             * @type {string}
                             * @description 메뉴명
                             */
                            'name': LANGUAGE.SUB_MENU.PATIENT.BED,
                            /**
                             * @type {string}
                             * @description 메뉴 아이콘 클래스명
                             *              예) #side-menu .vital .icon {
                             *                      mask-image: url(/assets/images/theme/thync/icon/vital.svg);
                             *                      -webkit-mask-image: url(/assets/images/theme/thync/icon/vital.svg);
                             *                  }
                             */
                            'class': `bed`,
                            /**
                             * @type {object}
                             * @description 메뉴 어떤 액션에 선택표시여부 /링크명
                             */
                            'data': {
                                /**
                                 * @type {string}
                                 * @description json parse 전의 문자열로 어떤 액션에 선택 표시를 할지, 대응되는 액션 목록
                                 */
                                'info': `{"datas": ["index"]}`,
                                /**
                                 * @type {string}
                                 * @description 해당 메뉴의 링크명
                                 */
                                'location': `/patient/index`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.PATIENT.NEW,
                            'class': `register`,
                            'data': {
                                'info': `{"datas": ["register"]}`,
                                'location': `/patient/register`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.PATIENT.HISTORY,
                            'class': `history`,
                            'data': {
                                'info': `{"datas": ["history"]}`,
                                'location': `/patient/history`
                            }
                        }
                    ]
                }
            ]
        },
        'monitoring': {
            'leftMenu': Array.deepCopy(leftMenuForMonitoring)
        },
        'admin-setting': {
            'leftMenu': [
                {
                    'useAction': [`organ`, `user`, `ward`, `alarm`, 'device', 'theme', 'dashboard', 'gateway', 'emr'],
                    'datas': [
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.ORGANIZATION,
                            'class': `organ`,
                            'data': {
                                'info': `{"datas": ["organ"]}`,
                                'location': `/admin-setting/organ`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.ACCOUNT,
                            'class': `user`,
                            'data': {
                                'info': `{"datas": ["user"]}`,
                                'location': `/admin-setting/user`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.WARD,
                            'class': `ward`,
                            'data': {
                                'info': `{"datas": ["ward"]}`,
                                'location': `/admin-setting/ward`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.ALARM,
                            'class': `alarm`,
                            'data': {
                                'info': `{"datas": ["alarm"]}`,
                                'location': `/admin-setting/alarm?mode=hr`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.DEVICE,
                            'class': `device`,
                            'data': {
                                'info': `{"datas": ["device"]}`,
                                'location': `/admin-setting/device`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.THEME,
                            'class': `theme`,
                            'data': {
                                'info': `{"datas": ["theme"]}`,
                                'location': `/admin-setting/theme`
                            }
                        },
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.DASHBOARD,
                            'class': `dashboard`,
                            'data': {
                                'info': `{"datas": ["dashboard"]}`,
                                'location': `/admin-setting/dashboard`
                            }
                        },
                        // {
                        //     'name': LANGUAGE.SUB_MENU.ADMIN.GATEWAY,
                        //     'class': `gateway`,
                        //     'data': {
                        //         'info': `{"datas": ["gateway"]}`,
                        //         'location': `/admin-setting/gateway`
                        //     }
                        // }
                        {
                            'name': LANGUAGE.SUB_MENU.ADMIN.EMR,
                            'class': `emr`,
                            'data': {
                                'info': `{"datas": ["emr"]}`,
                                'location': `/admin-setting/emr`
                            }
                        },
                    ]
                }
            ]
        }
    },
    'MONITORING_SUB_MENU_CHANGE': function () {
        const _e = custom.etc.getFunctionEnvironment();
        if (GBL.CONSTANTS.get(`NOW_CONTROLLER`) === `monitoring`) {
            if (_e.EXCEL_DOWNLOAD_FOR_TREND === true || _e.SPECIAL.ROW_DATA_FOR_TEMP === true) {
                DATA_INIT.controller.monitoring.leftMenu = Array.deepCopy(leftMenuForMonitoring);
                if (_e.EXCEL_DOWNLOAD_FOR_TREND === true) {
                    DATA_INIT.controller.monitoring.leftMenu[0].datas.push({
                        'name': LANGUAGE.SUB_MENU.MONITORING.DOWNLOAD,
                        'class': `download`,
                        'data': {
                            'info': `{"datas": ["excel-download"]}`,
                            'location': `/monitoring/excel-download`
                        }
                    })
                }
                if (_e.SPECIAL.ROW_DATA_FOR_TEMP === true) {
                    DATA_INIT.controller.monitoring.leftMenu[0].datas.push({
                        'name': LANGUAGE.SUB_MENU.MONITORING.TEMP,
                        'class': `temp-data`,
                        'data': {
                            'info': `{"datas": ["temp-row-data"]}`,
                            'location': `/monitoring/temp-row-data`
                        }
                    })
                }
            }
            else {
                DATA_INIT.controller.monitoring.leftMenu = Array.deepCopy(leftMenuForMonitoring);
            }
        }
        // 개인정보강화를 위해 관리자의 장비관리 부분을 뺀다.
        // 현재 삼성서울병원에만 해당
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            DATA_INIT.controller['admin-setting'].leftMenu[0].datas = DATA_INIT.controller['admin-setting'].leftMenu[0].datas.filter(item => (item.class === 'ward' || item.class === 'alarm'));
        }
    }
}