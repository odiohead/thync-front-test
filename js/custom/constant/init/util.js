`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */

const {API: INIT_API} = await import(`/js/custom/constant/init/api.js${ver_string}`);
const {CONST: INIT_CONST} = await import(`/js/custom/constant/init/constant.js${ver_string}`);

/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const UTIL = {
    'INIT_MESSAGE': function() {
        custom.etc.customToastForColor(`기본 데이타를 등록 합니다. 잠시만 기다려 주세요`, 'bgGray');
    },
    'RUN': async function() {
        return new Promise(function (resolve, reject) {
            if (GBL.ACCOUNT.INFO.level === INIT_CONST.USER_LEVEL.CODE.ADMIN) {
                // 병동 파악
                const wards = UTIL.IS_WARD_EXIST();
                if (wards === false) {
                    // 관리자를 제외한 계정 등록 여부
                    if (UTIL.IS_USER_EXIST() === false) {
                        UTIL.INIT_MESSAGE();
                        setTimeout(function() {
                            // 병동 등록
                            const ward = UTIL.WARD_INSERT();
                            if (ward === false) {
                                custom.etc.customToastForColor(`병동 자동 생성에 실패했습니다. 수동으로 병동부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 병실 등록
                            const bed = UTIL.BED_INSERT(ward.wardCode);
                            if (bed === false) {
                                custom.etc.customToastForColor(`병실 자동 생성에 실패했습니다. 수동으로 병실부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 중앙모니터 레이아웃 등록
                            const layoutCode = UTIL.LAYOUT_INSERT();
                            if (layoutCode === false) {
                                custom.etc.customToastForColor(`중앙모니터 레이아웃 자동 생성에 실패했습니다. 수동으로 중앙모니터 레이아웃부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 모니터(대시보드) 등록
                            const monitor = UTIL.MONITOR_INSERT(ward.wardCode, UTIL.IS_LAYOUT_EXIST());
                            if (monitor === false) {
                                custom.etc.customToastForColor(`모니터 자동 생성에 실패했습니다. 수동으로 모니터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 간호사 계정 등록
                            const nurse = UTIL.NURSE_INSERT(ward.wardCode);
                            if (nurse === false) {
                                custom.etc.customToastForColor(`간호사 계정 자동 생성에 실패했습니다. 수동으로 간호사 계정부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 의사 계정 등록
                            const doctor = UTIL.DOCTOR_INSERT(ward.wardCode);
                            if (doctor === false) {
                                custom.etc.customToastForColor(`의사 계정 자동 생성에 실패했습니다. 수동으로 의사 계정부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            // 모바일 계정 등록
                            const mobile = UTIL.MOBILE_INSERT(ward.wardCode);
                            if (mobile === false) {
                                custom.etc.customToastForColor(`모바일 계정 자동 생성에 실패했습니다. 수동으로 모바일 계정부터 입력하세요!`);
                                resolve(true);
                                return;
                            }
                            custom.etc.customToastForColor(`기본 데이타 등록이 완료됐습니다. 장비 등록 후 테스트를 시행해 주세요`, 'bgGray');
                            resolve(ward);
                            return;
                        }, 500);
                    }
                    else {
                        resolve(true);
                    }
                }
                else {
                    resolve(wards[0]);
                }
            }
            else {
                resolve(true);
            }
        });
        // UTIL.INIT_MESSAGE();
        // setTimeout(function() {
        //     // 병동 등록
        //     const ward = UTIL.WARD_INSERT();
        //     if (ward === false) {
        //         custom.etc.customToastForColor(`병동 자동 생성에 실패했습니다. 수동으로 병동부터 입력하세요!`);
        //         resolve(true);
        //         return;
        //     }
        //     // 병실 등록
        //     const bed = UTIL.BED_INSERT(ward.wardCode);
        //     if (bed === false) {
        //         custom.etc.customToastForColor(`병실 자동 생성에 실패했습니다. 수동으로 병실부터 입력하세요!`);
        //         resolve(true);
        //         return;
        //     }
        //     // 중앙모니터 레이아웃 등록
        //     const layoutCode = UTIL.LAYOUT_INSERT();
        //     if (layoutCode === false) {
        //         custom.etc.customToastForColor(`중앙모니터 레이아웃 자동 생성에 실패했습니다. 수동으로 중앙모니터 레이아웃부터 입력하세요!`);
        //         resolve(true);
        //         return;
        //     }
        //     // 모니터(대시보드) 등록
        //     const monitor = UTIL.MONITOR_INSERT(ward.wardCode, UTIL.IS_LAYOUT_EXIST());
        //     if (monitor === false) {
        //         custom.etc.customToastForColor(`모니터 자동 생성에 실패했습니다. 수동으로 모니터 입력하세요!`);
        //         resolve(true);
        //         return;
        //     }
        //     // 간호사 계정 등록
        //     const nurse = UTIL.NURSE_INSERT(ward.wardCode);
        //     if (nurse === false) {
        //         custom.etc.customToastForColor(`간호사 계정 자동 생성에 실패했습니다. 수동으로 간호사 계정부터 입력하세요!`);
        //         resolve(true);
        //         return;
        //     }
        //     custom.etc.customToastForColor(`기본 데이타 등록이 완료됐습니다. 장비 등록 후 테스트를 시행해 주세요`, 'bgGray');
        //     UTIL.DELETE();
        // }, 500);
    },
    'DELETE': function() {
        const wardCode = `SEERS_8097`;
        const objPassingParams = {
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode
        }
        const objResponse = custom.request.api(INIT_API.LAYOUT_SELECT, objPassingParams);
        if(objResponse.result === true) {
            for (let i = 0; i < objResponse.monitorLayoutList.length; i++) {
                let _p = {
                    'requester': GBL.ACCOUNT.INFO.userCode,
                    'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
                    'monitorLayoutCode': objResponse.monitorLayoutList[i].monitorLayoutCode
                }
                custom.request.api(INIT_API.LAYOUT_DELETE, _p);
            }
        }
    },
    /**
     *
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    IS_WARD_EXIST: function(includeSickRoom = false , includeSickBed = false) {      //list(자체), parsing(code/value 의 밸류)
        const objPassingParams = {
            requester: GBL.ACCOUNT.INFO.userCode,
            includeSickRoom: includeSickRoom,
            includeSickBed: includeSickRoom
        }
        const objResponse = custom.request.api(INIT_API.WARD_SELECT, objPassingParams);
        if(objResponse.result === true) {
            if (objResponse.wardList === null) {
                return false;
            }
            else {
                return objResponse.wardList;
            }
        }
        return false;
    },
    IS_LAYOUT_EXIST: function() {      //list(자체), parsing(code/value 의 밸류)
        const objPassingParams = {
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode
        }
        const objResponse = custom.request.api(INIT_API.LAYOUT_SELECT, objPassingParams);
        if(objResponse.result === true) {
            if (objResponse.wardList === null) {
                return false;
            }
            else {
                for (let i = 0; i < objResponse.monitorLayoutList.length; i++) {
                    return objResponse.monitorLayoutList[i].monitorLayoutCode;
                }
            }
        }
        return false;
    },
    WARD_INSERT: function() {
        // 병동 등록
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'ward': INIT_CONST.DEFAULT.WARD.NAME,
            'nickname': INIT_CONST.DEFAULT.WARD.NICK,
            'orderNumber': `1`,
            'etc': null
        }
        const objResponse = custom.request.api(INIT_API.WARD_INSERT, objPassingParams);
        if (objResponse.result === true) {
            const objWardList = UTIL.IS_WARD_EXIST();
            for (let i = 0; i < objWardList.length; i++) {
                if (objWardList[i].ward === INIT_CONST.DEFAULT.WARD.NAME) {
                    return objWardList[i];
                }
            }
        }
        else {
            return false;
        }
        return false;
    },
    BED_INSERT: function(wardCode) {
        // 병동 등록
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode,
            'sickRoom': INIT_CONST.DEFAULT.BED.NAME,
            'numberPatientRoom': INIT_CONST.DEFAULT.BED.ROOM_COUNT,
            'nickname': INIT_CONST.DEFAULT.BED.NICK,
            'orderNumber': 1,
            'etc': null
        }
        const objResponse = custom.request.api(INIT_API.BED_INSERT, objPassingParams);
        if (objResponse.result === true) {
            return true;
        }
        else {
            return false;
        }
        return false;
    },
    LAYOUT_INSERT: function() {
        const layout = [
            {
                'height': 10,
                'width': 3,
                'monitorLayoutName': "layout-30",
                'monitorLayoutNumber': 1,
            },
            {
                'height': 8,
                'width': 3,
                'monitorLayoutName': "layout-24",
                'monitorLayoutNumber': 2,
            },
            {
                'height': 6,
                'width': 3,
                'monitorLayoutName': "layout-18",
                'monitorLayoutNumber': 3,
            },
            {
                'height': 10,
                'width': 2,
                'monitorLayoutName': "layout-20",
                'monitorLayoutNumber': 4,
            },
            {
                'height': 8,
                'width': 2,
                'monitorLayoutName': "layout-16",
                'monitorLayoutNumber': 5,
            },
            {
                'height': 6,
                'width': 2,
                'monitorLayoutName': "layout-12",
                'monitorLayoutNumber': 6,
            },
            {
                'height': 4,
                'width': 2,
                'monitorLayoutName': "layout-8",
                'monitorLayoutNumber': 7,
            },
            {
                'height': 3,
                'width': 2,
                'monitorLayoutName': "layout-6",
                'monitorLayoutNumber': 8,
            },
            {
                'height': 2,
                'width': 2,
                'monitorLayoutName': "layout-4",
                'monitorLayoutNumber': 9,
            },
            {
                'height': 2,
                'width': 1,
                'monitorLayoutName': "layout-2",
                'monitorLayoutNumber': 10,
            }
        ]
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'sort': 0, // 0: 가로 정렬, 1: 세로 정렬
        }
        for (let i = 0; i < layout.length; i++) {
            objPassingParams.height = layout[i].height;
            objPassingParams.width = layout[i].width;
            objPassingParams.monitorLayoutName = layout[i].monitorLayoutName;
            objPassingParams.monitorLayoutNumber = layout[i].monitorLayoutNumber;
            objPassingParams.sort = layout[i].sort;
            const objResponse = custom.request.api(INIT_API.LAYOUT_INSERT, objPassingParams);
            if (objResponse.result === false) {
                return false;
            }
        }
        return true;
    },
    MONITOR_INSERT: function(wardCode, layoutCode) {
        // 병동 등록
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode,
            'monitorLayoutCode': layoutCode,
            'displayNumber': 1,
            'displayName': 1,
            'etc': null
        }
        const objResponse = custom.request.api(INIT_API.DISPLAY_INSERT, objPassingParams);
        if (objResponse.result === true) {
            return true;
        }
        else {
            return false;
        }
        return false;
    },
    NURSE_INSERT: function(wardCode) {
        const users = [
            {
                'id': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1`,
                'name': `${INIT_CONST.DEFAULT.NURSE.NAME}1`,
                'email': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1${INIT_CONST.DEFAULT.NURSE.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2`,
                'name': `${INIT_CONST.DEFAULT.NURSE.NAME}2`,
                'email': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2${INIT_CONST.DEFAULT.NURSE.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3`,
                'name': `${INIT_CONST.DEFAULT.NURSE.NAME}3`,
                'email': `${INIT_CONST.DEFAULT.NURSE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3${INIT_CONST.DEFAULT.NURSE.EMAIL}`,
            }
        ];
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode,
            'level': INIT_CONST.USER_LEVEL.CODE.NURSE,
            'password': `${INIT_CONST.DEFAULT.NURSE.PASSWORD}`,
            'department': null,
            'employeeCode': null,
            'position': null,
            'gender': INIT_CONST.DEFAULT.NURSE.GENDER,
            'birthday': null,
            'phoneNumber': null
        }
        for (let i = 0; i < users.length; i++) {
            objPassingParams.id = users[i].id;
            objPassingParams.name = users[i].name;
            objPassingParams.email = users[i].email;
            const objResponse = custom.request.api(INIT_API.USER_INSERT, objPassingParams);
            if (objResponse.result === false) {
                return false;
            }
        }
        return true;
    },
    DOCTOR_INSERT: function(wardCode) {
        const users = [
            {
                'id': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1`,
                'name': `${INIT_CONST.DEFAULT.DOCTOR.NAME}1`,
                'email': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1${INIT_CONST.DEFAULT.DOCTOR.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2`,
                'name': `${INIT_CONST.DEFAULT.DOCTOR.NAME}2`,
                'email': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2${INIT_CONST.DEFAULT.DOCTOR.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3`,
                'name': `${INIT_CONST.DEFAULT.DOCTOR.NAME}3`,
                'email': `${INIT_CONST.DEFAULT.DOCTOR.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3${INIT_CONST.DEFAULT.DOCTOR.EMAIL}`,
            }
        ];
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode,
            'level': INIT_CONST.USER_LEVEL.CODE.DOCTOR,
            'password': `${INIT_CONST.DEFAULT.DOCTOR.PASSWORD}`,
            'department': null,
            'employeeCode': null,
            'position': null,
            'gender': INIT_CONST.DEFAULT.DOCTOR.GENDER,
            'birthday': null,
            'phoneNumber': null
        }
        for (let i = 0; i < users.length; i++) {
            objPassingParams.id = users[i].id;
            objPassingParams.name = users[i].name;
            objPassingParams.email = users[i].email;
            const objResponse = custom.request.api(INIT_API.USER_INSERT, objPassingParams);
            if (objResponse.result === false) {
                return false;
            }
        }
        return true;
    },
    MOBILE_INSERT: function(wardCode) {
        const users = [
            {
                'id': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1`,
                'name': `${INIT_CONST.DEFAULT.MOBILE.NAME}1`,
                'email': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}1${INIT_CONST.DEFAULT.MOBILE.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2`,
                'name': `${INIT_CONST.DEFAULT.MOBILE.NAME}2`,
                'email': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}2${INIT_CONST.DEFAULT.MOBILE.EMAIL}`,
            },
            {
                'id': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3`,
                'name': `${INIT_CONST.DEFAULT.MOBILE.NAME}3`,
                'email': `${INIT_CONST.DEFAULT.MOBILE.ID}.${GBL.ACCOUNT.INFO.organizationCode.toLowerCase()}3${INIT_CONST.DEFAULT.MOBILE.EMAIL}`,
            }
        ];
        const objPassingParams ={
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'wardCode': wardCode,
            'level': INIT_CONST.USER_LEVEL.CODE.NURSE,
            'password': `${INIT_CONST.DEFAULT.MOBILE.PASSWORD}`,
            'department': null,
            'employeeCode': null,
            'position': null,
            'gender': INIT_CONST.DEFAULT.MOBILE.GENDER,
            'birthday': null,
            'phoneNumber': null
        }
        for (let i = 0; i < users.length; i++) {
            objPassingParams.id = users[i].id;
            objPassingParams.name = users[i].name;
            objPassingParams.email = users[i].email;
            const objResponse = custom.request.api(INIT_API.USER_INSERT, objPassingParams);
            if (objResponse.result === false) {
                return false;
            }
        }
        return true;
    },

    /**
     *
     * @param {returnType} string list(자체)/parsing(code/value)
     * @param {allInclude} string false/첫번째 텍스트
     * @returns {object}
     */
    IS_USER_EXIST: function(levelList = [INIT_CONST.USER_LEVEL.CODE.PATIENT, INIT_CONST.USER_LEVEL.CODE.NURSE, INIT_CONST.USER_LEVEL.CODE.DOCTOR]) {
        const passingParams = {
            'requester': GBL.ACCOUNT.INFO.userCode,
            'organizationCode' : GBL.ACCOUNT.INFO.organizationCode,
            'levelList' : levelList,
        }
        const response = custom.request.api(INIT_API.USER_SELECT, passingParams);
        if(response.result === true) {
            if (response.userAccountSimpleList === null) {
                return false;
            }
            else {
                return true;
            }
        }
        return false;
    },
}