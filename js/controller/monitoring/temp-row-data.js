`use strict`;
/**
 * @file 모니터링 처리 파일
 * @version 0.0.1
 * @description 모니터링 메뉴 처리 파일
 * @author zaid
 */

/**
 * 최종 처리는 비동기로 처리를 하는 함수(모듈 구조)
 * @description 최종 액션 처리는 비동기로 처리를 하는 함수
 *              최종 말단의 처리라 비동기로 처리하여, 흐름에 문제를 없게 한다.
 * @returns {object} 외부에서 연결이 필요한 함수를 전달
 */
const promise = async() => {
    const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
    const {UTIL: TEMP_ROW_DATA_UTIL, EVENT: TEMP_ROW_DATA_EVENT} = await import(`/js/custom/constant/util/monitoring/temp-row-data.js${ver_string}`);

    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/temp-row-data.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);

    const _setAddEvent = function(content = `index`) {
        // let defaultStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        // TEMP_ROW_DATA_UTIL.INFO.DEFAULT_START_DATE = new Date(new Date().add({hours: 24 * -1}).toString(`yyyy-MM-dd 23:59:59`));
        new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        TEMP_ROW_DATA_UTIL.INFO.DEFAULT_END_DATE = new Date(new Date().toString(`yyyy-MM-dd 23:59:59`));
        if (content === `index`) {
            TEMP_ROW_DATA_EVENT.INDEX();
            $(`.check-search-period-type`).each(function(index, item) {
                if ($(item).attr(`value`) === `choice`) {
                    $(item).trigger(`click`);
                    return;
                }
            })
        }
        else if (content === `data`) {
            TEMP_ROW_DATA_EVENT.DATA();
        }
    }
    const index = function(params = null) {
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), html.index, {});
        _setAddEvent();
        _runProcess();
        custom.etc.removeLoading();
    }

    const _runProcess = function() {
        TEMP_ROW_DATA_UTIL.INFO.DATA_TABLE_SELECTOR = `.recording-list`;
        TEMP_ROW_DATA_UTIL.INFO.DATA_TABLE_DESIGN = html.dataTable;
        TEMP_ROW_DATA_UTIL.INFO.PAGE_PER_DATA_COUNT = 10;
        TEMP_ROW_DATA_UTIL.INFO.PAGE_PER_PAGE_COUNT = 10;
        TEMP_ROW_DATA_UTIL.INFO.USE_PAGING = false;
        TEMP_ROW_DATA_UTIL.INFO.USE_DATA_EVENT = false;
        TEMP_ROW_DATA_UTIL.INFO.FORM_NAME = `searchForm`;
        TEMP_ROW_DATA_UTIL.GET_DATA();
    }

    return {
        index: index,
    };
};

export { promise }