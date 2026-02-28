"use strict";
export const header =`
<div class="display-flex header-detail-device">
    <form id="dataForm" class="display-flex data-form">
        <div class="left-cont">
            <div class="default-system-color Bold font-size-22 header-detail-title ward-select-box-button" style="display: flex">
                <h2 class="fw-700">{{{LANGUAGE.WEARABLE_DEVICE.HEADER.TITLE}}}</h2>
            </div>     
            <input type="hidden" name="mc200m" id="mc200m" value="1">
            <input type="hidden" name="mp100w" id="mp100w" value="3">
            <input type="hidden" name="mt100d" id="mt100d" value="2">
            <input type="hidden" name="mbp100u" id="mbp100u" value="6">
            <input type="hidden" name="mbp100x" id="mbp100x" value="10">
            <input type="hidden" name="mbp100y" id="mbp100y" value="11">
            <div class="device-type"{{#customIf APP_LOCALE '===' 'en-US'}}style="margin-left:174px; display: none"{{else}}style="display: none"{{/customIf}}>
                <p class="p">{{{LANGUAGE.WEARABLE_DEVICE.HEADER.SORT}}}</p>
                <label class="checkbox-box" for="checkMc200m" style="margin-left: 25px;">
                    <input type="checkbox" id="checkMc200m" name="checkMc200m" checked>
                    <i></i>
                    <span class="span" >MC200M</span>
                </label>
                <label class="checkbox-box" for="checkMt100d" style="margin-left: 6px;">
                    <input type="checkbox" id="checkMt100d" name="checkMt100d" checked>
                    <i></i>
                    <span class="span">MT100D</span>
                </label>
                <label class="checkbox-box" for="checkMp100w" style="margin-left: 6px;">
                    <input type="checkbox" id="checkMp100w" name="checkMp100w" checked>
                    <i></i>
                    <span class="span">MP100W</span>
                </label>
            </div>
        </div>
        <div class="device-serach"{{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE '===' false}} style="margin-right:8px;"{{/customIf}}>
            <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.HEADER.SEARCH}}}</span>
            <!--<div class="select-box">
                <input type="hidden" class="check" name="" id="">
                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">all device</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                    <li class="option-item default-background default-select-color" data-device-type="0" data-code="all">all device</li>
                    <li class="option-item default-background default-select-color" data-device-type="{{DEVICE_TYPE.ECG}}" data-code="MC200M">MC 200M</li>
                    <li class="option-item default-background default-select-color" data-device-type="{{DEVICE_TYPE.SPO2}}" data-code="MP100W">MP 100W</li>   
                    <li class="option-item default-background default-select-color" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" data-code="MT100D">MT 100D</li>                       
                </ul>
            </div>-->
            <div class="default-background common-search-input">
                <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
                <input type="text" class="font-size-14 font-weight-500 search-input-enter" placeholder="{{{LANGUAGE.WEARABLE_DEVICE.HEADER.SEARCH_PLACEHOLDER}}}">
            </div>  
            <button class="device-search-btn">
                <span class="img"></span>
            </button>
        </div>
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
        <div class="btn-list display-flex" style="width:auto; gap: 8px; margin-right: 8px;">
            <button class="cancel-btn display-flex disabled" style="align-items: center" disabled>
                <img class="img" src="/assets/images/theme/thync/icon/close-red.png" alt="x"> 
                <span class="span">취소</span>
            </button>      
            <button class="complete-btn display-flex disabled" disabled>
                <span class="icon"></span>적용
            </button>  
        </div>
        {{/if}}
    </form>
</div>
<style>
.header-detail-device .btn-list .complete-btn, .header-detail-device .btn-list .cancel-btn {
    padding: 4px 8px;
    gap: 8px;
    min-width: 65px;
    width: auto;
    height: 32px;
    background: #BBBBBB;
    border-radius: 4px;
    color: #888888;
    float: right;
    font-size: 14px;
    display: flex;
    line-height: 24px;
    cursor: default;
}
.header-detail-device .btn-list .complete-btn .icon {
    display: block;
    background: #888888;
    width: 12px;
    height: 12px;
    mask-image: url(/assets/images/theme/thync/icon/ok.svg);
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: cover;
    -webkit-mask-image: url(/assets/images/theme/thync/icon/ok.svg);
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: cover;
    margin-top: 6px;
}
.header-detail-device .btn-list .cancel-btn .img {
    width: 12px;
    height: 12px;
    filter: brightness(0) saturate(100%) invert(57%) sepia(3%) saturate(0%) hue-rotate(86deg) brightness(93%) contrast(92%)
}
.header-detail-device .btn-list .complete-btn.selected .icon {
    background: var(--white);
}
.header-detail-device .btn-list .cancel-btn.selected .img {
    width: 12px;
    height: 12px;
    filter: brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(2%) hue-rotate(162deg) brightness(105%) contrast(101%)
    /*filter: brightness(0) saturate(100%) invert(13%) sepia(100%) saturate(4178%) hue-rotate(353deg) brightness(91%) contrast(101%)*/
}
.header-detail-device .btn-list .complete-btn.selected {
    background: #0088FF;
    color: var(--white);
    cursor: pointer;
}
.header-detail-device .btn-list .cancel-btn.selected {
    /*background: transparent;*/
    /*color: #DD1111;*/
    /*cursor: pointer;*/
    /*border: 1px solid #DD1111;*/
    background: #DD1111;
    color: var(--white);
    cursor: pointer;
}
</style>
`;

