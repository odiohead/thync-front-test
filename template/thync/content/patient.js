"use strict";
export const defaultHeader =`
<style>
.patient-right-cont .search-result .p {
    width: auto;
}
.header-detail-ward .monitor-status {
    width: 454px;
    height: 100%;
    margin-left: 239px;
}

.patient-search .search-btn:not(:disabled) .img {
    background: var(--white);
}
.patient-search .search-btn .img {
    display: flex;
    width: 16px;
    height: 16px;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: cover;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: cover;
    background: var(--default);
    mask-image: url(/assets/images/theme/thync/icon/search.svg);
    -webkit-mask-image: url(/assets/images/theme/thync/icon/search.svg);
}
.patient-search .search-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: var(--primary);
    border-radius: 4px;
    margin-left: 8px;
    cursor: default;
}
</style>
<div class="display-flex header-detail-ward ">
    <div class="default-system-color Bold font-size-22 header-detail-title" style="margin-top: 2px;">
        <h2 class="fw-700">{{{LANGUAGE.LAYOUT.MENU.PATIENT}}}</h2>
    </div> 
    <div class="display-flex sort-type" style="width: 227px;"> 
        <div class="display-flex ward-select-box-button">      
            {{#customIf APP_LOCALE '===' 'ko-KR'}}
            <p class="default-disable-color font-size-12 text-vertical-middle p" style="height: auto;">{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</p>
            {{else}}    
            <p class="default-disable-color font-size-12 text-vertical-middle p" style="width: 70px; height: auto;">{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</p>
            {{/customIf}}     
    <!--        <div class="select-box sort-type-select default-background" id="wardSelectBoxButton">-->
    <!--            <input type="hidden" class="check" name="" id="">-->
    <!--            <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text" >{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</button>-->
    <!--            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">                                 -->
    <!--            </ul>-->
    <!--        </div>                -->
        </div>
    </div>
    <div class="display-flex view-type">
               
    </div>
    <div class="display-flex monitor-status " style="padding-top: 8px;">
        <p class="p default-disable-color font-size-12 text-vertical-middle">{{LANGUAGE.BASE.WORD.MONITORING_STATUS}}</p>        
        <div class="bar-chart " style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data" style="width:87%;"></div>
        </div>
        <p class="p  default-data-color font-size-12 bar-chart-text " >-</p>
        <p class="p  font-size-12 default-disable-color status" style="margin-left: 23px;"><span class="default-data-color display-contents" id="monitoringUseCount">-</span> / <span class="display-contents" id="monitoringTotalCount">-</span> {{LANGUAGE.BASE.WORD.BED}}</p>        
    </div>
    <div class="display-flex patient-search">
        <div class="display-flex">
            <div class="default-background common-search-input common-search-input-index" style="width: 440px;">
                <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
                <input type="text" class="font-size-14 font-weight-500 search-input-enter search-input-enter-index" data-type="header" placeholder="{{LANGUAGE.BASE.MESSAGE.PATIENT_SEARCH}}" id="headerPtientSearch">
                <div class="search-result-list" style="width: 440px;"></div>
            </div>
            <button class="search-btn" style="cursor: pointer">
                <span class="img"></span>
            </button>
        </div>
        
        <div class="display-flex bar-chart-background header-info-color patient-add-btn">
            <img class="img" src="/assets/images/theme/{{THEME}}/icon/sign-up.png">
            <p class="font-size-14 font-weight-500 p">{{LANGUAGE.PATIENT.BUTTON.NEW_PATIENT}}</p>
        </div>
    </div>     
</div>
`;
export const hearderSearchResult = `
<ul>
    {{#each measurementInfoSimpleList}}
         <li class="li" data-measurement-code="{{measurementCode}}" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}"><p class="p-info"><span class="span">{{name}}</span> ({{genderParsing gender}},{{age}},<b class="b">{{patientCode}}</b>)</p><p class="p-status {{#customIf measurementStatus "===" 3}} end{{/customIf}} ">{{measurementStatusText measurementStatus}}</p></li>
    {{/each}}
</ul>
`;
export const subHeader =`
<style>
.header-detail-register .patient-search .radio-box .radio-btn {
    width: auto;
}
.header-detail-register .button-list .complete-btn, .header-detail-register .button-list .cancel-btn, .header-detail-register .button-list .measuring-end-btn {
    width: auto;
    padding: 0 5px 0 5px;
}
.header-detail-register .common-search-input {
    width: 360px;
}
</style>
<div class="display-flex header-detail-register {{#customIf APP_LOCALE '===' 'en-US'}}en-header{{/customIf}}">
    <div class="default-system-color Bold font-size-22 header-detail-title" style="margin-top: 2px;">
        <h2 class="fw-700">{{{LANGUAGE.PATIENT.TITLE.PATIENT_INFO}}}</h2>
    </div> 
    <div class="display-flex sort-type"> 
        <p class="default-disable-color font-size-12 text-vertical-middle p">{{LANGUAGE.PATIENT.WORD.SELECT_BED}}</p>                    
        <div class="select-box ward default-background" id="wardSelectBox">
            <input type="hidden" class="check" name="" >
            <button type="button" class="label font-size-14  default-select-color font-weight-500 " >{{LANGUAGE.BASE.WORD.SELECT}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="" >
                            
            </ul> 
        </div>  
        <div class="select-box sick-room default-background" id="sickRoomSelectBox" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.BASE.WORD.SELECT}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="" ></ul>
        </div>
        <div class="select-box sick-bed default-background" id="sickBedSelectBox">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.BASE.WORD.SELECT}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style=""></ul>
        </div>       
        {{#customIf APP_LOCALE '===' 'ko-KR'}}
        <p class=" font-size-12 text-vertical-middle  p" style="margin-left: 16px;">{{LANGUAGE.PATIENT.WORD.REGISTER_TO}}</p>
        {{/customIf}}                      
    </div>
   
    <div class="display-flex patient-search">
         <div class="radio-box" style="margin-left: 55px;">
            <label for="newRegister" class="radio-btn register-radio">
                <input type="radio" id="newRegister" name="radio" checked/>
                <span style="">{{{LANGUAGE.PATIENT.RADIO.NEW_REGISTRATION}}}</span> 
            </label>
            <label for="reRegister" class="radio-btn register-radio" style="margin-left: 48px; margin-right: 10px;{{#customIf APP_LOCALE '===' 'en-US'}}margin-left: 10px;{{/customIf}}">
                <input type="radio" id="reRegister" name="radio" />
                <span style="">{{{LANGUAGE.PATIENT.RADIO.RE_REGISTRATION}}}</span>
            </label>
        </div>
        <div class="default-background common-search-input common-search-input-index disabled" id="reRegisterSearch">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input type="text" class="font-size-14 font-weight-500 search-input-enter search-input-enter-index re-register " placeholder="{{LANGUAGE.BASE.MESSAGE.PATIENT_SEARCH}}" data-type="reRegister" disabled>
            <div class="search-result-list">
            </div>
        </div>      
          
    </div>      
    <div class=" button-list">   
        <button class=" complete-btn"><img class="img"  src="/assets/images/theme/{{THEME}}/icon/check-blue.png" /><span class="span">{{LANGUAGE.PATIENT.BUTTON.REGISTERED}}</span></button>
        <button class=" measuring-end-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/end-white.png" /><span class="span">{{{LANGUAGE.PATIENT.BUTTON.MEASUREMENT_COMPLETED}}}</span></button>
        <button class=" cancel-btn " style="padding: 6px"><img class="img" src="/assets/images/theme/{{THEME}}/icon/close-red.png" /><p class="span">{{LANGUAGE.PATIENT.BUTTON.CANCEL}}</p></button>
    </div>
</div>
`;
export const index = `
<style>
.room-card-list .card-header .sickbed-count {
    width: auto;
}
.card-cont-list .device-add-btn {
    width: auto;
    {{#customIf APP_LOCALE '===' 'ko-KR'}}
    padding: 0 13px 0 13px;
    {{else}}
    padding: 0 3px 0 3px;
    {{/customIf}}
}
.patient-right-cont .button-delete-for-choice {
    width: 120px;
    height: 32px;
    background: #FFFFFF;
    border: 1px solid #DD1111;
    border-radius: 4px;
    margin-left: 8px;
    font-weight: 500;
    font-size: 14px;
    color: #DD1111;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 65px;
}
.checkbox-box:hover {
    background: transparent;
}
.patient-column-list {
    display: flex;
    width: 100%;
    height: 64px;
    color: var(--select);
    line-height: 64px;
    font-size: var(--font-size-middle);
    border-bottom: 1px solid #AABBCC;
    cursor: pointer;
}
.search-list {
    height: calc(100% - 128px - 48px - 64px - 48px);
}
</style>
<section class="patient-cont">
    <article class="ward-cont">
        <div class="sick-room" data-content-name="sickRoomList">{{{loading}}}</div>
    </article>
    <aside class="patient-right-cont" style="position: relative;">
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
        <div class="search-result">
            <div class="search-result-select " style="justify-content: space-between;">
                <div style="display: flex; width: 50%; margin-left: 0px; align-items: center">
                    <label class="checkbox-box" for="all-check-for-all">
                        <input type="checkbox" class="all-check-for-all" id="all-check-for-all">
                        <i style="width: 20px; height: 20px;"></i>
                    </label>
                    <h2 style="float: none; margin-left: 0px; cursor: pointer" id="all-check-for-all-text">{{LANGUAGE.BASE.WORD.SELECT_ALL}}</h2>
                </div>
                <button class="button-delete-for-choice" style="width: {{#customIf APP_LOCALE '===' 'ko-KR'}}120{{else}}380{{/customIf}}px">{{LANGUAGE.PATIENT.BUTTON.TERMINATE_SELECTED_MEASUREMENTS}}</button>
            </div>         
        </div>
        {{/if}}
        <div class="patient-sort-type ">
            <div class="sort-type-select " style="justify-content: space-between">
                <p class="p">{{{LANGUAGE.PATIENT.WORD.PATIENT_LIST}}}</p>
                <div class="select-box {{checkHisConnect 'class'}} " id="selectPatientType" {{{checkHisConnect 'btn'}}} {{#customIf APP_LOCALE '===' 'en-US'}}style="width: 290px;"{{/customIf}}>
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500 {{checkHisConnect 'class'}} " {{{checkHisConnect 'btn'}}} >{{LANGUAGE.PATIENT.WORD.ALL_PATIENTS}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " {{checkHisConnect 'class'}} >
                        <!-- 아직 구현이 안되서 이 부분은 주석 처리, 향후 처리가 되면 주석 풀기 -->
                        <!-- <li class="option-item default-background default-select-color" data-ward-code="0">{{LANGUAGE.PATIENT.WORD.WAITING_ASSIGNMENT}}</li> -->
                        <!-- <li class="option-item default-background default-select-color" data-ward-code="1">{{LANGUAGE.PATIENT.WORD.ASSIGNED}}</li> -->
                        <li class="option-item default-background default-select-color" data-ward-code="">{{LANGUAGE.PATIENT.WORD.ALL_PATIENTS}}</li>           
                    </ul>
                </div>
            </div>
            <div class="patient-select" style="justify-content: space-between">
                <p class="p">{{{LANGUAGE.PATIENT.WORD.PATIENT_SEARCH}}}</p>
                <div class="default-background common-search-input common-search-input2 {{checkHisConnect 'class'}}" id="searchHISPatient" {{#customIf APP_LOCALE '===' 'en-US'}}style="width: 290px;"{{/customIf}}>
                    <img class="search-icon" src="/assets/images/theme/thync/icon/search.png">
                    <input type="text" class="font-size-14 font-weight-500 search-input-enter search-input-enter2" placeholder="{{LANGUAGE.BASE.MESSAGE.PATIENT_SEARCH}}" data-type="patientList" {{{checkHisConnect 'btn'}}}>
                </div>
            </div>
        </div>
        <div class="search-result">
            <div class="search-result-select " style="margin-left: 5px;">
                <p class="p">{{{LANGUAGE.PATIENT.WORD.SELECTED_X1}}}</p>
                <div class="select-box  default-background" id="sickRoomSelectBox">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.SELECT_ROOM}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " style=""></ul>
                </div>
                {{{LANGUAGE.PATIENT.WORD.SELECTED_X2}}}
                <button class="patient-set-btn">{{LANGUAGE.PATIENT.BUTTON.ASSIGN}}</button>
            </div>         
        </div>
        <ul class="patient-column-list">
            <li style="width: 32px;"></li>
            <li style="width: 24px;"></li>
            {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}
            <li style="width: 70px; margin-left: 12px;">{{LANGUAGE.BASE.WORD.ROOM}}</li>
            {{/if}}
            <li style="width: 125px; margin-left: {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}22{{else}}12{{/if}}px;">{{LANGUAGE.BASE.WORD.NAME}}({{LANGUAGE.BASE.GENDER.TITLE}},{{LANGUAGE.BASE.WORD.AGE}})</li>
            <li style="width: 128px; margin-left: 22px;">{{LANGUAGE.PATIENT.WORD.MRN}}</li>
        </ul>
        <div class="search-list">
            <ul class="patient-list"></ul>
        </div>
        {{#customIf CONNECT_HIS '===' 0}}
        <div style="position: absolute; width: 100%; height: 100%; left: 0px; top: {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}48{{else}}0{{/if}}px; background-color: #CCCCCC; opacity: 0.7; font-size: 30px; display: flex; justify-content: center; align-items: center;">
            <div style="width: 80%; height: 50%; text-align: center; display: flex; justify-content: center; align-items: center;">{{{LANGUAGE.PATIENT.WORD.CAN_HIS}}}</div>
        </div>
        {{/customIf}}
    </aside>
 </section>
`;
export const patientList =`
{{#each sickRoomPatientList}}
<li class="li  drag-drop " draggable="true" data-type="searchPatient" data-info='{ "age" : "{{age}}" , "birthday" : "{{birthday}}" , "gender" : "{{gender}}" , "name" : "{{name}}" , "patientCode" : "{{patientCode}}"  }'>
    <div class="list-btn" ><p class="list-btn-icon"></p></div>
    <span class="patient-check"><input type="checkbox" class="check-box"/></span>
    {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}
    <span class="room-info" style="width: 70px; margin-left: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{parsingRoom sickroomCode}}</span>
    {{/if}}
    <span class="patient-info" style="width: 125px; margin-left: {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}22{{else}}12{{/if}}px;">{{name}} ({{genderParsing gender}},{{ageParsing birthday age}})</span>
    <span class="patient-no" style="width: 128px; margin-left: 22px;">{{patientCode}}</span>
    <span class="ward-info" style="display: none;">{{../LANGUAGE.PATIENT.WORD.NON_ASSIGNED}}</span>
</li>
{{/each}}             
`;
export const wardCardView =`

{{#each sickroomList}}
<div class="room-card-list" id="roomCard_{{sickRoomCode}}">
    <div class="card-header">
        {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
        <div style="display: flex; width: 70%; float: left; margin-left: 0px;">
            <label class="checkbox-box" for="all-check-for-room-{{sickRoomCode}}">
                <input type="checkbox" class="all-check-for-room" id="all-check-for-room-{{sickRoomCode}}" data-sick-room-code="{{sickRoomCode}}">
                <i></i>
            </label>
            <h2 class="sick-room-name" style="float: none; margin-left: 0px; width: 100%;">{{sickRoom}}</h2>
        </div>
        {{else}}
        <h2 class="sick-room-name" style="width: 70%">{{sickRoom}}</h2>
        {{/if}}
        <p  class="sickbed-count">{{numberPatientRoom}}{{../LANGUAGE.PATIENT.WORD.X_BED_ROOM}}</p>
    </div>
    <div class="card-cont"> 
        <ul>      
            {{#each sickBedList}}  
                {{#customIf measurement '!==' null}}
                    <li class="card-cont-list drag-drop" data-sick-room-name="{{measurement.sickRoom}}" data-measurement-code="{{measurement.measurementCode}}" data-ward-code="{{measurement.wardCode}}" data-sick-room-code="{{measurement.sickRoomCode}}" data-sick-bed-code="{{measurement.sickBedCode}}" data-type="sickbedList"  data-room-text ="{{measurement.sickRoom}} bed {{measurement.sickBed}}" data-patient-text ="{{measurement.name}} ({{genderParsing measurement.gender}},{{measurement.age}})" draggable="true">
                        {{#if ../../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                        <label class="checkbox-box" for="check-for-bed-{{measurement.sickBedCode}}">
                            <input type="checkbox" class="check-for-bed" id="check-for-bed-{{measurement.sickBedCode}}" data-sick-room-code="{{measurement.sickRoomCode}}" data-measurement-code="{{measurement.measurementCode}}" data-measurement-status="{{measurement.measurementStatus}}" data-measurement-api-route="{{measurement.apiRoute}}">
                            <i></i>
                        </label>
                        {{else}}
                        <div class="list-btn move-register"><p class="list-btn-icon"></p></div>
                        {{/if}}
                        <span class="sickbed-info move-register">bed {{measurement.sickBed}}</span>
                        <p class="patient-info move-register">{{measurement.name}} </p>
                        <p class=" gender-age-info move-register">({{genderParsing measurement.gender}},{{measurement.age}})</p>
                        <p class="term-info move-register">{{termParsing 'day' measurement.dateTime}}</p>
                        
                        <div class="display-flex device-info">
                            {{#if measurement.deviceInfoList}}
                            <div class="move-register device-info-cont" style="display: flex; position: relative;">
                                {{#customIf measurement.respondingStatus "!==" 5 }}
                                {{{deviceSettingView measurement.deviceInfoList}}}
                                {{else}}
                                {{{deviceSettingViewStandby measurement.deviceInfoList}}}
                                {{/customIf}}
                            </div>
                            <button type="button" class="btn hover-standby-btn">
                                <span class="icon"></span>{{../../LANGUAGE.PATIENT.BUTTON.STAND_BY}}
                            </button>
                            <button type="button" class="btn hover-default-btn">
                                <span class="icon"></span>{{../../LANGUAGE.PATIENT.BUTTON.MEASUREMENT_RESTART}}
                            </button>
                            {{else}}    
                            <button class="device-add-btn"><span style="margin-right: 2px;">+</span>{{../../LANGUAGE.PATIENT.BUTTON.DEVICE_REGISTRATION}}</button>
                            {{/if}}      
                            
                            {{#customIf measurement.respondingStatus '!==' ../../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                            <p class="device-info-text move-register" data-responding-status="{{measurement.measurementStatus}}" data-responding-string="{{measurementStatusText measurement.measurementStatus}}">{{measurementStatusText measurement.measurementStatus}}</p>
                            {{else}}
                            <p class="device-info-text move-register {{#customIf measurement.respondingStatus '===' 5}}standby{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}" data-responding-string="{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>
                            {{/customIf}}
                        </div>
                        <div class="measuring-end">
                            <p class="measuring-end-icon"></p>
                        </div>
                    </li>
                {{else}}
                    <li class="card-cont-list no-patient drag-drop " data-type="sickbedList"  data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}"  data-room-text ="{{sickRoom}} bed {{sickBed}}" draggable="true">
                            <div  class="list-btn"></div>
                            <span class="sickbed-info">bed {{sickBed}}</span>
                            <span >+ {{../../LANGUAGE.PATIENT.BUTTON.NEW_PATIENT}}</span>
                <!--                            <span style="margin-left: 65px;">목록에서 환자를 끌어다 놓으세요</span>                         -->
                    </li>
                {{/customIf}}
            {{/each}}
        </ul>
    </div> 
</div>
{{/each}}

`;
export const register = `
<style>
.patient-add .device-info .recording-start-btn {
    width: 186px;
    height: 32px;
    background: #FFFFFF;
    border: 1px solid #004488;
    border-radius: 4px;
    margin-left: 469px;
    color: #004488;
}

.device-set .select-box .label::after {
    width: 0px; 
    height: 0px;
}
.device-set .select-box .label-select-box-add-lead::after {
    width: 12px; 
    height: 6px;
    right: 10px;
}

.patient-add .device-info .device-set .select-box {
    width: 376px;
    height: 32px;
    margin-left: 8px;
}
.patient-add .device-info .device-set .device-search-btn {
    width: auto;
    padding: 0 8px 0 8px;
}
.patient-add .device-info .device-set .device-mod-btn {
    width: auto;
    padding: 0 8px 0 8px;
}
.patient-add .device-info .device-set .device-del-btn {
    width: auto;
    padding: 0 8px 0 8px;
}
.patient-right-cont .patient-info-load .p {
    width: auto;
}
.patient-right-cont .patient-info-load .patient-load-btn {
    width: auto;
    padding: 0 8px 0 8px;
    margin-left: 0px;
    margin-right: 55px;
}
.patient-add .device-info .device-set .device-search-btn.disabled, .patient-add .device-info .device-set .device-mod-btn.disabled, .patient-add .device-info .device-set .device-del-btn.disabled {
    background: #BBBBBB;
    color: #888888;   
    border: solid 1px #888888;
}
.disabled > img {
    filter: brightness(0) saturate(100%) invert(54%) sepia(0%) saturate(1459%) hue-rotate(20deg) brightness(100%) contrast(91%) 
}
.patient-column-list  {
    width: 100%;
    height: 64px;
    border-bottom: 1px solid #AABBCC;
    background: #F4F4F4;
    padding: 16px 24px;
    font-size: var(--font-size-middle);
    display: flex;
    color: var(--select);
}
.search-list {
    height: calc(737px - 63px);
}
.emr-info .select-box .option-list {
    border-top: 1px solid var(--primary);
    max-height: 200px !important;
    bottom: 232px;
    top: unset !important;
    border-bottom: 0;
    box-shadow: none;
    padding: 0px;
}
.emr-info .select-box.selected {
    border-top-color: var(--white);
    border-bottom-color: var(--primary);
}
</style>
<section class="patient-register">
   
    <article class="patient-add">
        <form id="pateintRegisterInfo">
        <div class="basic-info">
            <h2 class="title">{{LANGUAGE.PATIENT.TITLE.BASIC_INFO}}</h2>
            <div class="display-flex patient-info-input" style="justify-content: space-between">
                <div class="display-flex">
                    <p class="p check-p" style="width: calc(33px + 30px);">{{LANGUAGE.PATIENT.WORD.PATIENT_NAME}}</p>
                    <input class="patient-name check" type="text"  placeholder="{{LANGUAGE.PATIENT.WORD.PATIENT_NAME}}" name="patientName" autocomplete="off" maxlength="30" style="margin-left: 0px; width: 174px; height: 32px;"{{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.PATIENT_INFO_READONLY '===' true}} readonly{{/customIf}}>
                </div>
                <div class="display-flex">
                    <p class="p check-p" style="width: calc({{#customIf APP_LOCALE '===' 'ko-KR'}}66{{else}}71{{/customIf}}px + 30px);">{{LANGUAGE.PATIENT.WORD.MRN}}</p>
                    <input class="mrn-code check" type="text" value="" placeholder="{{LANGUAGE.PATIENT.WORD.MRNCODE}}" name="patientMrnCode" autocomplete="off" maxlength="25" style="{{#customIf APP_LOCALE '===' 'ko-KR'}} margin-left: 0px{{else}} margin-left: 0px{{/customIf}}; height: 32px; width: 206px;"{{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.PATIENT_INFO_READONLY '===' true}} readonly{{/customIf}}>
                </div>
                <div class="display-flex">
                    <p class="p check-p" style="width: calc({{#customIf APP_LOCALE '===' 'ko-KR'}}44{{else}}71{{/customIf}}px + 30px);">{{LANGUAGE.PATIENT.WORD.DATE_OF_BIRTH}}</p>
                    <div class="select-box birthday year" style="margin-left: 0px;">
                        <input type="hidden" class="birth-info" name="patientBirthYear" >
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.YEAR}}</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthYear" ></ul>
                    </div>
                    <div class="select-box  birthday month" >
                        <input type="hidden" class="birth-info" name="patientBirthMonth" >
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.MONTH}}</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthMonth" ></ul>
                    </div>
                    <div class="select-box  birthday date" >
                        <input type="hidden" class="birth-info" name="patientBirthDate">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.DAY}}</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthDay" ></ul>
                    </div>                
                </div>
            </div>
            {{#customIf FUNCTION_ENVIRONMENT.FALL_BED.IS_USE '===' true}}
            <div class="patient-setting" style="justify-content: space-between">
                <div class="display-flex">
                    <p class="p check-p" style="width: calc(22px + 40px);">{{LANGUAGE.BASE.GENDER.TITLE}}</p>
                    <div class="radio-box display-flex" style="margin-left: 0px; width: 174px; align-items: center; height: 32px;">
                        <label for="radioMan" class="radio-btn">
                            <input class="patient-sex-radio" type="radio" id="radioMan" name="radioSex" value=1 checked/>
                            <span>{{LANGUAGE.BASE.GENDER.MALE}}</span> 
                        </label>
                        <label for="radioMale"  class="radio-btn" style="margin-left: {{#customIf APP_LOCALE '===' 'ko-KR'}}32{{else}}15{{/customIf}}px;"> 
                            <input class="patient-sex-radio" type="radio" id="radioMale" name="radioSex" value="2" />
                            <span>{{LANGUAGE.BASE.GENDER.FEMALE}}</span>
                        </label>
                     </div>
                </div>
                <div class="display-flex">
                    <p class="p check-p" style="width: calc({{#customIf APP_LOCALE '===' 'ko-KR'}}66{{else}}71{{/customIf}}px + 60px);">{{LANGUAGE.PATIENT.WORD.BED_FALL}}</p>
                    <div class="radio-box display-flex" style="margin-left: 0px; align-items: center; height: 32px;">
                        <label for="radioFallBed1" class="radio-btn">
                            <input class="patient-sex-radio" type="radio" id="radioFallBed1" name="radioFallBed" value="1" {{#customIf fallUseInfo '===' 1}} checked {{/customIf}}/>
                            <span>{{LANGUAGE.PATIENT.WORD.USE}}</span> 
                        </label>
                        <label for="radioFallBed0"  class="radio-btn" style="margin-left: 32px;"> 
                            <input class="patient-sex-radio" type="radio" id="radioFallBed0" name="radioFallBed" value="0" {{#customIf fallUseInfo '===' 0}} checked {{/customIf}} />
                            <span>{{LANGUAGE.PATIENT.WORD.UNUSED}}</span>
                        </label>
                     </div>
                </div>
                <div class="display-flex" style="{{#customIf APP_LOCALE '===' 'ko-KR'}}margin-right: 35px; margin-left: -10px;{{else}}margin-right: 60px; margin-left: -20px;{{/customIf}}">
                    <label class="checkbox-box" for="checkPaced" style="padding-left: 0px;">
                        <input type="checkbox" id="checkPaced" name="checkPaced"  {{#customIf patientPaced '===' '0'}} checked {{/customIf}} >
                        <i></i>
                        <span class="span">Patient Paced</span>
                    </label>
                    <label class="checkbox-box" for="checkDnr" style="margin-left: 17px;">
                        <input type="checkbox" id="checkDnr" name="checkDnr" {{#customIf dnr '===' '0'}} checked {{/customIf}}>
                        <i></i>
                        <span class="span">DNR</span>
                    </label>
                    <label class="checkbox-box" for="radioPediatric" style="margin-left: 17px;">
                        <input type="checkbox" id="radioPediatric" name="radioPediatric" value=2>
                        <i></i>
                        <span name="span" style="margin-left: 4px;">Infants under 10kg</span>
                    </label>   
                </div>      
            </div>
<!--            <div class="display-flex radio-box" style="{{#customIf APP_LOCALE '===' 'ko-KR'}}margin-right: 40px;{{else}}margin-right: 65px;{{/customIf}} justify-content: flex-end; padding-top: 6px;">-->
<!--                <label for="radioAdult" class="radio-btn">-->
<!--                    <input class="patient-age-radio" type="radio" id="radioAdult"  name="patientAgeType" value=1 checked />-->
<!--                    <span name="radioAdult">Adult</span> -->
<!--                </label>-->
<!--                <label for="radioPediatric"  class="radio-btn" style="margin-left: 32px;"> -->
<!--                    <input class="patient-age-radio" type="radio" id="radioPediatric"  name="patientAgeType" value=2 />-->
<!--                    <span name="radioAdult">Infants under 10kg</span>-->
<!--                </label>-->
<!--                <label for="radioNeonatal"  class="radio-btn" style="margin-left: 32px;"> -->
<!--                    <input class="patient-age-radio" type="radio" id="radioNeonatal"  name="patientAgeType" value=3 />-->
<!--                    <span name="radioAdult">Neonatal</span>-->
<!--                </label>-->
<!--             </div>    -->
            {{else}}
            <div class="patient-setting">
                 <p class="p check-p" style="width: calc(22px + 40px);">{{LANGUAGE.BASE.GENDER.TITLE}}</p>
                 <div class="radio-box display-flex" style="margin-left: 0px; width: 174px; align-items: center; height: 32px;">
                    <label for="radioMan" class="radio-btn">
                        <input class="patient-sex-radio" type="radio" id="radioMan" name="radioSex" value=1 checked/>
                        <span>{{LANGUAGE.BASE.GENDER.MALE}}</span> 
                    </label>
                    <label for="radioMale"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-sex-radio" type="radio" id="radioMale" name="radioSex" value=2 />
                        <span>{{LANGUAGE.BASE.GENDER.FEMALE}}</span>
                    </label>
                 </div>
             
                <label class="checkbox-box" for="checkPaced" style="margin-left: {{#customIf APP_LOCALE '===' 'ko-KR'}}145{{else}}130{{/customIf}}px;">
                    <input type="checkbox" id="checkPaced" name="checkPaced"  {{#customIf patientPaced '===' '0'}} checked {{/customIf}} >
                    <i></i>
                    <span class="span">Patient Paced</span>
                </label>
                <label class="checkbox-box" for="checkDnr" style="margin-left: 17px;">
                    <input type="checkbox" id="checkDnr" name="checkDnr" {{#customIf dnr '===' '0'}} checked {{/customIf}}>
                    <i></i>
                    <span class="span">DNR</span>
                </label>
                <div class="radio-box" style="margin-left: 110px; display: none">
                    <label for="radioAdult" class="radio-btn">
                        <input class="patient-age-radio" type="radio" id="radioAdult"  name="patientAgeType" value=1 checked />
                        <span name="radioAdult">Adult</span> 
                    </label>
                    <label for="radioPediatric"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-age-radio" type="radio" id="radioPediatric"  name="patientAgeType" value=2 />
                        <span name="radioAdult">Pediatric</span>
                    </label>
                    <label for="radioNeonatal"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-age-radio" type="radio" id="radioNeonatal"  name="patientAgeType" value=3 />
                        <span name="radioAdult">Neonatal</span>
                    </label>
                 </div>
            </div>
            {{/customIf}}
        </div>
        </form>
        <div class="device-info" id="patientUseDevice"{{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}} style="height: 405px;"{{/if}}>
            <div class="display-flex">
                <h2 class="title">{{LANGUAGE.PATIENT.TITLE.WEARABLE_DEVICE_REGISTRATION}}</h2>
                <button class="standby-btn use-device-check update-responding-status" data-responding-status="" style="display: none; width: 177px; margin-left: {{#customIf APP_LOCALE '===' 'ko-KR'}}723px{{else}}675px;{{/customIf}}"><img src="/assets/images/theme/{{THEME}}/icon/pause.png">stand by</button>
                <button class="recording-start-btn use-device-check update-responding-status" data-responding-status="" style="display: none; width: 177px; margin-left: {{#customIf APP_LOCALE '===' 'ko-KR'}}723px{{else}}675px;{{/customIf}}">{{LANGUAGE.PATIENT.BUTTON.MEASUREMENT_RESTART}}</button>
            </div>
           
            <div>
                <div class=" device-set">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.ECG}}2</p>
                        <p class="cardio-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box MC200M device-select-box" data-type="1"  data-name="MC200M" data-lead-type="2">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list cardio_option default-background font-size-14 default-select-color " id="" ></ul>
                    </div>
                    <button class="device-search-btn" data-device-type="1" data-lead-type="2">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    <input type="text" class="barcode-hidden-input " style="ime-mode:inactive" ></input>
                    {{/customIf}}
                    {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
<!--                    <button class="button-lead-add" data-lead-type="1" style="background: var(&#45;&#45;white); border: 1px solid var(&#45;&#45;select); color: var(&#45;&#45;select); border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px;">Lead1 추가</button>-->
<!--                    <button class="button-lead-add" data-lead-type="3" style="background: var(&#45;&#45;white); border: 1px solid var(&#45;&#45;select); color: var(&#45;&#45;select); border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px;">Lead3 추가</button>-->
                    <button class="button-lead-add2" data-lead-type="1" style="background: var(--white); border: 1px solid var(--select); color: var(--select); border-radius: 50%; margin-left: 8px; width: 32px; height: 32px; padding-left: 1px; padding-bottom: 2px; font-size: 20px;">+</button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button class="button-lead-add" data-lead-type="10" style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 148px; cursor: default; " disabled></button>
<!--                    <button class="button-lead-add" data-lead-type="12" style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default; display: none;" disabled></button>-->
                    <!-- 열 맞추기 위한 임시 방편 -->
                    {{/if}}
                    <div class="mod-btn-list use-device-check" data-device-type="1">
                        <button class="device-mod-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                        <button class="device-del-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                
                <div class="add-lead"></div>
                
                {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
<!--                <div id="mc200m-lead1" class=" device-set" style="display: none;">-->
<!--                    <div style="display: flex;">-->
<!--                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px;">Lead1</p>-->
<!--                        <p class="cardio-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> -->
<!--                    </div>-->
<!--                    <div class="select-box MC200M device-select-box" data-type="1"  data-name="MC200M" data-lead-type="1">-->
<!--                        <input type="hidden" class="check" name="" id="">-->
<!--                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>-->
<!--                        <ul class="option-list cardio_option default-background font-size-14 default-select-color " id="" ></ul>-->
<!--                    </div>-->
<!--                    <button class="device-search-btn" data-device-type="1" data-lead-type="1">장비검색</button>-->
<!--                    {{#customIf DEVICE_MANAGEMENT '===' 1}}-->
<!--                    <button class="barcode-btn " style="display: none;">Barcode</button>-->
<!--                    <input type="text" class="barcode-hidden-input " style="ime-mode:inactive" ></input>-->
<!--                    {{/customIf}}-->
<!--                    <button class="button-lead-delete" data-lead-type="1" style="background: var(&#45;&#45;white); border: 1px solid #DD1111; color: #DD1111; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px;">Lead1 제거</button>-->
<!--                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>-->
<!--                    <div class="mod-btn-list use-device-check" data-device-type="1">-->
<!--                        <button class="device-mod-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">장치변경</span></button>-->
<!--&lt;!&ndash;                        <button class="device-del-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">장치제거</span></button>&ndash;&gt;-->
<!--                    </div>-->
<!--                </div>-->
<!--                -->
<!--                <div id="mc200m-lead3" class=" device-set" style="display: none;">-->
<!--                    <div style="display: flex;">-->
<!--                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px;">Lead3</p>-->
<!--                        <p class="cardio-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> -->
<!--                    </div>-->
<!--                    <div class="select-box MC200M device-select-box" data-type="1"  data-name="MC200M" data-lead-type="3">-->
<!--                        <input type="hidden" class="check" name="" id="">-->
<!--                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>-->
<!--                        <ul class="option-list cardio_option default-background font-size-14 default-select-color " id="" ></ul>-->
<!--                    </div>-->
<!--                    <button class="device-search-btn" data-device-type="1" data-lead-type="3">장비검색</button>-->
<!--                    {{#customIf DEVICE_MANAGEMENT '===' 1}}-->
<!--                    <button class="barcode-btn " style="display: none;">Barcode</button>-->
<!--                    <input type="text" class="barcode-hidden-input " style="ime-mode:inactive" ></input>-->
<!--                    {{/customIf}}-->
<!--                    <button class="button-lead-delete" data-lead-type="3" style="background: var(&#45;&#45;white); border: 1px solid #DD1111; color: #DD1111; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px;">Lead3 제거</button>-->
<!--                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>-->
<!--                    <div class="mod-btn-list use-device-check" data-device-type="1">-->
<!--                        <button class="device-mod-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">장치변경</span></button>-->
<!--&lt;!&ndash;                        <button class="device-del-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">장치제거</span></button>&ndash;&gt;-->
<!--                    </div>-->
<!--                </div>-->
                {{/if}}
                
                <div class=" device-set">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.SPO2}}</p>
                        <p class="spo2-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box  MP100W device-select-box" data-type="3" data-name="MP100W">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                        
                        </ul>
                    </div>
                    <button class="device-search-btn" data-device-type="3">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    {{/customIf}}
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <div class="mod-btn-list use-device-check" data-device-type="3">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                <div class=" device-set">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.TEMP}}</p>
                        <p class="temp-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box  MT100D device-select-box" data-type="2" data-name="MT100D">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                          
                        </ul>
                    </div>
                    <button class="device-search-btn" data-device-type="2">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    {{/customIf}}
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <div class="mod-btn-list use-device-check" data-device-type="2">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                
                
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.BLOOD_PRESSURE.IS_USE}}
                <div class="device-set MBP100U">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.BLOOD_PRESSURE}}</p>
                        <p class="ring-bp-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box MBP100U device-select-box" data-type="6" data-name="MBP100U">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                          
                        </ul>
                    </div>
                    <button class="device-search-btn" data-device-type="6">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    <button class="term-search-btn">2{{LANGUAGE.BASE.WORD.HOUR}}</button>
                    <input type="hidden" class="term-search-btn-auto-mode" value="1">
                    <input type="hidden" class="term-search-btn-auto-time-value" value="120">
                    <input type="hidden" class="term-search-btn-auto-time-value-etc" value="">
                    <input type="hidden" class="term-search-btn-auto-time-value-etc-type" value="0">
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    {{/customIf}}
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button class="disabled-1" disabled></button>
                    <button class="disabled-2" style="margin-left: 8px; width: 19px; cursor: default;" disabled></button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <div class="mod-btn-list use-device-check" data-device-type="6">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                {{/if}}
                
                
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE}}
                <div class="device-set MBP100X">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.RING_BLOOD_PRESSURE}}</p>
                        <p class="ring-bp-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box  MBP100X device-select-box" data-type="10" data-name="MT100X">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                          
                        </ul>
                    </div>
                    <button class="device-search-btn" data-device-type="10">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    {{/customIf}}
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 90px; cursor: default;" disabled></button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <div class="mod-btn-list use-device-check" data-device-type="2">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                {{/if}}
                
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE}}
                <div class="device-set MBP100Y">
                    <div style="display: flex;">
                        <p style="margin-left: 5px; margin-top: 3px; margin-right: 5px; width: 100px;text-align: right;">{{LANGUAGE.PATIENT.DEVICE.CHARM_BLOOD_PRESSURE}}</p>
                        <p class="ring-bp-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                    </div>
                    <div class="select-box MBP100Y device-select-box" data-type="11" data-name="MBP100Y">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                          
                        </ul>
                    </div>
                    <button class="device-search-btn" data-device-type="11">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                    <button class="term-search-btn" style="visibility: hidden;">{{LANGUAGE.PATIENT.WORD.MANUAL}}</button>
                    <input type="hidden" class="term-search-btn-auto-mode" value="0">
                    <input type="hidden" class="term-search-btn-auto-time-value" value="0">
                    <input type="hidden" class="term-search-btn-auto-time-value-etc" value="1">
                    <input type="hidden" class="term-search-btn-auto-time-value-etc-type" value="0">
                    {{#customIf DEVICE_MANAGEMENT '===' 1}}
                    <button class="barcode-btn " style="display: none;">Barcode</button>
                    {{/customIf}}
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <button class="disabled-1" disabled style="margin-left: 8px; width: 90px; cursor: default;"></button>
                    <button class="disabled-2" style="margin-left: 8px; width: 19px; cursor: default;" disabled></button>
                    <!-- 열 맞추기 위한 임시 방편 -->
                    <div class="mod-btn-list use-device-check" data-device-type="6">
<!--                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>-->
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                    </div>
                    
                    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
                    <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">
                        <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">
                        <div class="slider-cont ml-12">
                            <label class="slider-box">
                                <input type="checkbox" class='checkbox-thumbtack'>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    {{/if}}
                </div>
                {{/if}}                
            </div>           
        </div>
        <div class="measurement-info">
            <h2 class="title">{{LANGUAGE.PATIENT.TITLE.MEASUREMENT_INFO}}</h2>
            <div class="display-flex">
                <p class="sub-title">{{LANGUAGE.PATIENT.WORD.MEASUREMENT_START_TIME}}</p>
                <p class="sub-value measurement-start-time">-</p>
            </div>
            <div class="display-flex">
                <p class="sub-title">{{LANGUAGE.PATIENT.WORD.MEASUREMENT_ELAPSED_TIME}}</p>
                <p class="sub-value measurement-elapsed-time">-</p>
            </div>
        </div>
        <div class="etc-info">
            <h2 class="title">{{LANGUAGE.PATIENT.TITLE.OTHER_INFO}}</h2>
            <div style="padding: 16px;">
                <textarea class="text-area" placeholder="{{LANGUAGE.PATIENT.TITLE.OTHER_INFO}}"></textarea>
            </div>
        </div>
        <div class="emr-info"{{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL '===' false}} style="display: none"{{/customIf}}>
            <h2 class="title">EMR({{LANGUAGE.PATIENT.WORD.DATA_SYNCHRONIZATION_INTERVAL}})</h2>
            <div style="padding: 16px;">
                <div class="select-box send-emr-interval" style="background-color: var(--white);" id="sendEmrIntervalInfo">
                    <input type="hidden" class="send-emr-interval-info" name="sendInterval" value="{{FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT}}">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_SEND_INTERVAL_DEFAULT}}{{LANGUAGE.PATIENT.WORD.MIN}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color" id="emrIntervalInfo" style="display: none;">
                        <li class="option-item default-background default-select-color" data-value="1">1{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="5">5{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="10">10{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="15">15{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="30">30{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="60">60{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="120">120{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="180">180{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="240">240{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                        <li class="option-item default-background default-select-color" data-value="360">360{{LANGUAGE.PATIENT.WORD.MIN}}</li>
                    </ul>
                </div>
            </div>
        </div>
    </article>
    <aside class="patient-right-cont" style="position: relative;">
        <div class="patient-info-load" style="justify-content: space-between">         
            <p class="p">{{LANGUAGE.PATIENT.WORD.GET_HIS}}</p>           
            <button class="patient-load-btn {{checkHisConnect 'class'}} " {{{checkHisConnect 'btn'}}} >{{LANGUAGE.PATIENT.BUTTON.GET_PATIENT_INFO}}</button>
        </div>
        <div class="info-load-result" style="display: none;">
            <p class="p">총 <span >1</span> 명의 환자를 등록할 수 있습니다.</p>           
            <button class="reload-btn">
                <span><img src="/assets/images/theme/thync/icon/refresh.png"></img></span>
                Reload
            </button>   
        </div>
        <ul class="patient-column-list">
            {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}
            <li style="width: 80px; height: 32px; line-height: 32px;">{{LANGUAGE.BASE.WORD.ROOM}}</li>
            {{/if}}
            <li style="width: {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}115{{else}}145{{/if}}px; {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}margin-left: 16px; {{/if}}height: 32px; line-height: 32px;">{{LANGUAGE.BASE.WORD.NAME}}({{LANGUAGE.BASE.GENDER.TITLE}},{{LANGUAGE.BASE.WORD.AGE}})</li>
            <li style="width: 128px; margin-left: 16px; height: 32px; line-height: 32px;">{{LANGUAGE.PATIENT.WORD.MRN}}</li>
        </ul>
        <div class="info-load-list">
            <ul class="patient-list"></ul>
        </div>
        {{#customIf CONNECT_HIS '===' 0}}
        <div style="position: absolute; width: 100%; height: 100%; left: 0px; top: 0px; font-size: 30px; background-color: #CCCCCC; opacity: 0.7; display: flex; justify-content: center; align-items: center;">
            <div style="width: 80%; height: 50%; text-align: center; display: flex; justify-content: center; align-items: center;">{{{LANGUAGE.PATIENT.WORD.CAN_HIS}}}</div>
        </div>
        {{/customIf}}
    </aside>
 </section>
`;
export const registerPatientList =`
<style>
.patient-right-cont .info-load-list .li .patient-select-btn {
    margin-left: {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}38{{else}}110px;{{/if}}
}
</style>
{{#each sickRoomPatientList}}
<li class="li " data-name="{{name}}" data-gender="{{genderParsing gender}}" data-age="{{age}}" data-mrn-code="{{patientCode}}" data-birth-day="{{birthday}}" >
    {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}
    <span class="room-info" style="width: 70px; height: 32px; line-height: 32px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{parsingRoom sickroomCode}}</span>
    {{/if}}           
    <span class="patient-info" style="width: {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}}115{{else}}145{{/if}}px; height: 32px; line-height: 32px;{{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.EMR.HIS.SHOW_BED}} margin-left: 30px;{{/if}}">{{name}} ({{genderParsing gender}},{{ageParsing birthday age}})</span>
    <span class="patient-no" style="width: 64px; height: 32px; line-height: 32px;">{{patientCode}}</span>   
    <button class="patient-select-btn">{{../LANGUAGE.PATIENT.BUTTON.APPLY}}</button>
</li>
{{/each}}             
`;
export const historyHeader =`
<style>
.header-detail-history .button-list {
    margin-left: 0px;
    margin-right: 7px;
}
</style>
<div class="display-flex header-detail-history" style="justify-content: space-between">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">{{{LANGUAGE.PATIENT.TITLE.VIEW_MEASUREMENT_HISTORY}}}</h2>
    </div> 
    <div class="display-flex sort-type"></div>
    <div class="display-flex patient-search"></div>      
    <div class="display-flex button-list">   
        <span class="span">{{LANGUAGE.BASE.MESSAGE.PAGING_SORT_METHOD}}</span>
        <div class="select-box  count-select-box"  id="selectListCount">
            <input type="hidden" class="check" name="" id="" value="10">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.BASE.WORD.PAGING_SORT_METHOD_10}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                <li class="option-item default-background default-select-color" data-value="10">{{LANGUAGE.BASE.WORD.PAGING_SORT_METHOD_10}}</li>    
                <li class="option-item default-background default-select-color" data-value="15">{{LANGUAGE.BASE.WORD.PAGING_SORT_METHOD_15}}</li>  
                <li class="option-item default-background default-select-color" data-value="25">{{LANGUAGE.BASE.WORD.PAGING_SORT_METHOD_25}}</li>  
            </ul>
            
        </div> 
    </div>
</div>            
`;
export const history = `
<style>
.patient-history .measuremenet-history .history-list .measuremenet-date-info {
    width: 450px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    margin-left: 0px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    width: 270px;
}
.patient-history .history-right-cont .ward-select-view .ward-select-box {
    width: 310px;
    margin-left: 0px;
}
.patient-history .history-right-cont .ward-select-view .room-select-box, .patient-history .history-right-cont .ward-select-view .bed-select-box {
    margin-left: 0px;
    width: 155px;
}
.patient-history .history-right-cont .measuremenet-date-view .searchDateInput {
    width: 267px;
}

.measuremenet-search::placeholder {
    {{#customIf APP_LOCALE '===' 'en-US'}}
        font-size: 10px !important;
    {{else}}
        font-size: 13px !important;
    {{/customIf}}
}

.patient-history .history-right-cont .search-view .common-search-input .search-input-enter {
    width: calc(100% - 60px);
}

.patient-history .history-right-cont .measuremenet-date-view .search-option-init {
    display: flex;
    justify-content: flex-end;
    padding: 15px 60px 0 0;
}


.patient-history .history-right-cont .measuremenet-date-view .search-option-init .search-init-button {
    width: auto;
    height: auto;
    font-weight: 500;
    font-size: var(--font-size-middle);
    color: var(--select);
    background: var(--white);
    border: 1px solid var(--select);
    border-radius: 4px;
    padding: 4px;
    display: flex;
}

</style>
<section class="patient-history">  
    <article class="measuremenet-history">
        <ul class="history-list" id="measuremenetHistoryList"></ul>
        <ul class="pagination" id="measuremenetHistoryList-pagination" style="margin: 48px 0 55px"></ul>
    </article>
    <aside class="history-right-cont">
        <div class="search-view">
            <span style="width: 80px;">{{{LANGUAGE.PATIENT.WORD.PATIENT_SEARCH2}}}</span>
            <div class="default-background common-search-input">
                <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
                <input type="text" class="font-size-14 font-weight-500 search-input-enter measuremenet-search" placeholder="{{LANGUAGE.BASE.MESSAGE.PATIENT_SEARCH}}" data-type="measurementList">
            </div>
            <button class="patient-search-btn" id = "mesurementSearchBtn">
                <span class="icon">
            </button>
        </div>
        <div class="ward-select-view">
            <div class="ward-info">
                <span style="width: 80px;">{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</span>
                <div class="select-box  ward-select-box" id="wardSelectBox">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style=""></ul>
                </div>                  
            </div>
            <div class="sick-room-info">
                <span style="width: 80px;">{{{LANGUAGE.PATIENT.WORD.SELECT_ROOM2}}}</span>
                <div class="select-box  room-select-box"  id="sickRoomSelectBox">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.SELECT_ROOM}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style=""></ul>
                </div>    
                <div class="select-box  bed-select-box"  id="sickBedSelectBox">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.PATIENT.WORD.SELECT_BED2}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style=""></ul>
                </div>              
            </div>
        </div>
        <div class="measuremenet-date-view">
            <div class="start-date">
                <span style="width: 80px;">{{LANGUAGE.PATIENT.WORD.SEARCH_TIME_START}}</span>
                <div class="search-date "> 
                    <button type="button" class="calendar_btn" data-num="1" data-type="#startDate">
                        <span class="icon"></span>
                    </button>
                    <input type="text" class="searchDateInput ml-8" id="startDate" readonly="" value="" >
                </div>
            </div>
            <div class="end-date" >
                <span style="width: 80px;">{{LANGUAGE.PATIENT.WORD.SEARCH_TIME_END}}</span>
                <div class="search-date "> 
                    <button type="button" class="calendar_btn" data-num="1" data-type="#endDate">
                        <span class="icon"></span>
                    </button>
                    <input type="text" class="searchDateInput ml-8" id="endDate" readonly="" value="" >
                </div>
            </div>
            <div class="search-option-init">
                <button type="button" class="search-init-button">{{LANGUAGE.PATIENT.WORD.RESET_SEARCH}}</button>
            </div>
        </div>
    </aside>
 </section>
`;
export const historyListLi = `
{{#each measurementInfoSimpleList}}  
 <li class="li" data-measurement-code="{{measurementCode}}" data-end-date-time="{{endDateTime}}">
    <p class="ward-info"><span>{{ward}}</span> <span>{{sickRoom}} <span style="color: var(--default)">{{../LANGUAGE.PATIENT.WORD.ROOM_NUMBER}}</span></span> <span><span style="color: var(--default)">bed</span> {{sickBed}}</span></p>
    <p class="patient-info">{{name}} (M,{{age}})</p>
    <p class="measuremenet-date-info">
    <span style="color: var(--default)">{{../LANGUAGE.PATIENT.WORD.MEASUREMENT_PERIOD}}</span> 
    <span>{{dateParsingForFormat startDateTime "yy.MM.dd HH:mm:ss"}}</span> - 
    <span>{{dateParsingForFormat endDateTime "yy.MM.dd HH:mm:ss"}}</span>
    </p>
    {{#customIf measurementStatus '===' 2}}
        <p class="measuremenet-status-info" style="color: #0088FF;" data-status = "{{measurementStatus}}">{{measurementStatusText measurementStatus}}</p> 
    {{else}}
        <p class="measuremenet-status-info" data-status = "{{measurementStatus}}">{{measurementStatusText measurementStatus}}</p> 
    {{/customIf}}
                    
</li>
{{/each}}
`;
export const not_found =`<p style="{{style}}">{{LANGUAGE.BASE.MESSAGE.NO_DATA}}</p>`;
export const addLead = `
                    <div class="device-set parent-lead" style="display: flex;">
                        <div style="display: flex;">
                            <div class="select-box select-box-add-lead" style="width: 100px; margin-left: 5px; margin-right: 5px;">
                                <button type="button" class="label font-size-14 default-select-color font-weight-500 label-select-box-add-lead" style="padding-left: 10px;">{{lead.name}}</button>
                                <ul class="option-list ward_option default-background font-size-14 default-select-color">
                                    <li class="option-item default-background default-select-color" data-mode="add-lead" data-type="1" style="padding: 10px 10px;">{{LANGUAGE.PATIENT.DEVICE.ECG}}1</li>
                                    <li class="option-item default-background default-select-color" data-mode="add-lead" data-type="3" style="padding: 10px 10px;">{{LANGUAGE.PATIENT.DEVICE.ECG}}3</li>
                                </ul>
                            </div>
                            <p class="cardio-icon" style=" background-color: #bbb; color: #888; border-radius: 4px; width: 32px"></p> 
                        </div>
                        <div class="select-box MC200M device-select-box" data-type="1" data-name="MC200M" data-lead-type="{{lead.type}}">
                            <input type="hidden" class="check" name="" id="">
                            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                            <ul class="option-list cardio_option default-background font-size-14 default-select-color " id="" ></ul>
                        </div>
                        <button class="device-search-btn" data-device-type="1" data-lead-type="{{lead.type}}">{{LANGUAGE.PATIENT.BUTTON.SEARCH_DEVICE}}</button>
                        <button class="button-lead-delete2" data-lead-type="{{lead.type}}" style="background: var(--white); border: 1px solid red; color: red; border-radius: 50%; padding: 0 5px 0 5px; margin-left: 8px; width: 32px; height: 32px;">X</button>
                        <button style="background: #D8D8D8; border: 1px solid #D8D8D8; color: #D8D8D8; border-radius: 4px; padding: 0 5px 0 5px; margin-left: 8px; width: 148px; cursor: default;" disabled></button>
                        {{#customIf measurementInfo '!==' null}}
                        <div class="mod-btn-list use-device-check" data-device-type="{{lead.type}}">
                            <button class="device-mod-btn use-device-check"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.CHANGE_DEVICE}}</span></button>
                            <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">{{LANGUAGE.PATIENT.BUTTON.REMOVE_DEVICE}}</span></button>
                        </div>
                        {{/customIf}}
                    
<!--                        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}-->
<!--                        <div class="button-regular-group" data-device-type="1" style="display: flex; width: 150px; justify-content: center; align-items: center">-->
<!--                            <img src="/assets/images/theme/{{THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">-->
<!--                            <div class="slider-cont ml-12">-->
<!--                                <label class="slider-box">-->
<!--                                    <input type="checkbox" class='checkbox-thumbtack'>-->
<!--                                    <span class="slider"></span>-->
<!--                                </label>-->
<!--                            </div>-->
<!--                        </div>-->
<!--                        {{/if}}-->
                    </div>
`;

