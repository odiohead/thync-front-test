"use strict";
/**
 * @file 모니터링에서 사용될 테스트 경보 발생 정의
 * @version 0.0.1
 * @description 모니터링에서 사용될 테스트 경보 발생 정의 하는 파일
 * @author zaid
 */


/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
export const EXAMPLE = {
    'RUN': function() {
        Seers.Loader.moduleLoad(`socket-for-notice`, `index`, {
            "noticeId":0,
                "noticeCode":"THYNC_NOTICE_240724152449_V4W0",
                "organizationCode":"THYNC",
                "recordUserCode":"THYNC_sa.zaid.yoon2",
                "title":"긴급 서버 점검",
                "body":"\n                        일시: 2024-07-24 ~ 2024-07-25\n                        내용: 서버 업데이트\n                    ",
                "targetType":1,
                "dateTime":"2024-07-24 15:24:48",
                "modifyDateTime":null,
                "organizationName":null,
                "recordUserName":null,
                "noticeStartDateTime":"2024-07-23 00:00:00",
                "noticeEndDateTime":"2124-07-24 00:00:00"
        });

    }
}