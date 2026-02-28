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
.patient-device-info .patient-device-status .img.lead-off-mc {
    background: url(/assets/images/theme/thync/mc-lead-off.svg) no-repeat;
}
.patient-device-info .patient-device-status .img.lead-off-mp {
    background: url(/assets/images/theme/thync/mp-lead-off.svg) no-repeat;
}
.patient-device-info .patient-device-status .img.lead-off-mt {
    background: url(/assets/images/theme/thync/mt-lead-off.svg) no-repeat;
}
.patient-card, .no-patient-info {
    width: 296px;
}
.card-ward-info {
    width: 76px;
    overflow: hidden;
}
.patient-name {
    width: 136px;
}
.monitoring-cont .toggle-list {
    width: 1816px !important;
}
.list .patient-info-cont {
    width: 384px;
}
.list .alarm-cont {
    width: 678px;
}
.list .patient-info-cont .span {
    padding-left: 5px;
}
.list .patient-info-cont .info-name {
    min-width: 190px;
}
.list .patient-info-cont .info-name .b{
    display: block;
    width: 146px;
    overflow: hidden;
    text-overflow: ellipsis;
}



.no-alarm .card-header-view .alarm-text::before {
    width: 0px;
    height: 0px;
    margin-right: 0px;
}

.patient-card .contents-by-pause .img {
    display: inline-block;
    width: 11.25px;
    height: 15px;
    mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: cover;
    -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: cover;
    background: var(--white);
    margin-right: 10px;
    margin-top: 5px;
    cursor: pointer;
}
.list .contents-by-pause .img {
    display: inline-block;
    width: 11.25px;
    height: 15px;
    mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: cover;
    -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: cover;
    background: var(--select);
    margin-right: 10px;
    margin-top: 2px;
    cursor: pointer;
}


.list .alarm-text, .list .contents-by-pause {
    position: relative;
    display: flex;
    align-items: center;
    width: 232px;
    color: var(--select);
}
.list .alarm-text::before {
    width: 0px;
    height: 0px;
    margin-right: 0px;
}
.list .contents-by-alarm:before {
    display: inline-block;
    font-weight: 700;
    margin-right: 4px;
}
.list.emergency-alarm .contents-by-alarm .alarm-text {
    color: var(--danger);
}
.list.emergency-alarm .contents-by-alarm:before {
    content: '***';
    color: var(--danger);
}
.list.less-urgency-alarm .contents-by-alarm .alarm-text {
    color: var(--alarm);
}
.list.less-urgency-alarm .contents-by-alarm:before {
    content: '*';
    color: var(--alarm);
}


.card-ca-info.warning-ca.warning, .card-ews-info.warning-ews.warning {
    color: var(--red);
}


.card-alarm-contents .warning {
    color: var(--danger);
}


.vital-info .vital-info-right {
    padding: 16px 8px 16px 8px;
}
.vital-info .vital-info-left {
    padding: 16px 8px 16px 8px;
}


.patient-card.standby-alarm:hover .card-header-view .contents-by-memo{
    color: #666666;
}

.none-device-alarm .card-header-view {
    background: #888888;
    color: var(--disabled);
}
.patient-card.none-device-alarm:hover .card-header-view .contents-by-memo{
    color: #666666;
}


