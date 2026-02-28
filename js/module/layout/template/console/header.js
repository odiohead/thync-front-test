"use strict";
export const html = `
        <div class="header_inner">
            <div>
                <h1 class="logo">
                    <a class="link" id="buttonOfHeaderLogo">
                        <img src="/js/module/layout/assets/images/console/logo.png" alt="로고">
                    </a>
                </h1>

                <div class="header_title">
                    <h1 id="headerTitle">-</h1>
                    <h3 id="header-info">-</h3>
                </div>
            </div>

            <div style="position: relative">
                <div style="position: relative; display: flex; align-items: center;" id="header_view" data-info='{"datas": ["monitoring","monitoring_room","arteriotony"]}'>
                   <div class="patient_view">
                        <button type="button" class="btn_patient on"  data-move="/monitoring/index" data-info="monitoring">전체환자
                            보기</button>
                        <button type="button" class="btn_room"  data-move="/monitoring_room/index" data-info="monitoring_room">병실별로
                            보기</button>
                    </div>
 
                   <div class="search_container">
                        <input type="text" id="searchTxt" placeholder="환자명 혹은 환자번호를 입력해주세요.">
    
                        <button type="button" class="btn_search" id="header_btn_search">
                            <img src="/assets/images/theme/{{THEME}}/img/header/search.svg" alt="검색표시">
                        </button>
                       
                   </div>
               </div>   
               <button type="button" class="btn_logout" id="buttonOfHeaderInfo">
                       {{ACCOUNT.name}}
               </button>
   

               <!-- <button type="button" class="btn_logout" onclick="location.href='/apk/smarter_app_0.0.5v.apk';" style="width: 200px;">
                    관리 태블릿 앱 APK 다운하기
                </button>-->
                
                <div class="pop logout" style="display: none; z-index: 999999; right: 10px; top: 50px;">
<!--                    <button type="button" class="logout_close fl-r" style="margin-top: -29px; margin-right: -23px;"><span aria-hidden="true">&times;</span></button>-->
                    <div class="wrap_inner">
                        <div>
        <!--                    <p>심장병동</p>-->
                            <h3>{{ACCOUNT.name}}</h3>
                        </div>
            
                        <button type="button" class="btn_bye">로그아웃</button>  
                    </div>
                </div>
                <div class="pop search_patient"> 
                   
                </div>
            </div>
        </div>        
`;



