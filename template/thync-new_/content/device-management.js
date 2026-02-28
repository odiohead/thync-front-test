"use strict";
export const header =`
<div class="display-flex header-detail-device ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">웨어러블 장치관리</h2>
    </div>     
    <div class="device-type">
        <p class="p">장치종류</p>
        <label class="checkbox-box" for="checkMc200m" style="margin-left: 25px;">
            <input type="checkbox" id="checkMc200m">
            <i></i>
            <span class="span" >MC200M</span>
        </label>
        <label class="checkbox-box" for="checkMp100w" style="margin-left: 6px;">
            <input type="checkbox" id="checkMp100w">
            <i></i>
            <span class="span">MP100W</span>
        </label>
        <label class="checkbox-box" for="checkMt100d" style="margin-left: 6px;">
            <input type="checkbox" id="checkMt100d">
            <i></i>
            <span class="span">MT100D</span>
        </label>
    </div>
    <div class="device-serach">
        <div class="select-box  birthday-day" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">all device</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="MC200M">MC 200M</li>
                <li class="option-item default-background default-select-color" data-code="MP100W">MP 100W</li>   
                <li class="option-item default-background default-select-color" data-code="MT100D">MT 100D</li>                       
            </ul>
        </div>
        <div class="default-background common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="장치의 serial no 를 입력해주세요.">
        </div>  
    </div>  
</div>
`;

export const index = `
<section class="device-list-view">
    <article class="device-list" >
        <div class="toggle-list MC200M">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MC200M.svg" alt="alarm icon">
                    심전도 측정장치 MC-200M                 
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        전체 갯수 :
                        <span class="count-number ml-4">48</span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        사용 중 :
                        <span class="count-number ml-4">34</span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        대기중 :
                        <span class="count-number ml-4">14</span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12">
                <li class="list device-list">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>                               
                        <span class="span">Active</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p>
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
                <li class="list device-list standby">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>                               
                        <span class="span">Ready</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p class="p">
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
            </ul>
        </div>
        <div class="toggle-list MP100W">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MP100W.svg" alt="alarm icon">
                    산소포화도 측정장치 MP100W                 
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        전체 갯수 :
                        <span class="count-number ml-4">48</span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        사용 중 :
                        <span class="count-number ml-4">34</span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        대기중 :
                        <span class="count-number ml-4">14</span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12">
                <li class="list device-list">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>                               
                        <span class="span">Active</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p>
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
                <li class="list device-list standby">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>                               
                        <span class="span">Ready</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p class="p">
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
            </ul>
        </div>
        <div class="toggle-list MT100D">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MT100D.svg" alt="alarm icon">
                    체온 측정장치 MT100D                
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        전체 갯수 :
                        <span class="count-number ml-4">48</span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        사용 중 :
                        <span class="count-number ml-4">34</span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        대기중 :
                        <span class="count-number ml-4">14</span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12">
                <li class="list device-list">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>                               
                        <span class="span">Active</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p>
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
                <li class="list device-list standby">                   
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>                              
                        <span class="span">Ready</span>                  
                    </div>                     
               
                    <div class="device-serial-no default-select-color">
                         <span class="span">MC200M-Serial No</span>     
                    </div>
                    <div class="patient-info">
                        <p class="p">
                            <span class="span">1301</span> 호실 Bed 
                            <span class="span">01</span>
                            <span class="span">김성현(M,72)</span>
                        </p>                        
                    </div>
                    <div class="device-use-time px-12">
                        <span class="span">누적 사용시간</span>
                        <span class="span">72h 12m</span>
                        <span class="span">/100h</span>            
                    </div>     
                    <button class="use-time-search">
                        <img class="img" src="/assets/images/theme/thync/icon/report.svg">
                        <p class="p">사용이력 조회</p>
                    </button>               
                </li>
            </ul>
        </div>
    </article>     
 </section>
`;
export const deviceHistory = `
<section class="device-history-modal" id="deviceHistoryModal">
    <header class="device-history-header"> 
        <img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></img>
        <h2 class="h2">사용이력조회 MC200M-Serial No 1234-5678</h2>
        <span class="span">심전도 측정장치 MC-200M</span>
    </header>
    <article class="device-history-section">
        <div class="device-history-view">
            <ul class="device-history-list">
                <li class="history-list">
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>       
                    </div>     
                    <div class="measuring-time">
                        <p class="p">측정시작  <span class="span">2022.10.10.22:54:15</span></p>
                        <p class="p">측정종료  <span class="span">2022.10.12.12:54:15</span></p>
                        <p class="p">사용시간  <span class="span">33h 40m 10sec</span></p>
                    </div>      
                    <div class="measuring-user">
                        <p class="p">사용자:<span class="span">김성현(M,72)</span></p>
                        <p class="p">사용기관:<span class="span">기관명,1301 호실,02병상</span></p>                     
                    </div>   
                </li>
                 <li class="history-list">
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>       
                    </div>     
                    <div class="measuring-time">
                        <p class="p">측정시작  <span class="span">2022.10.10.22:54:15</span></p>
                        <p class="p">측정종료  <span class="span">2022.10.12.12:54:15</span></p>
                        <p class="p">사용시간  <span class="span">33h 40m 10sec</span></p>
                    </div>      
                    <div class="measuring-user">
                        <p class="p">사용자:<span class="span">김성현(M,72)</span></p>
                        <p class="p">사용기관:<span class="span">기관명,1301 호실,02병상</span></p>                     
                    </div>   
                </li>
                 <li class="history-list">
                    <div class="device-status">
                        <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>       
                    </div>     
                    <div class="measuring-time">
                        <p class="p">측정시작  <span class="span">2022.10.10.22:54:15</span></p>
                        <p class="p">측정종료  <span class="span">2022.10.12.12:54:15</span></p>
                        <p class="p">사용시간  <span class="span">33h 40m 10sec</span></p>
                    </div>      
                    <div class="measuring-user">
                        <p class="p">사용자:<span class="span">김성현(M,72)</span></p>
                        <p class="p">사용기관:<span class="span">기관명,1301 호실,02병상</span></p>                     
                    </div>   
                </li>
            </ul>
        </div>
        <button class="confirm-btn" onclick="modal.globalClose('deviceHistoryModal')">확인</button>
    </article>
</section>

`;