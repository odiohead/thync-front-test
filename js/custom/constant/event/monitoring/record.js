"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
const {UTIL: DASHBOARD_UTIL} = await import(`/js/custom/constant/util/dashboard.js${ver_string}`);

export const EVENT = {
    'RECORD': async function() {
        const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);
        const {API: BIO_SIGNAL_API} = await import(`/js/custom/constant/data-init/api/bio-signal.js${ver_string}`);
        const {UTIL: ADD_RHYTHM_UTIL} = await import(`/js/custom/constant/event/monitoring/add-rhythm.js${ver_string}`);
        const {UTIL: D3_FOR_STRIP_UTIL} = await import(`/js/custom/constant/util/d3-for-strip.js${ver_string}`);
        CUSTOM.EVENT.HTML.push(`.vital-toolBar .recoding-button`);
        $(`.vital-toolBar .recoding-button`).off("click").on('click', function(e){
            etc.stopBubbling(e);
            // DASHBOARD_UTIL.OPEN_DASHBOARD(`SEERS_DISPLAY_8YJQ`);
            // DASHBOARD_UTIL.OPEN_DASHBOARD(`KR_HUMC_DISPLAY_7FPO`);
            // custom.etc.setReady();
            // 부정맥 시간은 향후 조정이 가능함
            let initInfo = {
                'ecgFor10Edit.addRhythm.start': Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date().add({seconds: -10})),
                'ecgFor10Edit.addRhythm.end': Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date())
            }
            // D3_FOR_STRIP_UTIL.STRIP_INFO = D3_FOR_STRIP_UTIL._getStripInfoClass(initInfo);
            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.start`, initInfo['ecgFor10Edit.addRhythm.start'], true);
            GBL.CONSTANTS.set(`STRIP_INFO.ecgFor10Edit.addRhythm.end`, initInfo['ecgFor10Edit.addRhythm.end'], true);
            ADD_RHYTHM_UTIL.ADD_RHYTHM_MODAL();
            // let eventDate = new Date();
            // let passingParams = {
            //     measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            //     eventType: BIO_SIGNAL_CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA,
            //     seconds: Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date().add({seconds: -45})),
            //     endSeconds: Date.elapsedSeconds(new Date(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime), new Date()),
            //     eventDateTime: new Date().toString("yyyy-MM-dd HH:mm:ss"),
            //     ecgJsonInclude: 0,
            //     manualArrhythmiaType: `기타`,
            //     eventDetail: `기타`
            // }
            // let response = custom.request.api(BIO_SIGNAL_API.INSERT_EVENT_INFO, passingParams);
            // let msg = `정상적으로 등록됐습니다.`
            // let bg = `bgBlue`;
            // if(response.result === false) {
            //     msg = `등록에 실패했습니다.`;
            //     bg = `bgRed`;
            // }
            // let passingParameter = {
            //     time: 3000,
            //     text: msg,
            //     loader: false,
            //     bg: bg,
            //     position: `top-center`
            // }
            // Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
            // console.log("passingParams:::::::::", passingParams);

        });
    }
}