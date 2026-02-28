`use strict`;
/**
 * @file SELECT-BOX 공통 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 SELECT-BOX 공통 생성 처리 파일
 * @author teo
 */

const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} WARD 각 메뉴의 기메뉴의 SELECT-BOX 공통 생성 관련 처리 정의
 * @description 각 메뉴의 화면에서 메뉴의 SELECT-BOX 공통 생성 유틸 함수 정의
 */
export const UTIL = {
    _MAKE_SELECT_BOX: function (selectedInfo, selector = {
        'parent': `.ward-select-box-button`,
        'box': `.select-ward-box`,
        'option-list': `.option-list`,
        'option-item': `.option-item`,
        'label': `.label`,
        'selected-class': `selected`,
        'box-id': 'wardSelectBoxButton'
    }, size = {
        'width': `width: 216px;`,
        'height': `height: 32px`,
        'margin-left': `margin-left: 20px;`,
    }, callback = null) {
        // 병동 셀렉트 박스 추가
        const selectBoxCallback = function (choiceBox) {
            let selectObj = $(choiceBox).parent().parent();
            selectObj.children(".check").val($(choiceBox).data("wardCode"));
            if (callback !== null) {
                callback(choiceBox);//GBL.CONSTANTS.set(`MONITORING.allBedDatas`, null, true);
            }
            etc.move(`${document.location.pathname}?wardCode=${$(choiceBox).data("wardCode")}`, true);
            // history.pushState(null, "seers", `/monitoring/index?wardCode=${$(choiceBox).data("wardCode")}`);
            // GBL.CONSTANTS.set(`MONITORING.allBedDatas`, null, true);
            // custom.etc.runUnsubscribe();
            // index(String.getUrlParam(document.location.search));
        }
        let selectData ={
            list : GBL.CONSTANTS.get(`GLOBAL.ALL_WARD_DATAS`),
        }
        UTIL.SET_WARD_SELECT_BOX(selectData, selectedInfo.wardCode, selector, size);
        SELECT_BOX_EVENT.ON_CLICK(selector.box, selector['option-list'], selector['option-item'], selector.label, selector['selected-class'], selectBoxCallback, function(selectedObj) {
            if (selectedObj.hasClass(`device-select-box`) === false) {
                return true;
            }
            return false;
        });
    },
    /**
     *
     * @param {returnType} string 병동 SELECT-BOX 공통 HTML TEXT
     * @param {object} MY_WARD_CODE
     * @returns {object}
     */
    SET_WARD_SELECT_BOX: function (SELECT_DATA = null, MY_CODE = null, selector, size) {
        const _l = GBL.CONSTANTS.get(`LANGUAGE`);
        $(selector.parent).append(etc.setHtmlParsing(null, UTIL._GET_HTML, {selector: selector, size: size}, false));
        let selectHtml = "";
        if (SELECT_DATA.hasOwnProperty(`list`) === false) {
            selectHtml += `<li class="${custom.etc.selectorToDomParsing(selector['option-item'])} default-background default-select-color">${_l.BASE.WORD.NO_DATA}</li>`;
            $(selector.parent).children(selector['option-list']).html("");
            $(selector.parent).children(selector['option-list']).html(selectHtml);
        }
        else {
            if (SELECT_DATA.hasOwnProperty(`list`) === true && SELECT_DATA.list !== null) {
                if (SELECT_DATA.list.length > 0) {
                    let myWardExist = true; // 디비상으로 계정 입력시, 다른 기관의 병동코드일 경우가 있어 추가함.(병동일 경우에만)
                    for (let i = 0; i < SELECT_DATA.list.length; i++) {
                        selectHtml += `<li class="${custom.etc.selectorToDomParsing(selector['option-item'])} default-background default-select-color" data-type="ward" data-ward-code="${SELECT_DATA.list[i].wardCode}">${SELECT_DATA.list[i].ward}</li>`;
                        if (myWardExist === true) {
                            if (SELECT_DATA.list[i].wardCode == MY_CODE) {
                                $(selector.box).children(selector['label']).text(SELECT_DATA.list[i].ward);
                                $(selector.box).children(".check").val(SELECT_DATA.list[i].wardCode);
                            }
                        }
                        else {
                            $(selector.box).children(selector['label']).text(SELECT_DATA.list[0].ward);
                            $(selector.box).children(".check").val(SELECT_DATA.list[0].wardCode);
                        }
                    }
                }
                else {
                    selectHtml += `<li class="${custom.etc.selectorToDomParsing(selector['option-item'])} default-background default-select-color">${_l.BASE.WORD.NO_DATA}</li>`;
                }
            }
            $(selector.box).children(selector['option-list']).html("");
            $(selector.box).children(selector['option-list']).html(selectHtml);
        }
    },
    _GET_HTML: `
        <div class="{{selectorToDomParsing selector.box}} sort-type-select default-background" id="{{selector.box-id}}">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="{{selectorToDomParsing selector.label}} font-size-14  default-select-color font-weight-500 select-box-text" >{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</button>
            <ul class="{{selectorToDomParsing selector.option-list}} default-background font-size-14 default-select-color" style="">                                 
            </ul>
            <style>
                {{selector.box}} {
                    {{size.width}}
                    {{size.height}}
                    border: 1px solid var(--disabled);
                    cursor: pointer;
                    {{size.margin-left}}
                    background: var(--white);
                }
                {{selector.box}} {{selector.label}}::after {
                    content: '';
                    width: 12px;
                    height: 6px;
                    position: absolute;
                    background: url(/assets/images/theme/thync/arrow.svg) no-repeat;
                    top: 50%;
                    right: 20px;
                    transition: 0.3s;
                    transform: translateY(-50%);
                }
                {{selector.box}}.{{selector.selected-class}} {{selector.label}}::after {
                    transform: rotateX(180deg);
                }
                {{selector.box}}.{{selector.selected-class}} {
                    border: 1px solid var(--primary);
                    border-bottom: 1px solid var(--white);
                    box-shadow: 3px 3px 6px rgb(0 0 0 / 20%);
                }
                {{selector.box}} {{selector.option-list}} {
                    width: 100%;
                    padding: 8px 0;
                    left: -1px;
                    border: 1px solid var(--primary);
                    border-top: none;
                    box-shadow: 3px 3px 3px rgb(0 0 0 / 10%);
                    color: #000;
                    overflow: hidden;
                    display: none;
                    position: relative;
                    z-index: 100;
                }
                {{selector.box}} {{selector.label}} {
                    display: flex;
                    align-items: center;
                    width: inherit;
                    height: inherit;
                    border: 0 none;
                    outline: 0 none;
                    padding-left: 16px;
                    cursor: pointer;
                    position: relative;
                }
                {{selector.box}} {{selector.option-item}} {
                    width: 100%;
                    padding: 10px 15px;
                    display: flex;
                    justify-content: space-between;
                }
                {{selector.box}} {{selector.option-item}}.{{selector.selected-class}} {
                    background: var(--primary);
                    color: var(--white);
                }
            </style>
        </div>    
    `
}