export const index = `
<style>
.device-list-view .toggle-list .toggle-button:before {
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
.device-list-view .toggle-list.selected .toggle-button:before {
    transform: translateY(-50%);
}
.device-list-view .alarm-title {
 margin-left: 20px; 
}

.device-list-view .device-list .patient-info {
    width: {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}332{{else}}780{{/if}}px;
}
.device-list-view .device-list .room-bed-info {
    display: flex;
    align-items: center;
    width: 330px; 
    margin-left: 118px;
    font-weight: 500;
    font-size: var(--font-size-middle);
    line-height: 32px;
    color: var(--select);    
}
.device-list-view .device-list .room-bed-info.processing {
    justify-content: center; 
}
.device-list-view .device-list .room-bed-info.processing .parent-room-bed-select-box {
    display: none;
}
.device-list-view .device-list .room-bed-info.processing .parent-processing {
    display: block;
}
.device-list-view .device-list .room-bed-info.processed {
    justify-content: space-between; 
}
.device-list-view .device-list .room-bed-info.processed .parent-processing {
    display: none;
}
.device-list-view .device-list .room-bed-info.processed .parent-room-bed-select-box {
    display: block;
}

.device-list-view .device-list .device-serial-no {
    width: 180px;
}

.select-sick-room-bed-box {
    width: 160px;
    height: 32px;
    border: 1px solid var(--disabled);
    background: var(--white);
}
.select-sick-room-bed-box.disabled {
    background: #BBBBBB;
    color: #888888;
}
.select-sick-room-bed-box.disabled .label {
    color: #888888;
    cursor: default;
}
.select-sick-room-bed-box.warning {
    background: #b80101;
    color: #870000;
}
.select-sick-room-bed-box.warning .label {
    color: #870000;
    cursor: default;
}

.select-sick-room-bed-box .label::after {
    content: '';
    width: 12px;
    height: 6px;
    position: absolute;
    background: url(/assets/images/theme/thync/arrow.svg) no-repeat;
    top: 50%;
    right: 20px;
    transition: 0.3s;
    transform: translateY(-50%);
}
.select-sick-room-bed-box.selected .label::after {
    transform: rotateX(180deg);
}
.select-sick-room-bed-box.selected {
    border: 1px solid var(--primary);
    border-bottom: 1px solid var(--white);
    box-shadow: 3px 3px 6px rgb(0 0 0 / 20%);
}
.select-sick-room-bed-box .option-list {
    width: 100%;
    padding: 8px 0;
    left: -1px;
    border: 1px solid var(--primary);
    border-top: none;
    box-shadow: 3px 3px 3px rgb(0 0 0 / 10%);
    color: #000;
    overflow: hidden;
    display: none;
    position: relative;
    z-index: 100;
}
.select-sick-room-bed-box .label {
    display: flex;
    align-items: center;
    width: inherit;
    height: inherit;
    border: 0 none;
    outline: 0 none;
    padding-left: 16px;
    cursor: pointer;
    position: relative;
}
.select-sick-room-bed-box .option-item {
    width: 100%;
    padding: 10px 15px;
    display: flex;
    justify-content: space-between;
}
.select-sick-room-bed-box .option-item.selected {
    background: var(--primary);
    color: var(--white);
}
</style>
<section class="device-list-view device-management">
    <article class="device-list device_item data_body" data-content-name="deviceList" id="deviceList">
        <div class="toggle-list MC200M">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MC200M.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.ECG}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mc200mList"></ul>
        </div>
        <div class="toggle-list MT100D">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MT100D.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.TEMPERATURE}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mt200dList"> </ul>
        </div>
        <div class="toggle-list MP100W">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MP100W.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.PULSE}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mp200wList"></ul>
        </div>
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.BLOOD_PRESSURE.IS_USE}}
        <div class="toggle-list MBP100U">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MBP100U.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.BLOOD_PRESSURE}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mbp200uList"></ul>
        </div>
        {{/if}}
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE}}
        <div class="toggle-list MBP100X">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MBP100X.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.RING_BLOOD_PRESSURE}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mbp200xList"></ul>
        </div>
        {{/if}}
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE}}
        <div class="toggle-list MBP100Y">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/MBP100X.svg" alt="alarm icon">
                    {{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.CHARM_BLOOD_PRESSURE}}}
                </p>
                <div class="alarm-count-cont" style="width: 490px;">
                    <p class="alarm-type total-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.TOTAl}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type use-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.USE}}} :
                        <span class="count-number ml-4"></span>
                    </p>     
                    <p class="alarm-type waiting-count">
                        <span class="dot mr-8"></span>
                        {{{LANGUAGE.WEARABLE_DEVICE.LIST.COUNT.WAITING}}} :
                        <span class="count-number ml-4"></span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12" id="mbp200yList"></ul>
        </div>
        {{/if}}
    </article>     
 </section>
`;

