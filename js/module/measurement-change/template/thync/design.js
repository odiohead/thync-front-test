
export const deleteMeasurementForIndexList = `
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
                    {{#if (useEtcBloodPressure)}}                       
                        {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                        <span><img src="/assets/images/theme/thync/sl-offline-unknown.svg" alt="battery icon"></span>
                        {{/customIf}}
                        {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                        <span><img src="/assets/images/theme/thync/sl-offline-unknown.svg" alt="battery icon"></span>
                        {{/customIf}}
                    {{else}}
                    <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>
                    {{/if}}
                </div>
`;
export const deleteMeasurementForIndexCard = `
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
`;

export const deleteMeasurementForSelect = `
                    <p class="patient-detail-monitoring">Empty</p>
                    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.BIG_BED.USE}}
                    <div class="patient-detail-bed">
                        <span class="txt mr-4">{{sickRoom}}</span>
                        <p>
                            <span class="txt">bed</span>
                            <span class="txt">{{sickBed}}</span>
                        </p>
                    </div>
                    {{else}}
                    <p class="patient-detail-bed">
                        <span class="txt mr-4">{{sickRoom}}</span>
                        bed
                        <span class="txt" style="margin-left:2px;">{{sickBed}}</span>
                    </p>
                    {{/if}}
                    <p class="patient-detail-name">Empty</p>
                    <div class="wave-cont">
                        <img src="/assets/images/theme/thync/logo-thync-lightgray.png" alt="thync 로고" class="img">
                    </div>
`;
export const deleteMeasurementForSelectSmall = `
                        <div class="vital_inner">
                            <div class="graph" style="padding: 16px 8px 8px 5px; width: 440px;">
                                <div class="data">
                                    <div class="graph_title" style="position: absolute; top: 2px; width: 430px;">
                                        <p style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 250px; max-width: 275px; font-size: 10px;">{{baseBedInfo.sickRoom}}/ {{baseBedInfo.sickBed}}</p>
                                        <p style="font-size: 10px; width: 180px; max-width: 180px;">
                                            <span class="ews" style="color: #888888; display: none">EWS: <span id="ewsVal_{{measurementCode}}">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
                                            <span class="pvc" style="color: #888888; display: {{showDisplayPvc}}"">PVC: <span id="pvcVal_{{measurementCode}}">&nbsp;-&nbsp;</span></span>&nbsp;&nbsp;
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
`;


