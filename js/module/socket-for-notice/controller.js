"use strict";

const promise = async () => {

    const {CONST: CONST} = await import(`/js/module/socket-for-notice/constant.js${ver_string}`);
    const ignoreAuthAction = [];

    const index = function(info = null) {
        if(info.organizationCode != null && info.organizationCode === GBL.ACCOUNT.INFO.organizationCode) {
            // 오늘이 게시날짜에 해당 되는지..
            if(new Date() >= new Date(info.noticeStartDateTime) && new Date() <= new Date(info.noticeEndDateTime)) {
                // popup 으로 보낼 필요 정보
                Seers.Loader.moduleLoad(`popup`, `index`, {'popup': {
                    'title': info.title,
                    'message': info.body.replace(/(\r\n|\n\r|\r|\n)/g, '<br>'),
                    'useTodayClose': true,
                    'code': info.noticeCode,
                    'fireDay': 1,
                    'left': null,
                    'top': null,
                    'use': true,
                    'now': new Date(),
                    'begin': new Date(info.noticeStartDateTime),
                    'end': new Date(info.noticeEndDateTime)
                }});
            }
        }
        /*
        SEERS_NOTICE_240724153208_IP6A
   "notice":{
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
      "noticeEndDateTime":"2024-07-24 00:00:00"
   },
         */
    };

    return {
        ignoreAuthAction: ignoreAuthAction,
        index: index
    };
};

export { promise }
