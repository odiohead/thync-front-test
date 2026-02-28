
export const index = `
<style>
.monitoring_patient .mmhg {
    width: 260px;
    padding: 16px;
    margin: 0 72px 0 64px;
    color: #ad0116;
    cursor: pointer;
}

.monitoring_patient .mmhg img {
    filter: {{CUSTOM_DEVICE.MONITORING_COLOR.NBP.NBP_FILTER}};
}

.nbp{
    color: {{CUSTOM_DEVICE.MONITORING_COLOR.NBP.NBP}};
}    

.resp .bell_name input[type="checkbox"]+label span {
    filter: {{CUSTOM_DEVICE.MONITORING_COLOR.ECG.RESP_FILTER}};
}
.temp .bell_name input[type="checkbox"]+ label span{
    filter: {{CUSTOM_DEVICE.MONITORING_COLOR.TEMP.TEMP_FILTER}};
}
</style>    
                                    <div class="graph">

                                        {{#if FUNCTION_ENVIRONMENT.useSpo2Graph }}
                                        <div class="sp" style="margin-top: 0px; padding-bottom: 0px;">
                                            <div class="g_type sp_graph">
                                                <div id="SPO2_chart_view_{{measurementInfo.measurementCode}}" style="width: 1056px; height: 64px; margin-bottom: 20px;"></div>
                                            </div>

                                            <div class="bell warning-spo2" style="color: #888888;">
                                                <div class="bell_name">
                                                    <p>SpO2. %</p>
                                                    <input type="checkbox" id="mute-spo2" class="device_mute" data-column="spo2AlertAlarm"{{#customIf measurementInfo.measurementAlarmSetting.spo2AlertAlarm "===" 0}} checked{{/customIf}}>
                                                    <label for="mute-spo2" class="device_mute_label">
                                                    <span></span>
                                                    </label>
                                                </div>

                                                <div class="bell_num" data-type="SPO2">
                                                    <div>
                                                        <p id="min-spo2">{{measurementInfo.measurementAlarmSetting.spo2Min}}</p>
                                                    </div>
                                                    <p id="value-spo2">{{measurementInfo.measurementAlarmSetting.nowValue.spo2Val}}</p>
                                                </div>
                                            </div>
                                        </div>
                                        {{/if}}

                                        <div class="resp" style="padding-bottom: 8px;">
                                            <div class="g_type resp_graph">
                                                <div style="width: 1056px; height: 64px;"></div>    
                                            </div>

                                            <div class="bell warning-resp" style="color: #888888;">
                                                <div class="bell_name">
                                                    <p>RESP</p>
                                                    <input type="checkbox" id="mute-resp" class="device_mute" data-column="respAlertAlarm"{{#customIf measurementInfo.measurementAlarmSetting.respAlertAlarm "===" 0}} checked{{/customIf}}>
                                                    <label for="mute-resp" class="device_mute_label">   
                                                    <span></span>
                                                    </label>
                                                </div>

                                                <div class="bell_num" data-type="RESP">
                                                    <div>
                                                        <p id="max-resp">{{measurementInfo.measurementAlarmSetting.respMax}}</p>
                                                        <p id="main-resp">{{measurementInfo.measurementAlarmSetting.respMin}}</p>
                                                    </div>
                                                    <p id="value-resp">{{measurementInfo.measurementAlarmSetting.nowValue.respVal}}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="control">
                                        <div>
                                            <div class="ews warning-ews" style="color: #888888;">
                                                <div class="bell_name">
                                                    <p>EWS</p>
                                                    <input type="checkbox" id="mute-ews" class="device_mute" data-column="ewsAlertAlarm"{{#customIf measurementInfo.measurementAlarmSetting.ewsAlertAlarm "===" 0}} checked{{/customIf}}>
                                                    <label for="mute-ews" class="device_mute_label">
                                                    <span></span>
                                                    </label>
                                                </div>
            
                                                <div class="bell_num" data-type="">
                                                    <p id="value-ews">{{measurementInfo.measurementAlarmSetting.nowValue.ewsVal}}</p>
                                                </div>
                                            </div>
                                            
                                            
                                            <div class="pvc warning-pvc" style="color: #888888; display: {{showDisplayPvc}}">
                                                <div class="bell_name">
                                                    <p>PVC</p>
                                                </div>
            
                                                <div class="bell_num" data-type="PVC">
                                                    <p id="value-pvc">{{measurementInfo.measurementAlarmSetting.nowValue.pvcVal}}</p>
                                                </div>
                                            </div>
            
                                            <div class="mmhg ">
                                                <div class="bell_name nbp">
                                                    <p>NBP.mmHg</p>
                                                </div>
            
                                                <div class="bell_num nbp" data-type="">
                                                    <p id="value-nbp">-</p>
                                                </div>
            
                                                <div class="time">
                                                    <div>
                                                        <img src="/assets/images/theme/console/img/icon/clock.svg" alt="시계 아이콘">
                                                    </div>
                                                    <p class="nbp">
                                                        <span id="value-nbp3">-</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div class="temp warning-temp" style="color: #888888;">
                                            <div class="bell_name">
                                                <p>Temp.°C</p>
                                                    <input type="checkbox" id="mute-temp" class="device_mute" data-column="tempAlertAlarm"{{#customIf measurementInfo.measurementAlarmSetting.tempAlertAlarm "===" 0}} checked{{/customIf}}>
                                                    <label for="mute-temp" class="device_mute_label">
                                                    <span></span>
                                                    </label>
                                            </div>

                                            <div class="bell_num" data-type="TEMP">
                                                <div>
                                                    <p id="max-temp">{{measurementInfo.measurementAlarmSetting.tempMax}}</p>
                                                    <p id="min-temp">{{measurementInfo.measurementAlarmSetting.tempMin}}</p>
                                                </div>
                                                <p id="tempVal_{{measurementInfo.measurementCode}}">{{measurementInfo.measurementAlarmSetting.nowValue.tempVal}}</p>
                                            </div>
                                        </div>
                                    </div>

`;