export const setMeasurementForIndexList = `
                <div class="top-cont" {{runSubscribe measurement.measurementCode 'simple'}}>
                    <div class="name-cont font-size-14">
                        <span class="fw-700">{{measurementRespondingStatusParsing SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </div>
<!--                    <div class="alarm-number-cont fw-500 font-size-14">-->
<!--                        <span class="icon"></span>-->
<!--                        + <span class="num">-</span>-->
<!--                    </div>-->
                </div>
                <div class="thync-measurement-info patient-info-cont default-select-color" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');">
                    <span class="span fw-700 font-size-16" style="width: 54px; white-space: nowrap; overflow: hidden">{{measurement.sickRoom}}</span>
                    <span class="span font-size-12">Bed&nbsp;<b class="fw-700 font-size-16">{{measurement.sickBed}}</b></span>
                    <span class="span info-name fw-700 font-size-16">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}<b class="ml-4 fw-400 font-size-12">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</b></span>
                    <span class="span font-size-12" style="display: block; width: 92px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</span>
                </div>
                <div class="alarm-cont default-select-color font-size-12">
                     <span class="span warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">HR <b class="fw-700 ml-4 text-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</b></span>
                     <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                     <span class="span warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">RESP <b class="fw-700 ml-4 text-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</b></span>
                     <span class="span warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">SpO2 <b class="fw-700 ml-4 text-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</b> %</span>
                     <span class="span warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}">Temp <b class="fw-700 ml-4 text-end" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</b> °C</span>
                     <span class="span nbp-cont"><span id="value-nbpBloodPressureType">NBP</span> <b class="fw-700 ml-4 text-end" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 ml-4 text-end" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 ml-4 text-end" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                     <span class="span warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}">EWS <b class="fw-700 ml-4 text-end" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</b></span>
                </div>
                <div class="battery-cont px-12 patient-device-info display-flex">
                    <div class="display-flex patient-device-status" style="border-bottom: 0px solid #000000; height: 27px; padding: 0px;">
                        <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                        <p class="mp100 img {{measurement.deviceClass.SPO2}}">
                        {{#if (useEtcBloodPressure)}}                       
                            {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                            <p class="skylabs img {{measurement.deviceClass.RING_BLOOD_PRESSURE}}">
                            {{/customIf}}
                            {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                            <p class="charm img {{measurement.deviceClass.CHARM_BLOOD_PRESSURE}}">
                            {{/customIf}}
                        {{else}}
                        <p class="mt100 img {{measurement.deviceClass.TEMP}}">
                        {{/if}}
                   </div>                    
                </div>     
`;
export const setMeasurementForIndexCard = `
                <div class="card-header-view display-flex" style="position: relative" {{runSubscribe measurement.measurementCode 'simple'}}>                
<!--                    <p class="alarm-text">{{measurementRespondingStatusParsing SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>-->
                    <p class="display-flex contents-by-alarm" style="display: none">
                        <span class="img"></span>
                        <span class="alarm-text">Monitoring</span>
                    </p>
                    <p class="display-flex contents-by-pause">
                        <span class="img"></span>
                        <span class="contents-by-memo">{{measurementRespondingStatusParsing SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                    </p>
                    <p class="alarm-count-text">
    <!--                    <span class="bell-icon"></span>+ -->
    <!--                    <span class="num">20</span>-->
                    </p>
                </div>
                <div class="thync-measurement-info card-patient-info btn-standby" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');"> 
                    <div class="display-flex hospital-info" style="position: relative">
                        <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{measurement.sickRoom}}</span></p>               
                        <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{measurement.sickBed}}</span></p>
                        <p class="font-size-12 card-mrn-info" style="width: {{dataInfo.width.name}}px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{measurement.patientCode}}</p>
                        <p class="card-ews-info warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}" style="width: {{dataInfo.width.ews}}px"><span class="font-size-12"{{{dataInfo.title.ews}}}>EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ewsVal}}</span></p>                   
                    </div>  
                    <div class="display-flex patient-device-info">
                        <div class="patient-name display-flex">
                            <div style="width: 72px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</div>
                            <div style="width: 47px;">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</div>
                        </div>                                                
                        <div class="display-flex patient-device-status">
                            <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                            <p class="mp100 img {{measurement.deviceClass.SPO2}}">
                            {{#if (useEtcBloodPressure)}}                       
                                {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                <p class="skylabs img {{measurement.deviceClass.RING_BLOOD_PRESSURE}}">
                                {{/customIf}}
                                {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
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
                                    <span class="span nbp-cont" style="" id="value-nbpBloodPressureType">NBP</span>
                                    <span  class="fw-700 float-end">
                                        <b class="fw-700 text-right" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 text-right" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 text-right" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)
                                    </span>  
                                </p>
                            </div>
                        </div>     
                    </div>
                </div>    
`;