.patient-device-info .patient-device-status .img.offline-mc, .patient-device-info .patient-device-status .img.offline-mp, .patient-device-info .patient-device-status .img.offline-mt, .patient-device-info .patient-device-status .img.offline-sl {
    {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
    display: none;
    {{/if}}      
}
</style>
<section class="monitoring-cont card">
    <article id="monitoringListView">
        {{{loading}}}
<!--        <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">-->
<!--            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">-->
<!--                <img src="/assets/images/theme/default/loading.gif" alt="">    -->
<!--            </div>                -->
<!--        </div>   -->
    </article>
 </section>
`;
export const dataTableForCard =`
    <div class="toggle-list selected emergency" style="display: none">
        <div class="toggle-button">
            <p class="alarm-title">
                <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                Current alarm
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
            </p>
            <div class="alarm-count-cont all all">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
<!--                <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />-->
                <span><b>{{sickRoom}}</b></span>
                {{else}}
                <span class="bed-icon"></span>
<!--                <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">-->
                <span style="margin-left: 16px;"><b>{{sickRoom}}</b></span>
                {{/customIf}}
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
                {{#customIf type '===' 'bed'}}
                <span class="room-number">
                    <b>{{sickRoomBedCount}}</b> {{../LANGUAGE.BASE.WORD.BED_ROOM}}
                </span>
                {{/customIf}}
            </p>
            <div class="alarm-count-cont {{type}} {{sickRoomCode}}" style="display: none">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
            <div class="thync-measurement-monitor patient-card no-alarm measurementIng" id="div{{measurement.measurementCode}}" data-status="{{measurement.measurementStatus}}">
                <div class="card-header-view display-flex" style="position: relative" {{runSubscribe measurement.measurementCode 'simple'}}>                
<!--                    <p class="alarm-text">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>-->
<!--                    <p class="alarm-text contents-by-alarm-text">Monitoring</p>-->
                    
                    <p class="display-flex contents-by-alarm" style="display: none">
                        <span class="img"></span>
                        <span class="alarm-text">Monitoring  </span>
                    </p>
                    <p class="display-flex contents-by-pause">
                        <span class="img"></span>
                        <span class="contents-by-memo">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </p>
                    <p class="alarm-count-text">
    <!--                    <span class="bell-icon"></span>+ -->
    <!--                    <span class="num">20</span>-->
                    </p>
                </div>
                <div class="thync-measurement-info card-patient-info btn-standby" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}"> 
                    <div class="display-flex hospital-info" style="position: relative">
                        <p class="fw-700 font-size-16 card-ward-info"><span>{{measurement.sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{measurement.sickBed}}</span></p>
                        {{#if ../../FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                        <p class="font-size-12 card-mrn-info" style="width: 76px;text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</p>
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}" style="width: 46px; padding-left: 2px; border-width: 0px 1px 1px 0px; border-style: solid; border-color: #DDDDDD;"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</span></p>         
                        <p class="card-ca-info warning-ca {{#if measurement.emergencyInfo.yellowCa}}warning{{/if}}" style="width: 38px; padding-left: 2px; "><span class="font-size-12">CA</span><span class="ml-4 fw-700 font-size-16" id="value-ca">{{measurement.measurementAlarmSetting.nowValue.ca}}</span></p>                        
                        {{else}}
                        <p class="font-size-12 card-mrn-info" style="width: {{../../dataInfo.width.name}}px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</p>      
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}" style="width: {{../../dataInfo.width.ews}}px"><span class="font-size-12"{{{../../dataInfo.title.ews}}}>EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</span></p>
                        {{/if}}
                    </div>
                    <div class="display-flex patient-device-info">
                       <div class="patient-name display-flex">
                            <div class="measurement-name" style="width: 72px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName measurement.name ../../FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</div>
                            <div class="measurement-gender-age" style="width: 47px;">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</div>
                       </div>                                              
                       <div class="display-flex patient-device-status">
                           <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                           <p class="mp100 img {{measurement.deviceClass.SPO2}}">
                            {{#if (useEtcBloodPressure)}}                       
                                {{#customIf ../../FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                <p class="skylabs img {{measurement.deviceClass.RING_BLOOD_PRESSURE}}">
                                {{/customIf}}
                                {{#customIf ../../FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                <p class="charm img {{measurement.deviceClass.CHARM_BLOOD_PRESSURE}}">
                                {{/customIf}}
                            {{else}}
                            <p class="mt100 img {{measurement.deviceClass.TEMP}}">
                            {{/if}}
                       </div>                       
                    </div>             
                    <div class="display-flex vital-info">
                        <div class="vital-info-left" > 
                            <div class="card-alarm-contents "> 
                                <p class="p warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">
                                     <span class="span ">HR</span>    
                                     <span class="fw-700 float-end font-size-16" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>   
                                </p>                            
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">
                                   <span class="span ">RESP</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>   
                                </p>   
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">
                                   <span class="span ">SpO2</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>   
                                </p>   
                            </div>                        
                        </div>
                        <div class="vital-info-right" >                        
                            <div class="card-alarm-contents">
                                <p class="p">
                                   <span class="span ">PVC</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>   
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}} {{#if measurement.emergencyInfo.yellowTempMin}}min{{/if}} {{#if measurement.emergencyInfo.yellowTempMax}}max{{/if}}">
                                    <span class="span" style="">Temp </span>
                                    <span class="fw-700 float-end"><span id="value-temp" class="font-size-16">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>°C</span>  
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-nbp {{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}">
                                    <span class="span nbp-cont" style="" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span>
                                    <span  class="fw-700 float-end">
                                        <b class="fw-700 text-right font-size-16" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>
                                        <span class="font-size-16">/</span>
                                        <b class="fw-700 text-right font-size-16" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                        (<b class="fw-700 text-right" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)
                                    </span>  
                                </p>
                            </div>
                        </div>     
                    </div>
                </div>
            </div>
            {{else}}
            <div class="thync-measurement-monitor patient-card empty measurementNoData" id="div_{{wardCode}}_{{sickRoomCode}}_{{sickBedCode}}" data-ward-code="{{wardCode}}" data-ward="{{ward}}" data-sick-room-code="{{sickRoomCode}}" data-sick-room="{{sickRoom}}" data-sick-bed-code="{{sickBedCode}}" data-sick-bed="{{sickBed}}">                    
                <div class="card-header-view display-flex " >                
                    <p class="alarm-text">empty</p>
                </div>
                <div class="no-patient-info"> 
                    <div class="display-flex hospital-info">
                        <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{sickBed}}</span></p>           
                        <p class="card-ews-info"><span class="font-size-12" style="text-align: right; padding-right: 10px;">{{../../LANGUAGE.BASE.WORD.NON_ASSIGNED}}</span></p>                   
                    </div>                                
                    <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;">
                        <button class="patient-add-btn">+ {{../../LANGUAGE.BASE.BUTTON.NEW_PATIENT}}</button>  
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
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
            </p>
            <div class="alarm-count-cont all all">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
<!--                <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />-->
                <span><b>{{sickRoom}}</b></span>
                {{else}}
                <span class="bed-icon"></span>
<!--                <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">-->
                <span style="margin-left: 16px;"><b>{{sickRoom}}</b></span>
                {{/customIf}}
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
                {{#customIf type '===' 'bed'}}
                <span class="room-number">
                    <b>{{sickRoomBedCount}}</b>인실
                </span>
                {{/customIf}}
            </p>
            <div class="alarm-count-cont {{type}} {{sickRoomCode}}" style="display: none">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
            <div class="thync-measurement-monitor list vitalize measurementIng" id="div{{measurement.measurementCode}}">
                <div class="top-cont" {{runSubscribe measurement.measurementCode 'simple'}}>
<!--                    <div class="name-cont font-size-14">-->
<!--&lt;!&ndash;                        <span class="fw-700">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>&ndash;&gt;-->
<!--                        <span class="fw-700 contents-by-alarm-text">Monitoring</span>-->
<!--                    </div>-->
                    <p class="display-flex contents-by-alarm" style="width: 260px; display: none">
                        <span class="alarm-text fw-700">Monitoring</span>
                    </p>
                    <p class="display-flex contents-by-pause" style="width: 260px;">
                        <span class="img"></span>
                        <span class="contents-by-memo fw-700">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </p>
                    
                    
<!--                    -->
<!--                    <div class="alarm-number-cont fw-500 font-size-14">-->
<!--                        <span class="icon"></span>-->
<!--                        + <span class="num">-</span>-->
<!--                    </div>-->
                </div>
                <div class="thync-measurement-info patient-info-cont default-select-color" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}">
                    <span class="span fw-700 font-size-16" style="width: 54px; white-space: nowrap; overflow: hidden">{{measurement.sickRoom}}</span>
                    <span class="span font-size-12">Bed&nbsp;<b class="fw-700 font-size-16">{{measurement.sickBed}}</b></span>
                    <span class="span info-name fw-700 font-size-16"><b class="b">{{maskingName measurement.name ../../FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</b><b class="ml-4 fw-400 font-size-12">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</b></span>
                    <span class="span font-size-12" style="display: block; width: 92px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</span>   
                </div>
                <div class="alarm-cont default-select-color font-size-12">
                     <span class="span warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">HR <b class="fw-700 ml-4 text-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</b></span>
                     <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                     <span class="span warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">RESP <b class="fw-700 ml-4 text-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</b></span>
                     <span class="span warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">SpO2 <b class="fw-700 ml-4 text-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</b> %</span>
                     <span class="span warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}">Temp <b class="fw-700 ml-4 text-end" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</b> °C</span>
                     <span class="span nbp-cont warning-nbp {{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}"><span id="value-nbpBloodPressureType">>{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span> <b class="fw-700 ml-4 text-end" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 ml-4 text-end" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 ml-4 text-end" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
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
            <div class="thync-measurement-monitor list disabled measurementNoData" style="height: 43px;" id="div_{{wardCode}}_{{sickRoomCode}}_{{sickBedCode}}" data-ward-code="{{wardCode}}" data-ward="{{ward}}" data-sick-room-code="{{sickRoomCode}}" data-sick-room="{{sickRoom}}" data-sick-bed-code="{{sickBedCode}}" data-sick-bed="{{sickBed}}">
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
                    <span class="span info-name fw-700 font-size-16">+ {{../../LANGUAGE.BASE.BUTTON.NEW_PATIENT}}</span>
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

export const dataTableForCard_backup_241021_낙상_테두리에_추가로인해 =`
    <div class="toggle-list selected emergency" style="display: none">
        <div class="toggle-button">
            <p class="alarm-title">
                <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                Current alarm
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
            </p>
            <div class="alarm-count-cont all all">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
<!--                <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />-->
                <span><b>{{sickRoom}}</b></span>
                {{else}}
                <span class="bed-icon"></span>
<!--                <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">-->
                <span style="margin-left: 16px;"><b>{{sickRoom}}</b></span>
                {{/customIf}}
<!--                <span class="span">(<b class="alarm-count">-</b>)</span>-->
                {{#customIf type '===' 'bed'}}
                <span class="room-number">
                    <b>{{sickRoomBedCount}}</b> {{../LANGUAGE.BASE.WORD.BED_ROOM}}
                </span>
                {{/customIf}}
            </p>
            <div class="alarm-count-cont {{type}} {{sickRoomCode}}" style="display: none">
                <p class="alarm-type emergency-alarm">
                    <span class="dot"></span>
                    *** Red alarm :
                    <span class="count-number">-</span>
                </p>     
<!--                <p class="alarm-type urgency-alarm">-->
<!--                    <span class="dot"></span>-->
<!--                    ** Orange alarm :-->
<!--                    <span class="count-number">-</span>-->
<!--                </p>     -->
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
            <div class="thync-measurement-monitor patient-card no-alarm measurementIng" id="div{{measurement.measurementCode}}" data-status="{{measurement.measurementStatus}}">
                <div class="card-header-view display-flex" {{runSubscribe measurement.measurementCode 'simple'}}>                
<!--                    <p class="alarm-text">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>-->
<!--                    <p class="alarm-text contents-by-alarm-text">Monitoring</p>-->
                    
                    <p class="display-flex contents-by-alarm" style="display: none">
                        <span class="img"></span>
                        <span class="alarm-text">Monitoring  </span>
                    </p>
                    <p class="display-flex contents-by-pause">
                        <span class="img"></span>
                        <span class="contents-by-memo">{{measurementRespondingStatusParsing ../../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </p>
                    <p class="alarm-count-text">
    <!--                    <span class="bell-icon"></span>+ -->
    <!--                    <span class="num">20</span>-->
                    </p>
                </div>
                <div class="thync-measurement-info card-patient-info btn-standby" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}"> 
                    <div class="display-flex hospital-info" style="position: relative">
                        <p class="fw-700 font-size-16 card-ward-info"><span>{{measurement.sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{measurement.sickBed}}</span></p>
                        {{#if ../../FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                        <p class="font-size-12 card-mrn-info" style="width: 76px;text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</p>
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}" style="width: 46px; padding-left: 2px; border-width: 0px 1px 1px 0px; border-style: solid; border-color: #DDDDDD;"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</span></p>         
                        <p class="card-ca-info warning-ca {{#if measurement.emergencyInfo.yellowCa}}warning{{/if}}" style="width: 38px; padding-left: 2px; "><span class="font-size-12">CA</span><span class="ml-4 fw-700 font-size-16" id="value-ca">{{measurement.measurementAlarmSetting.nowValue.ca}}</span></p>                        
                        {{else}}
                        <p class="font-size-12 card-mrn-info" style="width: {{#customIf ../../FUNCTION_ENVIRONMENT.FALL_BED.IS_USE '===' true}}60{{else}}86{{/customIf}}px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</p>      
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}" style="width: {{#customIf ../../FUNCTION_ENVIRONMENT.FALL_BED.IS_USE '===' true}}100{{else}}74{{/customIf}}px"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</span></p>
                        {{/if}}
                    </div>
                    <div class="display-flex patient-device-info">
                       <div class="patient-name display-flex">
                            <div class="measurement-name" style="width: 72px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName measurement.name ../../FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</div>
                            <div class="measurement-gender-age" style="width: 47px;">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</div>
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
                                     <span class="fw-700 float-end font-size-16" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>   
                                </p>                            
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">
                                   <span class="span ">RESP</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>   
                                </p>   
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">
                                   <span class="span ">SpO2</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>   
                                </p>   
                            </div>                        
                        </div>
                        <div class="vital-info-right" >                        
                            <div class="card-alarm-contents">
                                <p class="p">
                                   <span class="span ">PVC</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>   
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}} {{#if measurement.emergencyInfo.yellowTempMin}}min{{/if}} {{#if measurement.emergencyInfo.yellowTempMax}}max{{/if}}">
                                    <span class="span" style="">Temp </span>
                                    <span class="fw-700 float-end"><span id="value-temp" class="font-size-16">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>°C</span>  
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p">
                                    <span class="span nbp-cont warning-nbp {{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}" style="" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span>
                                    <span  class="fw-700 float-end">
                                        <b class="fw-700 text-right font-size-16" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>
                                        <span class="font-size-16">/</span>
                                        <b class="fw-700 text-right font-size-16" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                        (<b class="fw-700 text-right" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)
                                    </span>  
                                </p>
                            </div>
                        </div>     
                    </div>
                </div>
            </div>
            {{else}}
            <div class="thync-measurement-monitor patient-card empty measurementNoData" id="div_{{wardCode}}_{{sickRoomCode}}_{{sickBedCode}}" data-ward-code="{{wardCode}}" data-ward="{{ward}}" data-sick-room-code="{{sickRoomCode}}" data-sick-room="{{sickRoom}}" data-sick-bed-code="{{sickBedCode}}" data-sick-bed="{{sickBed}}">                    
                <div class="card-header-view display-flex " >                
                    <p class="alarm-text">empty</p>
                </div>
                <div class="no-patient-info"> 
                    <div class="display-flex hospital-info">
                        <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{sickBed}}</span></p>           
                        <p class="card-ews-info"><span class="font-size-12" style="text-align: right; padding-right: 10px;">{{../../LANGUAGE.BASE.WORD.NON_ASSIGNED}}</span></p>                   
                    </div>                                
                    <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;">
                        <button class="patient-add-btn">+ {{../../LANGUAGE.BASE.BUTTON.NEW_PATIENT}}</button>  
                    </div>
                </div>
            </div>
            {{/if}}
        {{/each}}
        </div>        
    </div>
    {{/each}}
`;