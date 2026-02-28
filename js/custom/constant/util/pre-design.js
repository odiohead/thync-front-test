`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {DATA_INIT: PRE_DESIGN_DATA} = await import(`/js/custom/constant/data-init/pre-design.js${ver_string}${String.generateRandom(6)}`);
const {CONST: LAYOUT_CONST} = await import(`/js/module/layout/constant.js${ver_string}`);
/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'HEADER': {
        /**
         * 헤더 내용 처리 함수
         * @param {string} selector jquery에 대응하는 선택자 정보(# . 모두 포함)
         * @param {string} html 헤더 메뉴 디자인
         * @param {function} callback 디자인 처리 후, 처리해야할 함수
         * @param {boolean} clear selector 에 작성된 html을 지울지 여부
         * @param {object} parsingValue html 에 반영될 값 저의
         * @description 헤더 내용 처리 함수
         * @returns {void}
         */
        'set': function(selector = null, html, callback = null, clear = true, parsingValue = {}) {
            if (clear === true) {
                $(`${selector}`).html(``);
            }
            etc.setHtmlParsing($(`${selector}`), html, parsingValue, true, callback);
        }
    },
    'LEFT': {
        /**
         * 레프트 내용 처리 함수
         * @param {string} selector jquery에 대응하는 선택자 정보(# . 모두 포함)
         * @param {function} callback 디자인 처리 후, 처리해야할 함수
         * @param {boolean} clear selector 에 작성된 html을 지울지 여부
         * @description 레프트 내용 처리 함수
         * @returns {void}
         */
        'set': function(selector = null, callback = null, clear = true) {
            const _menuAuthCheck = function (controllerName = null) {
                let checkValue = false;
                if(controllerName === null){
                    return checkValue;
                }
                let systemAdminMenu = [
                    {controller : "organ" , level : [1]},
                    {controller : "user" , level : [1]},
                    {controller : "ward" , level : [1]},
                    {controller : "alarm" , level : [1]},
                    {controller : "device" , level : [1]},
                    {controller : "theme" , level : [1]},
                    {controller : "gateway" , level : [1]},
                    {controller : "dashboard" , level : [1]}
                ]; // zaid , teo , ella , admin 계정에만 표시되게 설정
                if (GBL.ACCOUNT.INFO.organizationCode !== `SEERS`) {
                    systemAdminMenu = [
                        {controller : "organ" , level : [1]},
                        {controller : "user" , level : [1]},
                        {controller : "ward" , level : [1]},
                        {controller : "alarm" , level : [1]},
                        {controller : "device" , level : [1]},
                        {controller : "theme" , level : [1]},
                        {controller : "gateway" , level : [100]} ,
                        {controller : "dashboard" , level : [100]}
                    ]; // zaid , teo , ella , admin 계정에만 표시되게 설정
                }
                if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_MENU === true) {
                    systemAdminMenu.push({controller : "emr" , level : [1]});
                }
                for(let i = 0; i < systemAdminMenu.length;i++){
                    if(systemAdminMenu[i].controller == controllerName && (systemAdminMenu[i].level <= GBL.ACCOUNT.INFO.level || GBL.ACCOUNT.INFO.id.indexOf("zaid") !== -1 || GBL.ACCOUNT.INFO.id.indexOf("teo") !== -1 || GBL.ACCOUNT.INFO.id.indexOf("ella") !== -1 )){
                        checkValue = true;
                    }
                }
                return checkValue;
            }
            // let controller = GBL.WINDOW_HISTORY_STATE.GET_NOW_CONTROLLER(0, true);
            // let action = GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION(0, true);
            let controller = GBL.CONSTANTS.get(`NOW_CONTROLLER`);
            let action = GBL.CONSTANTS.get(`NOW_ACTION`);
            let left = null;
            let parsing = null;
            let menuPoint = -1;
            PRE_DESIGN_DATA.MONITORING_SUB_MENU_CHANGE();
            if (PRE_DESIGN_DATA.controller.hasOwnProperty(controller) === true) {
                left = PRE_DESIGN_DATA.controller[controller];
                for (let i = 0; i < left.leftMenu.length; i++) {
                    if (left.leftMenu[i].useAction.indexOf(action) !== -1) {
                        menuPoint = i;
                        break;
                    }
                }
                if ($(`${GBL.DESIGN.SUB_MENU_NAME}`).length > 0) {
                    if (clear === true) {
                        $(`${GBL.DESIGN.SUB_MENU_NAME}`).remove();
                    }
                }
                if (menuPoint !== -1) {
                    let datas = Array.deepCopy(left.leftMenu[menuPoint].datas);
                    for (let i = 0; i < datas.length; i++) {
                        let actions = JSON.parse(datas[i].data.info);
                        datas[i].selected = ``;
                        if (actions.datas.indexOf(action) !== -1) {
                            datas[i].selected = ` selected`;
                            if(CUSTOM.DESIGN.CUSTOM_YN === 1){
                                datas[i].background = `background : ${CUSTOM.DESIGN.SUB_MENU_COLOR}`;
                            }
                        }
                        // 모니터링일 경우에는 현재 선택된 측정코드를 세팅한다.
                        if (controller === `monitoring`) {
                            datas[i].data.location = `${datas[i].data.location}?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`;
                        }
                        datas[i].viewCheck = true;
                        if(controller === `admin-setting`){
                            datas[i].viewCheck = _menuAuthCheck(datas[i].class);
                        }

                    }
                    parsing = {
                        datas: datas
                    }
                    etc.setHtmlParsing($(`${selector}`), PRE_DESIGN_DATA.design.menuDataTable, parsing, true, callback, `prepend`);
                    // 설정한 좌측메뉴의 링크설정
                    LAYOUT_CONST.EVENT.HEADER_SETTING(`.gnb_list`, `leftMenu`);
                }
            }
            else {
                $(".nav").hide();
            }
        }
    }
}