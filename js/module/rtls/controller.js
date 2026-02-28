"use strict";

const promise = async () => {

    const {CONST: CONST} = await import(`/js/module/rtls/constant.js${ver_string}`);
    const html = await import(`/js/module/rtls/template/${CONST.DESIGN.THEME}/design.js${ver_string}`);
    const ignoreAuthAction = [];

    const _setRtls = async function(info) {
        // rtls 영역이 있는지 확인하고, 없으면 생성
        if ($(`#div${info.measurementCode} > .wave-cont .rtls-for-dashboard`).length <= 0) {
            etc.setHtmlParsing($(`#div${info.measurementCode} > .wave-cont`), html.rtls, {LOGO: CONST.DESIGN.LOGO});
        }
        $(`#div${info.measurementCode} > .wave-cont .rtls-for-dashboard span`).html(`${info.gateway.serialNumber}/${info.gateway.etc}`);
    }

    const index = function(setting = null) {
        let bloodPressureInfo = null;
        if(setting.measurementCode != null && setting.hasOwnProperty("gateway") === true && setting.gateway !== null) {
            _setRtls(setting);
        }

    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    };
};

export { promise }
