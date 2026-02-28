
export const layout = `
    <style>
    body {
        overflow: hidden;
    }
    </style>
    <div id="wrap" class="dashboard-layout-wrap" data-mode="">
        <header class="header-dashboard-detail">
            <div class="left display-flex">
                <h1 class="logo display-flex">
<!--                    <img src="/assets/images/theme/thync/logo.svg" alt="thync 로고" class="img">-->
                    <img src="{{LOGO_URL}} " alt="thync 로고" class="img" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'">
                </h1>
                <p class="title">Central monitor</p>
            </div>
            <div class="right">
                <div class="sub-left display-flex">
                    <label class="radio-btn">
                        <div class="display-flex select-box-type">
                            <input type="radio" class="check-search-type" name="radio-type" value="all" checked>
                            <span class="txt ml-8">전체 병상</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-type">
                            <input type="radio" class="check-search-type" name="radio-type" value="ing" >
                            <span class="txt ml-8">측정 병상</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-type">
                            <input type="radio" class="check-search-type" name="radio-type" value="empty">
                            <span class="txt ml-8">빈 병상</span>    
                        </div>
                    </label>                    
                </div>
                <div class="sub-right">
                    <p class="txt">{{LANGUAGE.FULL_MONITORING.VIEW.SPARE_BEDS}} : <span id='spare-bed'>-</span> Bed</p>
                    <p class="txt"><span id='monitoring-bed'>-</span> Bed {{LANGUAGE.FULL_MONITORING.VIEW.MONITORED}}</p> 
                </div>
            </div>             
        </header>
<!--        <main class="thync-dashboard-main-cont">-->
<!--            <div id="monitoringListView" class="dashboard-main-cont" style="flex-direction: row">-->
<!--                {{{loading}}}-->
<!--            </div> -->
<!--        </main>-->
        
        <main class="thync-dashboard-main-cont">
            <div id="monitoringListView" class="dashboard-main-cont" style="flex-direction: row">
                <div class="patient-card-list">{{{loading}}}</div>
            </div>
        </main>
    </div>
`;
export const dataTableForCard =`

        {{#customIf datas.length '>' 0}}    
        {{#each datas}}
            {{#if measurementCode}}
            <div class="thync-measurement-monitor patient-card no-alarm measurementIng" id="div{{measurementCode}}" data-status="{{measurementStatus}}">
                <div class="card-header-view display-flex" style="position: relative" {{runSubscribe measurementCode 'simple'}}>                
<!--                    <p class="alarm-text">{{measurementRespondingStatusParsing ../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE respondingStatus}}</p>-->
<!--                    <p class="alarm-text contents-by-alarm-text">Monitoring</p>-->
                    
                    <p class="display-flex contents-by-alarm" style="display: none">
                        <span class="img"></span>
                        <span class="alarm-text">Monitoring  </span>
                    </p>
                    <p class="display-flex contents-by-pause">
                        <span class="img"></span>
                        <span class="contents-by-memo">{{measurementRespondingStatusParsing ../SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE respondingStatus}}</span>
                    </p>
                    <p class="alarm-count-text">
    <!--                    <span class="bell-icon"></span>+ -->
    <!--                    <span class="num">20</span>-->
                    </p>
                </div>
                <div class="thync-measurement-info card-patient-info btn-standby" data-unique-id="{{measurementCode}}" data-api-route="{{apiRoute}}" data-name="{{name}}" data-patient-code="{{patientCode}}" data-ward="{{ward}}" data-sick-room="{{sickRoom}}" data-sick-bed="{{sickBed}}" data-measurement-status="{{measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{useDeviceList}}" data-responding-status="{{respondingStatus}}"> 
                    <div class="display-flex hospital-info" style="position: relative">
                        <p class="fw-700 font-size-16 card-ward-info"><span>{{sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{sickBed}}</span></p>
                        {{#if ../FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                        <p class="font-size-12 card-mrn-info" style="width: 76px;text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{patientCode}}</p>
                        <p class="card-ews-info warning-ews {{#if emergencyInfo.yellowEws}}warning{{/if}}" style="width: 46px; padding-left: 2px; border-width: 0px 1px 1px 0px; border-style: solid; border-color: #DDDDDD;"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurementAlarmSetting.nowValue.ews}}</span></p>         
                        <p class="card-ca-info warning-ca {{#if emergencyInfo.yellowCa}}warning{{/if}}" style="width: 38px; padding-left: 2px; "><span class="font-size-12">CA</span><span class="ml-4 fw-700 font-size-16" id="value-ca">{{measurementAlarmSetting.nowValue.ca}}</span></p>                        
                        {{else}}
                        <p class="font-size-12 card-mrn-info" style="width: {{../dataInfo.width.name}}px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{patientCode}}</p>      
                        <p class="card-ews-info warning-ews {{#if emergencyInfo.yellowEws}}warning{{/if}}" style="width: {{../dataInfo.width.ews}}px"><span class="font-size-12"{{{../dataInfo.title.ews}}}>EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurementAlarmSetting.nowValue.ews}}</span></p>
                        {{/if}}
                    </div>
                    <div class="display-flex patient-device-info">
                       <div class="patient-name display-flex">
                            <div class="measurement-name" style="width: 72px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName name '*'}}</div>
                            <div class="measurement-gender-age" style="width: 47px;">({{genderParsing gender false}},{{ageParsing birthday age}})</div>
                       </div>                                              
                       <div class="display-flex patient-device-status">
                           <p class="mc200m img {{deviceClass.ECG}}">             
                           <p class="mp100 img {{deviceClass.SPO2}}">                
                           <p class="mt100 img {{deviceClass.TEMP}}">  
                       </div>                       
                    </div>             
                    <div class="display-flex vital-info">
                        <div class="vital-info-left" > 
                            <div class="card-alarm-contents "> 
                                <p class="p warning-hr {{#if emergencyInfo.yellowHr}}warning{{/if}}">
                                     <span class="span ">HR</span>    
                                     <span class="fw-700 float-end font-size-16" id="value-hr">{{measurementAlarmSetting.nowValue.hr}}</span>   
                                </p>                            
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-resp {{#if emergencyInfo.yellowResp}}warning{{/if}}">
                                   <span class="span ">RESP</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-resp">{{measurementAlarmSetting.nowValue.resp}}</span>   
                                </p>   
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-spo2 {{#if emergencyInfo.yellowSpo2}}warning{{/if}}">
                                   <span class="span ">SpO2</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-spo2">{{measurementAlarmSetting.nowValue.spo2}}</span>   
                                </p>   
                            </div>                        
                        </div>
                        <div class="vital-info-right" >                        
                            <div class="card-alarm-contents">
                                <p class="p">
                                   <span class="span ">PVC</span>   
                                   <span class="fw-700 float-end font-size-16" id="value-pvc">{{measurementAlarmSetting.nowValue.pvc}}</span>   
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p warning-temp {{#if emergencyInfo.yellowTemp}}warning{{/if}} {{#if emergencyInfo.yellowTempMin}}min{{/if}} {{#if emergencyInfo.yellowTempMax}}max{{/if}}">
                                    <span class="span" style="">Temp </span>
                                    <span class="fw-700 float-end"><span id="value-temp" class="font-size-16">{{measurementAlarmSetting.nowValue.temp}}</span>°C</span>  
                                </p>
                            </div>
                            <div class="card-alarm-contents">
                                <p class="p">
                                    <span class="span nbp-cont" style="" id="value-nbpBloodPressureType">{{measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span>
                                    <span  class="fw-700 float-end">
                                        <b class="fw-700 text-right font-size-16" id="value-nbpSystolic">{{measurementAlarmSetting.nowValue.nbpSystolic}}</b>
                                        <span class="font-size-16">/</span>
                                        <b class="fw-700 text-right font-size-16" id="value-nbpDiastolic">{{measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                        (<b class="fw-700 text-right" id="value-nbpPulse">{{measurementAlarmSetting.nowValue.nbpPulse}}</b>)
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
                        <p class="card-ews-info"><span class="font-size-12" style="text-align: right; padding-right: 10px;">{{../LANGUAGE.BASE.WORD.NON_ASSIGNED}}</span></p>                   
                    </div>                                
                    <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;"></div>
                </div>
            </div>
            {{/if}}
        {{/each}}
        {{else}}
            <p>병실이 등록되지 않았습니다!</p>
        {{/customIf}}            

`;