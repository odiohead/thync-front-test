"use strict";

const promise = async () => {

    const ignoreAuthAction = ["index"];
    const index = async function(datas = null) {
        const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
        const _t = new Array();
        // 다른 기관에서 온 이벤트였다면 그냥 무시한다.
        if (datas !== null && datas.length > 0 && datas[0].organizationCode === GBL.ACCOUNT.INFO.organizationCode) {
            // for (let i = 0; i < datas.length; i++) {
            //     if (datas[i].sickRoomList !== null) {
            //         for (let j = 0; j < datas[i].sickRoomList.length; j++) {
            //             for (let k = 0; k < datas[i].sickRoomList[j].sickBedList.length; k++) {
            //                 _t.push(datas[i].sickRoomList[j].sickBedList[k]);
            //             }
            //         }
            //     }
            // }
            // GBL.CONSTANTS.set(`GLOBAL.ALL_BED_DATAS`, _t, true);

            // 1차 버전에서는 현재 처리 페이지를 강제로 새로 고침하게..(처리할게 페이지마다 좀 달라서)
            let reloadCheck = true;
            // if (((MONITORING_CONST.MENU.NAME.ADMIN_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && (GBL.CONSTANTS.get(`NOW_ACTION`) !== `alarm` && GBL.CONSTANTS.get(`NOW_ACTION`) !== `device`)) || MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) === true) {
            //     reloadCheck = false;
            // }
            if (((MONITORING_CONST.MENU.NAME.ADMIN_SETTING.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1 && (GBL.CONSTANTS.get(`NOW_ACTION`) !== `alarm` && GBL.CONSTANTS.get(`NOW_ACTION`) !== `device`)) || MONITORING_CONST.MENU.NAME.DASHBOARD.indexOf(GBL.CONSTANTS.get(`NOW_CONTROLLER`)) !== -1) === true) {
                reloadCheck = false;
            }
            if (reloadCheck === true) {
                window.location.reload();
            }
        }
    }

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    }
};

export { promise }
