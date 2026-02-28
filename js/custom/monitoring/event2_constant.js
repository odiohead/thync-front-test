export const CONST = {

    ARRHYTHMIA: {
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
        },
        COLOR: {
            AFIB: "#CB0003",
            ASYSTOLE: "#CB0003", //Asystole
            BRADY: "#CB0003", //Extreme Bradycardia
            HIGH_HR: "#0654f1", //High Heart Rate
            LOW_HR: "#f1a306", //Low Heart Rate
            MISSED: "#c606f1", //Missed Beat
            PAUSE: "#7406f1", //Pause
            SVT: "#4cf106", //SVT
            TACHY: "#CB0003", //Extreme Tachycardia
            VT: "#CB0003", //VTach
            V_BIGEMINY: "#1d06f1", //Vent Bigeminy
            V_MIN_HIGH: "#06f1ae", //PVCs/min HIGH
            V_NON_SUSTAIN: "#f106ae", //Non-sustain VT
            V_PAIR: "#06c2f1", //Pair PVCs
            V_RHYTHM: "#8ff106", //Vent Rhythm
            V_RUN_HIGH: "#c6f106", //Run PVCs High
            V_TRIGEMINY: "#9706f1", //Vent Trigeminy
        },
        STRING: {}
    },


    DATA: {
        CONTENT_NAME: {
            index: "tabular-datas"
        },
        INFO: {
            index: {
                "callback": {
                    "controller": "event",
                    "name": "SelectBioSignalEventSimplePage",
                    "delay": 0
                },
                "template": "dataTable",
                "contentName": null
            }
        }
    },
    UTIL: {

        EVENT: {

        }
    },
    INIT: function() {
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.AFIB] = "Afib";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.ASYSTOLE] = "Asystole";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.BRADY] = "Extreme Bradycardia";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.HIGH_HR] = "High Heart Rate";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.LOW_HR] = "Low Heart Rate";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.MISSED] = "Missed Beat";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.PAUSE] = "Pause";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.SVT] = "SVT";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.TACHY] = "Extreme Tachycardia";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.VT] = "VTach";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_BIGEMINY] = "Vent Bigeminy";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_MIN_HIGH] = "PVCs/min HIGH";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_NON_SUSTAIN] = "Non-sustain VT";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_PAIR] = "Pair PVCs";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_RHYTHM] = "Vent Rhythm";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_RUN_HIGH] = "Run PVCs High";
        CONST.ARRHYTHMIA.STRING[CONST.ARRHYTHMIA.CODE.V_TRIGEMINY] = "Vent Trigeminy";
    }
}
CONST.INIT();