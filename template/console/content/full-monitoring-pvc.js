
export const select = `
    <style>
    .sys_vital.leadOff {
        background-color: blue;
    }
    .ecg.leadOff {
        background-color: blue;
    }
    .patient_monitor.yellow .character .sub_active{
        /*background-color: #f00;*/
        background: linear-gradient(#f6c950, #FFBA00);
        color: #fff;
        border-radius: 4px;
    }
    .patient_monitor.blue .character .sub_active_blue{
        background: linear-gradient(#2a7bc2, #0062ff);
        color: #fff;
        border-radius: 4px;
    }
    .monitoring_select_box {
        width: 300px;
        height: 36px;
        margin: 0 0 0 0;
        position: relative;
        /*width: 120px;*/
        /*height: 48px;*/
        /*border-radius: 4px;*/
        /*background: #eee;*/
        cursor: pointer;
    }
    
    .monitoring_select_label {
        display: flex;
        align-items: center;
        width: inherit;
        height: inherit;
        border: 0 none;
        outline: 0 none;
        background: transparent;
        cursor: pointer;
        font-size: 25px;
        color: #fff;
        position: relative;
        font-weight: 500;
    }
    
    .monitoring_select_box .monitoring_select_label::after{
        content: ''; 
        width: 12px;
        height: 6px; 
        position: absolute; 
        background: url('/assets/images/theme/console/img/under_arrow.svg') no-repeat;
        top: 50%; 
        right: 20px;
        transition: 0.3s;
        fill: #ffffff;
        transform: translateY(-50%);
        filter: invert(.5);
    }
    
    .monitoring_select_box.active .monitoring_select_label::after{
        content: ''; 
        width: 12px;
        height: 6px; 
        position: absolute; 
        background: url('/assets/images/theme/console/img/under_arrow.svg') no-repeat;
        top: 40%;
        right: 20px;
        transition: .3s;
        transform: rotate(180deg) translateY(-50%);
        filter: invert(.5);
    }
    
    .monitoring_select_box .optionList {
       width: 100%;
        padding: 8px 0;
        position: absolute;
        top: 46px;
        left: -1px;
        font-size: 20px;
        font-weight: normal;
        background: #fff;
        border: 1px solid #ccc;
        border-top: none;
        border-radius: 0 0 4px 4px;
        color: #000;
        overflow-y: auto;
        max-height: 500px;
        /*box-shadow: 3px 3px 6px rgb(0 0 0 / 20%);*/
    }
    
    .monitoring_select_box .optionList .optionItem {
        width: 100%;
        padding: 10px 15px;
        font-size: 20px;
        display: flex;
        justify-content: space-between;
    }
    
    .monitoring_select_box .optionList .optionItem:hover{
        background: #eee;
        cursor: pointer;
    }
    .ward_dashboard .graph_title p {
        font-size: 13px;
        font-weight: normal;
        color: #fff;
    }
    .ward_dashboard .graph div {
        width: 470px;
        height: 24px;
        overflow: hidden;
    }
    .ward_dashboard .graph {
        padding: 8px 8px 8px 5px;
    }
    .ward_dashboard .character> div> div {
        width: 69px;
        height: 56px;
        padding: 4px 8px;
    }
    @-webkit-keyframes blink {
        0% {border: 4px solid red;}
        50% {border: 0px solid #CB0000;}
    }
    @-webkit-keyframes blink-img {
        50% {opacity: 0;}
    }
    
    .ward_dashboard .active .graph {
        width: 479px;
        height: 100%;
        {{#customIf ARRHYTHMIA_WARNING_TYPE "===" "background"}}
        background: linear-gradient(to right, #DE0076, #CB0000);
        {{/customIf}}
        border-radius: 4px;
    }
    .ward_dashboard .active .alarm {
        /*border-radius: 4px;*/
        animation: blink 2s step-end infinite;
        -webkit-animation: blink 2s step-end infinite;
    }
    .blink_battery {
        animation: blink-img 2s step-end infinite;
        -webkit-animation: blink-img 2s step-end infinite;
    }
    
    .monitoring_patient .tab-content {
        display: none;
        padding: 0;
    }
    .monitoring_patient .ecg,
    .monitoring_patient .sp,
    .monitoring_patient .resp,
    .monitoring_patient .control{
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;
    }
    .monitoring_patient .mmhg{
        width: 160px;
        height: 104px;
        padding: 8px 16px;
        margin: 00px;
        color: #fff;
        cursor: pointer;
    }
    
    .monitoring_patient .g_type> div{
        margin-top: 20px;
    }
    
    .chart-parent-detail .active .ecg_graph{
        {{#customIf ARRHYTHMIA_WARNING_TYPE "===" "background"}}
        background: linear-gradient(to right, #DE0076, #CB0000);
        {{/customIf}}
        border-radius: 8px;
    }
    .chart-parent-detail .active .alarm {
        /*border-radius: 4px;*/
        animation: blink 2s step-end infinite;
        -webkit-animation: blink 2s step-end infinite;
    }
    .patient_monitor.yellow .chart-parent-detail .sub_active{
        background-color: #FFBA00;
        color: #fff;
        border-radius: 4px;
    }
    .patient_monitor.blue .chart-parent-detail .sub_active_blue{
        background-color: #0062FF;
        color: #fff;
        border-radius: 4px;
    }
    
    .monitoring_patient .tabular_table .table_title {
        height: 32px;
        padding: 7px 16px;
        background: #222;
        display: flex;
    }
    .monitoring_patient .graph_wrap {
        height: 300px;focus
        overflow: auto;
    }
    
    .monitorNbpColor {
        color: {{CUSTOM_DEVICE.MONITORING_COLOR.NBP.NBP}};
    }
    
    .resp .warning-resp .bell_name input[type="checkbox"]+label span {
        filter: {{CUSTOM_DEVICE.MONITORING_COLOR.ECG.RESP_FILTER}};
    }
    
    .resp .warning-temp .bell_name input[type="checkbox"]+label span {
        filter: {{CUSTOM_DEVICE.MONITORING_COLOR.TEMP.TEMP_FILTER}};
    }
    
    .ecg .warning-ews .bell_name input[type="checkbox"]+label span {
        filter: none;
    }
    </style>
    <div id="wrap" style="overflow-x: hidden" style="min-height: calc(100vh); ">   
        <div id="wrap_content" class="nurse dashboard ward_dashboard" data-mode="big" style="padding-top: 0px; min-height: calc(100vh);">
            <div class="wrap_inner">
                <!-- 왼쪽 -->
                <div style="width: 100%" data-content-name="{{dataContentName}}" id="contentsByMeasurementList"></div>
            </div>
        </div>
        
        <div class="monitoring_patient patient_monitor" style="width: 100%; background: #222222; padding: 0 20px 20px 20px; margin-top: -20px; display: none; position: relative" id="contentsByDetail"></div>  
    </div>
`;

