`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
const term = 1000 * 60 * 10; // 1000 * 60 * 10
const trendSearchTermByMeasurement = 1000 * 2;
export const UTIL = {
    'INIT': function () {
        const _c = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`);
        if (_c.SPECIAL.CHECKING_DISCONNECT_FOR_TEMP === true) {
            console.log("temp checking....");
            setInterval(UTIL._RUN, term);
        }
    },
    '_RUN': function () {
        const _v = {
            '_pt': {
                'now': 0,
                'total': 0
            },
            'measurementCodes': [],
            'intervalObj': null
        }
        // 목록의 측정을 가지고 온다.
        // 하나씩 1초 마다 실행을 한다.
        // 하나씩 실행을 위해, 실행 포인트 변수, 총 변수를 만든다.
        $(`.toggle-list.vitalize`).find(`.thync-measurement-info`).each(function (index, item) {
            if ($(item).attr(`data-use-device`).indexOf(CUSTOM.DEVICE.TYPE.STR.TEMP) !== -1) {
                _v.measurementCodes.push($(item).attr(`data-unique-id`));
            }
        });
        _v._pt.total = _v.measurementCodes.length;
        _v.intervalObj = setInterval(function () {
            if (_v._pt.total > 0 && _v._pt.total > _v._pt.now) {
                UTIL._RUN_INTERVAL(_v.measurementCodes[_v._pt.now++]);
            }
            else {
                clearInterval(_v.intervalObj);
            }
        }, trendSearchTermByMeasurement);
    },
    '_RUN_INTERVAL': function (measurementCode) {
        const passingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: measurementCode,
            pageNumber: 1,
            count: 1,
            startDateTime: new Date().addDays(-1).toString(`yyyy-MM-dd 00:00:00`),
            endDateTime:new Date().toString(`yyyy-MM-dd 23:59:59`),
            order: "DESC"
        }
        UTIL._RUN_PARSING(custom.request.api(BIO_SIGNAL_API.SELECT_TREND_PAGE, passingParams), measurementCode);
    },
    '_RUN_PARSING': function (response, measurementCode) {
        const _process = function () {
            $(`#div${measurementCode} .warning-temp`).removeClass(`warning min max check`);
            $(`#div${measurementCode} .warning-temp`).addClass(`warning check`);
            $(`#div${measurementCode} .card-header-view`).addClass(`warning check`);
        }
        // 데이타가 없거나, 값이 0일 경우 문제라고 표시를 해준다.
        if (response.bioSignalsTrendDataList === null || response.bioSignalsTrendDataList[0].temp === 0) {
            _process();
        }
        else {
            if (new Date(response.bioSignalsTrendDataList[0].tempDateTime) > new Date().addSeconds(term * -1 / 1000)) {
                _process();
            }
        }
    }
}
UTIL.INIT();