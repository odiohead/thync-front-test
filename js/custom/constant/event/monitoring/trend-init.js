"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보를 정의 하는 파일
 * @author zaid
 */


const _language = GBL.CONSTANTS.get(`LANGUAGE`);
export const UTIL = {
    '_SET_INIT': function(key = `MONITORING_VITAL`, refreshFunc = null, refreshFuncAfterAction = `RUN_TREND_CHART_ON_MONITORING_VITAL`) {
        UTIL._SET_CHECK();
        UTIL._SET_KEY(key);
        UTIL._SET_REFRESH_FUNCTION(refreshFunc, refreshFuncAfterAction);
    },
    '_SET_CHECK': function() {
        const _m = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        DATA._CHECK.START = new Date(new Date(_m.startDateTime).toString(`yyyy-MM-dd 00:00:00`));
        DATA._CHECK.END = new Date(_m.endDateTime) > new Date() ? new Date(new Date().toString(`yyyy-MM-dd 23:59:59`)) : new Date(new Date(_m.endDateTime).toString(`yyyy-MM-dd 23:59:59`));
        DATA._PT = {
            'START': Array.deepCopy(DATA._CHECK.START),
            'END': Array.deepCopy(DATA._CHECK.END)
        };
        if (DATA._VIEW_MODE !== `all`) {
            const checkStart = new Date(new Date().toString('yyyy-MM-dd 00:00:00'));
            const check = new Date(_m.endDateTime) > new Date() ? new Date() : new Date(_m.endDateTime);
            for (let i = 0; i < 24; i = i + Number(DATA._VIEW_MODE)) {
                let _c = Array.deepCopy(checkStart);
                const start = _c.addHours(i);
                _c = Array.deepCopy(checkStart);
                const end = _c.addHours(i + Number(DATA._VIEW_MODE)).addSeconds(-1);
                if (start <= check && check <= end) {
                    DATA._CHECK.END = end;
                    DATA._PT.END = Array.deepCopy(DATA._CHECK.END);
                    break;
                }
            }
        }
        let _e = Array.deepCopy(DATA._PT.END);
        DATA._SEARCH = {
            'START': Array.deepCopy(_e.addHours(Number(DATA._VIEW_MODE) * -1).addSeconds(1)),
            'END': Array.deepCopy(DATA._PT.END)
        };
    },
    '_SET_KEY': function(key = `MONITORING_VITAL`) {
        DATA._MODE = key;
    },
    '_SET_REFRESH_FUNCTION': function(refreshFunc = null, refreshFuncAfterAction = null) {
        DATA._REFRESH_FUNCTION[DATA._MODE] = refreshFunc;
        DATA._REFRESH_FUNCTION_AFTER_ACTION[DATA._MODE] = refreshFuncAfterAction;
    }
}
export const DATA = {
    '_PT': {
        'START': null,
        'END': null
    },
    '_CHECK': {
        'START': null,
        'END': null
    },
    '_SEARCH': {
        'START': null,
        'END': null
    },
    '_REFRESH_FUNCTION': {
        'MONITORING_VITAL': null,
        'DASHBOARD_VITAL': null
    },
    '_REFRESH_FUNCTION_AFTER_ACTION': {
        'MONITORING_VITAL': null,
        'DASHBOARD_VITAL': null
    },
    '_MODE': null,
    '_VIEW_MODE': `24`, // all(6<-d3-trend에서의 값), 24(6), 12(3), 8(2), 4(1), custom/constant/monitoring/d3-trend > UNIT.HOUR_FOR_SECOND 값과 같이 변경해야한다.
    '_INIT': function() {
        DATA._VIEW_MODE = GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.TREND.TERM;
    }
};
DATA._INIT();
export const EVENT = {
    BUTTON_INIT: async function() {
        // 기능 버튼 처리
        CUSTOM.EVENT.HTML.push(".button-for-control.trend-move-button");
        $(".button-for-control.trend-move-button").off("click").click(function (e) {
            etc.stopBubbling(e);
            let eventValue = $(this).attr(`data-event-value`);
            // 처음인지 확인
            if (eventValue === `prev`) {
                if (DATA._SEARCH.END.addHours(Number(DATA._VIEW_MODE) * -1) < DATA._CHECK.START) {
                    custom.etc.customToastForError(_language.BASE.MESSAGE.POSITION.FIRST);
                    DATA._SEARCH.END.addHours(Number(DATA._VIEW_MODE));
                    return false
                }
                else {
                    DATA._SEARCH.START.addHours(Number(DATA._VIEW_MODE) * -1);
                }
            }

            // 마지막인지 확인
            else if (eventValue === `next`) {
                if (DATA._SEARCH.END.addHours(Number(DATA._VIEW_MODE)) > DATA._CHECK.END) {
                    custom.etc.customToastForError(_language.BASE.MESSAGE.POSITION.LAST);
                    DATA._SEARCH.END.addHours(Number(DATA._VIEW_MODE) * -1);
                    return false
                }
                else {
                    DATA._SEARCH.START.addHours(Number(DATA._VIEW_MODE));
                }
            }
            DATA._REFRESH_FUNCTION[DATA._MODE](GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`), null, DATA._REFRESH_FUNCTION_AFTER_ACTION[DATA._MODE]);
        });

    }
}