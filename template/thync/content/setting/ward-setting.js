"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_WARD.SETTING.TITLE}}</h2>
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
<style>
.ward-info-cont .ward-data-list .toggle-button {
    position: relative;
}
.ward-info-cont .ward-data-list.selected .toggle-button:before {
    cursor: pointer;
    transform: translateY(-50%);
}
.ward-info-cont .ward-data-list .toggle-button:before {
    cursor: pointer;
    content: '';
    width: 32px;
    height: 32px;
    position: absolute;
    top: 50%;
    left: 12px;
    background-color: var(--white);
    mask-image: url(/assets/images/theme/thync/icon/triangle-arrow.svg);
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: 24px;
    -webkit-mask-image: url(/assets/images/theme/thync/icon/triangle-arrow.svg);
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: 24px;
    transform: translateY(-50%) rotateX(180deg);
}
</style>
<section class="ward-setting">
    <article class="ward-list" >
       <div class="ward-info-cont" style="margin-bottom: 40px;">         
       </div>
       <div class="ward-add-btn" style="">
            <span style="font-size: 16px;color: #0088FF;line-height: 24px;">+{{LANGUAGE.ADMIN_WARD.BUTTON.WARD}}</span>
            <span style="font-size: 12px;color: #888888;line-height: 24px;margin-left: 24px;">{{LANGUAGE.ADMIN_WARD.SETTING.CLICK}}</span>
       </div>
    </article>     
 </section> 
`;
export  const wardList = ` 
 {{#each wardList}}
    <div class="ward-list ward-data-list" data-ward = "{{ward}}" data-ward-code="{{wardCode}}" data-nick-name="{{nickname}}" data-order-number="{{orderNumber}}">
        <div class="ward-status-info toggle-button">
            <div class="ward-name-setting" style="display: flex">
                <div class="ward-name-input" >
                     <input class="input" type="text" value="{{ward}}" />
                     <span style="color: #DD1111;" class="update-ward-cancel">x</span>        
                </div> 
                <span class="span">{{ward}}</span>
                <button class="name-mod-btn">{{../LANGUAGE.ADMIN_WARD.BUTTON.CHANGE_NAME}}</button>  
            </div>
            <div class="display-flex" style="padding-right: 24px;">
                {{#if sickRoomList}}
                    <span style="margin-right: 32px;">{{sickRoomList.length}} {{../LANGUAGE.ADMIN_WARD.SETTING.ROOMS}}</span>
                {{else}}
                     <span style="margin-right: 32px;">0 {{../LANGUAGE.ADMIN_WARD.SETTING.ROOMS}}</span>
                {{/if}}
                
                <span style="margin-right: 40px;">{{wardTotalSickBed}} {{../LANGUAGE.ADMIN_WARD.SETTING.BEDS}}</span>
                {{#if deactivate}}
                    <span class="change-deactivate">
                        <span class="dot ml-12 mr-12" style="background: #8d8c8c;margin-top: 9px;" data-deactivate="{{deactivate}}" data-view-type="dot"></span>
                        <span style="margin-right: 44px;" data-deactivate="{{deactivate}}" data-view-type="text">{{../LANGUAGE.ADMIN_WARD.SETTING.OUT_OF_OPERATION}}</span>
                    </span>
                {{else}}
                    <span class="change-deactivate">
                        <span class="dot ml-12 mr-12" style="background: #00FF00;margin-top: 9px;" data-deactivate="{{deactivate}}" data-view-type="dot"></span>
                        <span style="margin-right: 44px;" data-deactivate="{{deactivate}}" data-view-type="text">{{../LANGUAGE.ADMIN_WARD.SETTING.OPERATION}}</span>
                    </span>
                {{/if}}
                <button class="ward-del-btn"><span class="icon"></span>{{../LANGUAGE.ADMIN_WARD.BUTTON.DELETE_WARD}}</button>
            </div>              
        </div>
        <div class="sick-room-list" style=" display: none">
            {{#each sickRoomList}}
                <div class="sick-room-card" data-name="{{sickRoom}}" data-code="{{sickRoomCode}}" data-nick-name="{{nickname}}" data-order-number="{{orderNumber}}">
                    <div class="card-header-info">
                        <p class="list-btn-icon"></p>
                        <div class="sick-room-name">
                            <input type="text" class="input" value="{{sickRoom}}"></input>
                            <span style="color: #DD1111;" class="update-sickroom-cancel">x</span>
                        </div>
                        {{{changeFrontAndBackForSickRoomParsing sickRoom}}}
                        <button class="room-name-mod" {{#customIf ../../APP_LOCALE '===' 'en-US'}}style="font-size:13px;"{{/customIf}}>{{../../LANGUAGE.ADMIN_WARD.BUTTON.NAME}}</button>
                        <button class="sick-room-del">{{../../LANGUAGE.ADMIN_WARD.BUTTON.DELETE_ROOM}}</button>
                    </div>
                    <div class="card-cont-info">
                        <span class="span" {{#customIf ../../APP_LOCALE '===' 'en-US'}}style="line-height:16px;"{{/customIf}}>{{../../LANGUAGE.ADMIN_WARD.SETTING.NUMBER_BED}}</span>
                        <div class="select-box" >
                            <input type="hidden" class="check" name="{{numberPatientRoom}}" id="" value="{{numberPatientRoom}}" data-origin-code="{{numberPatientRoom}}" data-origin-text="{{numberPatientRoom}} {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}">
                            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{numberPatientRoom}} {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</button>
                            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="{{#if ../../FUNCTION_ENVIRONMENT.BED_16_COUNT_USE}}max-height: 257px; overflow-y: auto{{/if}}  ">
                                <li class="option-item default-background default-select-color" data-code="1">1 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="2">2 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li> 
                                <li class="option-item default-background default-select-color" data-code="3">3 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="4">4 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="5">5 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>  
                                <li class="option-item default-background default-select-color" data-code="6">6 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>   
                                {{#if ../../FUNCTION_ENVIRONMENT.BED_8_COUNT_USE}}
                                <li class="option-item default-background default-select-color" data-code="8">8 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                {{/if}}
                                
                                {{#if ../../FUNCTION_ENVIRONMENT.BED_16_COUNT_USE}}
                                <li class="option-item default-background default-select-color" data-code="7">7 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="8">8 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="9">9 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="10">10 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="11">11 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="12">12 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="13">13 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="14">14 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="15">15 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                <li class="option-item default-background default-select-color" data-code="16">16 {{../../LANGUAGE.ADMIN_WARD.SETTING.BED}}</li>
                                {{/if}}   
                            </ul>
                        </div> 
                    </div>
                </div>
            {{/each}} 
            <div class="sick-room-card add">
               <span>+ {{../LANGUAGE.ADMIN_WARD.BUTTON.ROOM}}</span>
            </div>      
        </div>          
    </div>
 {{/each}}
`;
export const addWard=`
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
            <button class="ward-save-btn"><span class="icon"></span>병동등록</button>
            <button class="ward-del-btn"><span class="icon"></span>병동삭제</button>
        </div>              
    </div>
    <div class="sick-room-list">      
    </div>
</div>     
`;
export const sickRoomCard2 =`
{{#each sickRoomCardList}}
<div class="sick-room-card">
    <div class="card-header-info">
        <p class="list-btn-icon"></p>
        <div class="sick-room-name">
            <input type="text" class="input"></input>
            <span style="color: #DD1111;">x</span>
        </div>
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