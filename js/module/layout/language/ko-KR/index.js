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
        'PATIENT': `환자관리`,
        'MONITORING': `모니터링`,
        'DEVICE': `의료기기 관리`,
        'CENTRAL-MONITOR': `중앙모니터 설정`,
        'ADMIN': `관리자 설정`,
        'FULL-MONITORING': `대시보드`,
        'MYPAGE': `계정설정`,
        'REMOTE': `원격협진`
    },
    'ACCOUNT': {
        'WELCOME': `
            <p class="p">
                <span class="header-info-color span info-member-name">{{name}}</span>
                <span class="header-info-color span" style="padding-left: 4px;">님 로그인 하셨습니다.</span>
            </p>        
        `,
    },
    'MESSAGE': {
        'DOWNLOAD': `사용자 매뉴얼(다운로드)`,
        'UDI_INFO': `
<span style="font-size: 25px; font-weight: var(--font-weight-medium);">본 소프트웨어의 전체 또는 일부를 사전 서면 동의 없이 복제하거나<br /> 전송하는 행위를 금합니다.</span><br /><br />
            
<span style="font-size: 25px; font-weight: var(--font-weight-medium);">법에서 허용하는 최대 범위 내에서, 본 소프트웨어 또는<br /> 그 일부를 리버스 엔지니어링, 디컴파일, 수정하는 행위는 금지됩니다.</span><br /><br /><br /><br />

<span style="font-size: 20px; font-weight: var(--font-weight-medium);">디지털의료기기제조업자의 상호와 주소</span><br />
상호: ㈜씨어스테크놀로지<br />
주소: 경기도 평택시 진위면 동부대로 291-13<br /><br />

<span style="font-size: 20px; font-weight: var(--font-weight-medium);">허가(인증 또는 신고) 번호, 명칭(제품명, 모델명)</span><br />
허가(인증 또는 신고) 번호 : 제인 23-5092호(전환 신청 전임)<br />
명칭(제품명, 모델명) : thynC IP2140<br /><br />

<span style="font-size: 20px; font-weight: var(--font-weight-medium);">제조번호, 제조 연월, 버전 정보</span><br />
제조 번호: (01)08800096401260(10)v1.1.1<br />
제조 연월: 2025.03.<br />
버전 정보: v1.1.1<br /><br />

<span style="font-size: 20px; font-weight: var(--font-weight-medium);">이 제품은 디지털의료기기 소프트웨어 임</span><br />

<img src="/js/module/layout/assets/images/thync/udi.png" style="width: 330px;"><br /><br />

제품설명서: 첨부문서(사용자 매뉴얼)에 따른다.<br />
사용방법, 사용시 주의사항 : 첨부문서(사용자 매뉴얼)에 따른다.<br />
디지털 의료기기제조업자 연락처: 고객지원센터: 031-8023-9811<br />
`
    }
}