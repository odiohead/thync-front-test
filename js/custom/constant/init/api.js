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
export const API = {
    'WARD_SELECT': `/Manager/SelectWard`,
    'WARD_INSERT': `/Manager/InsertWard`,
    'BED_INSERT': `/Manager/InsertSickRoom`,
    'USER_SELECT': `/Account/SelectAccountSimpleList`,
    'USER_INSERT': `/Account/CreateAccount`,
    'LAYOUT_SELECT': `/Manager/SelectMonitorLayoutList`,
    'LAYOUT_INSERT': `/Manager/InsertMonitorLayout`,
    'LAYOUT_DELETE': `/Manager/DeleteMonitorLayout`,
    'DISPLAY_INSERT': `/Manager/InsertDisplay`,
}