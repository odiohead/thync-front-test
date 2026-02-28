`use strict`;

const {info: BASE64_RED} = await import(`/js/custom/constant/util/monitoring/beep-base64/red-alarm.js${ver_string}`);
const {info: BASE64_YELLOW} = await import(`/js/custom/constant/util/monitoring/beep-base64/yellow-alarm.js${ver_string}`);
const {info: BASE64_BLUE} = await import(`/js/custom/constant/util/monitoring/beep-base64/blue-alarm.js${ver_string}`);
const {info: BASE64_FALL_BED} = await import(`/js/custom/constant/util/monitoring/beep-base64/fall-bed-alarm.js${ver_string}`);
const {CONST: DEVICE_CONST} = await import(`/js/custom/constant/device.js${ver_string}`);

/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author ella
 */

export const UTIL = {
    'BEEP': {
        'OBJ': {
            'AUDIO': null,
            'ICON': null,
            'VOLUME_BAR': null,
            'SOURCE': null,
            'PLAY_INTERVAL': null
        },
        'IS_USE': {
            'RED': true,
            'YELLOW': GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW,
            'BLUE': GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.BLUE,
            'FALL_BED': GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.FALL_BED,
        },
        'VOLUME': {
            DEFAULT: 50,
            NOW: 0,
            BACK: 0
        },
        'IS_PLAY': false,
        'PLAY_TYPE': null,
        'INTERVAL_TIME': 3 * 1000,
        'CHECK_ARRHYTHMIA': [`Afib`, `Asystole`, `Extreme Bradycardia`, `Missed Beat`, `Pause`, `SVT`, `Extreme Tachycardia`, `VTach`, `Vent Bigeminy`, `PVCs/min HIGH`, `Non-sustain VT`, `Pair PVCs`, `Vent Rhythm`, `Run PVCs High`, `Vent Trigeminy`]
    },
    'INIT': function(base64IncodeFileObj = null, intervalTime = 3 * 1000, checkArrhythmia = null, init = {state: `ON`, volume: 0}) {
        let fileObj = BASE64_RED.OBJECT;
        if (base64IncodeFileObj !== null) {
            fileObj = base64IncodeFileObj;
        }
        UTIL.BEEP.OBJ.SOURCE = fileObj;
        UTIL.BEEP.OBJ.AUDIO = new Audio(`data:audio/${BASE64_RED.TYPE};base64,${fileObj}`);
        UTIL.BEEP.VOLUME.NOW = init.volume
        UTIL.BEEP.OBJ.AUDIO.volume = UTIL.BEEP.VOLUME.NOW;
        UTIL.BEEP.OBJ.VOLUME_BAR.val(UTIL.BEEP.VOLUME.NOW);
        UTIL.BEEP.INTERVAL_TIME = intervalTime;
        if (checkArrhythmia !== null) {
            UTIL.BEEP.CHECK_ARRHYTHMIA = checkArrhythmia;
        }
    },
    'INIT_ICON': function(selector = `.btn-sound`) {
        UTIL.BEEP.OBJ.ICON = $(selector);
    },
    'INIT_VOLUME_BAR': function(selector = `.volume-progress`) {
        UTIL.BEEP.OBJ.VOLUME_BAR = $(selector);
    },
    'EXIST_EMERGENCY_ALARM': function() {
        let exist = false;
        // 부정맥 발생 건수로만 확인시
        // $(`.thync-measurement-info`).each(function(index, item) {
        //     if ($(item).hasClass(`emergency-alarm`) === true) {
        //         exist = true;
        //         return false;
        //     }
        // });
        // 특정 부정맥으로만 확인시
        $(`.thync-measurement-info .emergency-text .alarm-text`).each(function(index, item) {
            if (UTIL.BEEP.CHECK_ARRHYTHMIA.indexOf($(item).text()) !== -1) {
                exist = true;
                return false;
            }
        });
        return exist;
    },
    'EXIST_YELLOW_ALARM': function(ignore = null) {
        let exist = false;
        // 어쩔수 없이 아산 데모 코드 넣는것으로.(향후 필요 없을경우 제거), # 아산, 아산데모, 아산 데모
        // 독립적으로 코드 넣기가 어려움
        // if (GBL.ACCOUNT.INFO.organizationCode !== undefined && (GBL.ACCOUNT.INFO.organizationCode === "amc" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_pi" || GBL.ACCOUNT.INFO.organizationCode === "cnuh_cv")) {
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).BEEP.IS_USE.YELLOW === true) {
            $(`.thync-measurement-monitor`).each(function(index, item) {
                const measurementCode = $(item).find(`.thync-measurement-info`).attr(`data-unique-id`);
                if (ignore === null || measurementCode !== ignore) {
                    const _checkObject = $(item).find(`.warning`);
                    if (_checkObject.length > 0 && (String.isNullOrWhitespace(_checkObject.attr(`data-warning-time`)) === true || (new Date(_checkObject.attr(`data-warning-time`)) < new Date()))) {
                        exist = true;
                        return false;
                    }
                }
            });
        }
        else {
            // 건수로만 확인시
            $(`.thync-measurement-monitor`).each(function(index, item) {
                if ($(item).find(`.warning`).length > 0) {
                    exist = true;
                    return false;
                }
            });
        }
        return exist;
    },
    'EXIST_BLUE_ALARM': function() {
        let exist = false;
        let keys = ['low-battery', 'lead-off', 'disconnect'];
        $(`.thync-measurement-monitor`).each(function(index, item) {
            for(let key in DEVICE_CONST.DESIGN_STATUS) {
                for (let i = 0; i < keys.length; i++) {
                    if ($(item).find(`.${DEVICE_CONST.DESIGN_STATUS[key][keys[i]]}`).length > 0) {
                        exist = true;
                        return false;
                    }
                }
            }
        });
        // 현재 장비 알람은 사용하지 않아서, 무조건 false로 처리. 이것때문에 낙상 알람이 울리지 않는다.
        return false;
        // return exist;
    },
    'EXIST_FALL_BED_ALARM': function() {
        let exist = false;
        $(`.thync-measurement-monitor`).each(function(index, item) {
            if ($(item).find(`.fall-bed-for-monitoring-card.dangerous`).length > 0) {
                exist = true;
                return false;
            }
        });
        return exist;
    },
    'PLAY': function() {
        if ((UTIL.BEEP.IS_USE.RED === true && UTIL.EXIST_EMERGENCY_ALARM() === true) || (UTIL.BEEP.IS_USE.YELLOW === true && UTIL.EXIST_YELLOW_ALARM() === true) || (UTIL.BEEP.IS_USE.BLUE === true && UTIL.EXIST_BLUE_ALARM() === true) || (UTIL.BEEP.IS_USE.FALL_BED === true && UTIL.EXIST_FALL_BED_ALARM() === true)) {
            console.log(`=====PLAY - ${UTIL.BEEP.PLAY_TYPE}, volume{${UTIL.BEEP.OBJ.AUDIO.volume}}=====${new Date().toString('yyyy-MM-dd HH:mm:ss')}`);
            // 여러 종류가 대기 중일 수 있으니, 항상 검사를 한다.
            if (UTIL.BEEP.IS_USE.RED === true && UTIL.EXIST_EMERGENCY_ALARM() === true) {
                UTIL.CHANGE_SOURCE_OBJECT(BASE64_RED);
                UTIL.BEEP.PLAY_TYPE = `RED`;
            }
            else if (UTIL.BEEP.IS_USE.YELLOW === true && UTIL.EXIST_YELLOW_ALARM() === true) {
                UTIL.CHANGE_SOURCE_OBJECT(BASE64_YELLOW);
                UTIL.BEEP.PLAY_TYPE = `YELLOW`;
            }
            else if (UTIL.BEEP.IS_USE.BLUE === true && UTIL.EXIST_BLUE_ALARM() === true) {
                UTIL.CHANGE_SOURCE_OBJECT(BASE64_BLUE);
                UTIL.BEEP.PLAY_TYPE = `BLUE`;
            }
            else if (UTIL.BEEP.IS_USE.FALL_BED === true && UTIL.EXIST_FALL_BED_ALARM() === true) {
                UTIL.CHANGE_SOURCE_OBJECT(BASE64_FALL_BED);
                UTIL.BEEP.PLAY_TYPE = `FALL_BED`;
            }
            UTIL.BEEP.OBJ.AUDIO.play();
        }
        else {
            UTIL.BEEP.IS_PLAY = false;
            // 인터벌 중지
            clearInterval(UTIL.BEEP.OBJ.PLAY_INTERVAL);
            UTIL.BEEP.OBJ.PLAY_INTERVAL = null;
            UTIL.BEEP.PLAY_TYPE = null;
        }
    },
    'PLAY_RED': function() {
        if (UTIL.BEEP.IS_USE.RED === true && UTIL.EXIST_EMERGENCY_ALARM() === true && UTIL.BEEP.PLAY_TYPE !== `RED`) {
            UTIL.CHANGE_SOURCE_OBJECT(BASE64_RED);
            UTIL.BEEP.IS_PLAY = true;
            UTIL.BEEP.PLAY_TYPE = `RED`;
            if (UTIL.BEEP.OBJ.PLAY_INTERVAL === null) {
                UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
            }
        }
        // if (UTIL.BEEP.IS_USE.RED === true && UTIL.EXIST_EMERGENCY_ALARM() === true && ((UTIL.BEEP.IS_PLAY === false && force === false) || force === true)) {
        //     UTIL.CHANGE_SOURCE_OBJECT(BASE64_RED);
        //     UTIL.BEEP.IS_PLAY = true;
        //     UTIL.BEEP.PLAY_TYPE = `RED`;
        //     UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
        //     // UTIL.BEEP.OBJ.AUDIO.play();
        //     // console.log(`=====PLAY_RED=====${new Date().toString('yyyy-MM-dd HH:mm:ss')}`);
        //     // setTimeout(function() {
        //     //     UTIL.PLAY_RED(true);
        //     // }, 3000);
        // }
    },
    'PLAY_YELLOW': function() {
        if (UTIL.BEEP.IS_USE.YELLOW === true && UTIL.EXIST_YELLOW_ALARM() === true && UTIL.EXIST_EMERGENCY_ALARM() === false && UTIL.BEEP.PLAY_TYPE !== `YELLOW`) {
            UTIL.CHANGE_SOURCE_OBJECT(BASE64_YELLOW);
            UTIL.BEEP.IS_PLAY = true;
            UTIL.BEEP.PLAY_TYPE = `YELLOW`;
            if (UTIL.BEEP.OBJ.PLAY_INTERVAL === null) {
                UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
            }
        }
        // if (UTIL.BEEP.IS_USE.YELLOW === true && UTIL.EXIST_YELLOW_ALARM() === true && UTIL.EXIST_EMERGENCY_ALARM() === false && ((UTIL.BEEP.IS_PLAY === false && force === false) || force === true)) {
        //     UTIL.CHANGE_SOURCE_OBJECT(BASE64_YELLOW);
        //     UTIL.BEEP.IS_PLAY = true;
        //     UTIL.BEEP.PLAY_TYPE = `YELLOW`;
        //     UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
        //     // UTIL.BEEP.IS_PLAY = true;
        //     // UTIL.BEEP.OBJ.AUDIO.play();
        //     // console.log(`=====PLAY_YELLOW=====${new Date().toString('yyyy-MM-dd HH:mm:ss')}`);
        //     // setTimeout(function() {
        //     //     UTIL.PLAY_YELLOW(true);
        //     // }, 3000);
        // }
    },
    'PLAY_BLUE': function() {
        if (UTIL.BEEP.IS_USE.BLUE === true && UTIL.EXIST_BLUE_ALARM() === true && UTIL.EXIST_YELLOW_ALARM() === false && UTIL.EXIST_EMERGENCY_ALARM() === false && UTIL.BEEP.PLAY_TYPE !== `BLUE`) {
            UTIL.CHANGE_SOURCE_OBJECT(BASE64_BLUE);
            UTIL.BEEP.IS_PLAY = true;
            UTIL.BEEP.PLAY_TYPE = `BLUE`;
            if (UTIL.BEEP.OBJ.PLAY_INTERVAL === null) {
                UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
            }
        }
        // if (UTIL.BEEP.IS_USE.BLUE === true && UTIL.EXIST_BLUE_ALARM() === true && UTIL.EXIST_YELLOW_ALARM() === false && UTIL.EXIST_EMERGENCY_ALARM() === false && ((UTIL.BEEP.IS_PLAY === false && force === false) || force === true)) {
        //     UTIL.CHANGE_SOURCE_OBJECT(BASE64_BLUE);
        //     UTIL.BEEP.IS_PLAY = true;
        //     UTIL.BEEP.PLAY_TYPE = `BLUE`;
        //     UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
        //     // UTIL.BEEP.IS_PLAY = true;
        //     // UTIL.BEEP.OBJ.AUDIO.play();
        //     // console.log(`=====PLAY_BLUE=====${new Date().toString('yyyy-MM-dd HH:mm:ss')}`);
        //     // setTimeout(function() {
        //     //     UTIL.PLAY_BLUE(true);
        //     // }, 3000);
        // }
    },
    'PLAY_FALL_BED': function() {
        if (UTIL.BEEP.IS_USE.FALL_BED === true && UTIL.EXIST_FALL_BED_ALARM() === true && UTIL.EXIST_BLUE_ALARM() === false && UTIL.EXIST_YELLOW_ALARM() === false && UTIL.EXIST_EMERGENCY_ALARM() === false && UTIL.BEEP.PLAY_TYPE !== `FALL_BED`) {
            UTIL.CHANGE_SOURCE_OBJECT(BASE64_FALL_BED);
            UTIL.BEEP.IS_PLAY = true;
            UTIL.BEEP.PLAY_TYPE = `FALL_BED`;
            if (UTIL.BEEP.OBJ.PLAY_INTERVAL === null) {
                UTIL.BEEP.OBJ.PLAY_INTERVAL = etc.interval.start(true, UTIL.PLAY, 3000);
            }
        }
    },
    'STOP_RED': function() {
        if (UTIL.BEEP.IS_PLAY === true && UTIL.BEEP.IS_USE.RED === true && UTIL.EXIST_EMERGENCY_ALARM() === false && UTIL.BEEP.PLAY_TYPE === `RED`) {
            UTIL.STOP();
        }
    },
    'STOP_FALL_BED': function() {
        if (UTIL.BEEP.IS_PLAY === true && UTIL.BEEP.IS_USE.FALL_BED === true && UTIL.EXIST_FALL_BED_ALARM() === true && UTIL.EXIST_BLUE_ALARM() === false && UTIL.EXIST_YELLOW_ALARM() === false && UTIL.EXIST_EMERGENCY_ALARM() === false && UTIL.BEEP.PLAY_TYPE === `FALL_BED`) {
            UTIL.STOP();
        }
    },
    'STOP': function() {
        if (UTIL.BEEP.IS_PLAY === true) { // UTIL.BEEP.IS_PLAY = true; 해당 변수로도 확인됨
            // 다른 알람이 있을 경우에는 play_type = null 로 바꿔 다시 인터벌을 돌때 변경되게 처리
            // 소리를 가장 마지막에 처리를 한다.
            console.log("EXIST_EMERGENCY_ALARM, EXIST_YELLOW_ALARM:::::", UTIL.EXIST_EMERGENCY_ALARM(), UTIL.EXIST_YELLOW_ALARM());
            if (UTIL.EXIST_FALL_BED_ALARM() === false && UTIL.EXIST_BLUE_ALARM() === false && UTIL.EXIST_YELLOW_ALARM() === false && UTIL.EXIST_EMERGENCY_ALARM() === false) {
                UTIL.BEEP.IS_PLAY = false;
                // 인터벌 중지
                clearInterval(UTIL.BEEP.OBJ.PLAY_INTERVAL);
                UTIL.BEEP.OBJ.PLAY_INTERVAL = null;
                UTIL.BEEP.PLAY_TYPE = null;
                try {
                    UTIL.BEEP.OBJ.AUDIO.pause(); // stop() 이 아니였다고 ??
                }
                catch(e) {
                    console.log("e:::", e);
                }
            }
            else {
                UTIL.BEEP.PLAY_TYPE = null;
            }
        }
    },
    'SET_VOLUME': function(volume) {
        UTIL.BEEP.OBJ.AUDIO.volume = volume;
        UTIL.BEEP.OBJ.VOLUME_BAR.val(volume * 100);
    },
    'CHANGE_ICON': function(state = `ON`) {
        if (state === `ON`) {
            UTIL.BEEP.OBJ.ICON.find(`.img`).css({'-webkit-mask-image': `url(/assets/images/theme/thync/icon/volume.svg)`});
            // UTIL.BEEP.IS_USE = true;
            // UTIL.PLAY();
        }
        else {
            UTIL.BEEP.OBJ.ICON.find(`.img`).css({'-webkit-mask-image': `url(/assets/images/theme/thync/icon/volume_off.svg)`});
            // UTIL.BEEP.IS_USE = false;
        }
        UTIL.BEEP.OBJ.ICON.attr(`data-info`, state);
        $(`#sound-text-local`).text((UTIL.BEEP.VOLUME.NOW * 100));
        UTIL.SET_VOLUME(UTIL.BEEP.VOLUME.NOW);
    },
    'CHANGE_SOURCE_OBJECT': function(sourceObject = null) {
        if (sourceObject === null) {
            sourceObject = BASE64_RED;
        }
        if (UTIL.BEEP.OBJ.AUDIO !== null && UTIL.BEEP.OBJ.SOURCE !== sourceObject.OBJECT) {
            UTIL.BEEP.OBJ.SOURCE = sourceObject.OBJECT;
            UTIL.STOP();
            UTIL.BEEP.OBJ.AUDIO.src = `data:audio/${sourceObject.TYPE};base64,${sourceObject.OBJECT}`;
        }
    }
}