export const deviceList = `
{{#each deviceRegisterList}}
    {{#customIf deviceUseStatus ">" 0}}
    <li class="list device-list device-data" data-device-code="{{deviceCode}}" data-device-type="{{deviceType}}" data-serial-number="{{serialNumber}}" data-premium="{{premium}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}" data-mac-address="{{macAddress}}" data-measurement-code="{{info.measurementCode}}" tabindex="{{@index}}">
        <div class="device-status">
            {{#customIf deviceType "===" 1}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>                               
            {{/customIf}}    
            {{#customIf deviceType "===" 2}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 3}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 6}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 10}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100X.svg"></div>                               
            {{/customIf}}
            <span class="span">Active</span>
        </div>                     
        <div class="device-serial-no default-select-color">
             <span class="span">
             serial. {{serialNumber}}
             {{#customIf premium '===' 1}}(비례형){{/customIf}}
             </span>     
        </div>
        {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
        <div class="room-bed-info processing" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}">
            <div class="parent-processing">처리중..</div>
            <div class="parent-room-bed-select-box room"></div>
            <div class="parent-room-bed-select-box bed"></div>
        </div>
        {{/if}}
        <div class="patient-info">
            <p>
                <span class="span">{{info.sickRoom}}</span> {{{../LANGUAGE.WEARABLE_DEVICE.LIST.ROOM}}} Bed
                <span class="span patient-bed-info">{{info.sickBed}}</span>
                <span class="span">{{info.name}}({{genderParsing info.gender false}},{{ageParsing info.birthday info.age}})</span>
            </p>
            {{#customIf deviceType "===" 6}}         
            <p>
                <span class="span blood-pressure-auto-info">{{../LANGUAGE.WEARABLE_DEVICE.WORD.MEASUREMENT_INTERVAL}}</span>
                <span class="span blood-pressure-auto-time">{{showMeasurementInterval info.device}}</span>                                              
            </p>
            {{/customIf}}                
        </div>
        <div class="device-use-time px-12">
            <span class="span">{{{../LANGUAGE.WEARABLE_DEVICE.LIST.USING_TIME}}}</span>
            <span class="span">{{parsingForTotalUseTime totalUseTime 'D_M_H'}}</span>
            <!--<span class="span">/100h</span>-->
        </div>     
        <button class="use-time-search">
            <img class="img" src="/assets/images/theme/thync/icon/report.svg">
            <p class="p">{{{../LANGUAGE.WEARABLE_DEVICE.BUTTON.HISTORY}}}</p>
        </button>               
    </li>
    {{else}}
    <li class="list device-list standby device-data" data-device-code="{{deviceCode}}" data-device-type="{{deviceType}}" data-serial-number="{{serialNumber}}" data-premium="{{premium}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}" data-measurement-code="{{info.measurementCode}}" data-mac-address="{{macAddress}}" tabindex="{{@index}}">                   
        <div class="device-status">
            {{#customIf deviceType "===" 1}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>
            {{/customIf}}    
            {{#customIf deviceType "===" 2}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 3}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 6}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></div>                               
            {{/customIf}}
            {{#customIf deviceType "===" 10}}
            <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100X.svg"></div>                               
            {{/customIf}}
            <span class="span">Ready</span>                  
        </div>                     
        <div class="device-serial-no default-select-color">
             <span class="span">
             serial. {{serialNumber}}
             {{#customIf premium '===' 1}}(비례형){{/customIf}}
             </span>     
        </div>
        {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}        
        <div class="room-bed-info processing">
            <div class="parent-processing">처리중..</div>
            <div class="parent-room-bed-select-box room"></div>
            <div class="parent-room-bed-select-box bed"></div>
        </div>
        {{/if}}
        <div class="patient-info">
            <p class="p">
                <span class="span">{{info.sickRoom}}</span> {{{../LANGUAGE.WEARABLE_DEVICE.LIST.ROOM}}} Bed 
                <span class="span">{{info.sickBed}}</span>
                <span class="span">{{info.name}}({{genderParsing info.gender}},{{info.age}})</span>
            </p>                        
        </div>
        <div class="device-use-time px-12">
            <span class="span">{{{../LANGUAGE.WEARABLE_DEVICE.LIST.USING_TIME}}}</span>
            <span class="span">{{parsingForTotalUseTime totalUseTime 'D_M_H'}}</span>
            <!--<span class="span">/100h</span>-->
        </div>     
        <button class="use-time-search">
            <img class="img" src="/assets/images/theme/thync/icon/report.svg">
            <p class="p">{{{../LANGUAGE.WEARABLE_DEVICE.BUTTON.HISTORY}}}</p>
        </button>               
    </li>
    {{/customIf}}
{{/each}}
`;

