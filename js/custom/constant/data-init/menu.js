const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
const {CONST: LANGUAGE} = await import(`/js/module/layout/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/index.js${ver_string}${String.generateRandom(6)}`);
export const CONST = {
    HEADER: [
        {
            CODE: `patient`,
            NAME: LANGUAGE.MENU.PATIENT,
            URL: `/patient/index`,
            DATAS: ['patient'],
            RESTRICT: {
                IS_SHOW: true,
                LEVEL: USER_CONST.LEVEL.CODE.NURSE
            }
        },
        {
            CODE: `device`,
            NAME: LANGUAGE.MENU.DEVICE,
            URL: `/device/index`,
            DATAS: ['device'],
            RESTRICT: {
                IS_SHOW: true,
                LEVEL: USER_CONST.LEVEL.CODE.NURSE
            }
        },
        {
            CODE: `monitoring`,
            NAME: LANGUAGE.MENU.MONITORING,
            URL: `/monitoring/index`,
            DATAS: ['monitoring'],
            RESTRICT: {
                IS_SHOW: true,
                LEVEL: USER_CONST.LEVEL.CODE.NURSE
            }
        },
        {
            CODE: `dashboard-setting`,
            NAME: LANGUAGE.MENU['CENTRAL-MONITOR'],
            URL: `/dashboard-setting/index`,
            DATAS: ['dashboard-setting'],
            RESTRICT: {
                IS_SHOW: true,
                LEVEL: USER_CONST.LEVEL.CODE.PATIENT
            }
        },
        {
            CODE: `admin-setting`,
            NAME: LANGUAGE.MENU.ADMIN,
            URL: `/admin-setting/organ`,
            DATAS: ['admin-setting'],
            RESTRICT: {
                IS_SHOW: false,
                LEVEL: USER_CONST.LEVEL.CODE.ADMIN
            }
        },
        {
            CODE: `full-monitoring`,
            NAME: LANGUAGE.MENU['FULL-MONITORING'],
            URL: `/full-monitoring/index`,
            DATAS: ['full-monitoring'],
            RESTRICT: {
                IS_SHOW: false,
                LEVEL: USER_CONST.LEVEL.CODE.PATIENT
            }
        },
        {
            CODE: `mypage`,
            NAME: LANGUAGE.MENU['MYPAGE'],
            URL: `/mypage/index`,
            DATAS: ['full-monitoring'],
            RESTRICT: {
                IS_SHOW: false,
                LEVEL: USER_CONST.LEVEL.CODE.PATIENT
            }
        },
    ]
};


export const UTIL = {
    IS_RESTRICT: function(menuName = null) {
        if (menuName === null) {
            return true;
        }
        const choice = CONST.HEADER.find(item => item.CODE === menuName);
        if (typeof choice !== "undefined") {
            if (choice.RESTRICT.LEVEL <= GBL.ACCOUNT.INFO.level) {
                return false;
            }
            else {
                return true;
            }
        }
        return false;
    }
}