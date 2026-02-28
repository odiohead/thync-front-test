"use strict";

export const index = `
    <style>
        .chartScrollParent::-webkit-scrollbar{
            height: 8px;
        }
        .chartScrollParent::-webkit-scrollbar-thumb{
            border-radius: 10px;
            background: var(--scroll-bar);
        }
        .warning-hr.warning .title-cont, .warning-hr.warning .wave-cont, 
        .warning-resp.warning .title-cont, .warning-resp.warning .wave-cont, 
        .warning-spo2.warning .title-cont, .warning-spo2.warning .wave-cont,  
        .warning-ews.warning .title-cont, .warning-ews.warning .wave-cont,
        .warning-ca.warning .title-cont, .warning-ca.warning .wave-cont,
        .warning-nbp.warning .title-cont, .warning-nbp.warning .wave-cont,
        .warning-temp.warning .title-cont, .warning-temp.warning .wave-cont {
            {{#if FUNCTION_ENVIRONMENT.OUT_OF_RANGE.IS_CUSTOM}}
            background: {{FUNCTION_ENVIRONMENT.OUT_OF_RANGE.COLOR}};
            {{else}}
            background: var(--primary-hover);
            {{/if}}
        }
        .warning-temp.warning.min .title-cont, .warning-temp.warning.min .wave-cont {
            background: var(--primary-hover);
            /*background: var(--danger);*/
        }
        .warning-temp.warning.max .title-cont, .warning-temp.warning.max .wave-cont {
            background: var(--danger);
        }
        .vital-toolBar .scale-cont .btn.off, .vital-toolBar .recording-cont .btn.off {
            background: var(--default);
            border-color: var(--default);
        }
        
        .radio-box-lead input[type="radio"]:checked { 
            background-color:var(--primary); 
            border-color:var(--primary); 
        }
        .radio-box-lead input[type="radio"] { 
            display:inline-block; 
            -webkit-appearance:none; 
            -moz-appearance:none; 
            appearance:none; 
            padding:0; 
            margin:0; 
            outline:0; 
            border:1px solid var(--disabled); 
            width:13px; 
            height:13px; 
            transition:0.2s all; 
            border-radius:50%; 
            cursor:pointer; 
            background:var(--white);
        }
        .parent-radio-box-lead .option-radio-box-lead {
            background-color: var(--white);
            color: #0f0;
        }
        .parent-radio-box-lead .option-radio-box-lead.selected {
            background-color: var(--primary);
            color: var(--white);
        }
        .vital-type-cont .wave-cont.leadOff {
            height: 112px;
            background: var(--primary-hover);
        }
        
        .trend-move-button {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            background: var(--select);
            border: 1px solid var(--select);
            border-radius: 4px;
            color: var(--white);
            font-size: var(--font-size-small);
            font-weight: var(--font-weight-medium);
            padding-bottom: 3px;
            opacity: 0.3;
        }
        .trend-move-button:hover {
            opacity: 1;
        }
        
        
        .vital-monitoring-cont .thync-measurement-monitor.standby-alarm .alarm-cont, .vital-monitoring-cont .thync-measurement-monitor.none-device-alarm .alarm-cont {
            background: linear-gradient(90deg, #666666 0%, #888888 100%);
            padding-left: 24px;
        }
        
        .vital-input-wrap {
            padding: 16px 72px 0 48px;
        }    
        .vital-input-wrap .type-input-cont {
            padding: 15px;
            border-radius: 3px;
            background: var(--gray-200);
        }
    </style>
    <section class="vital-monitoring-cont">
        {{{loading}}}
<!--        <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">-->
<!--            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">-->
<!--                <img src="/assets/images/theme/default/loading.gif" alt="">    -->
<!--            </div>                -->
<!--        </div> -->
    </section>
`;
export const dataTableForContent = `
        <div class="thync-measurement-monitor" id="div{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode 'default'}}>
            <div class="vital-toolBar">
                <div class="alarm-cont fw-500">
                    <p class="alarm-title display-flex">
<!--                        <span class="img"></span>-->
                        <span class="alarm-text font-size-22">Monitoring</span>
                    </p>
                    <div class="time-status display-flex" style="display: none;">
                        <p class="arrhythmia-time-status-div">Last alarm : <span class="arrhythmia-time-status">-</span></p>
                        <button class="btn emergency-button" type="button"><span class="icon"></span>{{{LANGUAGE.MANNUAL_INPUT.BUTTON.ALARM_DEACTIVATION}}}</button>
                        <button type="button" class="btn button-alarm-check" data-arrhythmia-time="">{{{LANGUAGE.MANNUAL_INPUT.BUTTON.ALARM_CONFIRMATION}}}</button>
                    </div>
                </div>
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.AUTO_SCALE}}
                <div class="scale-cont">
                    <p>Scale</p>
                    <button class="btn scale-button" type="button">AUTO</button>
                </div>
                <div class="recording-cont">
                    <p>{{LANGUAGE.MANNUAL_INPUT.WORD.RECORD_CURRENT_ECG}}</p>
                    <button class="btn recoding-button off" type="button">{{LANGUAGE.MANNUAL_INPUT.BUTTON.RECORDING}}</button>
                </div>
                {{else}}
                <div class="recording-cont" style="width: 616px; padding: 0 150px 0 150px;">
                    <p>{{LANGUAGE.MANNUAL_INPUT.WORD.RECORD_CURRENT_ECG}}</p>
                    <button class="btn recoding-button off" type="button">{{LANGUAGE.MANNUAL_INPUT.BUTTON.RECORDING}}</button>
                </div>
                {{/if}}
            </div>
            <div class="vitals-cont">
                <div class="thync-measurement-info btn-standby patient-detail-monitoring" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-alarm-stSegment="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}">
                    <div class="hr-cont vital-type-cont display-flex">
                        <div class="vital-wave" style="width:1232px; position: relative">
                            <div class="title-cont">
                                <p class="title">ECG Channel</p>
                                <p class="title-txt">{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.ecg.term}} Sec, 256Hz</p>
                            </div>
                            <!-- data-time-seconds="9" data-volt="2.2" -->
                            <div class="wave-cont" id="chart-ecg" data-interval-term="50" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.ecg.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.ecg.volt}}" data-stroke="#74DF00" data-stroke-width="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.other}}" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="url(/assets/images/theme/console/h_10strip_cell_25.png)" data-background-image-size="25px 25px" style="position: relative"></div>
                            {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                            <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                            <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                            <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                            <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 50px; left: 25px; cursor: pointer">II</div>
                            <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 50px; left: 25px; cursor: pointer">
<!--                                <label class="radio-box-lead" style="padding: 3px;">-->
<!--                                    <input type="radio" class="option-radio-box-lead" name="input-lead" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                    <span>I</span> -->
<!--                                </label>-->
<!--                                <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                    <input type="radio" class="option-radio-box-lead" name="input-lead" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                                    <span>II</span>-->
<!--                                </label>-->
<!--                                <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                    <input type="radio" class="option-radio-box-lead" name="input-lead" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                    <span>III</span>-->
<!--                                </label>-->
                                <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                                <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                                <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                            </div>
<!--                            <div class="select-box parent-select-box-lead default-background" style="position: absolute; width: 80px; top: 50px; left: 25px; display: none; margin-left: 0px;">-->
<!--                                <button type="button" class="label label-select-box-lead font-size-14 default-select-color font-weight-500">II</button>-->
<!--                                <ul class="option-list option-list-select-box-lead default-background font-size-14 default-select-color">-->
<!--                                    <li class="option-item option-list-item-select-box-lead default-select-color" data-code="1" data-unique-id="{{measurement.measurementCode}}">I</li>-->
<!--                                    <li class="option-item option-list-item-select-box-lead default-select-color" data-code="2" data-unique-id="{{measurement.measurementCode}}">II</li>-->
<!--                                    <li class="option-item option-list-item-select-box-lead default-select-color" data-code="3" data-unique-id="{{measurement.measurementCode}}">III</li>-->
<!--                                </ul>-->
<!--                            </div>  -->
<!--                            <div id="contents-arrhythmia-warning" style="position: absolute; width: 110px; top: 50px; right: 25px; cursor: pointer; display: flex">-->
<!--                                <div id="contents-arrhythmia-warning-red" style="display: flex; width: 50px; background-color: var(&#45;&#45;danger); opacity: 0.6; color: #232222; align-items: center; justify-content: center; ">I</div>-->
<!--                                <div id="contents-arrhythmia-warning-red" style="display: flex; margin-left: 10px; width: 50px; background-color: var(&#45;&#45;alarm); opacity: 0.6; color: #232222; align-items: center; justify-content: center; ">III</div>-->
<!--                            </div>-->
                            {{/if}}
                        </div>
                        <div class="vital-detail warning-hr{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}} warning{{/if}}{{/customIf}}" style="width:184px;">
                            <div class="title-cont">
                                <p class="title">HR</p>
                                <button class="btn-alarm" type="button" data-column="hr"><span class="icon"></span></button>
                            </div>
                            <div class="wave-cont display-flex">
                                <div class="left">
                                    <p class="detail-title">LIMIT</p>
                                    <p class="font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</p>
                                    <p class="font-family-bebas mt-4" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</p>
                                </div>
                                <div class="right">
                                    <p class="detail-title alarm-tit">bpm</p>
                                    <div class="st-top-cont" data-colum="st">
                                        <p>ST</p> <p class="ml-4" id="value-st">{{measurement.measurementAlarmSetting.nowValue.st}}</p> <span class="ml-4">mv</span>
                                    </div>
                                    <p class="font-family-bebas" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</p>
                                    <!--<div class="display-flex">
                                        <p class="font-family-bebas" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</p>
                                        <p class="detail-title">BPM</p>
                                    </div>-->
                                </div>
                            </div>
                        </div>
                        <div class="trend-cont" style="width:432px;">
                            <div class="title-cont">    
                                <p class="title">Trend</p>
                                {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                <div style="display: flex; justify-content: space-between">
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                    </div>
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                    </div>
                                </div>
                                {{/customIf}}
                            </div>
                            <div class="wave-cont" id="trend-ecg"></div>                         
                        </div>
                    </div>
                    <div class="resp-cont vital-type-cont display-flex">
                        <div class="vital-wave" style="width:1232px;">
                            <div class="title-cont">
                                <p class="title">RESP Wave</p>
                                <p class="title-txt">{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.ecg.term}} Sec, 256Hz</p>
                            </div>
                            <div class="wave-cont" id="chart-resp" data-time-seconds="10"></div>
                        </div>
                        <div class="vital-detail warning-resp{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}} warning{{/if}}{{/customIf}}" style="width:184px;">
                            <div class="title-cont">
                                <p class="title">RESP</p>
                                <button class="btn-alarm" type="button" data-column="resp"><span class="icon"></span></button>
                            </div>
                            <div class="wave-cont display-flex">
                                <div class="left">
                                    <p class="detail-title">LIMIT</p>
                                    <p class="font-family-bebas" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</p>
                                    <p class="font-family-bebas mt-4" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</p>
                                </div>
                                <div class="right">
                                    <p class="detail-title">BPM</p>
                                    <p class="font-family-bebas" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</p>
                                </div>
                            </div>
                        </div>
                        <div class="trend-cont" style="width:432px;">
                            <div class="title-cont">
                                <p class="title">Trend</p>
                                {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                <div style="display: flex; justify-content: space-between">
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                    </div>
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                    </div>
                                </div>
                                {{/customIf}}
                            </div>
                            <div class="wave-cont" id="trend-resp"></div>
                        </div>
                    </div>
                    <div class="spO2-cont vital-type-cont display-flex">
                        <div class="vital-wave" style="width:1232px;">
                            <div class="title-cont">
                                <p class="title">SpO2 Wave</p>
                                <p class="title-txt">{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.spo2_ppg.term}} Sec, 256Hz</p>
                            </div>
                            <div class="wave-cont" id="chart-spo2_ppg" data-interval-term="50" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.VITAL.spo2_ppg.term}}" data-stroke="#5882FA" data-stroke-width="2" data-opacity="1"></div>
                        </div>
                        <div class="vital-detail warning-spo2{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}} warning{{/if}}{{/customIf}}" style="width:184px;">
                            <div class="title-cont">
                                <p class="title">SpO2</p>
                                <button class="btn-alarm" type="button" data-column="spo2"><span class="icon"></span></button>
                            </div>
                            <div class="wave-cont display-flex">
                                <div class="left">
                                    <p class="detail-title">LIMIT</p>
                                    <p class="font-family-bebas"></p>
                                    <p class="font-family-bebas mt-4" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</p>
                                </div>
                                <div class="right">
                                    <p class="detail-title">%</p>
                                    <p class="font-family-bebas" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</p>
                                </div>
                            </div>
                        </div>
                        <div class="trend-cont" style="width:432px;">
                            <div class="title-cont">
                                <p class="title">Trend</p>
                                {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                <div style="display: flex; justify-content: space-between">
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                    </div>
                                    <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                        <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                    </div>
                                </div>
                                {{/customIf}}
                            </div>
                            <div class="wave-cont" id="trend-spo2"></div>
                        </div>
                    </div>
                    <div class="vitals-type-cont display-flex">
                        {{#if FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                        <div class="nbp-cont vital-type-cont display-flex">
                            <div class="vital-wave warning-nbp{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowNbp}} warning{{/if}}{{/customIf}}" style="width:452px;">
                                <div class="title-cont">
                                    <p class="title" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</p>
                                    <p class="title-txt">Last measurement : <span id="value-nbpRecordDateTime">{{dateParsingForFormat measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime 'yyyy-MM-dd HH:mm:ss'}}</span></p>
                                </div>
                                <div class="wave-cont display-flex">
                                    <div class="right" style="width:147px; padding: 18px 38px 15px 34px;">
                                        <p class="detail-title">SYS mmHg</p>
                                        <p class="font-family-bebas" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</p>
                                    </div>
                                    <div class="right" style="width:147px; padding: 18px 38px 15px 34px;">
                                        <p class="detail-title">DIA mmHg </p>
                                        <p class="font-family-bebas" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</p>
                                    </div>
                                    <div class="right" style="width:158px; padding: 18px 38px 15px 34px;">
                                        {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                        <p class="detail-title">Pulse mmHg</p>
                                        {{else}}
                                        <p class="detail-title">MAP mmHg</p>
                                        {{/customIf}}
                                        <p class="font-family-bebas"><span class="font-family-bebas" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</span></p>
                                    </div>
                                </div>
                            </div>
                            <div class="trend-cont" style="width:432px;">
                                <div class="title-cont">
                                    <p class="title">Trend</p>
                                    {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                    <div style="display: flex; justify-content: space-between">
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                        </div>
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                        </div>
                                    </div>
                                    {{/customIf}}
                                </div>
                                <div class="wave-cont" id="trend-nbp"></div>
                            </div>
                        </div>
                        <div class="vital-type-cont display-flex hr-cont">
                            <div class="vital-detail" style="width:116px;">
                                <div class="title-cont">
                                    <p class="title">PVC</p>
                                </div>
                                <div class="wave-cont">
                                    <div class="right">
                                        <p class="detail-title">Min</p>
                                        <p class="font-family-bebas" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="vital-type-cont display-flex ews-cont">
                            <div class="vital-detail warning-ews{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}} warning{{/if}}{{/customIf}}" style="width:116px;">
                                <div class="title-cont">
                                    <p class="title">EWS</p>
                                    <span class="font-family-bebas" id="change-ews" style="font-size: 64px; margin-top: 10px; margin-right: 10px;">-</span>
                                </div>
                                <div class="wave-cont">
                                    <div class="right">
                                        <p class="detail-title">Level</p>
                                        <p class="font-family-bebas" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="vital-type-cont display-flex ca-cont" style="color: #fff;">
                            <div class="vital-detail warning-ca{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowCa}} warning{{/if}}{{/customIf}}" style="width:116px;">
                                <div class="title-cont">
                                    <p class="title">CA</p>
                                    <span class="font-family-bebas" id="change-ca" style="font-size: 64px; margin-top: 10px; margin-right: 0px;">-</span>
                                </div>
                                <div class="wave-cont">
                                    <div class="right">
                                        <p class="detail-title">Level</p>
                                        <p class="font-family-bebas" id="value-ca">{{measurement.measurementAlarmSetting.nowValue.ca}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {{else}}
                        <div class="nbp-cont vital-type-cont display-flex">
                            <div class="vital-wave warning-nbp{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowNbp}} warning{{/if}}{{/customIf}}" style="width:568px;">
                                <div class="title-cont">
                                    <p class="title" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</p>
                                    <p class="title-txt">Last measurement : <span id="value-nbpRecordDateTime">{{dateParsingForFormat measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime 'yyyy-MM-dd HH:mm:ss'}}</span></p>
                                </div>
                                <div class="wave-cont display-flex">
                                    <div class="right" style="width:184px;">
                                        <p class="detail-title">SYS mmHg</p>
                                        <p class="font-family-bebas" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</p>
                                    </div>
                                    <div class="right" style="width:184px;">
                                        <p class="detail-title">DIA mmHg </p>
                                        <p class="font-family-bebas" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</p>
                                    </div>
                                    <div class="right" style="width:200px;">
                                        {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                        <p class="detail-title">Pulse mmHg</p>
                                        {{else}}
                                        <p class="detail-title">MAP mmHg</p>
                                        {{/customIf}}
                                        <p class="font-family-bebas"><span class="font-family-bebas" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</span></p>
                                    </div>
                                </div>
                            </div>
                            <div class="trend-cont" style="width:432px;">
                                <div class="title-cont">
                                    <p class="title">Trend</p>
                                    {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                    <div style="display: flex; justify-content: space-between">
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                        </div>
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                        </div>
                                    </div>
                                    {{/customIf}}
                                </div>
                                <div class="wave-cont" id="trend-nbp"></div>
                            </div>
                        </div>
                        <div class="vital-type-cont display-flex pvc-cont">
                            <div class="vital-detail" style="width:116px; position: relative">
                                <div class="title-cont">
                                    <p class="title">PVC</p>
                                </div>
                                <div class="wave-cont">
                                    <div class="right">
                                        <p class="detail-title">Min</p>
                                        <p class="font-family-bebas" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="vital-type-cont display-flex ews-cont">
                            <div class="vital-detail warning-ews{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}} warning{{/if}}{{/customIf}}" style="width:116px;">
                                <div class="title-cont">
                                    <p class="title">EWS</p>
                                    <span class="font-family-bebas" id="change-ews" style="font-size: 64px; margin-top: 10px; margin-right: 10px;">-</span>
                                </div>
                                <div class="wave-cont">
                                    <div class="right">
                                        <p class="detail-title">Level</p>
                                        <p class="font-family-bebas" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {{/if}}
                        <div class="vital-type-cont display-flex temp-cont">
                            <div class="vital-detail warning-temp{{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}} warning{{/if}}{{/customIf}}" style="width:184px;">
                                <div class="title-cont">
                                    <p class="title">Temp</p>
                                    <button class="btn-alarm" type="button" data-column="temp"><span class="icon"></span></button>
                                </div>
                                <div class="wave-cont display-flex">
                                    <div class="left">
                                        <p class="detail-title">LIMIT</p>
                                        <p class="font-family-bebas" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</p>
                                        <p class="font-family-bebas mt-4" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</p>
                                    </div>
                                    <div class="right">
                                        <p class="detail-title">°C</p>
                                        <p class="font-family-bebas" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="trend-cont" style="width:432px;">
                                <div class="title-cont">
                                    <p class="title">Trend</p>
                                    {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                    <div style="display: flex; justify-content: space-between">
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="prev" style="opacity: 1">◀</button>
                                        </div>
                                        <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                            <button type="button" class="button-for-control trend-move-button" data-event-value="next" style="opacity: 1">▶</button>
                                        </div>
                                    </div>
                                    {{/customIf}}
                                </div>
                                <div class="wave-cont" id="trend-temp"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
            
            <div class="vital-input-wrap display-flex">
                <p class="txt fw-500 font-size-16" style="color: var(--default);">{{{LANGUAGE.MANNUAL_INPUT.WORD.MANUAL_INPUT}}}</p>
                <div class="type-input-cont temp-input-cont">
                    <p class="txt fw-500 font-size-12">{{{LANGUAGE.MANNUAL_INPUT.WORD.TEMPERATURE}}}</p>
                    <div class="manual-input ml-24">
                        <div class="input-cont disabled">
                            <div class="display-flex input-div">
                                <input class="form-control input" type="text" min="1" max="100" step="0.1" maxlength="4" value="{{#customIf measurement.measurementAlarmSetting.nowValue.temp '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.temp}}{{/customIf}}" style="width:38px;" name="temperature" autocomplete="off" tabindex="1000" />
                                <!--<div class="div"></div>-->
                                <span>°C</span>
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button"><span class="icon"></span></button>
                            </div>
                        </div>
                        <button class="btn-save disabled" type="button" disabled>
                            <span class="icon"></span> {{{LANGUAGE.BASE.BUTTON.SAVE}}}
                        </button>
                    </div>
                </div>
                <div class="type-input-cont sp02-input-cont">
                    <p class="txt fw-500 font-size-12">{{{LANGUAGE.MANNUAL_INPUT.WORD.SPO2}}}</p>
                    <div class="manual-input ml-24">
                        <div class="input-cont disabled">
                            <div class="display-flex input-div">
                                <input class="form-control input" type="text" step="1" min="51" max="100" maxlength="3" value="{{#customIf measurement.measurementAlarmSetting.nowValue.spo2 '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.spo2}}{{/customIf}}" data-origin="{{#customIf measurement.measurementAlarmSetting.nowValue.spo2 '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.spo2}}{{/customIf}}" style="width:28px;" name="sp02" autocomplete="off" tabindex="1001" />
<!--                                <div class="div"></div>-->
                                <span>%</span>
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button"><span class="icon"></span></button>
                            </div>
                        </div>
                        <button class="btn-save disabled" type="button" disabled>
                            <span class="icon"></span> {{{LANGUAGE.BASE.BUTTON.SAVE}}}
                        </button>
                    </div>
                </div>
                <div class="type-input-cont nbp-input-cont">
                    <p class="txt fw-500 font-size-12">{{{LANGUAGE.MANNUAL_INPUT.WORD.BP}}}</p>
                    <div class="select-box sort-type-select default-background ml-24 disabled">
                        <input type="hidden" name="" id="bloodPressureType" value="{{measurement.lastBloodPressure.bloodPressureType}}" tabindex="1002">
                        <button type="button" class="label sort-label font-size-14 default-select-color font-weight-500" id="">{{#customIf measurement.lastBloodPressure.bloodPressureType "===" 2}}ABP{{else}}NBP{{/customIf}}</button>
                        <ul class="option-list sort-type-option default-background font-size-14 default-select-color" id="contentsForSelectWardOption" style="">
                            <li class="option-item sort-type-option-item default-select-color" data-code="1">NBP</li>
                            <li class="option-item sort-type-option-item default-select-color" data-code="2">ABP</li>
                        </ul>
                    </div>
                    <p class="txt fw-500 font-size-12 ml-24">{{{LANGUAGE.MANNUAL_INPUT.WORD.SYS}}}</p>
                    <div class="manual-input ml-8 width-wide">
                        <div class="input-cont disabled">
                            <div class="display-flex input-div">
                                <input class="form-control input npb-input" type="text" step="1" min="1" max="200" maxlength="3" value="{{#customIf measurement.measurementAlarmSetting.nowValue.nbpSystolic '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}{{/customIf}}"
                                 style="width:28px;" name="systolic" autocomplete="off" tabindex="1003" />
                                <div class="div"></div>
                                <span>mmHg</span>
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button"><span class="icon"></span></button>
                            </div>
                        </div>
                    </div>
                    <p class="txt fw-500 font-size-12 ml-24">{{{LANGUAGE.MANNUAL_INPUT.WORD.DIA}}}</p>
                    <div class="manual-input ml-8 width-wide">
                        <div class="input-cont disabled">
                            <div class="display-flex input-div">
                                <input class="form-control input npb-input" type="text" step="1" min="1" max="200" maxlength="3" value="{{#customIf measurement.measurementAlarmSetting.nowValue.nbpDiastolic '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}{{/customIf}}" style="width:28px;" name="diastolic" autocomplete="off" tabindex="1004" />
                                <div class="div"></div>
                                <span>mmHg</span>
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button"><span class="icon"></span></button>
                            </div>
                        </div>
                    </div>
                    <p class="txt fw-500 font-size-12 ml-24">{{{LANGUAGE.MANNUAL_INPUT.WORD.MAP}}}</p>
                    <div class="manual-input ml-8 width-wide">
                        <div class="input-cont disabled">
                            <div class="display-flex input-div">
                                <input class="form-control input npb-input" type="text" step="1" min="1" max="200" maxlength="3" value="{{#customIf measurement.measurementAlarmSetting.nowValue.nbpPulse '===' '-'}}{{else}}{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}{{/customIf}}" style="width:28px;" name="pulse" autocomplete="off" tabindex="1005" />
                                <div class="div"></div>
                                <span>mmHg</span>
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button"><span class="icon"></span></button>
                            </div>
                        </div>
                    </div>
                    <div class="btn-cont">
                        <button class="btn-save disabled" type="button" disabled>
                            <span class="icon"></span> {{{LANGUAGE.BASE.BUTTON.SAVE}}}
                        </button>
                    </div>
                </div>
                <button class="btn btn-manual-lookup fw-500 font-size-14">
                    <img src="/assets/images/theme/thync/icon/report.svg" alt="입력 아이콘" />
                    {{{LANGUAGE.MANNUAL_INPUT.BUTTON.MANNUAL}}}
                </button>
            </div>
        </div>
`;
