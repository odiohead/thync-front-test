"use strict";

export const index = `
<style>
#monitoringListView .bed-icon {
    height: 24px;
    width: 24px;
    mask-image: url(/assets/images/theme/thync/icon/bed.svg);
    mask-size: cover;
    -webkit-mask-image: url(/assets/images/theme/thync/icon/bed.svg);
    -webkit-mask-size: cover;
    background-color: #ffffff;    
}
</style>
<section class="monitoring-cont card">
    <article id="monitoringListView">
        <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                <img src="/assets/images/theme/default/loading.gif" alt="">    
            </div>                
        </div>   
    </article>
 </section>
`;
export const dataTableForCard =`
    <div class="toggle-list selected emergency" style="display: none">
        <div class="toggle-button">
            <p class="alarm-title">
                <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                Current alarm
                <span class="span">(<b class="alarm-count">-</b>)</span>
            </p>
            <div class="alarm-count-cont all all">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type urgency-alarm">
                    <span class="dot"></span>
                    ** Orange alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type less-urgency-alarm">
                    <span class="dot"></span>
                    * Yellow alarm :
                    <span class="count-number">-</span>
                </p>      
            </div>
        </div> 
        <div class="option-list">
            <div class="patient-card-list" id="emergencyListView"></div>
            <div class="patient-card-list" id="orangeListView"></div>
            <div class="patient-card-list" id="yellowListView"></div>  
        </div>
    </div>
    
    {{#each datas}}   
    <div class="toggle-list selected vitalize monitoring">
        <div class="toggle-button">
            <p class="alarm-title">
                {{#customIf type '===' 'all'}}
                <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                <span><b>{{sickRoom}}</b></span>
                {{else}}
                <span class="bed-icon"></span>
<!--                <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">-->
                <span style="margin-left: 16px;"><b>{{sickRoom}}</b></span>
                {{/customIf}}
                <span class="span">(<b class="alarm-count">-</b>)</span>
                {{#customIf type '===' 'bed'}}
                <span class="room-number">
                    <b>{{sickRoomBedCount}}</b>인실
                </span>
                {{/customIf}}
            </p>
            <div class="alarm-count-cont {{type}} {{sickRoomCode}}">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type urgency-alarm">
                    <span class="dot"></span>
                    ** Orange alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type less-urgency-alarm">
                    <span class="dot"></span>
                    * Yellow alarm :
                    <span class="count-number">-</span>
                </p>      
            </div>
        </div>  
        <div class="patient-card-list option-list monitoringList">
        {{#each sickBedList}}    
            {{#if measurement}}
            <div class="thync-measurement-monitor patient-card no-alarm" id="div{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode 'simple'}}>
                <div class="card-header-view display-flex" >                
                    <p class="alarm-text">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>
                    <p class="alarm-count-text">
    <!--                    <span class="bell-icon"></span>+ -->
    <!--                    <span class="num">20</span>-->
                    </p>
                </div>
                <div class="thync-measurement-info card-patient-info" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');"> 
                    <div class="display-flex hospital-info">
                        <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{sickBed}}</span></p>
                        <p class="font-size-12 card-mrn-info" >{{measurement.patientCode}}</p>      
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ewsVal}}</span></p>                   
                    </div>  
                    <div class="display-flex patient-device-info">
                       <div class="patient-name">
                            <span>{{maskingName measurement.name 'O'}}({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</span>
                       </div>                                              
                       <div class="display-flex patient-device-status">
                           <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                           <p class="mp100 img {{measurement.deviceClass.SPO2}}">                
                           <p class="mt100 img {{measurement.deviceClass.TEMP}}">  
                       </div>                       
                    </div>             
                    <div class="display-flex vital-info">
                        <div class="vital-info-left" > 
                            <div class="card-alarm-contents "> 
                                <p class="p warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">
                                     <span class="span ">HR</span>    
                                     <span class="fw-700 float-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>   
                                </p>                            
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">
                                   <span class="span ">RESP</span>   
                                   <span class="fw-700 float-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>   
                                </p>   
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">
                                   <span class="span ">SpO2</span>   
                                   <span class="fw-700 float-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>   
                                </p>   
                            </div>                        
                        </div>
                        <div class="vital-info-right" >                        
                            <div class="card-alarm-contents">
                                <p class="p">
                                   <span class="span ">PVC</span>   
                                   <span class="fw-700 float-end" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>   
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}">
                                    <span class="span" style="">Temp </span>
                                    <span class="fw-700 float-end"><span id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>°C</span>  
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p">
                                    <span class="span nbp-cont" style="">NBP</span>
                                    <span  class="fw-700 float-end">
                                        <b class="fw-700 text-right" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 text-right" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 text-right" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)
                                    </span>  
                                </p>
                            </div>
                        </div>     
                    </div>
                </div>
            </div>
            {{else}}
            <div class="patient-card empty measurementNoData">                    
                <div class="card-header-view display-flex " >                
                    <p class="alarm-text">empty</p>
                </div>
                <div class="no-patient-info"> 
                    <div class="display-flex hospital-info">
                        <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{sickBed}}</span></p>           
                        <p class="card-ews-info"><span class="font-size-12" style="text-align: right; padding-right: 10px;">지정되지 않음</span></p>                   
                    </div>                                
                    <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;">
                        <button class="patient-add-btn">+ 신규환자 등록</button>  
                    </div>
                </div>
            </div>
            {{/if}}
        {{/each}}
        </div>        
    </div>
    {{/each}}
        

`;
export const dataTableForList = `
    <div class="toggle-list selected emergency" style="display: none">
        <div class="toggle-button">
            <p class="alarm-title">
                <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                Current alarm
                <span class="span">(<b class="alarm-count">-</b>)</span>
            </p>
            <div class="alarm-count-cont all all">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type urgency-alarm">
                    <span class="dot"></span>
                    ** Orange alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type less-urgency-alarm">
                    <span class="dot"></span>
                    * Yellow alarm :
                    <span class="count-number">-</span>
                </p>      
            </div>
        </div> 
        <div class="option-list">
            <div class="patient-card-list" id="emergencyListView"></div>
            <div class="patient-card-list" id="orangeListView"></div>
            <div class="patient-card-list" id="yellowListView"></div>  
        </div>
    </div>
    {{#each datas}}   
    <div class="toggle-list selected vitalize monitoring">
        <div class="toggle-button">
            <p class="alarm-title">
                {{#customIf type '===' 'all'}}
                <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                <span><b>{{sickRoom}}</b></span>
                {{else}}
                <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">
                <span><b>{{sickRoom}}</b></span>
                {{/customIf}}
                <span class="span">(<b class="alarm-count">-</b>)</span>
                {{#customIf type '===' 'bed'}}
                <span class="room-number">
                    <b>{{sickRoomBedCount}}</b>인실
                </span>
                {{/customIf}}
            </p>
            <div class="alarm-count-cont {{type}} {{sickRoomCode}}">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type urgency-alarm">
                    <span class="dot"></span>
                    ** Orange alarm :
                    <span class="count-number">-</span>
                </p>     
                <p class="alarm-type less-urgency-alarm">
                    <span class="dot"></span>
                    * Yellow alarm :
                    <span class="count-number">-</span>
                </p>      
            </div>
        </div>  
        <div class="patient-card-list option-list monitoringList">
        {{#each sickBedList}}    
            {{#if measurement}}
            <div class="thync-measurement-monitor list vitalize" id="div{{measurement.measurementCode}}">
                <div class="top-cont">
                    <div class="name-cont font-size-14">
                        <span class="fw-700">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </div>
                    <div class="alarm-number-cont fw-500 font-size-14">
                        <span class="icon"></span>
                        + <span class="num">-</span>
                    </div>
                </div>
                <div class="thync-measurement-info patient-info-cont default-select-color" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');">
                    <span class="span fw-700 font-size-16" style="width: 54px; white-space: nowrap; overflow: hidden">{{measurement.sickRoom}}</span>
                    <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">{{measurement.sickBed}}</b></span>
                    <span class="span info-name fw-700 font-size-16">{{maskingName measurement.name 'O'}}<b class="ml-4 fw-400 font-size-12">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</b></span>
                    <span class="span">{{measurement.patientCode}}</span>
                    
                </div>
                <div class="alarm-cont default-select-color">
                     <span class="span warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">HR <b class="fw-700 ml-4 text-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</b></span>
                     <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                     <span class="span warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">RESP <b class="fw-700 ml-4 text-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</b></span>
                     <span class="span warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">SpO2 <b class="fw-700 ml-4 text-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</b> %</span>
                     <span class="span warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}">Temp <b class="fw-700 ml-4 text-end" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</b> °C</span>
                     <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 ml-4 text-end" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 ml-4 text-end" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                     <span class="span warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}">EWS <b class="fw-700 ml-4 text-end" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</b></span>
                </div>
                <div class="battery-cont px-12 patient-device-info display-flex">
                    <div class="display-flex patient-device-status" style="border-bottom: 0px solid #000000; height: 27px; padding: 0px;">
                       <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                       <p class="mp100 img {{measurement.deviceClass.SPO2}}">                
                       <p class="mt100 img {{measurement.deviceClass.TEMP}}">  
                   </div>                    
                </div>                    
            </div>
            {{else}}
            <div class="list disabled measurementNoData" style="height: 43px;">
                <div class="top-cont">
                    <div class="name-cont font-size-14">
                        <span class="fw-700">Empty</span>
                    </div>
                    <div class="alarm-number-cont fw-500 font-size-14">
                        <span class="icon"></span>
                        + <span class="num">20</span>
                    </div>
                </div>
                <div class="patient-info-cont default-select-color">
                    <span class="span fw-700 font-size-16" style="width: 54px; white-space: nowrap; overflow: hidden">{{measurement.sickRoom}}</span>
                    <span class="span">Bed <b class="fw-700 font-size-16">{{measurement.sickBed}}</b></span>
                    <span class="span info-name fw-700 font-size-16">+ 신규환자 등록</span>
                    <span class="span"></span>
                </div>
                <div class="alarm-cont default-select-color">
                     <span class="span disabled">HR <b class="fw-700 ml-4 text-end">-</b></span>
                     <span class="span disabled">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                     <span class="span disabled">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                     <span class="span disabled">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                     <span class="span disabled">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                     <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">000</b>/<b class="fw-700 ml-4 text-end">000 </b>(<b class="fw-700 ml-4 text-end">000</b>)</span>
                     <span class="span">EWS <b class="fw-700 ml-4 text-end">00</b></span>
                </div>
                <div class="battery-cont px-12"">
                    <span><img src="/assets/images/theme/thync/mc-offline-unknown.svg" alt="battery icon"></span>                    
                    <span><img src="/assets/images/theme/thync/mp-offline-unknown.svg" alt="battery icon"></span>                    
                    <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                    
                </div>                       
            </div> 
            {{/if}}
        {{/each}}   
        </div>        
    </div>
    {{/each}}
`;
