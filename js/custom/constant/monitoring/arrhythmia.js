export const CONST = {
    INFO: {
        CODE: {
            AFIB: "AFIB", //Afib
            ASYSTOLE: "ASYSTOLE", //Asystole
            BRADY: "BRADY", //Extreme Bradycardia
            HIGH_HR: "HIGH_HR", //High Heart Rate
            LOW_HR: "LOW_HR", //Low Heart Rate
            MISSED: "MISSED", //Missed Beat
            PAUSE: "PAUSE", //Pause
            SVT: "SVT", //SVT
            TACHY: "TACHY", //Extreme Tachycardia
            VT: "VT", //VTach
            V_BIGEMINY: "V_BIGEMINY", //Vent Bigeminy
            V_MIN_HIGH: "V_MIN_HIGH", //PVCs/min HIGH
            V_NON_SUSTAIN: "V_NON_SUSTAIN", //Non-sustain VT
            V_PAIR: "V_PAIR", //Pair PVCs
            V_RHYTHM: "V_RHYTHM", //Vent Rhythm
            V_RUN_HIGH: "V_RUN_HIGH", //Run PVCs High
            V_TRIGEMINY: "V_TRIGEMINY", //Vent Trigeminy
            ETC: "ETC", //ETC
        },
        COLOR: {
            // AFIB: "#CB0003",
            // ASYSTOLE: "#CB0003", //Asystole
            // BRADY: "#CB0003", //Extreme Bradycardia
            // HIGH_HR: "#0654f1", //High Heart Rate
            // LOW_HR: "#f1a306", //Low Heart Rate
            // MISSED: "#c606f1", //Missed Beat
            // PAUSE: "#7406f1", //Pause
            // SVT: "#4cf106", //SVT
            // TACHY: "#CB0003", //Extreme Tachycardia
            // VT: "#CB0003", //VTach
            // V_BIGEMINY: "#1d06f1", //Vent Bigeminy
            // V_MIN_HIGH: "#06f1ae", //PVCs/min HIGH
            // V_NON_SUSTAIN: "#f106ae", //Non-sustain VT
            // V_PAIR: "#06c2f1", //Pair PVCs
            // V_RHYTHM: "#8ff106", //Vent Rhythm
            // V_RUN_HIGH: "#c6f106", //Run PVCs High
            // V_TRIGEMINY: "#9706f1", //Vent Trigeminy
            // ETC: "#4e4e4e", //ETC
            AFIB: "#FF9900",
            ASYSTOLE: "#DD1111", //Asystole
            BRADY: "#DD1111", //Extreme Bradycardia
            HIGH_HR: "#FF9900", //High Heart Rate
            LOW_HR: "#FF9900", //Low Heart Rate
            MISSED: "#FF9900", //Missed Beat
            PAUSE: "#DD1111", //Pause
            SVT: "#FF9900", //SVT
            TACHY: "#DD1111", //Extreme Tachycardia
            VT: "#DD1111", //VTach
            V_BIGEMINY: "#FF9900", //Vent Bigeminy
            V_MIN_HIGH: "#FF9900", //PVCs/min HIGH
            V_NON_SUSTAIN: "#FF9900", //Non-sustain VT
            V_PAIR: "#FF9900", //Pair PVCs
            V_RHYTHM: "#FF9900", //Vent Rhythm
            V_RUN_HIGH: "#DD1111", //Run PVCs High
            V_TRIGEMINY: "#FF9900", //Vent Trigeminy
            ETC: "#4e4e4e", //ETC
        },
        STRING: {},
        NOT_MODIFY_CODE: ['RESP_MAX', 'RESP_MIN', 'HR_MAX', 'HR_MIN'],
    },
    LEVEL: {
        CODE: {
            NONE: 0,
            RED: 1,
            ORANGE: 2,
            YELLOW: 3
        },
        COLOR: {
            NONE: `#888888`,
            RED: `#DD1111`,
            ORANGE: `#FF6600`,
            YELLOW: `#FF9900`
        },
        CLASS: {
            NONE: `none-alarm`,
            RED: `emergency-alarm`,
            ORANGE: `urgency-alarm`,
            YELLOW: `less-urgency-alarm`
        },
        RGB: {},
        CLASS_NAME: {}
    },
    REVIEW_CATEGORY: {
        USE_API: false,
        CODE: {
            'ALL-ALARMS': `ALL-ALARMS`,
            'LIFE-THREATENING': `LIFE-THREATENING`,
            'VENTRICULAR-ALARMS': `VENTRICULAR-ALARMS`,
            'AFIB': `AFIB`,
            'DYSRHYTHMIAS': `DYSRHYTHMIAS`,
        },
        STRING: {},
        GET_CATEGORY_RHYTHM_DATA: function(code) {
            const result = {
                first: {
                    pt: 0,
                    title: null,
                    datas: []
                },
                second: {
                    pt: 1,
                    title: null,
                    datas: []
                },
                third: {
                    pt: 2,
                    title: null,
                    datas: []
                },
                fourth: {
                    pt: 3,
                    title: null,
                    datas: []
                }
            };
            if (CONST.REVIEW_CATEGORY.USE_API === false) {
                if (code === CONST.REVIEW_CATEGORY.CODE['ALL-ALARMS']) {
                    result.first.title = `red arrhy alarms`;
                    result.first.datas.push(CONST.INFO.CODE.ASYSTOLE, CONST.INFO.CODE.BRADY, CONST.INFO.CODE.PAUSE, CONST.INFO.CODE.TACHY, CONST.INFO.CODE.VT, CONST.INFO.CODE.V_RUN_HIGH);
                    result.second.title = `yellow arrhy alarms`;
                    result.second.datas.push(CONST.INFO.CODE.AFIB, CONST.INFO.CODE.MISSED, CONST.INFO.CODE.SVT, CONST.INFO.CODE.V_BIGEMINY, CONST.INFO.CODE.V_MIN_HIGH, CONST.INFO.CODE.V_NON_SUSTAIN, CONST.INFO.CODE.V_PAIR, CONST.INFO.CODE.V_RHYTHM, CONST.INFO.CODE.V_TRIGEMINY);
                    result.third.title = `HR high`;
                    result.third.datas.push(CONST.INFO.CODE.HIGH_HR);
                    result.fourth.title = `HR low`;
                    result.fourth.datas.push(CONST.INFO.CODE.LOW_HR);
                }
                else if (code === CONST.REVIEW_CATEGORY.CODE['LIFE-THREATENING']) {
                    result.first.title = `asystole/pause`;
                    result.first.datas.push(CONST.INFO.CODE.ASYSTOLE, CONST.INFO.CODE.PAUSE);
                    result.second.title = `VT`;
                    result.second.datas.push(CONST.INFO.CODE.VT);
                    result.third.title = `extreme tachy`;
                    result.third.datas.push(CONST.INFO.CODE.TACHY);
                    result.fourth.title = `extreme brady`;
                    result.fourth.datas.push(CONST.INFO.CODE.BRADY);
                }
                else if (code === CONST.REVIEW_CATEGORY.CODE['VENTRICULAR-ALARMS']) {
                    result.first.title = `VT`;
                    result.first.datas.push(CONST.INFO.CODE.VT);
                    result.second.title = `Nonsustained VT`;
                    result.second.datas.push(CONST.INFO.CODE.V_NON_SUSTAIN);
                    result.third.title = `V run`;
                    result.third.datas.push(CONST.INFO.CODE.V_RHYTHM);
                    result.fourth.title = `Pair PVCs`;
                    result.fourth.datas.push(CONST.INFO.CODE.V_PAIR);
                }
                else if (code === CONST.REVIEW_CATEGORY.CODE['AFIB']) {
                    result.first.title = `extreme tachy`;
                    result.first.datas.push(CONST.INFO.CODE.TACHY);
                    result.second.title = `HR high`;
                    result.second.datas.push(CONST.INFO.CODE.HIGH_HR);
                    result.third.title = `HR low`;
                    result.third.datas.push(CONST.INFO.CODE.LOW_HR);
                    result.fourth.title = `AFib`;
                    result.fourth.datas.push(CONST.INFO.CODE.AFIB);
                }
                else if (code === CONST.REVIEW_CATEGORY.CODE['DYSRHYTHMIAS']) {
                    result.first.title = `VT`;
                    result.first.datas.push(CONST.INFO.CODE.VT);
                    result.second.title = `SVT`;
                    result.second.datas.push(CONST.INFO.CODE.SVT);
                    result.third.title = `PVCs/min high`;
                    result.third.datas.push(CONST.INFO.CODE.V_MIN_HIGH);
                    result.fourth.title = `missed beat`;
                    result.fourth.datas.push(CONST.INFO.CODE.MISSED);
                }
            }
            else {
                const _objectKey = {
                    0: `first`,
                    1: `second`,
                    2: `third`,
                    3: `fourth`
                }
                const _c = GBL.CONSTANTS.get(`MONITORING.REVIEW.ARRHYTHMIA_CATEGORY`);
                let stringKey = null;
                for (let i = 0; i < _c.length; i++) {
                    stringKey = _c[i].mainCategoryName.replaceAll(" ", "-").toUpperCase();
                    if (stringKey === code) {
                        for (let j = 0; j < _c[i].subArrhythmiaCategoryList.length; j++) {
                            result[_objectKey[j]]['title'] = _c[i].subArrhythmiaCategoryList[j].subCategoryName;
                            result[_objectKey[j]]['datas'] = _c[i].subArrhythmiaCategoryList[j].subArrhythmiaCodeList;
                        }
                    }
                }
            }
            return result;
        }
    },
    INIT: function() {
        CONST.LEVEL.RGB[CONST.LEVEL.CODE.NONE] = CONST.LEVEL.COLOR.NONE;
        CONST.LEVEL.RGB[CONST.LEVEL.CODE.RED] = CONST.LEVEL.COLOR.RED;
        CONST.LEVEL.RGB[CONST.LEVEL.CODE.ORANGE] = CONST.LEVEL.COLOR.ORANGE;
        CONST.LEVEL.RGB[CONST.LEVEL.CODE.YELLOW] = CONST.LEVEL.COLOR.YELLOW;
        CONST.LEVEL.CLASS_NAME[CONST.LEVEL.CODE.NONE] = CONST.LEVEL.CLASS.NONE;
        CONST.LEVEL.CLASS_NAME[CONST.LEVEL.CODE.RED] = CONST.LEVEL.CLASS.RED;
        CONST.LEVEL.CLASS_NAME[CONST.LEVEL.CODE.ORANGE] = CONST.LEVEL.CLASS.ORANGE;
        CONST.LEVEL.CLASS_NAME[CONST.LEVEL.CODE.YELLOW] = CONST.LEVEL.CLASS.YELLOW;
        CONST.INFO.STRING[CONST.INFO.CODE.AFIB] = "Afib";
        CONST.INFO.STRING[CONST.INFO.CODE.ASYSTOLE] = "Asystole";
        CONST.INFO.STRING[CONST.INFO.CODE.BRADY] = "Extreme Bradycardia";
        CONST.INFO.STRING[CONST.INFO.CODE.HIGH_HR] = "High Heart Rate";
        CONST.INFO.STRING[CONST.INFO.CODE.LOW_HR] = "Low Heart Rate";
        CONST.INFO.STRING[CONST.INFO.CODE.MISSED] = "Missed Beat";
        CONST.INFO.STRING[CONST.INFO.CODE.PAUSE] = "Pause";
        CONST.INFO.STRING[CONST.INFO.CODE.SVT] = "SVT";
        CONST.INFO.STRING[CONST.INFO.CODE.TACHY] = "Extreme Tachycardia";
        CONST.INFO.STRING[CONST.INFO.CODE.VT] = "VTach";
        CONST.INFO.STRING[CONST.INFO.CODE.V_BIGEMINY] = "Vent Bigeminy";
        CONST.INFO.STRING[CONST.INFO.CODE.V_MIN_HIGH] = "PVCs/min HIGH";
        CONST.INFO.STRING[CONST.INFO.CODE.V_NON_SUSTAIN] = "Non-sustain VT";
        CONST.INFO.STRING[CONST.INFO.CODE.V_PAIR] = "Pair PVCs";
        CONST.INFO.STRING[CONST.INFO.CODE.V_RHYTHM] = "Vent Rhythm";
        CONST.INFO.STRING[CONST.INFO.CODE.V_RUN_HIGH] = "Run PVCs High";
        CONST.INFO.STRING[CONST.INFO.CODE.V_TRIGEMINY] = "Vent Trigeminy";
        CONST.INFO.STRING[CONST.INFO.CODE.ETC] = "기타";
        CONST.REVIEW_CATEGORY.STRING[CONST.REVIEW_CATEGORY.CODE['ALL-ALARMS']] = `All alarms`;
        CONST.REVIEW_CATEGORY.STRING[CONST.REVIEW_CATEGORY.CODE['LIFE-THREATENING']] = `Life threatening`;
        CONST.REVIEW_CATEGORY.STRING[CONST.REVIEW_CATEGORY.CODE['VENTRICULAR-ALARMS']] = `Ventricular alarms`;
        CONST.REVIEW_CATEGORY.STRING[CONST.REVIEW_CATEGORY.CODE['AFIB']] = `Afib`;
        CONST.REVIEW_CATEGORY.STRING[CONST.REVIEW_CATEGORY.CODE['DYSRHYTHMIAS']] = `Dysrhythmias`;
    },
    SET: function(categoryList = null) {
        if (categoryList !== null) {
            CONST.REVIEW_CATEGORY.USE_API = true;
            CONST.REVIEW_CATEGORY.STRING = {};
            CONST.REVIEW_CATEGORY.CODE = {};
            let stringKey = null;
            for (let i = 0; i < categoryList.length; i++) {
                stringKey = categoryList[i].mainCategoryName.replaceAll(" ", "-").toUpperCase();
                CONST.REVIEW_CATEGORY.CODE[stringKey] = stringKey;
                CONST.REVIEW_CATEGORY.STRING[stringKey] = categoryList[i].mainCategoryName;
            }
        }
    }
}
CONST.INIT();