export const patientListBACKUP_20230412_TEO =`
{{#each sickRoomPatientList}}
<li class="li  drag-drop {{#if sickroomCode}}selected{{/if}}" draggable="true" data-type="searchPatient" data-info='{ "age" : "{{age}}" , "birthday" : "{{birthday}}" , "gender" : "{{gender}}" , "name" : "{{name}}" , "patientCode" : "{{patientCode}}"  }'>
    <div class="list-btn" ><p class="list-btn-icon"></p></div>
    <span class="patient-check"><input type="checkbox" class="check-box"/></span>
    <span class="patient-info">{{name}} ({{genderParsing gender}},{{age}})</span>
    <span class="patient-no">{{patientCode}}</span>
    {{#if sickroomCode}}
<!--    <span class="ward-info">1301 <span class="span">bed</span> 01</span>-->
    {{else}}
     <span class="ward-info">미지정</span>
    {{/if}}
</li>
{{/each}}             
`;
export const wardCardView_old =`

{{#each sickroomList}}
<div class="room-card-list" id="roomCard_{{sickRoomCode}}">
    <div class="card-header">
        <h2 class="sick-room-name">{{sickRoom}}</h2>
        <p  class="sickbed-count">{{numberPatientRoom}}인실</p>
    </div>
    <div class="card-cont"> 
        <ul>      
            {{#each sickBedList}}  
                {{#if measurementCode}}
                    {{#each ../../measurementList}}
                       {{#customIf measurementCode '===' ../measurementCode}}
                              <li class="card-cont-list drag-drop" data-sick-room-name="{{sickRoom}}" data-measurement-code="{{measurementCode}}" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}" data-type="sickbedList"  data-room-text ="{{sickRoom}} bed {{sickBed}}" data-patient-text ="{{name}} ({{genderParsing gender}},{{age}})" draggable="true">
                        <div class="list-btn move-register"><p class="list-btn-icon"></p></div>
                        <span class="sickbed-info move-register">bed {{sickBed}}</span>
                        <p class="patient-info move-register">{{name}} </p>
                        <p class=" gender-age-info move-register">({{genderParsing gender}},{{age}})</p>
                        
                        <div class="display-flex device-info">
                            {{#if deviceInfoList}}
                            <div class="move-register" style="display: flex;width: 84px;">
                                {{{deviceSettingView deviceInfoList}}}    
                            </div>
                            {{else}}    
                            <button class="device-add-btn"><span style="margin-right: 2px;">+</span>장치등록</button>
                            {{/if}}                           
                            <p class="device-info-text move-register">{{measurementStatusText measurementStatus}}</p>
                        </div>
                        <div class="measuring-end">
                            <p class="measuring-end-icon"></p>
                        </div>
                    </li>
                       {{/customIf}}
                    {{/each}}
                {{else}}
                        <li class="card-cont-list no-patient drag-drop " data-type="sickbedList"  data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}"  data-room-text ="{{sickRoom}} bed {{sickBed}}" draggable="true">
                            <div  class="list-btn"></div>
                            <span class="sickbed-info">bed {{sickBed}}</span>
                            <span >+ 신규환자 등록</span>
                <!--                            <span style="margin-left: 65px;">목록에서 환자를 끌어다 놓으세요</span>                         -->
                        </li>
                {{/if}}
            {{/each}}
        </ul>
    </div> 
</div>
{{/each}}

`;





