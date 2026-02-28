"use strict";
export const not_found =`<p>조회된 내역이 없습니다.</p>`;
export const deviceListModal =`
<style>
.modal-search-btn.device {
    width: auto;
    padding: 0 10px 0 10px;
}
.device-list-ul .device-list-data .use-count {
    width: 220px;
}
.device-list-ul .device-list-data .use-time {
    width: 190px;
}
.device-list-ul .device-list-data .choice-device-btn {
    width: auto;
    margin-left: 50px;
}
.device-list-ul .device-list-data .serial {
    width: 460px;
}
.device-list-modal-header .total-use-count {
    margin-left: 365px;
}
.device-list-modal-header .total-use-time {
    margin-left: 225px;
}
</style>
<section class="device-list-modal" id="deviceHistoryModal">
    <header class="device-list-header"> 
        <div class="display-flex">
        {{#customIf deviceType '===' 1}}
            <img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.ECG}}</h2>       
        {{/customIf}}
        {{#customIf deviceType '===' 2}}
            <img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.TEMPERATURE}}</h2>
        {{/customIf}}
        {{#customIf deviceType '===' 3}}
            <img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.PULSE}}</h2>         
        {{/customIf}}
        {{#customIf deviceType '===' 6}}
            <img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.BLOOD_PRESSURE}}</h2>         
        {{/customIf}}
        {{#customIf deviceType '===' 10}}
            <img class="img" src="/assets/images/theme/thync/icon/SKYLABS.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.RING_BLOOD_PRESSURE}}</h2>         
        {{/customIf}}
        {{#customIf deviceType '===' 11}}
            <img class="img" src="/assets/images/theme/thync/icon/CHARM.svg"></img>
            <h2 class="h2">{{LANGUAGE.BASE.DEVICE.CHARM_BLOOD_PRESSURE}}</h2>         
        {{/customIf}}
        </div>
        <div class="display-flex">
            <div class="default-background common-search-input device-search">
                <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
                <input type="text" class="font-size-14 font-weight-500 search-input-enter device-search" placeholder="{{LANGUAGE.BASE.MESSAGE.SEARCH.DEVICE}}" data-type="deviceSearch" data-device-type="{{deviceType}}">
            </div>
            <button class="modal-search-btn device" id="deviceModalSearchBtn" data-device-type = "{{deviceType}}">{{LANGUAGE.BASE.BUTTON.SEARCH}}</button>
            <input type="hidden" id="modal-lead-type" value="{{leadType}}">
        </div>
        <button type="button" class="modal-close-btn">
            <img src="/assets/images/theme/thync/icon/cancel.svg" alt="x" class="img">
        </button>
    </header>
    <article class="device-list-modal-section">
        <div class="device-list-modal-view">
            <div class="device-list-modal-header">
                <p class="serial" style="font-weight: bold">{{LANGUAGE.PATIENT.WORD.SERIAL_NO}}</p>
                <p class="total-use-count" style="font-weight: bold">{{LANGUAGE.PATIENT.WORD.TOTAL_USING_COUNT}}</p>
                <p class="total-use-time" style="font-weight: bold">{{LANGUAGE.PATIENT.WORD.TOTAL_USING_TIME}}</p>
            </div>
            <ul class="device-list-ul" id="deviceModalList">
                          
            </ul>
            <ul class="pagination" id="deviceModalList-pagination" style="margin: 48px 0 55px"></ul>
        </div>
    </article>
</section>
`;
export const deviceListModalLi = `
{{#each deviceRegisterList}}
<li class="device-list-data" data-device-type="{{deviceType}}" data-serial-number = "{{serialNumber}}" data-device-code = "{{deviceCode}}" data-mac-address = "{{macAddress}}">
    {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}
    <p style="width: 35px;">{{#if sickBedCode}}<img src="/assets/images/theme/{{../THEME}}/icon/thumbtack.svg" style="width: 20px; height: 20px;">{{else}}&nbsp;{{/if}}</p>
    {{/if}}
    <p class="serial" style="margin-left: {{#if ../FUNCTION_ENVIRONMENT.MEASUREMENT.PROCESS_SIMPLE}}0px;{{else}}35px;{{/if}}">
        {{serialNumber}}
        {{#customIf premium '===' 1}}(비례형){{/customIf}}
    </p>
    <p class="use-count" style="margin-left: 35px;"><span class="total-count-info" style="color: #004488">{{totalUseCount}}{{../LANGUAGE.BASE.WORD.TIMES}}</span></p>
    <p class="use-time" style="{{#customIf ../APP_LOCALE '===' 'ko-KR'}}margin-left: 100px;{{else}}margin-left: 120px; width: 170px;{{/customIf}}"><span class="use-time-info" style="color: #004488">{{parsingForTotalUseTime totalUseTime}}</p>
    <button class="choice-device-btn" style="{{#customIf ../APP_LOCALE '===' 'ko-KR'}}width: auto{{else}}width: 130px; margin-left: 5px;{{/customIf}}"><span class="icon"></span>{{../LANGUAGE.PATIENT.BUTTON.SELECT_DEVICE}}</button>
</li>      
{{/each}}
`

