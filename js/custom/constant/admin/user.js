export const CONST = {
    'LEVEL': {
        'CODE': {
            'PATIENT': 1,
            'NURSE': 2,
            'DOCTOR': 5,
            'MANAGER': 8,
            'ADMIN': 14
        },
        'STRING': {}
    },
    'INIT': function() {
        CONST.LEVEL.STRING[CONST.LEVEL.CODE.PATIENT] = `환자`;
        CONST.LEVEL.STRING[CONST.LEVEL.CODE.NURSE] = `간호사`;
        CONST.LEVEL.STRING[CONST.LEVEL.CODE.DOCTOR] = `의사`;
        CONST.LEVEL.STRING[CONST.LEVEL.CODE.MANAGER] = `매니저`;
        CONST.LEVEL.STRING[CONST.LEVEL.CODE.ADMIN] = `관리자`;
    },
    'CHANGE': function() {
        // 아래 영역에 사이트별 기본 설정이 필요한 값을 정의한다.
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////
        // 개인정보강화
        // 현재 삼성병원만 해당
        if (GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).PRIVACY_ENHANCEMENT.IS_USE === true) {
            CONST.LEVEL.STRING[CONST.LEVEL.CODE.PATIENT] = `모니터링 담당자`;
            GBL.CONSTANTS.set(`APP.USER_CONST`, Array.deepCopy(CONST), true);
        }
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////
    },
    'IGNORE_ID': [`admin`]
}
CONST.INIT();