"use strict";
export const header =`
<style>
.dashboard-setting .btn-list .dashboard-complete-btn.selected {
    background: #FFFFFF;
    border: 1px solid #004488;
    color: #004488;
    cursor: pointer;
}
.dashboard-setting .btn-list .dashboard-cancel.selected {
    background: #FFFFFF;
    border: 1px solid #DD1111;
    border-radius: 4px;
    color: #DD1111;
    cursor: pointer;
}
.dashboard-setting .btn-list .dashboard-complete-btn.selected .icon {
    background: #004488;
}
.dashboard-setting .btn-list .dashboard-cancel.selected .icon {
    background: #DD1111;
}
</style>
<div class="display-flex header-detail-cont dashboard-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title" style="margin-top: 4px;">
        <h2 class="fw-700">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.TITLE}}</h2>
    </div>
    <div class="ward-select-box-button" style="flex:1; margin-top: 4px;">
<!--        <div class="select-box sort-type-select default-background" id="wardSelectBoxButton" style="margin-top: 4px;">-->
<!--            <input type="hidden" class="check" name="" id="" value="">-->
<!--            <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.SELECT_WARD}}</button>-->
<!--            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">-->
<!--            </ul>-->
<!--        </div>-->
    </div>   
    <div class="info-view {{#customIf APP_LOCALE '===' 'en-US'}}en-cont{{/customIf}}">
        <span class="span">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.OPEN}}</span>
        <button class="dashboard-view-btn"><span class="img"></span>{{LANGUAGE.DASHBOARD_SETTING.BUTTON.MONITOR}}</button>
    </div>      
    <div class="btn-list {{#customIf APP_LOCALE '===' 'en-US'}}en-cont{{/customIf}}">
        <button type="button" class="complete-btn dashboard-complete-btn">
            <span class="icon"></span>{{LANGUAGE.DASHBOARD_SETTING.BUTTON.COMPLETE}}
        </button>
        <button type="button" class="add-cancel-btn dashboard-cancel">
            <span class="icon"></span> {{LANGUAGE.DASHBOARD_SETTING.BUTTON.CANCEL}}
        </button>        
    </div>
</div>
`;

export const index = `
<style>
.dashboard-type-select .radio-box::-webkit-scrollbar {
    width: 7%;
    height: 12px;
}

.monitor-list::-webkit-scrollbar {
    width: 10px;
    height: 12px;
}
</style>
<section class="dashboard-setting-section">
    <article class="dashboard-setting-article">    
    </article>
    <aside class="right-cont-aside">
        <div class="patient-sort-type ">
            <div class="sort-type-select">
                <p class="p" {{#customIf APP_LOCALE '===' 'en-US'}}style="line-height:16px;"{{/customIf}}>{{LANGUAGE.DASHBOARD_SETTING.PATIENT.LIST}}</p>
<!--                <div class="select-box  ward-select" id="wardSelectBox">-->
<!--                    <input type="hidden" class="check" name="" id="">-->
<!--                    <button type="button" class="label font-size-14  default-select-color font-weight-500">{{LANGUAGE.DASHBOARD_SETTING.PATIENT.WARD}}</button>-->
<!--                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">-->
<!--                                            -->
<!--                    </ul>-->
<!--                </div>-->
                <div class="select-box  sick-room-select" id="sickRoomSelectBox" style="margin-left: {{#customIf APP_LOCALE '===' 'en-US'}}52px;{{else}}25px;{{/customIf}} width: 320px;">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.BASE.WORD.ALL}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                        
                    </ul>
                </div>
            </div>
            <div class="patient-select">
                <p class="p" {{#customIf APP_LOCALE '===' 'en-US'}}style="line-height:16px; width:47px;"{{/customIf}}>{{LANGUAGE.DASHBOARD_SETTING.PATIENT.SEARCH}}</p>
                <div class="default-background common-search-input">
                    <img class="search-icon" src="/assets/images/theme/thync/icon/search.png">
                    <input type="text" class="font-size-14 font-weight-500 search-input-enter " id="patientSearch" placeholder="{{LANGUAGE.DASHBOARD_SETTING.PATIENT.SEARCH_PLACEHOLDER}}">
                </div>
            </div>
            <label class="checkbox-box" for="alreadyListView" {{#customIf APP_LOCALE '===' 'en-US'}}style="width:auto;"{{/customIf}}>
                <input type="checkbox" id="alreadyListView">
                <i></i>
                <span class="ml-12 span">{{LANGUAGE.DASHBOARD_SETTING.PATIENT.INCLUDING}}</span>
            </label>
        </div>
        <div class="search-result">
            <div class="search-result-select {{#customIf APP_LOCALE '===' 'en-US'}}en-cont{{/customIf}}">
                <label class="checkbox-box" for="allCheck">
                    <input type="checkbox" id="allCheck">
                    <i></i>
                    <span class="ml-12 span">{{LANGUAGE.DASHBOARD_SETTING.BUTTON.ALL}}</span>
                </label>
                <p class="p" style="margin-left: 99px;"><span class="span" id="selectPatientCount">0</span> <span>{{LANGUAGE.DASHBOARD_SETTING.PATIENT.ITEMS}}</span></p>
<!--                <button class="arrow-icon-btn right selected horizontal-btn" style="margin-left: 12px;margin-top: 4px;"><span class="icon"></span></button>-->
<!--                <button class="arrow-icon-btn down vertical-btn" style="margin-left: 4px;margin-top: 4px;"><span class="icon"></span></button>-->
<!--                <p class="p" style="margin-left: 13px;">방향으로</p>-->
                  <button class="patient-set-btn" data-type="vertical">{{LANGUAGE.DASHBOARD_SETTING.BUTTON.VERTICAL}}</button>
                <button class="patient-set-btn" data-type="horizontal">{{LANGUAGE.DASHBOARD_SETTING.BUTTON.HORIZONTAL}}</button>
              
            </div>         
        </div>
        <div class="search-list">
            <ul class="patient-list">
               
            </ul>
        </div>
    </aside>
 </section>
`;