export const deviceWardMove =`
<section class="device-ward-modal" id="{{id}}">
    <header class="ward-move-header"> 
        <span class="list-icon"></span>
        <p class="header-title">이동할 병동 선택</p>
        <span class="close-icon" data-modal-id="{{id}}"></span>
    </header>
    <article class="ward-move-modal-section">
        <div class="select-box ward-select-box" id="wardMoveSelectBox">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">병동선택</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
            </ul>
        </div> 
    </article>
    <div class="bottom-btn-list" style="justify-content: center; padding-left: 0;"> 
        <button class="move-ward-ok mg-0" style="padding: 6px;" data-type="{{type}}" data-modal-id="{{id}}" data-device-type="{{dataInfo.deviceType}}" data-serial-number="{{dataInfo.serialNumber}}" data-mac-address="{{dataInfo.macAddress}}">
            <img class="img" style="margin-top: 4px;" src="/assets/images/theme/thync/icon/check-blue.png"> 
            <p class="span">확인</p>
        </button>
        <button class="move-ward-cancel" style="padding: 6px" data-modal-id="{{id}}">
            <img class="img" style="margin-top: 4px;" src="/assets/images/theme/thync/icon/close-red.png"> 
            <p class="span">취소</p>
        </button>
    </div>
</section>
`;



export const bloodPressureTermChoiceModal =`
<section class="blood-pressure-term-choice-modal" id="{{id}}">
    <header class="blood-pressure-term-choice-header"> 
        <div class="display-flex">
            <img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></img>
            <h2 class="h2">{{LANGUAGE.PATIENT.WORD.MEASUREMENT_INTERVAL}}</h2>
        </div>     
         
        <div class="display-flex">
            <button type="button" class="modal-close-btn">
                <img src="/assets/images/theme/thync/icon/cancel.svg" alt="x" class="img">
            </button>
        </div>
    </header>
    <article class="section">
        <div class="view">
            <label for="radioTermTimeValue30" class="radio-btn">
                <input type="radio" id="radioTermTimeValue30" name="termTimeValue" value="30" {{#customIf auto.termTimeValue '===' 30}}checked{{/customIf}}>
                <span>30분</span> 
            </label>
            <label for="radioTermTimeValue60" class="radio-btn">
                <input type="radio" id="radioTermTimeValue60" name="termTimeValue" value="60" {{#customIf auto.termTimeValue '===' 60}}checked{{/customIf}}>
                <span>1시간</span> 
            </label>
            <label for="radioTermTimeValue120" class="radio-btn">
                <input type="radio" id="radioTermTimeValue120" name="termTimeValue" value="120" {{#customIf auto.termTimeValue '===' 120}}checked{{/customIf}}>
                <span>2시간</span> 
            </label>
            <label for="radioTermTimeValue180" class="radio-btn">
                <input type="radio" id="radioTermTimeValue180" name="termTimeValue" value="180" {{#customIf auto.termTimeValue '===' 180}}checked{{/customIf}}>
                <span>3시간</span> 
            </label>
            <div class="etc">
                <label for="radioTermTimeValueEtc" class="radio-btn">
                    <input type="radio" id="radioTermTimeValueEtc" name="termTimeValue" value="etc" {{#customIf auto.termTimeValue '===' 'etc'}}checked{{/customIf}}>
                    <span>기타</span> 
                </label>
                <input class="" type="number" placeholder="주기" name="termTimeValueEtc" autocomplete="off" maxlength="3" value="{{auto.termTimeValueEtc}}">
                <div class="term-time-value-etc-type"></div>
            </div>
            
            <div class="button-list">
                <button class="cancel-btn"><img class="img" src="/assets/images/theme/thync/icon/close-red.png"><p class="span">취소</p></button>
                <button class="complete-btn"><img class="img" src="/assets/images/theme/thync/icon/check-blue.png"><span class="span">완료</span></button>
            </div>
        </div>
    </article>
</section>
`;