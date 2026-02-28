"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700" id="settingMenuTitle">장치관리</h2>
    </div>    
    <div class="info-view">
        <span class="span">장치 검색</span>
        <div class="select-box" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">all device</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">선택 1</li>
                <li class="option-item default-background default-select-color" data-code="2">선택 2</li>                     
            </ul>
        </div> 
        <div class="common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="장치의 serial no 를 입력해주세요.">
        </div>
        <button class="device-search-btn"><img src="/assets/images/theme/{{THEME}}/icon/search.png"></button>
        
    </div>      
    <div class="btn-list">
         <button class="device-add-btn">+ 신규장치 추가</button>             
    </div>  
</div>
`;

export const index =`
<nav class="nav">{{{leftMenu}}}</nav>
<section class="device-setting">
    <article class="device-cont" >
        <div class="device-list mc200m" style="">
            <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MC200M</span>     
                <span class="span" style="margin-left: 190px;">Total : 50</span>
                <span class="span" style="color: #0088FF;margin-left: 32px;">active : 39</span>
                <span class="span" style="color: #888888;margin-left: 24px;">ready : 11</span>
            </div>     
            <div class="device-type-list">
                <div class="list-status-info">
                    <label class="checkbox-box" for="same-txt">
                        <input type="checkbox" id="same-txt">
                        <i></i>
                        <span class="ml-12" style="font-size: 12px;">전체</span>
                    </label>
                    <span class="span" style="margin-left: 28px;">선택 모두</span>
                    <button class="check-delete-btn"><span class="icon"></span>삭제</button>
                    <button class="sort-active-btn"><span>활성화</span><img class="up-arrow-icon selected" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img></button>
                    <button class="sort-time-btn"><span>누적 사용시간</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img> </button>
                </div>
                <ul class="device-list-ul">
                   
                </ul>
            </div>
        </div> 
        <div class="device-list mp100w" style="">
              <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MP100W</span>     
                <span class="span" style="margin-left: 190px;">Total : 50</span>
                <span class="span" style="color: #0088FF;margin-left: 32px;">active : 39</span>
                <span class="span" style="color: #888888;margin-left: 24px;">ready : 11</span>
            </div>
              <div class="device-type-list">
                <div class="list-status-info">
                    <label class="checkbox-box" for="same-txt">
                        <input type="checkbox" id="same-txt">
                        <i></i>
                        <span class="ml-12" style="font-size: 12px;">전체</span>
                    </label>
                    <span class="span" style="margin-left: 28px;">선택 모두</span>
                    <button class="check-delete-btn"><span class="icon"></span>삭제</button>
                    <button class="sort-active-btn"><span>활성화</span><img class="up-arrow-icon selected" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img></button>
                    <button class="sort-time-btn"><span>누적 사용시간</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img> </button>
                </div>
                <ul class="device-list-ul">
                   
                </ul>
            </div>
        </div>
        <div class="device-list mt100d" style="">
              <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MT100D</span>     
                <span class="span" style="margin-left: 190px;">Total : 50</span>
                <span class="span" style="color: #0088FF;margin-left: 32px;">active : 39</span>
                <span class="span" style="color: #888888;margin-left: 24px;">ready : 11</span>
            </div>   
             <div class="device-type-list">
                <div class="list-status-info">
                    <label class="checkbox-box" for="same-txt">
                        <input type="checkbox" id="same-txt">
                        <i></i>
                        <span class="ml-12" style="font-size: 12px;">전체</span>
                    </label>
                    <span class="span" style="margin-left: 28px;">선택 모두</span>
                    <button class="check-delete-btn"><span class="icon"></span>삭제</button>
                    <button class="sort-active-btn"><span>활성화</span><img class="up-arrow-icon selected" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img></button>
                    <button class="sort-time-btn"><span>누적 사용시간</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"></img> </button>
                </div>
                <ul class="device-list-ul">
                   
                </ul>
            </div>   
        </div>   
    </article>     
 </section>
`;
export const deviceList =`
{{#each deviceList}}
<li class="device-info-list {{status}}">
    <label class="checkbox-box" for="same-txt">
        <input type="checkbox" id="same-txt">
        <i></i>                          
    </label>
    <p class="ml-12" style="font-size: 12px;width: 20px;">{{idx}}</p>
    <p class="device-serial-no" style="font-size: 12px;">serial. 12345-67890</p>
    <p class="device-status">{{status}}</p>
    <p class="device-use-time"><span class="use-time-span">72h 12m</span>/<span>100h</span></p>
    <div class="device-del-btn"><span class="img" src="/assets/images/theme/thync/icon/delete.svg"></span></div>
</li>
{{/each}}
`;
export const registerHeader =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700" id="settingMenuTitle">장치관리</h2>
    </div>    
    <div class="info-view">
        <span class="span">장치 검색</span>
        <div class="select-box" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">all device</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">선택 1</li>
                <li class="option-item default-background default-select-color" data-code="2">선택 2</li>                     
            </ul>
        </div> 
        <div class="common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="장치의 serial no 를 입력해주세요.">
        </div>
        <button class="device-search-btn"><img src="/assets/images/theme/{{THEME}}/icon/search.png"></button>
        
    </div>      
    <div class="btn-list">
        <button class="complete-btn ">
            <span class="icon"></span>완료
        </button>  
        <button class="add-cancel-btn device-register-cancel">
            <img class="img" src="/assets/images/theme/thync/icon/close-red.png"> 
            <span class="span">취소</span>
        </button> 
    </div>  
</div>
`;

export const registerIndex =`
<nav class="nav">{{{leftMenu}}}</nav>
<section class="device-register">
    <article class="device-register-cont" >
        <div class="device-register-input">
           <span class="title">신규장치 등록</span>
           <div class="common-search-input ">
                <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="serial no.">
           </div>
           <button class="device-register-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/ok.svg"></button>
           <span class="span">바코드 리더기로 장치를 등록하거나, 직접 시리얼 넘버를 입력하여 장치를 등록합니다.</span>
        </div>    
        <div class="device-register-list mc200m" style="">
            <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MC200M</span>     
                <span class="span add-device-count" style="">+ 신규장치 등록 : 0</span>             
            </div>     
            <div class="register-list-view">
                <ul class="register-ul">
                    <li class="register-list">  
                        <p class="span">serial.12345-67890</p>  
                        <div class="device-del-btn"><span class="img" src="/assets/images/theme/thync/icon/delete.svg"></span></div>            
                    </li>
                </ul>               
            </div>
        </div> 
        <div class="device-register-list no-device mp100w" style="">
            <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MP100W</span>     
                <span class="span add-device-count" style="">+ 신규장치 등록 : 0</span>             
            </div>  
            <div class="register-list-view">
                 <span class="no-device-text">등록된 장치 없음</span>             
            </div>  
        </div>
        <div class="device-register-list no-device mt100d" style="">
            <div class="header-info">
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>
                <span class="span" style="font-size: 14px;margin-left: 8px;">MT100D</span>     
                <span class="span add-device-count" style="">+ 신규장치 등록 : 0</span>             
            </div>    
            <div class="register-list-view">
                <span class="no-device-text">등록된 장치 없음</span>                 
            </div> 
        </div>   
    </article>     
 </section>
`;