export const monitoringSetting =`
<div class="monitor-setting {{#customIf APP_LOCALE '===' 'en-US'}}en-cont{{/customIf}}">
    <h2 class="title">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.ALIGNMENT}}</h2>      
    <div class="monitor-setting-cont">
        <div class="monitor-list" id="dashBoardList">
       
        </div>
        <button class="monitor-add-btn">+{{LANGUAGE.DASHBOARD_SETTING.BUTTON.ADD_MONITOR}}</button>
    </div>
    <button class="monitor-del-btn" style="display: none;">선택한 모니터 제거</button>
</div>
<div class="monitor-set-info">
    <div class="monitor-set-header">
        <div class="display-flex">
            <label class="checkbox-box" for="monitorAllcheck" style="margin-right:52px;">
                <input type="checkbox" id="monitorAllcheck">
                <i></i>
                <span class="ml-12 span">{{LANGUAGE.DASHBOARD_SETTING.BUTTON.ALL_SELECTED}}</span>
            </label>
            <span class="span">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.ALL_SELECTED}}</span>
            <button class="select-del-btn " style="">
                <span class="icon"></span>{{LANGUAGE.DASHBOARD_SETTING.BUTTON.REMOVE}}
            </button>
        </div>
        <div class="display-flex">
            {{#if FUNCTION_ENVIRONMENT.DASHBOARD_DYNAMIC}}
            <div class="display-flex">
                <label class="checkbox-box dashboard-auto" for="dashboard-auto" style="margin-right:52px;">
                    <input type="checkbox" id="dashboard-auto" value="1">
                    <i></i>
                    <span class="ml-12 span">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.DYNAMIC}}</span>
                </label>
            </div>
            {{/if}}
            <div class="display-flex">
                <span class="span">{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.MONITOR_LAYOUT}}</span>
                <div class="monitoring-type-btn" id="dashBoardLayoutBtn" style="cursor: pointer"><span class="icon"></span></div>
            </div>
        </div>
    </div>
    <div class="dashboard-type-select" style="display: none;">
        <div class="radio-box" id="dashBoardLayoutList">          
            
        </div>              
        <button class="close-btn">x</button>
    </div>
    <div class="monitor-set-list " id="contentsByTarget">
    
    </div>
</div>
`;
export const dashBoardLayout =  `
{{#each monitorLayoutList}}
    <label for="{{monitorLayoutName}}" class="layout-check img-radio monitor-layout-name" data-type="{{monitorLayoutName}}" data-width="{{width}}" data-height="{{height}}" data-code="{{monitorLayoutCode}}">
        {{{dashboardLayoutTable  width height}}}
        <p class="p">{{cal width '*' height}}{{../LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.ITEMS}}, {{width}}x<span style="font-size: 15px;">{{height}}</span></p> 
        <input class="radio" type="radio" id="{{monitorLayoutName}}" name="radio" />
    </label>
{{/each}}
`;
export const dashBoardLayoutHover =  `
        {{{dashboardLayoutTableHover  width height}}}
        <p class="p">{{cal width '*' height}}{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.ITEMS}}, {{width}}x<span style="font-size: 15px;">{{height}}</span></p> 
        <input class="radio" type="radio" id="{{monitorLayoutName}}" name="radio" />
`;

