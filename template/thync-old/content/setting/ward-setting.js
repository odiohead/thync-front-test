"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700" id="settingMenuTitle">기관 정보</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list">
              
    </div>  
</div>
`;
export const wardBtnList =`
 <button class="add-complete-btn">
   <span class="icon"></span>설정완료
 </button>
`;
export const index =`
<nav class="nav">{{{leftMenu}}}</nav>
<section class="ward-setting">
    <article class="ward-list" >
       <div class="ward-info-cont" style="margin-bottom: 40px;">
            <div class="ward-list">
                <div class="ward-status-info">
                    <div>
                        <span>13병동</span>
                        <button class="name-mod-btn">이름변경</button>  
                    </div>
                    <div class="display-flex" style="padding-right: 24px;">
                        <span style="margin-right: 32px;">10 개 병실</span>
                        <span style="margin-right: 40px;">39 개의 병상</span>
                        <span class="dot ml-12 mr-12" style="background: #00FF00;margin-top: 9px;"></span>
                        <span style="margin-right: 44px;">운용중</span>
                        <button class="ward-del-btn"><span class="icon"></span>병동삭제</button>
                    </div>              
                </div>
                <div class="sick-room-list">
                  
                </div>
            </div>                     
       </div>
       <div class="ward-add-btn" style="">
            <span style="font-size: 16px;color: #0088FF;line-height: 24px;">+신규병동 추가</span>
            <span style="font-size: 12px;color: #888888;line-height: 24px;margin-left: 24px;">새로운 병동을 추가하려면 클릭하세요.</span>
       </div>
    </article>     
 </section>
`;
export const wardCard =`
 <div class="ward-list">
    <div class="ward-status-info">
        <div class="display-flex">
            <div class="ward-name-input" >
                 <input class="input" type="text"></input>  
                 <span style="color: #DD1111;">x</span>        
            </div>
            <span>병동</span>                                    
        </div>
        <div class="display-flex" style="padding-right: 24px;">
            <span style="margin-right: 32px;">0 개 병실</span>
            <span style="margin-right: 40px;">0 개의 병상</span>
            <span class="dot ml-12 mr-12" style="background: #FFFFFF;margin-top: 9px;"></span>
            <span style="margin-right: 44px;">운용중</span>
            <button class="ward-del-btn"><span class="icon"></span>병동삭제</button>
        </div>              
    </div>
    <div class="sick-room-list">
         <div class="sick-room-card add">
           <span>+ 병실 추가</span>
        </div>      
    </div>
   
</div>     
`;
export const sickRoomCard =`
{{#each sickRoomCardList}}
<div class="sick-room-card">
    <div class="card-header-info">
        <p class="list-btn-icon"></p>
        <span class="sickbed-info">1301 호실</span>
        <button class="room-name-mod">이름</button>
        <button class="sick-room-del">병실삭제</button>
    </div>
    <div class="card-cont-info">
        <span class="span">병상 수</span>
        <div class="select-box" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">6 인실</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">1 인실</li>
                <li class="option-item default-background default-select-color" data-code="2">2 인실</li>                     
            </ul>
        </div> 
    </div>
</div>
{{/each}}
<div class="sick-room-card add">
   <span>+ 병실 추가</span>
</div>
`;
export const sickRoomSetCard =`
<div class="sick-room-card">
    <div class="card-header-info">
        <p class="list-btn-icon"></p>
        <div class="sick-room-name">
            <input type="text" class="input"></input>
            <span style="color: #DD1111;">x</span>
        </div>
        <span style="font-weight: 500;font-size: 16px;line-height: 32px;color: #004488;margin-left: 11px">호실</span>
        <button class="sick-room-del">병실삭제</button>
    </div>
    <div class="card-cont-info">
        <span class="span">병상 수</span>
        <div class="select-box" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">6 인실</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">1 인실</li>
                <li class="option-item default-background default-select-color" data-code="2">2 인실</li>                     
            </ul>
        </div> 
    </div>
</div>
<div class="sick-room-card add">
   <span>+ 병실 추가</span>
</div>
`;