export const dataTableForDetailOnSmall = `
            <div style="background: #000000; padding: 20px; height: 435px;" id="contentsByDetailParent">
                <div style="display: flex">
                    <div style="color: #000000; margin-left: 5px; margin-bottom: 5px; margin-right: auto" id="contentsByChoiceMeasurementInfo" class="patient_info" data-unique-id="" data-emergency-red="" data-emergency-redProcess="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2=""  data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="">-</div>
                    <div style="font-size: 20px; color: #707070; margin-right: 5px; cursor: pointer" class="buttonForChangeOriginal">
                        <img src="/assets/images/theme/{{THEME}}/global_close.svg" style="width: 18px; height: 18px; filter: brightness(0) saturate(100%) invert(22%) sepia(99%) saturate(2125%) hue-rotate(172deg) brightness(99%) contrast(101%);" alt="종료">
                    </div>
                </div>
                <div style="display: flex; padding-top: 20px;">
                    <div style="width: 154px; margin-right: 20px;">
                        <div class="btn_group">
                            <!-- 탭메뉴 -->
                            <ul class="tabs">
                                <li class="tab-link current" data-tab="tab-1" style="margin: 0 5px 5px 5px;">Current Vital</li>
                                <li class="tab-link" data-tab="tab-2" style="margin: 5px;">Tabular Trend</li>
                                <li class="tab-link" data-tab="tab-3" style="margin: 5px;">Graphical Trend</li>
                                <li class="tab-link" data-tab="tab-4" style="margin: 5px;">Alarm View</li>
                                <li class="tab-link" data-tab="tab-5" style="margin: 5px;">Event</li>
                            </ul>
                        </div>
                    </div>
                    <div class="tab-content current" id="tab-1" style="padding-left: 20px; width: 1670px;"></div>
                    <div class="tab-content" id="tab-2" style="padding-left: 20px; width: 1620px;"></div>
                    <div class="tab-content" id="tab-3" style="padding-left: 20px; width: 1620px;"></div>
                    <div class="tab-content" id="tab-4" style="padding-left: 20px; width: 1620px;"></div>
                    <div class="tab-content" id="tab-5" style="padding-left: 20px; width: 1620px;"></div>
                </div>
            </div>
`;
export const dataTableForVital = `
                        <div style="display: flex; justify-content: space-between;">
                            <div class="graph chart-parent-detail">
                                <div class="ecg {{setEmergency this 'red'}}" style="padding-bottom: 8px;">
                                    <div class="img_graph g_type ecg_graph" style="position: relative">
                                        <div id="chart-ecg" data-time-seconds="20" style="width: 1056px; height: 64px; margin-bottom: 20px;"></div>
                                        {{#customIf ARRHYTHMIA_WARNING_TYPE "===" "blink"}}
                                        <div class="alarm" style="position: absolute; left: 0%; top: 0%; z-index: 100; width: 100%; height: 100%; display: block; background-color:transparent;"> </div>
                                        {{/customIf}}
                                        
                                        <div class="emergency_red_info" style="position: absolute; top: 68%; left: 50%; transform: translate(-50%, -50%); z-index: 99; width: 40%; height: 25%; text-align: center; opacity: 0.8; display:{{#customIf this.emergencyInfo.red "===" true}} block{{else}} none{{/customIf}}">
                                            <div style="width: 100%; height: 100%;">
                                                <p style="font-size: 11px; color: #ffffff; font-weight: bold; position: absolute;left: 50%;top: 70%;
                transform: translate(-50%,-50%)">{{this.emergencyInfo.redType}}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="hr bell warning-hr {{setEmergency this 'yellowHr'}} {{setEmergency this 'blueHr'}}" style="color: #888888; margin-left: 25px; margin-right: 5px;">
                                        <div class="bell_name checked-bell-name" style="position: relative">
                                            <p>HR</p>
                                            <input type="checkbox" id="mute-hr" class="device_mute" data-column="hrAlertAlarm"{{#customIf this.measurementAlarmSetting.hrAlertAlarm "===" 0}} checked{{/customIf}}>
                                            <label for="mute-hr" class="device_mute_label">
                                            <span></span>
                                            </label>
                                            <div class="chargeBattery" style="position: absolute; left: 25px; top: 9px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num" data-type="ECG">
                                            <div>
                                                <p id="hrMax_detail">{{this.measurementAlarmSetting.heartRateMax}}</p>
                                                <p id="hrMin_detail">{{this.measurementAlarmSetting.heartRateMin}}</p>
                                            </div>
                                            <p id="value-hr">{{this.measurementAlarmSetting.nowValue.hrVal}}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="bell ews warning-ews {{setEmergency this 'yellowEws'}} {{setEmergency this 'blueEws'}}" style="color: #888888; margin-right: 20px; width: 100px;">
                                        <div class="bell_name">
                                            <p>EWS</p>
                                            <input type="checkbox" id="mute-ews" class="device_mute" data-column="ewsAlertAlarm"{{#customIf this.measurementAlarmSetting.ewsAlertAlarm "===" 0}} checked{{/customIf}}>
                                            <label for="mute-ews" class="device_mute_label">
                                            <span></span>
                                            </label>
                                        </div>
                
                                        <div class="bell_num" data-type="">
                                            <p id="value-ews">{{this.measurementAlarmSetting.nowValue.ewsVal}}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="bell pvc warning-pvc" style="color: #888888; margin-right: 20px; width: 100px; display: {{showDisplayPvc}}">
                                        <div class="bell_name">
                                            <pemergencyProcess>PVC</pemergencyProcess>
                                        </div>
                
                                        <div class="bell_num" data-type="PVC">
                                            <p id="value-pvc" style="margin-left: auto; margin-right: 5px;">{{this.measurementAlarmSetting.nowValue.pvcVal}}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="sp" style="padding-bottom: 8px;">
                                    
                                    {{#if FUNCTION_ENVIRONMENT.useSpo2Graph }}
                                    <div class="img_graph g_type ecg_graph" style="position: relative">
                                        <div id="chart-spo2" data-time-seconds="10" style="width: 1056px; height: 64px; margin-bottom: 20px;"></div>
                                    </div>
                                    
                                    <div class="bell sp warning-spo2 {{setEmergency this 'yellowSpo2'}} {{setEmergency this 'blueSpo2'}}" style="color: #888888; display: block; margin-left: 25px; margin-right: 5px;">
                                        <div class="bell_name" style="position: relative">
                                            <p>SpO2</p>
                                            <input type="checkbox" id="mute-spo2" class="device_mute" data-column="spo2AlertAlarm"{{#customIf this.measurementAlarmSetting.spo2AlertAlarm "===" 0}} checked{{/customIf}}>
                                            <label for="mute-spo2" class="device_mute_label">
                                            <span></span>
                                            </label>
                                            <div class="chargeBattery" style="position: absolute; left: 40px; top: 9px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num" data-type="SPO2">
                                            <div>
                                                <p id="min-spo2" style="margin-top: -20px">{{this.measurementAlarmSetting.spo2Min}}</p>
                                            </div>
                                            <p id="value-spo2">{{this.measurementAlarmSetting.nowValue.spo2Val}}</p>
                                        </div>
                                    </div>
                                    {{else}}
                                    <div class="img_graph g_type ecg_graph" style="position: relative">
                                        <div style="width: 1246px; height: 64px; margin-bottom: 20px;"></div>
                                    </div>
                                    {{/if}}    
                                                                    
                                    <div class="bell mmhg">
                                        <div class="bell_name">
                                            <p class="monitorNbpColor" >NBP</p>
                                        </div>
                                        <div class="bell_num" data-type="" style="width: 210px; display: flex; justify-content: flex-start">
                                            <p id="value-nbp" class="monitorNbpColor"></p>
                                            <p class="monitorNbpColor">&nbsp;(</p><p id="value-nbp2" class="monitorNbpColor"></p><p class="monitorNbpColor">)</p>
                                        </div>
                
                                        <div class="time">
                                            <div>
                                                <img src="/assets/images/theme/console/img/icon/clock.svg" alt="시계 아이콘" style="filter: {{CUSTOM_DEVICE.MONITORING_COLOR.NBP.NBP_FILTER}}">
                                            </div>
                                            <p>
                                                <span id="value-nbp3" class="monitorNbpColor"></span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div class="resp" style="padding-bottom: 8px;">
                                    <div class="img_graph g_type ecg_graph" style="position: relative">
                                        <div id="RESP_chart_view_detail" style="width: 1056px; height: 64px; margin-bottom: 20px;"></div>
                                    </div>
                                    
                                    <div class="bell rest warning-resp {{setEmergency this 'yellowResp'}} {{setEmergency this 'blueResp'}}" style="color: #888888; margin-left: 25px; margin-right: 5px;">
                                        <div class="bell_name">
                                            <p>RESP</p>
                                            <input type="checkbox" id="mute-resp" class="device_mute" data-column="respAlertAlarm"{{#customIf this.measurementAlarmSetting.respAlertAlarm "===" 0}} checked{{/customIf}}>
                                            <label for="mute-resp" class="device_mute_label">
                                            <span></span>
                                            </label>
                                        </div>
                
                                        <div class="bell_num" data-type="RESP">
                                            <div>
                                                <p id="max-resp">{{this.measurementAlarmSetting.respMax}}</p>
                                                <p id="min-resp">{{this.measurementAlarmSetting.respMin}}</p>
                                            </div>
                                            <p id="value-resp">{{this.measurementAlarmSetting.nowValue.respVal}}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="temp bell temp warning-temp {{setEmergency this 'yellowTemp'}} {{setEmergency this 'blueTemp'}}" style="color: #888888; padding: 8px 16px 8px 16px; height: 104px;">
                                        <div class="bell_name" style="position: relative">
                                            <p>Temp</p>
                                            <input type="checkbox" id="mute-temp" class="device_mute" data-column="tempAlertAlarm"{{#customIf this.measurementAlarmSetting.tempAlertAlarm "===" 0}} checked{{/customIf}}>
                                            <label for="mute-temp" class="device_mute_label">
                                            <span></span>
                                            </label>
                                            <div class="chargeBattery" style="position: absolute; left: 40px; top: 9px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num" data-type="TEMP" style="margin-top: 0px;">
                                            <div>
                                                <p id="max-temp">{{this.measurementAlarmSetting.tempMax}}</p>
                                                <p id="min-temp">{{this.measurementAlarmSetting.tempMin}}</p>
                                            </div>
                                            <p id="value-temp">{{this.measurementAlarmSetting.nowValue.tempVal}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>        

                            <div style="width: 155px;">
                                <button type="button" class="emergencyProcess buttonForAlarm" data-unique-id="{{this.measurementCode}}" style="font-size: 15px; text-align: center; border: none; font-weight: 300; color: #fff; background: linear-gradient(to right, #940045,#4A0000); border-radius: 4px; width: 100%; height: 50px; display:{{#customIf this.emergencyInfo.red "===" true}} block{{else}} none{{/customIf}}">
                                    경보해제
                                </button>
                            </div>                                            
                        </div>
`;
export const dataTableForSmall = `
                <div class="system_title" style="padding: 8px; height: 60px;">
                    <div>
                        {{{getLogo}}}
                    </div>

                    <div class="text_box" style="top: 8px; left: 50px;">
                        <p>입원환자 모니터링 시스템></span></p>
<!--                        <h1>{{choiceDashboardInfo.displayInfo.displayName}}. {{choiceDashboardInfo.displayInfo.displayNumber}}/{{choiceDashboardInfo.displayCount}} <span>(26 Monitoring)</span></h1>-->
                        {{#if choiceDisplayCode}}
                        <h1>{{choiceDashboardInfo.displayInfo.displayName}}. {{choiceDashboardInfo.displayInfo.displayNumber}}/{{choiceDashboardInfo.displayCount}} </h1>
                        {{/if}}
                        {{#if choiceSickRoom}}
<!--                        <h1>{{choiceSickRoom.ward}}. {{choiceSickRoom.sickRoom}} </h1>-->
                        <div class="monitoring_select_box select_ward" style="width: 445px;  z-index: 999">
                            <input type="hidden" name="wardCode" id="wardCode" value="">
                            <button type="button" class="monitoring_select_label ward_label" id="buttonForSelectWardOnMonitoringRoom">{{choiceSickRoom.ward}}. {{choiceSickRoom.sickRoom}}</button>
                            <ul class="optionList ward_option" id="contentsForSelectWardOptionOnMonitoringRoom" style="font-size: 14px; display: none;">
                                {{#each sickRoomList}}
                                <li class="optionItem ward_list" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-index="{{@index}}">{{ward}}. {{sickRoom}}</li>
                                {{/each}}
                            </ul>
                        </div>
                        {{/if}}
                    </div>
                </div>
                {{#each measurementInfoSimpleList}}
                    {{#if measurementCode }}
                    <div class="sys_vital measurementIng patient_monitor {{setEmergency this 'red'}} {{setEmergency this 'yellow'}} {{setEmergency this 'blue'}}" id="div{{measurementCode}}" data-measurement-code="{{measurementCode}}" style="cursor: pointer; height: 60px; position: relative">
                        <div class="graph" style="z-index: 10; position: absolute; left: 0px; top: 0px; padding: 16px 8px 8px 5px; width: 440px;">
                            <div class="graph_title patient_info" data-unique-id="{{measurementCode}}" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}" data-emergency-red="{{#customIf emergencyInfo.red "===" true}}yes{{/customIf}}" data-emergency-redProcess="{{emergencyInfo.redProcess}}" data-emergency-type="{{emergencyInfo.type}}" data-emergency-redtype="{{emergencyInfo.redType}}" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{useDeviceList}}" style="position: absolute; top: 2px; width: 430px;">
                                <p class="measurementPatientInfo" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 250px; max-width: 275px; font-size: 10px;">{{name}}.{{patisys_vitalentCode}}({{sickRoom}}/ {{sickBed}})</p>
                                <p style="font-size: 10px; width: 180px; max-width: 180px;">
                                    <span class="ews" style="color: #888888; display: none;">EWS: <span id="value-ews">{{measurementAlarmSetting.nowValue.ewsVal}}</span></span>&nbsp;&nbsp;
                                    <span class="pvc" style="color: #888888; display: {{showDisplayPvc}}">PVC: <span id="value-pvc">{{measurementAlarmSetting.nowValue.pvcVal}}</span></span>&nbsp;&nbsp;
                                    <span class="nbp monitorNbpColor" >NBP: <span id="value-nbp4"></span>&nbsp;&nbsp;&nbsp;<span id="value-nbp"></span></span><span class="monitorNbpColor">(</span><span id="value-nbp2" class="monitorNbpColor"></span><span class="monitorNbpColor">)</span>
                                </p>                            
                            </div>
                            <div id="chart-ecg" data-time-seconds="{{#customIf measurementCode '===' 'SEERS_2301300911_YABI'}}8{{else}}4{{/customIf}}" style="width: 430px; height: 40px"></div>
                        </div>
                        {{#customIf ../ARRHYTHMIA_WARNING_TYPE "===" "blink"}}
                        <div class="alarm" style="position: absolute; left: 0px; top: 0px; z-index: 2; width: calc(100%); height: calc(100%); display: block; background-color:transparent;"> </div>
                        {{/customIf}}
                        <div class="dashboardForChoice" data-unique-id="{{measurementCode}}" style="position: absolute; left: 0%; top: 0%; z-index: 1; width: 100%; height: 100%; text-align: center; border-radius: 3px; opacity: 0.7; border: 2px solid #FFFFFF; display: none">
                        </div>
                        <div class="emergency_red_info" style="position: absolute; top: 88%; left: 40%; transform: translate(-50%, -50%); z-index: 99; width: 50%; height: 15%; text-align: center; opacity: 0.8; display:{{#customIf emergencyInfo.red "===" true}} block{{else}} none{{/customIf}}">
                            <div style="width: 100%; height: 100%;">
                                <p style="font-size: 11px; color: #ffffff; font-weight: bold; position: absolute;left: 50%;top: 70%;
transform: translate(-50%,-50%)">{{emergencyInfo.redType}}</p>
                            </div>
                        </div>
                        <div class="patientStatusForInfo" style="position: absolute; left: 36%; top: 40%; z-index: 100; width: 40%; height: 30%; background-color: rgb(0, 0, 0); text-align: center; border-radius: 3px; opacity: 0.7; border: 2px solid #FFFFFF; display:{{#customIf respondingStatus '===' ../MEASUREMENT_RESPONSE_CODE.STAND_BY}} block{{else}} none{{/customIf}}; transform: translate(-50%,-50%)">
                            <p style="font-size: 10px; color: #ffffff; font-weight: bold; position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%)">{{measurementResponse respondingStatus}}</p>
                        </div>
                        <div class="patientStatusForSetting monitoring_select_box" style="position: absolute; left: 100px; top: 4px; z-index: 100; width: 40%; height: 20%; background-color: rgb(0, 0, 0); text-align: center; border-radius: 3px; display:none;">
                            <button type="button" class="ward_label" style="font-size: 10px; color: #ffffff; display: flex; align-items: center; font-weight: 500; margin-left: 10px; margin-top: 5px;">{{measurementResponse respondingStatus}}</button>
                            <ul class="optionList ward_option" style="top: 22px;">
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.STAND_BY}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.STAND_BY}}</li>
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.NONE}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.NONE}}</li>
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.END}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.END}}</li>
                            </ul>
                        </div>
                        <div class="character" style="position: absolute; left:440px; top: 0px;">
                            <div>
                                <div class="ecg warning-hr {{setEmergency this 'yellowHr'}} {{setEmergency this 'blueHr'}}" style="color: #888888; padding: 6px 4px 4px 4px; height: 60px; width: 57px; margin-left: 0px; margin-right: 2px;">                                    
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>HR</p>
                                            <div class="chargeBattery" style="position: absolute; left: 41px; top: 5px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num">
                                            <div>
                                                <p id="max-hr">{{measurementAlarmSetting.heartRateMax}}</p>
                                                <p id="min-hr">{{measurementAlarmSetting.heartRateMin}}</p>
                                            </div>
                
                                            <p id="value-hr">{{measurementAlarmSetting.nowValue.hrVal}}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="resp warning-resp {{setEmergency this 'yellowResp'}} {{setEmergency this 'blueResp'}}" style="color: #888888; padding: 6px 4px 4px 4px; height: 60px; width: 57px; margin-right: 2px;">
                                    <div class="bell">
                                        <div class="bell_name">
                                            <p>RESP</p>
                                        </div>
                
                                        <div class="bell_num">
                                            <div>
                                                <p id="max-resp">{{measurementAlarmSetting.respMax}}</p>  
                                                <p id="min-resp">{{measurementAlarmSetting.respMin}}</p>
                                            </div>
                
                                            <p id="value-resp">{{measurementAlarmSetting.nowValue.respVal}}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="temp warning-temp {{setEmergency this 'yellowTemp'}} {{setEmergency this 'blueTemp'}}" style="color: #888888; padding: 6px 4px 4px 4px; height: 60px; width: 57px;">
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>Temp</p>
                                            <div class="chargeBattery" style="position: absolute; left: 41px; top: 5px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num">
                                            <div>
                                                <p id="max-temp">{{measurementAlarmSetting.tempMax}}</p>
                                                <p id="min-temp">{{measurementAlarmSetting.tempMin}}</p>
                                            </div>
                    
                                            <p id="value-temp">{{measurementAlarmSetting.nowValue.tempVal}}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="sp warning-spo2 {{setEmergency this 'yellowSpo2'}} {{setEmergency this 'blueSpo2'}}" style="color: #888888; display: none">
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>SpO2</p>
                                            <div class="chargeBattery" style="position: absolute; left: 33px; top: 3px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num">
                                            <div>
                                                <p id='min-spo2'>{{measurementAlarmSetting.spo2Min}}</p>
                                            </div>
                
                                            <p id="value-spo2">{{measurementAlarmSetting.nowValue.spo2Val}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{else}}
                    <div class="sys_vital patient_monitor measurementNoData" id="div_{{baseBedInfo.wardCode}}_{{baseBedInfo.sickRoomCode}}_{{baseBedInfo.sickBedCode}}" style="height: 60px;">
                        <div class="vital_inner">
                            <div class="graph" style="padding: 16px 8px 8px 5px; width: 440px;">
                                <div class="data">
                                    <div class="graph_title" style="position: absolute; top: 2px; width: 430px;">
                                        <p style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 250px; max-width: 275px; font-size: 10px;">{{baseBedInfo.sickRoom}}/ {{baseBedInfo.sickBed}}</p>
                                        <p style="font-size: 10px; width: 180px; max-width: 180px;">
                                            <span class="ews" style="color: #888888; display: none">EWS: <span id="ewsVal_{{measurementCode}}">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                            <span class="pvc" style="color: #888888; display: {{showDisplayPvc}}">PVC: <span id="pvcVal_{{measurementCode}}">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                            <span class="nbp" style="color: #888888;">NBP: <span id="nbpVal_{{measurementCode}}">&nbsp;&nbsp;-&nbsp;&nbsp;/&nbsp;&nbsp;-&nbsp;&nbsp;</span></span>
                                            <span id="nbpVal2_{{measurementCode}}" style="display: none"></span>
                                            <span id="nbpVal3_{{measurementCode}}" style="display: none"></span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                    
                            <div class="character" style="position: absolute; left:440px; top: 0px;">
                                <div>
                                    <div class="ecg warning-hr" style="color: #444444; padding: 6px 4px 4px 4px; height: 60px; width: 57px; margin-left: 0px; margin-right: 2px;">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>HR</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                    
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                    
                                    <div class="resp warning-resp" style="color: #444444; padding: 6px 4px 4px 4px; height: 60px; width: 57px; margin-right: 2px;">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>RESP</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                    
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="temp warning-temp" style="color: #444444; padding: 6px 4px 4px 4px; height: 60px; width: 57px;">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>Temp</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                        
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{/if}}        
                {{/each}}
        
`;
export const dataTable = `
                <div class="system_title ui-state-disabled">
                    <div>
                        {{{getLogo}}}  
                    </div>

                    <div class="text_box">
                        <p>입원환자 모니터링 시스템</p>
<!--                        <h1>{{choiceDashboardInfo.displayInfo.displayName}}. {{choiceDashboardInfo.displayInfo.displayNumber}}/{{choiceDashboardInfo.displayCount}} <span>(26 Monitoring)</span></h1>-->
                        {{#if choiceDisplayCode}}
                        <h1>{{choiceDashboardInfo.displayInfo.displayName}}. {{choiceDashboardInfo.displayInfo.displayNumber}}/{{choiceDashboardInfo.displayCount}} </h1>
                        {{/if}}
                        {{#if choiceSickRoom}}
<!--                        <h1>{{choiceSickRoom.ward}}. {{choiceSickRoom.sickRoom}} </h1>-->
                        <div class="monitoring_select_box select_ward" style="width: 445px;  z-index: 999">
                            <input type="hidden" name="wardCode" id="wardCode" value="">
                            <button type="button" class="monitoring_select_label ward_label" id="buttonForSelectWardOnMonitoringRoom">{{choiceSickRoom.ward}}. {{choiceSickRoom.sickRoom}}</button>
                            <ul class="optionList ward_option" id="contentsForSelectWardOptionOnMonitoringRoom" style="font-size: 14px; display: none;">
                                {{#each sickRoomList}}
                                <li class="optionItem ward_list" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-index="{{@index}}">{{ward}}. {{sickRoom}}</li>
                                {{/each}}
                            </ul>
                        </div>
                        {{/if}}
                    </div>
                </div>
                {{#each measurementInfoSimpleList}}
                    {{#if measurementCode }}
                    <div class="sys_vital measurementIng patient_monitor {{setEmergency this 'red'}} {{setEmergency this 'yellow'}} {{setEmergency this 'blue'}}" id="div{{measurementCode}}" data-measurement-code="{{measurementCode}}" style="cursor: pointer; position: relative">
                        <div class="graph" style="z-index: 10; position: absolute; left: 0px; top: 0px;">
                            <div class="graph_title patient_info" data-unique-id="{{measurementCode}}" data-ward-code="{{wardCode}}" data-sick-room-code="{{sickRoomCode}}" data-sick-bed-code="{{sickBedCode}}" data-emergency-red="{{#customIf emergencyInfo.red "===" true}}yes{{/customIf}}" data-emergency-redProcess="{{emergencyInfo.redProcess}}" data-emergency-type="{{emergencyInfo.type}}" data-emergency-redtype="{{emergencyInfo.redType}}" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{useDeviceList}}">
                                <p class="measurementPatientInfo" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 255px; max-width: 270px;">{{name}}.{{patientCode}}({{sickRoom}}/ {{sickBed}})</p>
                                <p style="font-size: 13px; width: 215px; max-width: 215px;">
                                    <span class="ews" style="color: #888888; display: none">EWS: <span id="value-ews">&nbsp;-&nbsp;</span></span>&nbsp;
                                    <span class="pvc" style="color: #888888; display: {{showDisplayPvc}}">PVC: <span id="value-pvc">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                    <span class="nbp monitorNbpColor" >NBP: <span id="value-nbp4"></span>&nbsp;&nbsp;&nbsp;<span id="value-nbp"></span></span><span class="monitorNbpColor"">(</span><span id="value-nbp2" class="monitorNbpColor"></span><span class="monitorNbpColor">)</span>
                                </p>
                            </div>
<!--                            <div id="chart-ecg" data-time-seconds="{{timeSeconds}}" style="height: 79px"></div>-->
                            <div id="chart-ecg" data-time-seconds="{{#customIf measurementCode '===' 'SEERS_2301300911_YABI'}}8{{else}}4{{/customIf}}" style="height: 79px"></div>
                        </div>
                        {{#customIf ../ARRHYTHMIA_WARNING_TYPE "===" "blink"}}
                        <div class="alarm" style="position: absolute; left: 0px; top: 0px; z-index: 1; width: calc(100%); height: calc(100%); display: block; background-color:transparent;"> </div>
                        {{/customIf}}

                        <div class="emergency_red_info" style="position: absolute; top: 88%; left: 40%; transform: translate(-50%, -50%); z-index: 99; width: 50%; height: 15%; text-align: center; opacity: 0.8; display:{{#customIf emergencyInfo.red "===" true}} block{{else}} none{{/customIf}}">
                            <div style="width: 100%; height: 100%;">
                                <p style="font-size: 11px; color: #ffffff; font-weight: bold; position: absolute;left: 50%;top: 70%;
transform: translate(-50%,-50%)">{{emergencyInfo.redType}}</p>
                            </div>
                        </div>
                        <div class="patientStatusForInfo" style="position: absolute; left: 40%; top: 40%; z-index: 100; width: 50%; height: 30%; background-color: rgb(0, 0, 0); text-align: center; border-radius: 3px; opacity: 0.7; border: 2px solid #FFFFFF; display:{{#customIf respondingStatus '===' ../MEASUREMENT_RESPONSE_CODE.STAND_BY}} block{{else}} none{{/customIf}}; transform: translate(-50%,-50%)">
                            <p style="font-size: 15px; color: #ffffff; font-weight: bold; position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%)">{{measurementResponse respondingStatus}}</p>
                        </div>
                        <div class="patientStatusForSetting monitoring_select_box" style="position: absolute; left: 100px; top: 4px; z-index: 100; width: 40%; height: 20%; background-color: rgb(0, 0, 0); text-align: center; border-radius: 3px; display:none;">
                            <button type="button" class="ward_label" style="font-size: 10px; color: #ffffff; display: flex; align-items: center; font-weight: 500; margin-left: 10px; margin-top: 5px;">{{measurementResponse respondingStatus}}</button>
                            <ul class="optionList ward_option" style="top: 22px;">
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.STAND_BY}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.STAND_BY}}</li>
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.NONE}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.NONE}}</li>
                                <li class="optionItem patientStatusForRadio" data-value="{{../MEASUREMENT_RESPONSE_CODE.END}}" style="font-size: 10px; padding: 2px 0 2px 10px;">{{measurementResponse ../MEASUREMENT_RESPONSE_CODE.END}}</li>
                            </ul>
                        </div>
                        
                        <div class="character" style="position: absolute; left:480px; top: 0px;">
                            <div>
                                <div class="ecg warning-hr {{setEmergency this 'yellowHr'}} {{setEmergency this 'blueHr'}}" style="color: #888888">                                    
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>HR</p>
                                            <div class="chargeBattery" style="position: absolute; left: 44px; top: 5px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                
                                        <div class="bell_num">
                                            <div>
                                                <p id="max-hr">{{measurementAlarmSetting.heartRateMax}}</p>
                                                <p id="min-hr">{{measurementAlarmSetting.heartRateMin}}</p>
                                            </div>
                
                                            <p id="value-hr">{{measurementAlarmSetting.nowValue.hrVal}}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="resp warning-resp {{setEmergency this 'yellowResp'}} {{setEmergency this 'blueResp'}}" style="color: #888888">
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>RESP</p>
                                        </div>
                                        <div class="bell_num">
                                            <div>
                                                <p id="max-resp">{{measurementAlarmSetting.respMax}}</p>  
                                                <p id="min-resp">{{measurementAlarmSetting.respMin}}</p>
                                            </div>
                                            <p id="value-resp">{{measurementAlarmSetting.nowValue.respVal}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="temp warning-temp {{setEmergency this 'yellowTemp'}} {{setEmergency this 'blueTemp'}}" style="color: #888888">
                                    <div class="bell_name" style="position: relative">
                                        <p>Temp</p>
                                        <div class="chargeBattery" style="position: absolute; left: 44px; top: 5px; z-index: 1; display: none">
                                            <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                        </div>
                                    </div>
                                    <div class="bell_num">
                                        <div>
                                            <p id="max-temp">{{measurementAlarmSetting.tempMax}}</p>
                                            <p id="min-temp">{{measurementAlarmSetting.tempMin}}</p>
                                        </div>
                                        <p id="value-temp">{{measurementAlarmSetting.nowValue.tempVal}}</p>
                                    </div>
                                </div>
                                <div class="sp warning-spo2 {{setEmergency this 'yellowSpo2'}} {{setEmergency this 'blueSpo2'}}" style="color: #888888">
                                    <div class="bell">
                                        <div class="bell_name" style="position: relative">
                                            <p>SpO2</p>
                                            <div class="chargeBattery" style="position: absolute; left: 44px; top: 4px; z-index: 1; display: none">
                                                <img src="/assets/images/h_low_battery.png" alt="배터리" style="width: 10px;">
                                            </div>
                                        </div>
                                        <div class="bell_num">
                                            <div>
                                                <p id="min-spo2">{{measurementAlarmSetting.spo2Min}}</p>
                                            </div>
                                            <p id="value-spo2">{{measurementAlarmSetting.nowValue.spo2Val}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{else}}
                    <div class="sys_vital patient_monitor measurementNoData" id="div_{{baseBedInfo.wardCode}}_{{baseBedInfo.sickRoomCode}}_{{baseBedInfo.sickBedCode}}">
                        <div class="vital_inner">
                            <div class="graph">
                                <div class="data">
                                    <div class="graph_title">
                                        <p style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 255px; max-width: 255px;">{{baseBedInfo.sickRoom}}/ {{baseBedInfo.sickBed}}</p>
                                        <p style="font-size: 13px; width: 215px; max-width: 215px;">
                                            <span class="ews" style="color: #888888; display: none">EWS: <span id="value-ews">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                            <span class="pvc" style="color: #888888; display: {{showDisplayPvc}}">PVC: <span id="value-pvc">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                            <span class="nbp" style="color: #888888;">NBP: <span id="value-nbp">&nbsp;&nbsp;-&nbsp;&nbsp;/&nbsp;&nbsp;-&nbsp;&nbsp;</span></span>
                                        </p>
                                    </div>
                                    <div id="ECG_chart_view_{{measurementCode}}" style="height: 79px"></div>
                                </div>
                            </div>
                    
                            <div class="character" style="position: absolute; left:480px; top: 0px;">
                                <div>
                                    <div class="ecg warning-hr" style="color: #444">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>HR</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                    
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="sp" style="color: #444">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>SpO2</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                </div>
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div class="resp warning-resp" style="color: #444">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>RESP</p>
                                            </div>
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                    
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                    
                                    <div class="temp warning-temp" style="color: #444">
                                        <div class="bell">
                                            <div class="bell_name">
                                                <p>Temp</p>
                                            </div>
                    
                                            <div class="bell_num">
                                                <div>
                                                    <p>-</p>
                                                    <p>-</p>
                                                </div>
                    
                                                <p>-</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{/if}}        
                {{/each}}
        
`;