export const setMeasurementForSelectDefault = `
                    <div class="thync-measurement-info patient-detail-monitoring"  data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" {{runSubscribe measurement.measurementCode 'default'}}>
                        <div class="time-status display-flex ">
<!--                            <p class="p">Last alarm : <span>22.10.12. 14:43:25</span></p>-->
                            <button class="btn button-emergency" type="button">
                                <span class="icon"></span>
                                <span class="txt"><b class="b">경보</b>해제</span>
                            </button>
                        </div>
                        <p class="alarm-title display-flex emergency-text contents-by-alarm" style="display: none">
                            <span class="img"></span>
                            <span class="alarm-text">Alarm message</span>
                        </p>
                        <p class="display-flex contents-by-pause">
                            <span class="img"></span>
                            <span class="contents-by-memo">Monitoring</span>
                        </p>
                    </div>
                    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.BIG_BED.USE}}
                    <div class="patient-detail-bed">
                        <span class="txt mr-4">{{measurement.sickRoom}}</span>
                        <p>
                            <span class="txt">bed</span>
                            <span class="txt">{{measurement.sickBed}}</span>
                        </p>
                    </div>
                    {{else}}
                    <p class="patient-detail-bed">
                    <span class="txt mr-4">{{measurement.sickRoom}}</span>
                    bed
                    <span class="txt" style="margin-left:2px;">{{measurement.sickBed}}</span>
                    </p>
                    {{/if}}
                    <p class="patient-detail-name">
<!--                        <span class="txt measurement-name" style="width: 100px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName measurement.name '*'}}</span>  -->
                        <span class="txt measurement-name">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</span>  
                        <span class="span ml-4">
                            (<b class="txt measurement-gender">{{genderParsing measurement.gender false}}</b>,<b class="txt measurement-age">{{ageParsing measurement.birthday measurement.age}}</b>)
                        </span>
                    </p>
                    <div class="wave-cont" style="position: relative">
                        <div id="chart-ecg" data-interval-term="50" data-time-seconds="{{CHART_TERM}}" data-volt="{{CHART_VOLT}}" data-stroke="#74DF00" data-stroke-width="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.dashboard.list}}" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="url(/assets/images/theme/console/h_10strip_cell_25.png)" data-background-image-size="25px 25px" style="height: 100%"></div>
                        {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                        <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                        <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                        <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                        <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 0px; left: 5px; cursor: pointer; color: #0f0;">II</div>
                        <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 0px; left: 5px; cursor: pointer; z-index: 99999">
<!--                            <label class="radio-box-lead focus1" style="padding: 3px;">-->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                <span>I</span> -->
<!--                            </label>-->
<!--                            <label class="radio-box-lead focus2" style="padding: 3px; margin-left: 5px;"> -->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                                <span>II</span>-->
<!--                            </label>-->
<!--                            <label class="radio-box-lead focus3" style="padding: 3px; margin-left: 5px;"> -->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                <span>III</span>-->
<!--                            </label>-->
                            <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                            <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                            <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                        </div>
                        {{/if}}
                    </div>
                    <div class="hr-cont hr-status warning-hr {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">HR <span class="span">(bpm)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>
                                    <span class="min font-family-bebas" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>
                                </span>
                                <span class="text" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
                            </span>
                            <span class="gray-txt fw-500 font-size-10">bpm</span>
                        </p>
                    </div>
                    <div class="pvc-cont pvc-status">
                        <p class="tit font-size-10">PVC 
                            <span class="span gray-txt">(/min)</span>
                        </p>
                        <p class="text-cont">
                            <span class="text" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="resp-cont resp-sp02-temp-cont resp-status warning-resp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">RESP <span class="span gray-txt">(/min)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>
                                    <span class="min" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>
                                </span>
                                <span class="text" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
                            </span>
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="sp02-cont resp-sp02-temp-cont sp02-status warning-spo2 {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">SpO2 <span class="span gray-txt">( % )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max"></span>
                                    <span class="min" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</span>
                                </span>
                                <span class="text" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
                            </span>
                            <span class="gray-txt fw-500 font-size-10">%</span>
                        </p>
                    </div>
                    <div class="temp-cont resp-sp02-temp-cont temp-status warning-temp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">Temp <span class="span gray-txt">( °C )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>
                                    <span class="min" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>
                                </span>
                                <span class="text" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
                            </span>
                            <span class="gray-txt fw-500 font-size-10">°C</span>
                        </p>
                    </div>
                    <div class="nbp-cont nbp-status warning-nbp">
                        <p class="tit font-size-10"><span id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span> <span class="gray-txt fw-500 font-size-10">mmHg</span></p>
                        <p class="txt-cont">
                            <span class="text">
                                <b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/
                                <b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                <span class="span">(<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                            </span>
                        </p>
                    </div>
                    <div class="ews-cont ews-status">
                        <p class="tit font-size-10 text-center">EWS</p>
                        <div class="text-cont">
                            <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                        </div>
                    </div>
                    <div class="btn-standby-cont">
                        <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">
                            <span class="icon"></span>
                            <span class="devices-cont">
                                <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>
                                <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>
                                {{#if (useEtcBloodPressure)}}                       
                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl skylabs {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl charm {{measurement.deviceClass.CHARM_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>
                                {{/if}}
                            </span>
                            <span class="txt"></span>
                        </button>
                    </div>
                    <div class="focus-this">
                        <!--<img src="/assets/images/theme/thync/logo-thync-blue.png" alt="thync 로고">--><p class="ml-8">Focus Monitor</p>
                    </div>    
`;
export const setMeasurementForSelectSmall = `
                        <div class="thync-measurement-info patient-detail-monitoring" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" {{runSubscribe measurement.measurementCode 'default'}}>
                        <div class="time-status display-flex">
<!--                            <p class="p">Last alarm : <span>22.10.12. 14:43:25</span></p>-->
                            <button class="btn" type="button"><span class="icon"></span><span class="txt"><b class="b">경보</b>해제</span></button>
                        </div>
                        <p class="alarm-title display-flex">
                            <span class="img"></span>
                            <span class="alarm-text">Alarm message</span>
                        </p>
                    </div>
                    <p class="patient-detail-bed">
                        <span class="txt mr-4">{{measurement.sickRoom}}</span>
                        bed
                        <span class="txt" style="margin-left:2px;">{{measurement.sickBed}}</span>
                    </p>
                    <p class="patient-detail-name">
                        <span class="txt">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</span> 
                        <span class="span ml-4">
                            (<b class="txt">{{genderParsing measurement.gender false}}</b>,<b class="txt">{{ageParsing measurement.birthday measurement.age}}</b>)
                        </span>
                    </p>
                    <div class="wave-cont" id="chart-ecg" data-time-seconds="4" data-stroke-width="1.2"></div>
                    <div class="hr-cont hr-status warning-hr {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">HR <span class="span">(bpm)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>
                                    <span class="min font-family-bebas" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
                                {{else}}
                                <span class="text" id="value-hr">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">bpm</span>
                        </p>
                    </div>
                    <div class="pvc-cont pvc-status">
                        <p class="tit font-size-10">PVC 
                            <span class="span gray-txt">(/min)</span>
                        </p>
                        <p class="text-cont">
                            {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                            <span class="text" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
                            {{else}}
                            <span class="text" id="value-pvc">-</span>
                            {{/customIf}}
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="resp-cont resp-sp02-temp-cont resp-status warning-resp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">RESP <span class="span gray-txt">(/min)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>
                                    <span class="min" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
                                {{else}}
                                <span class="text" id="value-resp">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="sp02-cont resp-sp02-temp-cont sp02-status warning-spo2 {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">SpO2 <span class="span gray-txt">( % )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max"></span>
                                    <span class="min" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
                                {{else}}
                                <span class="text" id="value-spo2">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">%</span>
                        </p>
                    </div>
                    <div class="temp-cont resp-sp02-temp-cont temp-status warning-temp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">Temp <span class="span gray-txt">( °C )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>
                                    <span class="min" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
                                {{else}}
                                <span class="text" id="value-temp">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">°C</span>
                        </p>
                    </div>
                    <div class="nbp-cont nbp-status warning-nbp">
                        <p class="tit font-size-10"><span id="value-nbpBloodPressureType">>{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span> <span class="gray-txt fw-500 font-size-10">mmHg</span></p>
                        <p class="txt-cont">
                            <span class="text">
                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/
                                <b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                <span class="span">(<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                                {{else}}
                                <b id="value-nbpSystolic">-</b>/
                                <b id="value-nbpDiastolic">-</b>
                                <span class="span">(<b id="value-nbpPulse">-</b>)</span>
                                {{/customIf}}
                            </span>
                        </p>
                    </div>
                    <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10 text-center">EWS</p>
                        <div class="text-cont">
                            {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                            <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                            {{else}}
                            <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                            {{/customIf}}
                        </div>
                    </div>
                    <div class="btn-standby-cont">
                        <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">
                            <span class="icon"></span>
                            <span class="devices-cont">
                                <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>
                                <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>
                                {{#if (useEtcBloodPressure)}}                       
                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl skylabs {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl charm {{measurement.deviceClass.CHARM_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>
                                {{/if}}
                            </span>
                            <span class="txt"></span>
                        </button>
                    </div>
                    <div class="focus-this">
                        <img src="/assets/images/theme/thync/logo-thync-blue.png" alt="thync 로고"><p class="ml-8">Focus Monitor</p>
                    </div>  
`;

export const setMeasurementForSelectDefaultForDynamicParent = `
<div class="layout-cont thync-measurement-monitor measurementIng" id="{{id}}">
    {{{measurementForSelectDefault}}}
</div>
`;