export const deviceHistory = `
<section class="device-history-modal" id="deviceHistoryModal">
    <header class="device-history-header"> 
        {{#customIf deviceType '===' "1"}}
        <div class="left-header-div display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MC200M.svg" alt="심전도 아이콘" />
            <h2 class="h2">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TITLE}}} MC200M {{serialNumber}}{{#customIf premium '===' 1}} (비례형){{/customIf}}</h2>
            <p class="p fw-500">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TOTAL}}}: {{parsingForTotalUseTime totalUseTime 'D_M_H'}}</p>
        </div>
        <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.ECG}}} MC-200M</span>
        {{/customIf}}
        {{#customIf deviceType '===' "2"}}
        <div class="left-header-div display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MT100D.svg" alt="체온 아이콘" />
            <h2 class="h2">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TITLE}}} MT100D {{serialNumber}}{{#customIf premium '===' 1}} (비례형){{/customIf}}</h2>
            <p class="p fw-500">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TOTAL}}}: {{parsingForTotalUseTime totalUseTime 'D_M_H'}}</p>
        </div>
        <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.TEMPERATURE}}} MT100D</span>
        {{/customIf}}
        {{#customIf deviceType '===' "3"}}
        <div class="left-header-div display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MP100W.svg" alt="산소포화도 아이콘" />
            <h2 class="h2">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TITLE}}} MP100W {{serialNumber}}{{#customIf premium '===' 1}} (비례형){{/customIf}}</h2>
            <p class="p fw-500">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TOTAL}}}: {{parsingForTotalUseTime totalUseTime 'D_M_H'}}</p>
        </div>
        <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.PULSE}}} MP100W</span>
        {{/customIf}}
        {{#customIf deviceType '===' "6"}}
        <div class="left-header-div display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg" alt="혈압계 아이콘" />
            <h2 class="h2">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TITLE}}} MBP100U {{serialNumber}}{{#customIf premium '===' 1}} (비례형){{/customIf}}</h2>
            <p class="p fw-500">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TOTAL}}}: {{parsingForTotalUseTime totalUseTime 'D_M_H'}}</p>
        </div>
        <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.BLOOD_PRESSURE}}} MBP100U</span>
        {{/customIf}}
        {{#customIf deviceType '===' "10"}}
        <div class="left-header-div display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MBP100X.svg" alt="반지형 혈압계 아이콘" />
            <h2 class="h2">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TITLE}}} MBP100X {{serialNumber}}{{#customIf premium '===' 1}} (비례형){{/customIf}}</h2>
            <p class="p fw-500">{{{LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.TOTAL}}}: {{parsingForTotalUseTime totalUseTime 'D_M_H'}}</p>
        </div>
        <span class="span">{{{LANGUAGE.WEARABLE_DEVICE.LIST.SORT.RING_BLOOD_PRESSURE}}} MBP100X</span>
        {{/customIf}}
    </header>
    <article class="device-history-section">
        <div class="device-history-view">
            <ul class="device-history-list"></ul>
        </div>
        <button class="confirm-btn">{{{LANGUAGE.WEARABLE_DEVICE.BUTTON.CLOSE}}}</button>
    </article>
</section>
`;
export const deviceHistoryList = `
{{#each deviceUsageList}}
    <li class="history-list">
        {{#customIf dataType '===' 1}}
        <div class="display-flex">
            <div class="device-status">
                {{#customIf deviceType '===' 0}}
                <div class="icon-view icon-none"></div>
                {{/customIf}}
                {{#customIf deviceType '===' 1}}
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg" alt="심전도 아이콘"></div>
                {{/customIf}}
                {{#customIf deviceType '===' 3}}    
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg" alt="산소포화도 아이콘"></div>
                {{/customIf}}
                {{#customIf deviceType '===' 2}}
                <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg" alt="체온 아이콘"></div>
                {{/customIf}}
            </div>     
            <div class="measuring-time"{{#customIf ../APP_LOCALE '===' 'en-US'}}style="margin-left:8px;"{{/customIf}}>
                <p class="p">{{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.START}}}<span class="span start-date-time">{{startDateTime}}</span></p>
                <p class="p"{{#customIf ../APP_LOCALE '===' 'en-US'}}style="margin-left:8px;"{{/customIf}}>{{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.END}}}<span class="span end-date-time">{{endDatetime}}</span></p>
                <p class="p"{{#customIf ../APP_LOCALE '===' 'en-US'}}style="margin-left:8px;"{{/customIf}}>{{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.USING}}}<span class="span total-use-time">{{parsingForTotalUseTime useTime 'D_M_H'}}</span></p>
            </div>
        </div>   
        <div class="measuring-user"{{#customIf ../APP_LOCALE '===' 'en-US'}}style="margin-left:8px;"{{/customIf}}>
            <p class="p">{{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.PATIENT}}} : <span class="span"><span class="name">{{name}}</span>({{genderParsing gender false}},{{age}})</span></p>
            <p class="p">{{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.ORGANIZATION}}} : <span class="span">{{ward}}, {{sickRoom}} {{{../LANGUAGE.WEARABLE_DEVICE.LIST.ROOM}}}, <span class="each-patient-bed-info">{{sickBed}}</span> {{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.BED}}}</span></p>                     
        </div>   
        {{/customIf}}
        {{#customIf dataType '===' 2}}
            <div class="display-flex reset-div">{{endDatetime}} {{{../LANGUAGE.WEARABLE_DEVICE.LIST.HISTORY.RESET}}}</div>
        {{/customIf}}
    </li>
{{/each}}
`;

export const not_found = `
    <p class="display-flex not-found" style="justify-content:center;">{{{LANGUAGE.WEARABLE_DEVICE.LIST.NO_DATA}}}</p>
`;
export const roomBedSelectBoxForParent = `
        <div class="select-sick-room-bed-box {{type}} sort-type-select default-background">
            <input type="hidden" class="check" value="{{default.key}}">
            <button type="button" class="label font-size-14 default-select-color font-weight-500 select-box-text">
                {{default.value}}
            </button>
            <ul class="option-list default-background font-size-14 default-select-color"></ul>
        </div> 
`;
export const roomBedSelectBoxForOptionItem = `
        <li class="option-item default-background default-select-color {{disabled}}" data-sick-{{type}}-code="{{key}}" data-type="{{type}}">{{value}}</li> 
`;