export const modalProcessForMeasurementDetail = `
<div class="pop monitor" id="{{id}}">
    <style>
    .pop.monitor .ecg_graph.active{
        /*height: 95px;*/
        /*padding: 12px 8px;*/
        background: linear-gradient(#DE0076, #CB0000);
        /*border: 2px solid #fff;*/
        border-radius: 8px;
    }
    
    .patient_monitor_detail.yellow .sub_active{
        /*background-color: #f00;*/
        background: linear-gradient(#f6c950, #FFBA00);
        color: #fff;
        border-radius: 4px;
    }
    
    .patient_monitor_detail.blue .sub_active_blue{
        background: linear-gradient(#2a7bc2, #0062ff);
        color: #fff;
        border-radius: 4px;
    }
    .pop.monitor .table_page {
        width: 350px;
        margin: 15px auto 0;
    }
    </style>
    <div class="overlay">
        <div class="pop_cont patient_monitor_detail" id="modalMainContents" style="height: 690px;">
            <!-- 타이틀 -->
            <div class="title">
                <h1 class="patient_info" data-unique-id="{{measurement.measurementCode}}" data-emergency-red="{{#if measurement.emergencyInfo.red}}yes{{/if}}" data-emergency-redProcess="{{emergencyInfo.redProcess}}" data-emergency-redType="{{emergencyInfo.redType}}" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="">{{measurement.name}}
                    (<span>{{measurement.age}}</span>.<span>{{measurement.genderForParsing}}</span>)<!--.<span>{{measurement.measurementCode}}</span>.-->
                </h1>

                <button type="button" class="emergencyProcess btn_default">경보해제</button>
<!--                <button type="button" class="btn_response">대응중</button>-->
<!--                <button type="button" class="btn_situ">상황해제</button>-->
            </div>

            <!-- 내용 -->
            <div class="cont">
                <div class="container">

                    <!-- 탭메뉴 -->
                    <ul class="tabs">
                        <li class="tab-link current" data-tab="tab-1">current vital</li>
                        <li class="tab-link" data-tab="tab-2">Tabular Trend</li>
                        <li class="tab-link" data-tab="tab-3">Graphical Trend</li>
                        <li class="tab-link" data-tab="tab-4">Event</li>
                    </ul>
                    
                    <div class="ecg" id="divClone{{measurement.measurementCode}}">
                        <div class="ecg_graph" style="position: relative;">
                            <div id="ECG_chart_view_{{measurement.measurementCode}}_ForDashboard" style="width: 560px; height: 71px; margin-top: 0px;"></div>
                            <div class="emergency_red_info" style="position: absolute; top: 62%; left: 50%; transform: translate(-50%, -50%); z-index: 99; width: 40%; height: 25%; text-align: center; opacity: 0.8; display: none">
                                <div style="width: 100%; height: 100%;">
                                    <p style="font-size: 11px; color: #ffffff; font-weight: bold; position: absolute;left: 50%;top: 70%;
    transform: translate(-50%,-50%)">-</p>
                                </div>
                            </div>
                        </div>

                        <div class="bell warning-hr">
                            <div class="bell_name">
                                <p>HR. bpm</p>
                            </div>

                            <div class="bell_num">
                                <div>
                                    <p id="hrMax_{{measurement.measurementCode}}_ForDashboard">{{measurement.measurementAlarmSetting.heartRateMax}}</p>
                                    <p id="hrMin_{{measurement.measurementCode}}_ForDashboard">{{measurement.measurementAlarmSetting.heartRateMin}}</p>
                                </div>
                                <p id="hrVal_{{measurement.measurementCode}}_ForDashboard">-</p>
                            </div>
                        </div>
                    </div>

                    <!-- current vital -->
                    <div id="tab-1" class="tab-content current" style="height: 380px;"></div>

                    <!-- Tabular Trend -->
                    <div id="tab-2" class="tab-content" style="height: 380px;"></div>

                    <!-- Graphical Trend -->
                    <div id="tab-3" class="tab-content" style="height: 380px;"></div>

                    <!-- Event -->
                    <div id="tab-4" class="tab-content" style="height: 380px;"></div>

                </div>
            </div>
        </div>
    </div>
</div>
`;