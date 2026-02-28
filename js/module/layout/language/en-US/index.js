"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

/**
 * @constant
 * @typedef {object} CONST
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const CONST = {
    'MENU': {
        // 'PATIENT': `<span>Patient<span style="font-size: 9px; margin-left: 2px;">management</span>`,
        // 'MONITORING': `<span>Monitoring</span>`,
        // 'DEVICE': `<span>Device<span style="font-size: 9px; margin-left: 2px;">management</span>`,
        // 'CENTRAL-MONITOR': `<span>Central monitor<span style="font-size: 9px; margin-left: 2px;">settings</span>`,
        // 'ADMIN': `<span>Manager<span style="font-size: 9px; margin-left: 2px;">settings</span>`,
        'PATIENT': `Patient`,
        'MONITORING': `Monitoring`,
        'DEVICE': `Medical device`,
        'CENTRAL-MONITOR': `Central monitor`,
        'ADMIN': `Manager`,
        'FULL-MONITORING': `Dashboard`,
        'MYPAGE': `MyPage`,
        'REMOTE': `Remote Consultation`
    },
    'ACCOUNT': {
        'WELCOME': `
            <p class="p">
                <span class="header-info-color span" style="padding-left: 4px;">User</span>
                <span class="header-info-color span info-member-name"> {{name}} </span>
                <span class="header-info-color span" style="padding-left: 4px;">logged in</span>
            </p>        
        `
    },
    'MESSAGE': {
        'DOWNLOAD': `User Manual (Download)`,
        'UDI_INFO': `Unauthorized reproduction or transmission of this software, 
in whole or in part, 
without prior written consent is strictly prohibited.        

To the maximum extent permitted by law, 
reverse engineering, decompiling, 
or modifying this software, in whole or in part, is prohibited.`
    }
}

