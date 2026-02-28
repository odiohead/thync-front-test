"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title" style="width: 251px;">
        <h2 class="fw-700" id="settingMenuTitle">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list" style="width: 532px;">
          <button class="dashboard-layout-insert-btn" id = "insertLayout">{{LANGUAGE.ADMIN_DASHBOARD.BUTTON.REGISTER}}</button> 
          <button class="dashboard-layout-update-btn" id = "updateLayout">{{LANGUAGE.ADMIN_DASHBOARD.BUTTON.EDIT}}</button>   
          <button class="dashboard-layout-update-btn" id = "layout-delete-btn">{{LANGUAGE.ADMIN_DASHBOARD.BUTTON.DELETE}}</button>   
          
         {{{checkHiddenBtn ACCOUNT.id}}}
    </div>  
</div>
`;
export const index = `
<section class="dashboard-layout-info-view">
    <article class="dashboard-layout-cont" >
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.SETTING}}</h2>
            </div>
            <div class="base-info-input" id="dashBoardBaseInfo">
               
               
            </div>
           
        </div>   
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.LIST_TITLE}}</h2>
                <div class=" info-input-div" style="display: block;">
                    <div class="display-flex">
                        <p class="p">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.WARD_CLASSIFICATION}}</p>
                        <div class="select-box organizaion-select-box" id="dashBoardWardSelectBox">
                            <input type="hidden" class="check" name="" id="setWardInfo">
                            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.SELECT_WARD}}</button>
                            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">                                              
                            </ul>
                        </div>
                    </div>                    
                </div>
            </div>
            <div class="base-info-input" style="height:calc(100% - 16%); overflow-y:auto;">
                <ul class="dashboard-list-ul" id="dashBoardListUl">
                    
                </ul>
            </div>
        </div>               
    </article>     
 </section>
`;
export const dashboardInfo =`
 <form id ="layoutDataForm">
     <div class=" info-input-div" style="display: block;">
        <input type="hidden"  id="monitorLayoutCode" value="{{monitorLayoutCode}}">
        <div class="display-flex">
            <p class="p">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.WARD_CLASSIFICATION}}</p>
            <div class="select-box organizaion-select-box" id="wardSelectBoxButton">
                <input type="hidden" class="check" name="" id="">
                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.SELECT_WARD}}</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">                                              
                </ul>
            </div>
        </div>                    
    </div>
    <div class=" info-input-div">
        <p class="p">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.NAME}}</p><input id="monitorLayoutName" class="input check" type="text" value="{{monitorLayoutName}}"  placeholder="{{LANGUAGE.ADMIN_DASHBOARD.SETTING.NAME_PLACEHOLDER}}">
    </div>
    <div class=" info-input-div">
        <p class="p">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.ORDER}}</p><input id="monitorLayoutNumber" class="input check" type="text"  value="{{monitorLayoutNumber}}" placeholder="{{LANGUAGE.ADMIN_DASHBOARD.SETTING.ORDER_PLACEHOLDER}}">
    </div>
    <div class=" info-input-div multiple">
        <p class="p">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.HORIZONTAL}}</p><input id="width" class="input" type="text"  value="{{width}}" placeholder="{{LANGUAGE.ADMIN_DASHBOARD.SETTING.HORIZONTAL_PLACEHOLDER}}">
        <p class="p" style="padding-left: 24px">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.VERTICAL}}</p><input id="height" class="input check" type="text" value="{{height}}" placeholder="{{LANGUAGE.ADMIN_DASHBOARD.SETTING.VERTICAL_PLACEHOLDER}}">
        <p class="p" style="padding-left: 24px">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.DIRECTION}}</p><input id="sort" class="input check" type="text"  value="{{sort}}" placeholder="{{LANGUAGE.ADMIN_DASHBOARD.SETTING.DIRECTION_PLACEHOLDER}}">
    </div>     
</form>
`;
export const dashboardList = `
<li class="layout-list-li">
    <p class="index-num">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.NUMBER}}</p>
    <p class="layout-code">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.LAYOUT_CODE}}</p>
    <p class="layout-ward-code">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.WARD}}</p>
    <p class="layout-name">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.NAME}}</p>
    <p class="layout-number">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.SORTING}}</p>
    <p class="layout-width">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.HORIZONTAL_SIZE}}</p>
    <p class="layout-height">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.VERTICAL_SIZE}}</p>
    <p class="layout-sort">{{LANGUAGE.ADMIN_DASHBOARD.SETTING.DIRECTION}}</p>
</li>
{{#each monitorLayoutList}}
    <li class="layout-list-li">
        <p class="index-num">{{indexNum @index}}</p>
        <p class="layout-code">{{monitorLayoutCode}}</p>
        <p class="layout-ward-code">{{wardCode}}</p>
        <p class="layout-name">{{monitorLayoutName}}</p>
        <p class="layout-number">{{monitorLayoutNumber}}</p>
        <p class="layout-width">{{width}}</p>
        <p class="layout-height">{{height}}</p>
         <p class="layout-sort">{{sort}}</p>
    </li>
{{/each}}
`;