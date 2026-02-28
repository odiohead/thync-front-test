`use strict`;
/**
 * @file 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @version 0.0.1
 * @description 각 메뉴의 헤더/레프트 메뉴 처리 파일
 * @author zaid
 */


/**
 * @constant
 * @typedef {object} UTIL
 * @property {object} HEADER 각 메뉴의 헤더 관련 처리 정의
 * @description 각 메뉴의 헤더/레프트에서 사용되는 유틸 함수 정의
 */
export const CONST = {
    'DEFAULT': {
        'WARD': {
            'NAME': `모니터링병동`,
            'NICK': 'DEFAULT'
        },
        'BED': {
            'NAME': `101`,
            'NICK': 'DEFAULT',
            'ROOM_COUNT': 6
        },
        'NURSE': {
            'ID': 'nurse',
            'NAME': `간호사`,
            'PASSWORD': 'aaaa1111',
            'EMAIL': '@seerstech.com',
            'GENDER': 2
        },
        'DOCTOR': {
            'ID': 'doctor',
            'NAME': `의사`,
            'PASSWORD': 'aaaa1111',
            'EMAIL': '@seerstech.com',
            'GENDER': 2
        },
        'MOBILE': {
            'ID': 'mobile',
            'NAME': `모바일`,
            'PASSWORD': 'aaaa1111',
            'EMAIL': '@seerstech.com',
            'GENDER': 2
        },
    },
    'USER_LEVEL': {
        'CODE': {
            'PATIENT': 1,
            'NURSE': 2,
            'DOCTOR': 5,
            'MANAGER': 8,
            'ADMIN': 14
        }
    },
}