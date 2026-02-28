"use strict";
export const html = `
<section class="thync">
    <article class="display-flex header-info-background header-info">
        <div class="HeaderLogo" ><img class="header-info-logo" src="/assets/images/theme/{{THEME}}/logo.png"></div>
        <nav class="display-flex header-info-menu">
            <div class="menu-tap " data-info='{"datas": ["patient"]}' data-location="/patient-management/index">환자관리</div>
            <div class="menu-tap " data-info='{"datas": ["monitoring","vital","examine","recording","report","alarm-setting"]}' data-location="/thync-monitoring/index">모니터링</div>
            <div class="menu-tap " data-info='{"datas": ["device"]}' data-location="/device-management/index">웨어러블 장치관리</div>
            <div class="menu-tap " data-info='{"datas": ["dashboard-setting"]}' data-location="/dashboard-setting/index">중앙모니터 설정</div>
            <div class="menu-tap " data-info='{"datas": ["admin-setting"]}' data-location="/admin-setting/index">관리자 설정</div>
        </nav> 
        <div class="header-info-member">
             <div class="display-flex">
                <p class="p"><span class="header-info-color span info-member-name">13 병동</span><span class="header-info-color span" style="padding-left: 4px;">님 로그인 하셨습니다.</span></p>
                      <button class="font-size-16 font-weight-500 default-data-color default-background button logout-button" >로그아웃</button>                 
             </div>               
        </div>
    </article>
    <article class="header-detail " >
        
    </article>
</section>      
`;