export const EVENT = {
    'INIT': function() {
        CUSTOM.EVENT.HTML.push(`.btn-sound`);
        $(`.btn-sound`).off(`click`).click(function (e) {
            etc.stopBubbling(e);
            if ($(this).attr(`data-info`) === `ON`) {
                UTIL.BEEP.VOLUME.BACK = UTIL.BEEP.VOLUME.NOW;
            }
            UTIL.BEEP.VOLUME.NOW = $(this).attr(`data-info`) === `ON` ? 0 : (UTIL.BEEP.VOLUME.BACK === 0 ? 0.5 : UTIL.BEEP.VOLUME.BACK);
            UTIL.CHANGE_ICON($(this).attr(`data-info`) === `ON` ? `OFF` : `ON`);
        });
        $(`.btn-sound`).hover(function(e){
            etc.stopBubbling(e);
            $(`.contents-by-sound .volume-bar`).css({'display': `flex`});
        }, function(e) {
            etc.stopBubbling(e);
            $(`.contents-by-sound .volume-bar`).hide();
        });

        CUSTOM.EVENT.HTML.push(".volume-progress");
        $(".volume-progress").off("click").click(function (e) {
            etc.stopBubbling(e);
            $("#sound-text-local").text($(this).val());
            UTIL.BEEP.VOLUME.NOW = Number($(this).val()) / 100;
            UTIL.CHANGE_ICON(UTIL.BEEP.VOLUME.NOW === 0 ? `OFF` : `ON`);
        });

        CUSTOM.EVENT.HTML.push(`.volume-bar`);
        $(`.volume-bar`).hover(function(e){
            etc.stopBubbling(e);
            $(`.contents-by-sound .volume-bar`).css({'display': `flex`});
        }, function(e) {
            etc.stopBubbling(e);
            $(`.contents-by-sound .volume-bar`).hide();
        });
    }
}