export const dashBoardLayout_backup =  `
{{#each monitorLayoutList}}
    <label for="{{monitorLayoutName}}" class="layout-check img-radio" data-type="{{monitorLayoutName}}" data-width="{{width}}" data-height="{{height}}" data-code="{{monitorLayoutCode}}">
        <img class="img-ani {{monitorLayoutName}}" src="{{imageCheck monitorLayoutName ../imageSrc}}" />
        <p class="p">{{cal width '*' height}}{{LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.ITEMS}}, {{width}}x<span{{height}}</span></p> 
        <input class="radio" type="radio" id="{{monitorLayoutName}}" name="radio" />
    </label>
{{/each}}
`;
export const dashBoardList =`
{{#each displayList}}    
    {{#customIf ../choiceDashBoard "!==" null}}       
    <button class='monitor-card {{#customIf ../choiceDashBoard "===" displayCode}}selected{{/customIf}}' data-info='{ "wardCode" : "{{wardCode}}","displayCode" : "{{displayCode}}" , "displayInformationId" : "{{displayInformationId}}" , "useCount" : "{{useCount}}" ,"displayNumber" : "{{displayNumber}}" , "monitorLayoutName" : "{{monitorLayout.monitorLayoutName}}" , "monitorLayoutCode" : "{{monitorLayout.monitorLayoutCode}}" , "displayViewNumber" : "{{setDisplayNumber @index}}" , "width" : "{{monitorLayout.width}}" , "height" : "{{monitorLayout.height}}" , "displayType" : "{{displayType}}"}' id = "dashBoard_{{displayCode}}">
        <div style="display: flex;">  
            <p class="p-1">{{setDisplayNumber @index}}</p>
            <span class="monitor-card-delete" data-id = "dashBoard_{{displayCode}}">x</span>
        </div>
    </button>   
    {{else}}
    <button class='monitor-card {{#customIf @index "===" 0}}selected{{/customIf}}' data-info='{ "wardCode" : "{{wardCode}}","displayCode" : "{{displayCode}}" , "displayInformationId" : "{{displayInformationId}}" , "useCount" : "{{useCount}}" ,"displayNumber" : "{{displayNumber}}" , "monitorLayoutName" : "{{monitorLayout.monitorLayoutName}}" , "monitorLayoutCode" : "{{monitorLayout.monitorLayoutCode}}" , "displayViewNumber" : "{{setDisplayNumber @index}}" , "width" : "{{monitorLayout.width}}" , "height" : "{{monitorLayout.height}}", "displayType" : "{{displayType}}"}' id = "dashBoard_{{displayCode}}">
        <div style="display: flex;">  
            <p class="p-1">{{setDisplayNumber @index}}</p>
            <span class="monitor-card-delete" data-id = "dashBoard_{{displayCode}}">x</span>
        </div>
    </button>   
    {{/customIf}} 
{{/each}}
`;
export const dashBoardMonitoring =`
{{#each displayData}}
    {{#if sickBedCode}}
        <div class="dashboard-monitoring-card patient-set sorttable" draggable="true" data-info='{"measurementCode" : "{{measurementCode}}","sickBedCode" : "{{sickBedCode}}" }' data-order-no="{{displayOrderNumber}}" data-type="dashBoardList">
            <div style="display: inline-flex;">
                <div class="list-btn" ><p class="list-btn-icon"></p></div>
                <span class="patient-check"><input type="checkbox" class="check-box"/></span>
                <span class="ward-info" >{{sickRoom}} <span class="span">bed</span> {{sickBed}}</span>
                <span class="patient-info">{{measurementInfo.name}} ({{genderParsing measurementInfo.gender}},{{measurementInfo.age}})</span>         
            </div>
            <button class="patient-set-delete"><span class="icon"></span>{{../LANGUAGE.DASHBOARD_SETTING.BUTTON.REMOVE}}</button>
        </div>
    {{else}}
        {{#if displayOrderNumber}}
            <div class="dashboard-monitoring-card empty sorttable drag-drop " data-order-no="{{displayOrderNumber}}" draggable="true" data-type="dashBoardList">
                <p class="p"><span>{{orderNo}}</span><span style="margin-left: 8px">Empty</span></p>        
                <span>{{../LANGUAGE.DASHBOARD_SETTING.ALIGNMENT.DRAG_DROP}}</span>
            </div>
        {{/if}}       
    {{/if}}
{{/each}}
`;
export const rightPatientList = `
{{#each measurementList}}
        {{#if viewCheck}}
        <li class="li drag-drop search-patient-list{{#if patientName}} patient-register{{/if}}" draggable="true" data-sick-bed-code = "{{sickBedCode}}" data-type="searchList">
            <div class="list-btn" ><p class="list-btn-icon"></p></div>
            <p class="patient-check"><input type="checkbox" class="check-box"/></p>
            <span class="ward-info" style="width: 150px;">{{sickRoom}} <span class="span">bed</span> {{sickBed}}</span>        
            <span class="patient-info" style="margin-left: 0px;">{{patientName}} ({{genderParsing gender}} ,{{age}})</span>  
        </li>
        {{/if}}
{{/each}}
`;