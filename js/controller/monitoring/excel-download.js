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
    const {UTIL: EXCEL_DOWNLOAD_UTIL, EVENT: EXCEL_DOWNLOAD_EVENT} = await import(`/js/custom/constant/util/monitoring/excel-download.js${ver_string}`);
    const html = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/excel-download.js${ver_string}`);
    const htmlForUnit = await import(`/template/${GBL.DESIGN.THEME}/content/unit.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/excel-download.js${ver_string}${String.generateRandom(6)}`);
    // 캐쉬때문에 문제가 발생(재로딩시)
    GBL.CONSTANTS.set(`LANGUAGE`, {'EXCEL_DOWNLOAD': LANGUAGE}, true);

    const _setAddEvent = function(content = `index`) {
        // let defaultStartDate = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        EXCEL_DOWNLOAD_UTIL.INFO.DEFAULT_START_DATE = new Date(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        EXCEL_DOWNLOAD_UTIL.INFO.DEFAULT_END_DATE = new Date(new Date().toString(`yyyy-MM-dd 23:59:59`));
        if (content === `index`) {
            EXCEL_DOWNLOAD_EVENT.INDEX();
        }
        else if (content === `data`) {
            EXCEL_DOWNLOAD_EVENT.DATA();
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
        EXCEL_DOWNLOAD_UTIL.INFO.DATA_TABLE_SELECTOR = `.recording-list`;
        EXCEL_DOWNLOAD_UTIL.INFO.DATA_TABLE_DESIGN = html.dataTable;
        EXCEL_DOWNLOAD_UTIL.INFO.PAGE_PER_DATA_COUNT = 10;
        EXCEL_DOWNLOAD_UTIL.INFO.PAGE_PER_PAGE_COUNT = 10;
        EXCEL_DOWNLOAD_UTIL.INFO.USE_PAGING = false;
        EXCEL_DOWNLOAD_UTIL.INFO.USE_DATA_EVENT = false;
        EXCEL_DOWNLOAD_UTIL.INFO.FORM_NAME = `searchForm`;
        EXCEL_DOWNLOAD_UTIL.GET_DATA();
    }

    return {
        index: index,
    };
};

export { promise }