export const modalProcessForMeasurementAlarm = `
                <div class="layer_popup_container" id="{{id}}" style="width:600px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            {{#customIf type "===" "ECG"}}
                            <h2>ECG Setting menu</h2>
                            {{/customIf}}
                            {{#customIf type "===" "SPO2"}}
                            <h2>SpO2 Setting menu</h2>
                            {{/customIf}}
                            {{#customIf type "===" "RESP"}}
                            <h2>RESP Setting menu</h2>
                            {{/customIf}}
                            {{#customIf type "===" "TEMP"}}
                            <h2>Temp Setting menu</h2>
                            {{/customIf}}
                            {{#customIf type "===" "GLOBAL"}}
                            <h2>Global Setting menu</h2>
                            {{/customIf}}
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataForm" autocomplete="off">
                    <input type="hidden" name="measurementCode" value="{{measurementInfo.measurementCode}}">
                    <input type="hidden" name="type" value="{{type}}">
                    <input type="hidden" name="id" value="{{id}}">
                    <div class="layer_popup_body">
                    
                        {{#customIf type "===" "ECG"}}
                        <div class="pop_content">
                            <div class="alarm">
                                <p>Alarm</p>
        
                                <div class="container">
                                    {{#if measurementInfo.measurementAlarmSetting.hrAlertAlarm}}
                                    <input type="radio" name="hrAlertAlarm" id="ecg_off" class="alarm_off" value="0">
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="hrAlertAlarm" id="ecg_on" class="alarm_on" value="1" checked>
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{else}}
                                    <input type="radio" name="hrAlertAlarm" id="ecg_off" class="alarm_off" value="0" checked>
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="hrAlertAlarm" id="ecg_on" class="alarm_on" value="1">
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{/if}}
                                </div>
                            </div>
        
                            <div class="input_num hr">
                                <p>HR</p>
        
                                <div class="con">
                                    <div class="num_wrap">
                                    
                                        <span style="color: #000000">min</span> <input type="number" name="heartRateMin" value="{{measurementInfo.measurementAlarmSetting.heartRateMin}}" class="check">
                                        
<!--                                        <div class="num_control">-->
<!--                                            <button type="button" class="up">-->
<!--                                                <img src="/H-Connect/img/icon/black_up.svg" alt="검은색 삼각형">-->
<!--                                            </button>-->
<!--            -->
<!--                                            <button type="button" class="down">-->
<!--                                                <img src="/H-Connect/img/icon/black_down.svg" alt="검은색 삼각형">-->
<!--                                            </button>-->
<!--                                        </div>                                -->
                                    </div>
        
                                    <div class="num_wrap">
                                        <span style="color: #000000">max</span> <input type="number" name="heartRateMax" value="{{measurementInfo.measurementAlarmSetting.heartRateMax}}" class="check">
                                        
<!--                                        <div class="num_control">-->
<!--                                            <button type="button" class="up">-->
<!--                                                <img src="/H-Connect/img/icon/black_up.svg" alt="검은색 삼각형">-->
<!--                                            </button>-->
<!--            -->
<!--                                            <button type="button" class="down">-->
<!--                                                <img src="/H-Connect/img/icon/black_down.svg" alt="검은색 삼각형">-->
<!--                                            </button>-->
<!--                                        </div>                                -->
                                    </div>
                                </div>
                            </div>
        
        
                            <div class="st_set">
                                <p>ST Setting</p>
        
                                <div class="toggle_container">
                                    {{#if measurementInfo.measurementAlarmSetting.stAlertAlarm}}
                                    <input type="radio" name="stAlertAlarm" id="st_off" class="alarm_off" value="0">
                                    <label for="st_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="stAlertAlarm" id="st_on" class="alarm_on" value="1" checked>
                                    <label for="st_on" class="btn_resp_alarm">On</label>
                                    {{else}}
                                    <input type="radio" name="stAlertAlarm" id="st_off" class="alarm_off" value="0" checked>
                                    <label for="st_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="stAlertAlarm" id="st_on" class="alarm_on" value="1">
                                    <label for="st_on" class="btn_resp_alarm">On</label>
                                    {{/if}}
                                    
                                </div>
        
                                <div class="input_num">
                                    <div class="con">
                                        <div class="num_wrap">
                                            <span style="color: #000000">min</span> <input type="number" name="stMin" value="{{measurementInfo.measurementAlarmSetting.stMin}}" class="check">
                                            
<!--                                            <div class="num_control">-->
<!--                                                <button type="button" class="up">-->
<!--                                                    <img src="/H-Connect/img/icon/black_up.svg" alt="검은색 삼각형">-->
<!--                                                </button>-->
<!--                -->
<!--                                                <button type="button" class="down">-->
<!--                                                    <img src="/H-Connect/img/icon/black_down.svg" alt="검은색 삼각형">-->
<!--                                                </button>-->
<!--                                            </div>                                -->
                                        </div>
        
                                        <div class="num_wrap">
                                            <span style="color: #000000">max</span> <input type="number" name="stMax" value="{{measurementInfo.measurementAlarmSetting.stMax}}" class="check">
                                            
    <!--                                        <div class="num_control">-->
    <!--                                            <button type="button" class="up">-->
    <!--                                                <img src="/H-Connect/img/icon/black_up.svg" alt="검은색 삼각형">-->
    <!--                                            </button>-->
    <!--            -->
    <!--                                            <button type="button" class="down">-->
    <!--                                                <img src="/H-Connect/img/icon/black_down.svg" alt="검은색 삼각형">-->
    <!--                                            </button>-->
    <!--                                        </div>                                -->
                                        </div>
                                    </div>
                                </div>                        
                            </div>
                            
                            <div class="input_num">
                                <p>Scale</p>
        
                                <div class="con">
                                    <input type="radio" name="scale" id="scale" value="5" style="zoom: 0.8; width: 40px;"{{#customIf measurementInfo.measurementAlarmSetting.scale "===" 5}} checked{{/customIf}} /> <span style="width: calc(33% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >작게</span>
                                    <input type="radio" name="scale" id="scale" value="10" style="zoom: 0.8; width: 40px;"{{#customIf measurementInfo.measurementAlarmSetting.scale "===" 10}} checked{{/customIf}} /> <span style="width: calc(33% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >보통</span>
                                    <input type="radio" name="scale" id="scale" value="20" style="zoom: 0.8; width: 40px;"{{#customIf measurementInfo.measurementAlarmSetting.scale "===" 20}} checked{{/customIf}} /> <span style="width: calc(33% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >크게</span>
                                    <input type="radio" name="scale" id="scale" value="0" style="zoom: 0.8; width: 40px;"{{#customIf measurementInfo.measurementAlarmSetting.scale "===" 0}} checked{{/customIf}} /> <span style="width: calc(33% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >자동</span>
                                </div>
                            </div>
                        </div>
                        {{/customIf}}
                        
                        
                        {{#customIf type "===" "SPO2"}}
                        <div class="pop_content">
                            <div class="alarm">
                                <p>Alarm</p>
        
                                <div class="container">
                                    {{#if measurementInfo.measurementAlarmSetting.spo2AlertAlarm}}
                                    <input type="radio" name="spo2AlertAlarm" id="ecg_off" class="alarm_off" value="0">
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="spo2AlertAlarm" id="ecg_on" class="alarm_on" value="1" checked>
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{else}}
                                    <input type="radio" name="spo2AlertAlarm" id="ecg_off" class="alarm_off" value="0" checked>
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="spo2AlertAlarm" id="ecg_on" class="alarm_on" value="1">
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{/if}}
                                </div>
                            </div>
        
                            <div class="input_num hr">
                                <p>SpO2</p>
        
                                <div class="con">
                                    <div class="num_wrap">
                                        <span style="color: #000000">min</span> <input type="number" name="spo2Min" value="{{measurementInfo.measurementAlarmSetting.spo2Min}}" class="check">
                                    </div>
<!--                                    <div class="num_wrap">-->
<!--                                        <span style="color: #000000">max</span> <input type="number" name="spo2Max" value="{{measurementInfo.measurementAlarmSetting.spo2Max}}" class="check">-->
<!--                                    </div>-->
                                </div>
                            </div>
        
                            <!-- 20220331: 일단 사용 안하는 것으로 결정 -->
<!--                            <div class="input_num hr">-->
<!--                                <p>Pulse. HR</p>-->
<!--        -->
<!--                                <div class="con">-->
<!--                                    <div class="num_wrap">-->
<!--                                        <span style="color: #000000">min</span> <input type="number" name="spo2HrMin" value="{{measurementInfo.measurementAlarmSetting.spo2HrMin}}" class="check">-->
<!--                                    </div>-->
<!--                                    <div class="num_wrap">-->
<!--                                        <span style="color: #000000">max</span> <input type="number" name="spo2HrMax" value="{{measurementInfo.measurementAlarmSetting.spo2HrMax}}" class="check">-->
<!--                                    </div>-->
<!--                                </div>-->
<!--                            </div>-->
            
                                
                        </div>
                        {{/customIf}}    
                        
                        {{#customIf type "===" "RESP"}}
                        <div class="pop_content">
                            <div class="alarm">
                                <p>Alarm</p>
        
                                <div class="container">
                                    {{#if measurementInfo.measurementAlarmSetting.respAlertAlarm}}
                                    <input type="radio" name="respAlertAlarm" id="ecg_off" class="alarm_off" value="0">
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="respAlertAlarm" id="ecg_on" class="alarm_on" value="1" checked>
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{else}}
                                    <input type="radio" name="respAlertAlarm" id="ecg_off" class="alarm_off" value="0" checked>
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="respAlertAlarm" id="ecg_on" class="alarm_on" value="1">
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{/if}}
                                </div>
                            </div>
        
                            <div class="input_num hr">
                                <p>RESP</p>
        
                                <div class="con">
                                    <div class="num_wrap">
                                        <span style="color: #000000">min</span> <input type="number" name="respMin" value="{{measurementInfo.measurementAlarmSetting.respMin}}" class="check">
                                    </div>
                                    <div class="num_wrap">
                                        <span style="color: #000000">max</span> <input type="number" name="respMax" value="{{measurementInfo.measurementAlarmSetting.respMax}}" class="check">
                                    </div>
                                </div>
                            </div>           
                        </div>
                        {{/customIf}}    
                        
                        {{#customIf type "===" "TEMP"}}
                        <div class="pop_content">
                            <div class="alarm">
                                <p>Alarm</p>
        
                                <div class="container">
                                    {{#if measurementInfo.measurementAlarmSetting.tempAlertAlarm}}
                                    <input type="radio" name="tempAlertAlarm" id="ecg_off" class="alarm_off" value="0">
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="tempAlertAlarm" id="ecg_on" class="alarm_on" value="1" checked>
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{else}}
                                    <input type="radio" name="tempAlertAlarm" id="ecg_off" class="alarm_off" value="0" checked>
                                    <label for="ecg_off" class="btn_resp_alarm">Off</label>
                                    <input type="radio" name="tempAlertAlarm" id="ecg_on" class="alarm_on" value="1">
                                    <label for="ecg_on" class="btn_resp_alarm">On</label>
                                    {{/if}}
                                </div>
                            </div>
        
                            <div class="input_num hr">
                                <p>Temp</p>
        
                                <div class="con">
                                    <div class="num_wrap">
                                        <span style="color: #000000">min</span> <input type="number" name="tempMin" value="{{measurementInfo.measurementAlarmSetting.tempMin}}" class="check">
                                    </div>
                                    <div class="num_wrap">
                                        <span style="color: #000000">max</span> <input type="number" name="tempMax" value="{{measurementInfo.measurementAlarmSetting.tempMax}}" class="check">
                                    </div>
                                </div>
                            </div>      
                        </div>
                        {{/customIf}}       
                        
                        
                        {{#customIf type "===" "GLOBAL"}}
                        <div class="pop_content">
                            <div class="apnea">
                                <p>Interval Trend Setting</p>
        
        
                                <div class="con">
                                    <div>                                        
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 15}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond1" class="radio_custom" value="15" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond1" class="radio_custom" value="15">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond1"></label>
                                            <label for="bioSignalsTrendSecond1">15s</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 60}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond2" class="radio_custom" value="60" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond2" class="radio_custom" value="60">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond2"></label>
                                            <label for="bioSignalsTrendSecond2">1m</label>
                                        </div>                                
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 180}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond3" class="radio_custom" value="180" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond3" class="radio_custom" value="180">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond3"></label>
                                            <label for="bioSignalsTrendSecond3">3m</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 600}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond4" class="radio_custom" value="600" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond4" class="radio_custom" value="600">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond4"></label>
                                            <label for="bioSignalsTrendSecond4">10m</label>
                                        </div>
                                    </div>
        
                                    <div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 900}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond5" class="radio_custom" value="900" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond5" class="radio_custom" value="900">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond5"></label>
                                            <label for="bioSignalsTrendSecond5">15m</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 1800}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond6" class="radio_custom" value="1800" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond6" class="radio_custom" value="1800">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond6"></label>
                                            <label for="bioSignalsTrendSecond6">30m</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 3600}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond7" class="radio_custom" value="3600" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond7" class="radio_custom" value="3600">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond7"></label>
                                            <label for="bioSignalsTrendSecond7">60m</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 5400}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond8" class="radio_custom" value="5400" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond8" class="radio_custom" value="5400">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond8"></label>
                                            <label for="bioSignalsTrendSecond8">90m</label>
                                        </div>
                                        <div class="input_wrap">
                                            {{#customIf measurementInfo.global.bioSignalsTrendSecond "===" 7200}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond9" class="radio_custom" value="7200" checked>
                                            {{else}}
                                            <input type="radio" name="bioSignalsTrendSecond" id="bioSignalsTrendSecond9" class="radio_custom" value="7200">
                                            {{/customIf}}
                                            <label for="bioSignalsTrendSecond9"></label>
                                            <label for="bioSignalsTrendSecond9">120m</label>
                                        </div>
                                    </div>
                                </div>
                            </div>            
                        </div>
                        {{/customIf}}                                
                                            
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="button" class="btn_check">{{processTitle}}</button>
                    </div>                      
                    </form>
                    
                </div>
`;