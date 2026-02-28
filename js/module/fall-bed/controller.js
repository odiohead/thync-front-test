"use strict";

const promise = async () => {

    const {CONST: CONST} = await import(`/js/module/fall-bed/constant.js${ver_string}`);
    const {CONST: CONST_ADD} = await import(`/js/module/fall-bed/constant-add.js${ver_string}`);
    const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
    const {CONST: SOCKET_MEASUREMENT_CONST} = await import(`/js/custom/constant/socket-measurement.js${ver_string}`);
    const {EVENT: FALL_BED_EVENT, UTIL: FALL_BED_UTIL} = await import(`/js/module/fall-bed/util.js${ver_string}`);
    const {EVENT: BEEP_MULTI_EVENT, UTIL: BEEP_MULTI_UTIL} = await import(`/js/custom/constant/util/monitoring/beep-multi.js${ver_string}`);
    const html = await import(`/js/module/fall-bed/template/${CONST.DESIGN.THEME}/design.js${ver_string}`);
    const ignoreAuthAction = [];

    const pre = function() {
        return new Promise(function(resolve, reject) {
            let loadingEnd = function() {
                resolve(true);
            }
            let options = {
                files: [
                    `/js/module/fall-bed/assets/css/style.css${ver_string}`,
                ],
                errorAfterType: "stop",
                callback: loadingEnd
            }
            let fileLoading = new preFileLoading();
            fileLoading.setInit(options);
            fileLoading.run();
        });
    }
    const __changeLocation = function(measurementCode = null, location = null) {
        let selector = CONST.DESIGN.SELECTOR.PARENT.MONITORING.INDEX;
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            selector = CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.INDEX;
        }
        if (measurementCode === null || location === null) {
            return;
        }
        if ($(`#div${measurementCode}`).find(selector).length <= 0) {
            return;
        }
        $(`#div${measurementCode}`).find(`${selector} .location`).text(location);
        $(`#div${measurementCode}`).find(`${selector} .location`).attr(`title`, location);
    }
    const __changeLocationShow = function(measurementCode = null, showType = true) {
        if (showType === true) {
            $(`#div${measurementCode}`).find(`${selector} .location`).show();
        }
        else {
            $(`#div${measurementCode}`).find(`${selector} .location`).hide();
        }
    }
    const __changeClass = async function(measurementCode = null, className = `normal`, callback = null) {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${measurementCode}`);
        let _object = $(`#div${measurementCode}`);
        let selector = CONST.DESIGN.SELECTOR.PARENT.MONITORING.INDEX;
        if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
            selector = CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.INDEX;
        }
        if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
            selector = CONST.DESIGN.SELECTOR.PARENT.MONITORING.VITAL;
        }
        if (measurementCode === null) {
            return;
        }
        // 하드 코딩
        if ($(`#div${measurementCode}`).find(selector).length <= 0) {
            return;
        }
        $(`#div${measurementCode}`).find(`${selector} .fall-bed-for-monitoring-card`).removeClass(`${CONST_ADD.EVENT_TYPE.CLASS.NONE} ${CONST_ADD.EVENT_TYPE.CLASS.NORMAL} ${CONST_ADD.EVENT_TYPE.CLASS.WARNING}`);
        $(`#div${measurementCode}`).find(`${selector} .fall-bed-for-monitoring-card`).addClass(className);
        // 대시보드 > 목록 > 상세보기시에 한번 더 처리 한다.(하드 코딩)
        if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === measurementCode) {
            $(`.thync-measurement-monitor-for-focus`).find(`${CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.FOCUS} .fall-bed-for-monitoring-card`).removeClass(`${CONST_ADD.EVENT_TYPE.CLASS.NONE} ${CONST_ADD.EVENT_TYPE.CLASS.NORMAL} ${CONST_ADD.EVENT_TYPE.CLASS.WARNING}`);
            $(`.thync-measurement-monitor-for-focus`).find(`${CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.FOCUS} .fall-bed-for-monitoring-card`).addClass(className);
        }
        if (className === CONST_ADD.EVENT_TYPE.CLASS.WARNING) {
            _m.fallBedInfo.happened = true;
            // 모니터링 상세보기에서는 소리가 안나서 예외처리 필요
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) === -1) {
                BEEP_MULTI_UTIL.PLAY_FALL_BED();
            }
            FALL_BED_EVENT.CREATE_DEACTIVATE(measurementCode);
            GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${measurementCode}`, _m, true);
        }
        else if (className === CONST_ADD.EVENT_TYPE.CLASS.NONE) {
            // FALL_BED_UTIL.HIDE_FOR_NONE(measurementCode); // 낙상과 부정맥 해제했는데, 주석 처리 안한거 처리 2025.04.13
        }
        if (callback !== null) {
            await callback(measurementCode);
        }
    }
    const __changeEtc = function(_ob) {
        let _mC = _ob.find(`.thync-measurement-info`).attr(`data-unique-id`);
        let _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${_mC}`);
        let _c = CONST_ADD.EVENT_TYPE.CLASS.NONE;
        if (_m.fallUseInfo === CONST.STATUS.CODE.USE) {
            _c = CONST_ADD.EVENT_TYPE.CLASS.NORMAL;
            if (_m.fallBedInfo.happened === true) {
                _c = CONST_ADD.EVENT_TYPE.CLASS.WARNING;
            }
            __changeLocation(_mC, `-`);
        }
        __changeClass(_mC, _c);
    }
    const _createDiv = function(object = null, location = null) {
        let selector = CONST.DESIGN.SELECTOR.PARENT.MONITORING.INDEX;
        let top = CONST.DESIGN.SELECTOR.MARGIN.MONITORING.INDEX.TOP;
        let right = CONST.DESIGN.SELECTOR.MARGIN.MONITORING.INDEX.RIGHT;
        if (object === null) {
            return;
        }
        if (object.find(`.fall-bed-for-monitoring-card`).length <= 0) {
            if (MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) {
                selector = CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.INDEX;
                top = CONST.DESIGN.SELECTOR.MARGIN.DASHBOARD.INDEX.TOP;
                right = CONST.DESIGN.SELECTOR.MARGIN.DASHBOARD.INDEX.RIGHT;
                if ($(`${SOCKET_MEASUREMENT_CONST.SELECTOR.MEASUREMENT.NAME.FOCUS}`).length > 0 && GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) === object.find(`.thync-measurement-info`).attr(`data-unique-id`)) {
                    selector = CONST.DESIGN.SELECTOR.PARENT.DASHBOARD.FOCUS;
                    top = CONST.DESIGN.SELECTOR.MARGIN.DASHBOARD.FOCUS.TOP;
                    right = CONST.DESIGN.SELECTOR.MARGIN.DASHBOARD.FOCUS.RIGHT;
                }
            }
            if (MONITORING_CONST.MENU.NAME.MONITORING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && MONITORING_CONST.ACTION.MONITORING.VIEW.indexOf(GBL.CONSTANTS.get(`NOW_ACTION`)) !== -1) {
                selector = CONST.DESIGN.SELECTOR.PARENT.MONITORING.VITAL;
                top = CONST.DESIGN.SELECTOR.MARGIN.MONITORING.VITAL.TOP;
                right = CONST.DESIGN.SELECTOR.MARGIN.MONITORING.VITAL.RIGHT;
            }
            etc.setHtmlParsing(object.find(selector), html.fallBed, {type: GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.TYPE.toLowerCase(), top: top, right: right});
            // 최초에는 hide 로 디자인에 설정
            if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).FALL_BED.TYPE !== `SHORT`) {
                __changeLocationShow(object.find(`.thync-measurement-info`).attr(`data-unique-id`), true);
            }
        }
    }
    const _setInit = async function(selector = null) {
        let object = null;
        if (selector === null) {
            object = $(`.measurementIng`);
        }
        else {
            object = $(selector);
        }
        if (selector === null) {
            object.each(function(index, item) {
                _createDiv($(item));
                __changeEtc($(item));
            });
        }
        else {
            _createDiv(object);
            __changeEtc(object);
        }
    }

    const index = async function(setting = null) {
        let selector = null;
        if (setting.hasOwnProperty(`type`) === false) {
            return;
        }
        if (setting.type === `init`) {
            if (setting.hasOwnProperty(`selector`) === true) {
                selector = setting.selector;
            }
            _setInit(selector);
        }
        else if (setting.type === `change-location`) {
            __changeLocation(setting.measurementCode, setting.gateway.serialNumber);
        }
        else if (setting.type === `change-class`) {
            const _c = setting.hasOwnProperty(`callback`) === true ? setting.callback : null;
            const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${setting.measurementCode}`);
            if (setting.hasOwnProperty(`createTime`) === true && String.isNullOrWhitespace(setting.createTime) === false) {
                _m.fallBedInfo.happenedDatetime = setting.createTime;
                GBL.CONSTANTS.set(`GLOBAL.MEASUREMENT.${setting.measurementCode}`, _m, true);
            }
            await __changeClass(setting.measurementCode, setting.fallBed.className, _c);
        }
        else {
            __changeClass(setting.measurementCode, setting.fallBed.className);
            __changeLocation(setting.measurementCode, setting.gateway.serialNumber);
            //__changeLocation(setting.measurementCode, `${setting.gateway.serialNumber}/${setting.gateway.etc}`);
        }
    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index,
        pre: pre
    };
};

export { promise }