export const history2 = `
<style>
.patient-history .measuremenet-history .history-list .measuremenet-date-info {
    width: 450px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    margin-left: 0px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    width: 270px;
}
.patient-history .history-right-cont .ward-select-view .ward-select-box {
    width: 310px;
    margin-left: 0px;
}
.patient-history .history-right-cont .ward-select-view .room-select-box, .patient-history .history-right-cont .ward-select-view .bed-select-box {
    margin-left: 0px;
    width: 155px;
}
.patient-history .history-right-cont .measuremenet-date-view .searchDateInput {
    width: 267px;
}
</style>
<section class="patient-history">  
    <article class="measuremenet-history">
        <input type="hidden" id="startDate" value="" >
        <input type="hidden" id="endDate" value="" >
        <ul class="history-list" id="measuremenetHistoryList"></ul>
        <ul class="pagination" id="measuremenetHistoryList-pagination" style="margin: 48px 0 55px"></ul>
    </article>
 </section>
`;

export const historyForOnpremise = `
<style>
html, body {
    height: 100%;
}

.header-detail {
    position: relative;
    width: 100%;
    height: 64px;
    font-size: 16px;
    box-sizing: border-box;
    background: var(--gray-100);
    border-bottom: 1px solid #AABBCC;
    padding: 12px 64px;
}
.patient-history {
    height: calc(100% - 64px);
}
.patient-history .measuremenet-history {
    width: 100%;
    height: 100%;
    background: var(--gray-100);
}

.patient-history .measuremenet-history .history-list .measuremenet-date-info {
    width: 450px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    margin-left: 0px;
}
.patient-history .history-right-cont .search-view .common-search-input {
    width: 270px;
}
.patient-history .history-right-cont .ward-select-view .ward-select-box {
    width: 310px;
    margin-left: 0px;
}
.patient-history .history-right-cont .ward-select-view .room-select-box, .patient-history .history-right-cont .ward-select-view .bed-select-box {
    margin-left: 0px;
    width: 155px;
}
.patient-history .history-right-cont .measuremenet-date-view .searchDateInput {
    width: 267px;
}

.measuremenet-search::placeholder {
    {{#customIf APP_LOCALE '===' 'en-US'}}
        font-size: 10px !important;
    {{else}}
        font-size: 13px !important;
    {{/customIf}}
}

.patient-history .history-right-cont .search-view .common-search-input .search-input-enter {
    width: calc(100% - 60px);
}

.patient-history .history-right-cont .measuremenet-date-view .search-option-init {
    display: flex;
    justify-content: flex-end;
    padding: 15px 60px 0 0;
}


.patient-history .history-right-cont .measuremenet-date-view .search-option-init .search-init-button {
    width: auto;
    height: auto;
    font-weight: 500;
    font-size: var(--font-size-middle);
    color: var(--select);
    background: var(--white);
    border: 1px solid var(--select);
    border-radius: 4px;
    padding: 4px;
    display: flex;
}

.patient-history .measuremenet-history .history-list .li {
    padding: 8px 64px;
    justify-content: space-between;
}
.patient-history .measuremenet-history .history-list .measuremenet-status-info {
    width: 100px;
    text-align: right;
}
.patient-history .measuremenet-history .history-list .ward-info {
    width: 30%;
    gap: 40px;
    display: flex;
}
.patient-history .measuremenet-history .history-list .patient-info {
    width: 20%;
    display: flex;
}
.patient-history .measuremenet-history .history-list .measuremenet-date-info {
    width: 40%;
    margin-left: 0px;
    gap: 40px;
}
.patient-history .measuremenet-history .history-list .measuremenet-status-info {
    width: 10%;
    display: flex;
    margin-left: 0px;
    justify-content: flex-end;
}
</style>
<div class="header-detail">
    <div class="display-flex header-detail-history" style="justify-content: space-between;">
        <div class="default-system-color Bold font-size-22 header-detail-title">
            <h2 class="fw-700">측정조회</h2>
        </div>
    </div>
</div>
<section class="patient-history">  
    <article class="measuremenet-history">
        <ul class="history-list" id="measuremenetHistoryList"></ul>
    </article>
 </section>
`;
export const historyListLiForOnpremise = `
{{#each measurementInfoSimpleList}}  
 <li class="li" data-measurement-code="{{measurementCode}}" data-end-date-time="{{endDateTime}}">
    <p class="ward-info"><span>{{ward}}</span> <span>{{sickRoom}} <span style="color: var(--default)">{{../LANGUAGE.PATIENT.WORD.ROOM_NUMBER}}</span></span> <span><span style="color: var(--default)">bed</span> {{sickBed}}</span></p>
    <p class="patient-info">{{name}} (M,{{age}})</p>
    <p class="measuremenet-date-info">
    <span style="color: var(--default)">{{../LANGUAGE.PATIENT.WORD.MEASUREMENT_PERIOD}}</span> 
    <span>{{dateParsingForFormat startDateTime "yy.MM.dd HH:mm:ss"}}</span> - 
    <span>{{dateParsingForFormat endDateTime "yy.MM.dd HH:mm:ss"}}</span>
    </p>
    {{#customIf measurementStatus '===' 2}}
        <p class="measuremenet-status-info" style="color: #0088FF;" data-status = "{{measurementStatus}}">{{measurementStatusText measurementStatus}}</p> 
    {{else}}
        <p class="measuremenet-status-info" data-status = "{{measurementStatus}}">{{measurementStatusText measurementStatus}}</p> 
    {{/customIf}}
                    
</li>
{{/each}}
`;