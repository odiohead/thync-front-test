"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title" style="width: 251px;">
        <h2 class="fw-700" id="settingMenuTitle">{{LANGUAGE.ADMIN_GATEWAY.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list">
        
    </div>  
</div>
`;
export const index = `
<section class="gateway-info-view">
    <article class="gateway-cont" >
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{LANGUAGE.ADMIN_GATEWAY.SETTING.TITLE}}</h2>
                <div class="btn-list">
                     <button class="gw-cm-btn " id = "gwInsertBtn">{{LANGUAGE.ADMIN_GATEWAY.BUTTON.REGISTER}}</button>  
                     <button class="gw-cm-btn " id = "gwModBtn">{{LANGUAGE.ADMIN_GATEWAY.BUTTON.EDIT}}</button>  
                     <button class="gw-cm-btn gw-cm-bg-red" id = "gwDeleteBtn">{{LANGUAGE.ADMIN_GATEWAY.BUTTON.DELETE}}</button>  
                     <button class="gw-cm-btn gw-cm-bg-red" id = "gwResetBtn">{{LANGUAGE.ADMIN_GATEWAY.BUTTON.RESET}}</button>  
                </div> 
            </div>
            <form id="gwDataForm">
                <div class="base-info-input" id="gateWayInfoView">
               
                </div>
            </form>
            
        </div> 
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{LANGUAGE.ADMIN_GATEWAY.SETTING.LIST_TITLE}}</h2>
                 <div class="select-box organizaion-select-box" id="searchOrganSelectBox">
                    <input type="hidden" class="check" name="" id="" >
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.ADMIN_GATEWAY.SETTING.SELECT}}</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">                                              
                    </ul>
                </div>
            </div>
            <div class="base-info-input">
                <ul class="gw-list-ul" id="gateWayListUl">
                    
                </ul>
            </div>
        </div>           
    </article>     
 </section>
`;

export const gwListData = `
<li class="gw-list-li">
    <p class="index-num">{{LANGUAGE.ADMIN_GATEWAY.SETTING.NUMBER}}</p>
    <p class="connStatus">{{LANGUAGE.ADMIN_GATEWAY.SETTING.STATUS}}</p>
    <p class="orgName">{{LANGUAGE.ADMIN_GATEWAY.SETTING.CODE}}</p>
    <p class="serial-number">Serial Number</p>
    <p class="mac-address">Mac Address</p>
    <p class="firmware-version">Firmware Version({{LANGUAGE.ADMIN_GATEWAY.SETTING.UPDATE_DATE}})</p>
    <p style="width: 20%">게이트웨이 마지막 연결시간</p>
    <p class="floor-info">{{LANGUAGE.ADMIN_GATEWAY.SETTING.Floor}}</p>
    <p class="etc-info">{{LANGUAGE.ADMIN_GATEWAY.SETTING.REMARK}}</p>
</li>
{{#each gatewayInfoList}}
    <li class="gw-list-li">
        <p class="index-num">{{indexNum @index}}</p>
        <p class="connStatus">{{connStatusText connStatus}}</p>
        <p class="orgName">{{organizationCode}}</p>
        <p class="serial-number">{{serialNumber}}</p>
        <p class="mac-address">{{macAddress}}</p>
        <p class="firmware-version">{{fwVersion}}({{fwUpdateDateTime}})</p>
        <p style="width: 20%">{{connStatusUpdateTimeByStream}}</p>
        <p class="floor-info">{{floor}}</p>
        <p class="etc-info">{{etc}}</p>
    </li>
{{/each}}
`;

export const gateWayInfo =`
    <div class=" info-input-div multiple">
         <p class="p">{{LANGUAGE.ADMIN_GATEWAY.SETTING.ORGANIZATION}}</p>
            <div class="select-box organizaion-select-box" id="organSelectBox">
                <input type="hidden" class="check" name="organizationCode" id="">
                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.ADMIN_GATEWAY.SETTING.SELECT}}</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">                                              
                </ul>
            </div>
   </div>
   <div class=" info-input-div multiple">
        <p class="p">Serial Number</p><input id="gwSerialNumber" name="serialNumber" class="input check" type="text"  placeholder="Gateway SerialNumber" value="{{serialNumber}}">
        <p class="p" >Mac Address</p><input id="gwMacAddress" name="macAddress" class="input check" type="text"  placeholder="Gateway Mac Address" value="{{macAddress}}">
   </div>
   <div class=" info-input-div multiple">
        <p class="p">Firmware Version</p><input id="gwFwVersion" name="fwVersion" class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_GATEWAY.SETTING.FIRMWARE}}" value="{{fwVersion}}">
        <p class="p">{{LANGUAGE.ADMIN_GATEWAY.SETTING.Floor}}</p><input id="gwMacAddress" name="floor" class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_GATEWAY.SETTING.Floor_PLACEHOLDER}}" value="{{floor}}">
   </div>
   <div class=" info-input-div multiple">
        <p class="p">{{LANGUAGE.ADMIN_GATEWAY.SETTING.LOCATION_X}}</p><input id="gwAxisX" name="axisX" class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_GATEWAY.SETTING.X_COORDINATE}}" value="{{axisX}}">
        <p class="p">{{LANGUAGE.ADMIN_GATEWAY.SETTING.LOCATION_Y}}</p><input id="gwAxisY" name="axisY" class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_GATEWAY.SETTING.Y_COORDINATE}}" value="{{axisY}}">
   </div>
    <div class=" info-input-div multiple">
        <p class="p">{{LANGUAGE.ADMIN_GATEWAY.SETTING.DETAILS}}</p><textarea class="text-area" name="etc" id="etc"  placeholder="{{LANGUAGE.ADMIN_GATEWAY.SETTING.GATEWAY_DETAILS}}">{{etc}}</textarea>
   </div>
`;