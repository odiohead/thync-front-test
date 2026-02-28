"use strict";
export const defaultHeader =`
<style>
.pop.search_patient {
    width: 480px;
    height: 172px;
    padding: 16px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
    position: absolute;
    top: 50px;
    right: 208px;
    display: none;
    z-index: 99;
}
.pop.search_patient .wrap_inner {
    min-width: fit-content;
    height: 130px;
    padding: 0;
    display: inherit;
    overflow: auto;
    background: none;
}
.pop.search_patient .wrap_inner::-webkit-scrollbar{
    width: 5px;
}
.pop.search_patient .wrap_inner::-webkit-scrollbar-thumb{
    background-color: #ccc;
    border-radius: 5px;
}
.pop.search_patient .wrap_inner p {
    font-size: 14px;
    margin-bottom: 16px;
    cursor: pointer;
}


.latest-alarm .btn-common {
    display: flex;
    align-items: center;
    height: 100%;
    background: var(--white);
    border: 1px solid var(--select);
    color: var(--select);
    border-radius: 4px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
}

.common-search-input {
    {{#customIf APP_LOCALE '===' 'en-US'}}
    width: 435px;
    {{else}}
    width: 480px;
    {{/customIf}}
}
</style>
<div class="display-flex header-detail-monitoring">
    <div class="default-system-color Bold font-size-22 header-detail-title ward-select-box-button" style="display: flex; width: {{#if isNurse}}10%;{{else}}20%;{{/if}}">
        <h2 class="fw-700">{{{LANGUAGE.LAYOUT.MENU.MONITORING}}}</h2>    
<!--        <div class="select-box sort-type-select default-background">-->
<!--            <input type="hidden" class="check" name="" id="">-->
<!--            <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text" >{{LANGUAGE.PATIENT.WORD.SELECT_WARD}}</button>-->
<!--            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">                                 -->
<!--            </ul>-->
<!--        </div>  -->
    </div> 
    <div class="display-flex sort-type" style="width: {{#if isNurse}}20%;{{else}}18%;{{/if}}">       
        <p class="default-disable-color font-size-12 text-vertical-middle  p">{{{LANGUAGE.MONITORING_BASE.WORD.SORT}}}</p>                    
        <div class="select-box sort-type-select default-background">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{#customIf monitoringInfo.view '===' 'all'}}{{{LANGUAGE.MONITORING_BASE.WORD.SORT_METHOD.REAL_TIME}}}{{else}}{{{LANGUAGE.MONITORING_BASE.WORD.SORT_METHOD.ROOM}}}{{/customIf}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="all">{{{LANGUAGE.MONITORING_BASE.WORD.SORT_METHOD.REAL_TIME}}}</li>
                <li class="option-item default-background default-select-color" data-code="bed">{{{LANGUAGE.MONITORING_BASE.WORD.SORT_METHOD.ROOM}}}</li>                     
            </ul>
        </div>                
    </div>
    <div class="display-flex view-type" style="width: {{#if isNurse}}10%;{{else}}9%;{{/if}}">
        <p class="default-disable-color font-size-12 text-vertical-middle p">{{{LANGUAGE.MONITORING_BASE.WORD.VIEW}}}</p>     
        <div class="display-flex view-type-button">
            <span class="img-btn card-view-btn {{#customIf monitoringInfo.mode '===' 'card'}}selected{{/customIf}}"></span>
            <span class="img-btn list-view-btn {{#customIf monitoringInfo.mode '===' 'list'}}selected{{/customIf}}" ></span>
        </div>            
    </div>
    <div class="display-flex monitor-status " style="width: {{#if isNurse}}19%;{{else}}17%;{{/if}} padding-top: 8px;">
        <p class="p default-disable-color font-size-12 text-vertical-middle">{{{LANGUAGE.BASE.WORD.MONITORING_STATUS}}}</p>        
        <div class="bar-chart " style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data measurementPercentNumber" style="width:0%;"></div>
        </div>
        <p class="p  default-data-color font-size-12 bar-chart-text measurementPercentString" >-%</p>
        <p class="p  font-size-12 default-disable-color status" style="margin-left: 23px;">
            <span class="default-data-color display-contents measurementCount">-</span> / <span class="display-contents totalCount">-</span> {{LANGUAGE.BASE.WORD.BED}}
        </p> 
    </div>
    <div class="display-flex latest-alarm" style="width: 6%;">       
        <a class="btn-common btn-latest-alarm ml-8" style="padding: 0px 8px; cursor: pointer;">{{LANGUAGE.MONITORING_BASE.BUTTON.ALL_ALARMS}}</a>
    </div>
    <div class="display-flex patient-search" style="width: {{#if isNurse}}35%;{{else}}30%;{{/if}}">
        <form id="search-patient" class="display-flex">
        <div class="default-background common-search-input" style="width: {{#if isNurse}}480px{{else}}390px{{/if}}">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input id='search-keyword' type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="{{LANGUAGE.BASE.MESSAGE.PATIENT_SEARCH}}">
        </div>
        <div class="display-flex bar-chart-background header-info-color patient-add-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/sign-up.png"><p class="font-size-14 font-weight-500 p">{{LANGUAGE.BASE.BUTTON.NEW_PATIENT}}</p></div>
        <div class="pop search_patient" style="display: none;"></div>
        </form>          
    </div>     
</div>
`;
export const subHeader =`
    <style>
    .btn-alarm-toggle.pause {
        background: var(--white);
        border: 1px solid var(--select);
        color: var(--select);
    }
    .btn-alarm-toggle.pause .icon {
        mask-image: url(/assets/images/theme/thync/icon/alarm_off.svg);
        -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_off.svg);
        background: var(--select);
    }
    </style>
    <div class="thync-measurement-monitor-for-header patient-device-info display-flex header-detail-patient {{#customIf APP_LOCALE '===' 'en-US'}}en-cont{{/customIf}}">
        <a class="btn-back">
            <img src="/assets/images/theme/thync/icon/arrow-left.svg" alt="모니터링 메인화면 가기 버튼 이미지" />
        </a>
        <div class="sub-patient-detail-info display-flex">회원 정보 로딩중..</div>
        <div class="alarm-setting display-flex" style="margin-left: 3px;">
            <!-- none/off/emergency-alarm/urgency-alarm/less-urgency-alarm -->
            <a class="btn-common btn-latest-alarm ml-8" style="padding: 0 8px 0 8px">
                {{{LANGUAGE.MONITORING_BASE.BUTTON.RECENT_ALARMS}}}
            </a>
            <button class="btn btn-alarm-toggle emergency-alarm ml-8 button-for-pause" type="button">
                <span class="icon"></span>
                <span class="txt fw-500 ml-8 contents-by-alarm-pause-text">{{{LANGUAGE.MONITORING_BASE.BUTTON.PAUSE}}}</span>
            </button>
            <a class="btn-common btn-alarm-setting ml-8">
                <img src="/assets/images/theme/thync/icon/setting-alarm-black.svg" alt="알림설정 아이콘" class="img" />
                {{{LANGUAGE.MONITORING_BASE.BUTTON.ALARM_SETTINGS}}}
            </a>
            <a class="btn-common btn-patient-edit ml-8">
                <img src="/assets/images/theme/thync/icon/enroll.svg" alt="환자정보 수정 아이콘" class="img" />
                {{{LANGUAGE.MONITORING_BASE.BUTTON.EDIT_PATIENT_INFORMATION}}}
            </a>
        </div>
    </div>
`;
