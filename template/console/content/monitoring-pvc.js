
export const index = `
    <style>
    .patient_vital .all_patient .patient_monitor.active.yellow {
        background: #FFBA00;
    }
    .patient_vital .all_patient .patient_monitor.active.yellow.blue {
        background: #0062FF;
    }     
    .patient_vital .all_patient .patient_monitor.active .vital_moniter .sub_active{
        background-color: #fff;
        color: #f00;
        border-radius: 4px;
    }
    .patient_vital .all_patient .patient_monitor.active .vital_moniter .sub_active_blue{
        background-color: #a5e5ea;
        color: #f00;
        border-radius: 4px;
    }
    .patient_vital .all_patient .patient_monitor .patient_info {
        color: #fff;
        font-size: 12px;
        line-height: 17px;
        display: flex;
    }
    .nbp {
        /*color: #ad0116;*/
        color: {{CUSTOM_DEVICE.MONITORING_COLOR.NBP.NBP}};
    }
    </style>
    <form id="searchForm">
        <input type="hidden" name="wardCode">
        <input type="hidden" name="sickRoomCode">
        <input type="hidden" name="search">
    </form>
    <section class="all_patient" data-content-name="{{dataContentName}}"></section>

`;
export const dataTable = `

    {{#each measurementInfoSimpleList}}
        {{#if measurementCode }}
        <div class="patient_monitor" id="div{{measurementCode}}">
            <div class="patient_info buttonForMeasurementEnd" data-unique-id="{{measurementCode}}" data-api-route="{{apiRoute}}" data-name="{{name}}" data-patient-code="{{patientCode}}" data-ward="{{ward}}" data-sick-room="{{sickRoom}}" data-sick-bed="{{sickBed}}" data-measurement-status="{{measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{useDeviceList}}" onclick="etc.move('/monitoring/view?measurementCode={{measurementCode}}');">
                <p style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 180px; max-width: 180px; font-size: 11px;">
                    <span>{{name}}</span>.<span>{{patientCode}}<span>({{sickRoom}}/{{sickBed}})</span></span>
<!--                    <span>{{patientCode}} <span>({{ward}}/ {{sickRoom}}/ {{sickBed}} )</span></span>-->
                    
                </p>
                <p style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 45px; max-width: 45px;  font-size: 11px;">
                    <span class="ews" style="color: #888888;">&nbsp;&nbsp;EWS: <span id="value-ews">-</span></span><!--&nbsp;&nbsp;<span style="color: #00FF22">PVC: </span><span id="PVC_value_{{measurementCode}}" style="color: #00FF22">-</span>-->
                </p>
            </div>
    
            <div class="vital_moniter" onclick="etc.move('/monitoring/view?measurementCode={{measurementCode}}');">   
                <div class="nbp warning-nbp">
                    <h3>NBP</h3>
<!--                    <p id="NBP_value_{{measurementCode}}" style="font-size: 20px; margin-top: -3px;">120<p style="font-size: 20px; margin-top: -8px;">/80</p></p>-->
                        <p id="value-nbp"></p>
                </div>
                <div class="pvc warning-pvc" style="color: #888888; display: {{showDisplayPvc}}">
                    <h3>PVC</h3>
                    <p id="value-pvc">{{measurementAlarmSetting.nowValue.pvcVal}}</p>
                </div>
                <div class="hr ecg warning-hr" style="color: #888888;">
                    <h3>HR</h3>
                    <p id="value-hr">{{measurementAlarmSetting.nowValue.hrVal}}</p>
                </div>
                
              
                <div class="resp warning-resp" style="color: #888888;">
                    <h3>RESP</h3>
                    <p id="value-resp">{{measurementAlarmSetting.nowValue.respVal}}</p>
                </div>
                <div class="temp warning-temp" style="color: #888888;">
                    <h3>TEMP</h3>
                    <p id="value-temp">{{measurementAlarmSetting.nowValue.tempVal}}</p>
                </div>
                <div class="sp warning-spo2" style="color: #888888;">
                    <h3>SPO2</h3>
                    <p id="value-spo2">{{measurementAlarmSetting.nowValue.spo2Val}}</p>
                </div>
            </div>
        </div>
        {{else}}
        <div class="patient_monitor measurementNoData" id="div_{{baseBedInfo.wardCode}}_{{baseBedInfo.sickRoomCode}}_{{baseBedInfo.sickBedCode}}" data-ward-code="{{baseBedInfo.wardCode}}" data-ward="{{baseBedInfo.ward}}" data-sick-room-code="{{baseBedInfo.sickRoomCode}}" data-sick-room="{{baseBedInfo.sickRoom}}" data-sick-bed-code="{{baseBedInfo.sickBedCode}}" data-sick-bed="{{baseBedInfo.sickBed}}">
            <div class="empty_bed" style="position: relative">
<!--                <p>{{baseBedInfo.ward}}/ {{baseBedInfo.sickRoom}}/ {{baseBedInfo.sickBed}}</p>-->
                <p style=" color: #ffffff">{{baseBedInfo.sickRoom}}/ {{baseBedInfo.sickBed}}</p>
    
                <div class="btn_default" style="position: absolute">
                    <img src="/assets/images/theme/{{../THEME}}/img/icon/btn_add.png" alt="플러스 이미지" style="width: 50px; height: 50px; margin-top: 18px;">
                </div>
    
                <div class="btn_hover" style="position: absolute; top: 0px;">
                    <img src="/assets/images/theme/{{../THEME}}/img/icon/btn_add_hover.png" alt="플러스 이미지" style="width: 50px; height: 50px; margin-top: 18px;">
                </div>
            </div>
        </div>
        {{/if}}        
    {{/each}}
        
`;


export const modalProcessForMeasurement = `
                <div class="layer_popup_container" id="{{id}}" style="width:550px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>측정 등록</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataForm" autocomplete="off">
                    <input type="hidden" name="wardCode" value="{{wardCode}}">
                    <input type="hidden" name="sickRoomCode" value="{{sickRoomCode}}">
                    <input type="hidden" name="sickBedCode" value="{{sickBedCode}}">
                    <input type="hidden" name="modalId" value="{{id}}">
                    <div class="layer_popup_body">
                        <section class="section right modifi_hospital" style="width: 100%">
            
                            <div class="container" style="height: 360px;">
                                <div class="cont" style="display: block;">
                                    <div class="hospital_patient">
                                        {{#if FUNCTION_ENVIRONMENT.useHis }}
                                        <div id="contentsByPatientSearchContainer">환자 검색 모듈 로딩 중...</div>
                                        <div class="patient_info" style="position: relative">
                                            <input type="text" class='form-control check' name="name" id="name" placeholder="환자명" style="width: 340px;" readonly>
                                            <div class="invalid-feedback" style="margin-top: 35px; font-size: 10px; width: 100px;"></div>
                                            <input type="text" class='form-control check' name="genderForParsing" id="genderForParsing" placeholder="성별" style="width: 120px; margin-left: 16px;" readonly>
                                            <input type="hidden" name="gender" id="gender" placeholder="성별" style="width: 100px; margin-left: 16px;" readonly>
                                            <div class="invalid-feedback" style="margin-top: 35px; margin-left: 353px; font-size: 10px; width: 100px;"></div>
                                        </div>
                                        <div class="patient_info" style="position: relative">
                                            <input type="hidden" class='form-control' name="birthday" id="birthday" placeholder="생년월일" style="width: 160px;" readonly>
                                            <input type="text" name="age" id="age" placeholder="환자나이" style="width: 160px; height: 36px; font-size: 12px;">
                                            <div class="invalid-feedback" style="margin-top: 35px; font-size: 10px; width: 100px;"></div>
                                            <input type="text" class='form-control check' name="patientCode" id="patientCode" placeholder="환자코드" style="width: 300px; margin-left: 16px;" readonly>
                                            <div class="invalid-feedback" style="margin-top: 35px; margin-left: 176px; font-size: 10px; width: 100px;"></div>
                                        </div>
                                        {{else}}
                                        <div class="patient_info" style="position: relative">
                                            <input type="text" class='form-control check' name="name" id="name" placeholder="환자명" style="width: 380px; height: 36px;font-size: 12px;">
                                            <div class="invalid-feedback" style="margin-top: 35px; font-size: 10px;"></div>
                                            <div class="selectBox2 select_gender_for_data_form" style="width: 80px; height: 36px; margin-left: 16px;">
                                                <input type="hidden" name="gender" id="gender" value="">
                                                <button type="button" class="label ward_label" id="buttonForDataFormSelectGender" style="font-size: 12px;">성별</button>
                                                <ul class="optionList sex_option2" id="contentsForDataFormSelectGenderOption" style="top: 34px; font-size: 12px; display: none">
                                                    <li class="optionItem" data-gender="{{CONST.GENDER.CODE.FEMALE}}" style="font-size: 12px;">여자</li>
                                                    <li class="optionItem" data-gender="{{CONST.GENDER.CODE.MALE}}" style="font-size: 12px;">남자</li>
                                                </ul>
                                            </div>
                                        </div>
                      
                                        <div class="patient_info" style="position: relative">
                                            <input type="text" name="age" id="age" placeholder="환자나이" style="width: 160px; height: 36px; margin-right: 16px; font-size: 12px;">
                                            <input type="text" class='form-control check' name="patientCode" id="patientCode" placeholder="MRN code" style="height: 36px;  font-size: 12px;">
                                            <div class="invalid-feedback" style="margin-left: 170px; margin-top: 36px; font-size: 10px;"></div>
                                        </div>
                                        {{/if}}
                    
                                        <div class="patient_room">                            
                                            <div style="width: 160px; height: 25px; font-size: 12px;">{{ward}} 병동</div>
                                                          
                                            <div style="width: 160px; height: 25px; margin: 0 16px 0 16px; font-size: 12px;">{{sickRoom}} 병실</div>
                                                          
                                            <div style="width: 120px; height: 25px; margin: 0; font-size: 12px;">{{sickBed}} 병상</div>
                                        </div>
                                    </div>
                                </div>
                    
                                <div class="device_room" style="padding: 0px;">
                                    <div style="position: relative; font-size: 12px; padding: 0px 0 10px 0px;">
                                        <input type="hidden" name="deviceECGMacAddress" id="deviceECGMacAddress" class='form-control' />
                                        <input type="hidden" name="deviceECGDeviceCode" id="deviceECGDeviceCode" />
                                        <input type="hidden" class='form-control' name="deviceECGSerialNumber" id="deviceECGSerialNumber" />
                                        <p style="width: 80px; margin: 10px 0 0 0px;">심전도패치</p>
                                        <p style="width: 430px; margin: 10px 0 0 0px;" id="contentsFordDeviceECGSerialNumber"></p>
                    
                                        <div class="btn_list" data-device-type="{{DEVICE_TYPE.ECG}}" data-serial-number-column="deviceECGSerialNumber" data-device-code-column="deviceECGDeviceCode" data-mac-address-column="deviceECGMacAddress" data-view-column="contentsFordDeviceECGSerialNumber" data-init-column="buttonForDeviceInit">
                                            <button type="button" class="btn_modify buttonForDeviceFind" style="margin: 0 0 2px 0;">조회</button>
                                            <button type="button" class="btn_delete buttonForDeviceInit" style="margin: 0 0 2px 8px; display: none">삭제</button>
                                        </div>
                                        <div class="invalid-feedback" style="margin-left: 0px; margin-top: 25px;"></div>
                                    </div>
                                </div>
                    
                                <div class="device_room" style="padding: 0px;">
                                    <div style="position: relative; font-size: 12px; padding: 0px 0 10px 0px;">
                                        <input type="hidden" name="deviceTEMPSerialNumber" id="deviceTEMPSerialNumber" class='form-control' />
                                        <input type="hidden" name="deviceTEMPDeviceCode" id="deviceTEMPDeviceCode" />
                                        <input type="hidden" name="deviceTEMPMacAddress" id="deviceTEMPMacAddress" class='form-control' />
                                        <p style="width: 80px; margin: 10px 0 0 0px;">체온패치</p>
                                        <p style="width: 430px; margin: 10px 0 0 0px;" id="contentsFordDeviceTEMPERATURESerialNumber"></p>
                    
                                        <div class="btn_list" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" data-serial-number-column="deviceTEMPSerialNumber" data-device-code-column="deviceTEMPDeviceCode" data-mac-address-column="deviceTEMPMacAddress" data-view-column="contentsFordDeviceTEMPERATURESerialNumber" data-init-column="buttonForDeviceInit">
                                            <button type="button" class="btn_modify buttonForDeviceFind" style="margin: 0 0 2px 0;">조회</button>
                                            <button type="button" class="btn_delete buttonForDeviceInit" style="margin: 0 0 2px 8px; display: none">삭제</button>
                                        </div>
                                    </div>
                                </div>
                    
                                <div class="device_room" style="padding: 0px;">
                                    <div style="position: relative; font-size: 12px; padding: 0px 0 10px 0px;">
                                        <input type="hidden" name="deviceSPO2SerialNumber" id="deviceSPO2SerialNumber" class='form-control' />
                                        <input type="hidden" name="deviceSPO2DeviceCode" id="deviceSPO2DeviceCode" />
                                        <input type="hidden" name="deviceSPO2MacAddress" id="deviceSPO2MacAddress" class='form-control' />
                                        <p style="width: 80px; margin: 10px 0 0 0px;">산소포화도</p>
                                        <p style="width: 430px; margin: 10px 0 0 0px;" id="contentsFordDeviceSPO2SerialNumber"></p>
                                         <div class="btn_list" data-device-type="{{DEVICE_TYPE.SPO2}}" data-serial-number-column="deviceSPO2SerialNumber" data-device-code-column="deviceSPO2DeviceCode" data-mac-address-column="deviceSPO2MacAddress" data-view-column="contentsFordDeviceSPO2SerialNumber" data-init-column="buttonForDeviceInit">
                                            <button type="button" class="btn_modify buttonForDeviceFind" style="margin: 0px;">조회</button>
                                            <button type="button" class="btn_delete buttonForDeviceInit" id="buttonForSPO2DeviceInit" style="margin-left: 8px; display: none">삭제</button>
                                        </div>
                                    </div>
                                </div>
                    
<!--                                <div class="device_room"style="padding: 0px;">-->
<!--                                    <div style="position: relative; font-size: 12px; padding: 0px 0 10px 0px;">-->
<!--                                        <input type="hidden" name="deviceTAGSerialNumber" id="deviceTAGSerialNumber" class='form-control' />-->
<!--                                        <input type="hidden" name="deviceTAGDeviceCode" id="deviceTAGDeviceCode" />-->
<!--                                        <input type="hidden" name="deviceTAGMacAddress" id="deviceTAGMacAddress" class='form-control' />-->
<!--                                        <p style="width: 80px; margin: 10px 0 0 0px;">기타기기</p>-->
<!--                                        <p style="width: 430px; margin: 10px 0 0 0px;" id="contentsFordDeviceTAGSerialNumber"></p>-->
<!--                                        <div class="btn_list" data-device-type="{{DEVICE_TYPE.TAG}}" data-serial-number-column="deviceTAGSerialNumber" data-device-code-column="deviceTAGDeviceCode" data-mac-address-column="deviceTAGMacAddress" data-view-column="contentsFordDeviceTAGSerialNumber" data-init-column="buttonForDeviceInit">-->
<!--                                            <button type="button" class="btn_modify buttonForDeviceFind" style="margin: 0 0 2px 0;">조회</button>-->
<!--                                            <button type="button" class="btn_delete buttonForDeviceInit" style="margin: 0 0 2px 8px; display: none">삭제</button>-->
<!--                                        </div>-->
<!--                                    </div>-->
<!--                                </div>-->
                            </div>
                        </section>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="submit" class="btn_check">{{processTitle}}</button>
                    </div>                      
                    </form>
                    
                </div>
`;



export const view = `
<style>
.ySubGridLine {
    stroke-dasharray: 2, 2;
}
.ecg.leadOff {
    background-color: blue;
}
.ecg-chart-parent .active .ecg_graph{
    background: #f00;
    border-radius: 8px;
}

.patient_monitor.active.yellow {
    background: #FFBA00;
}
.patient_monitor.active.yellow.blue {
    background: #0062FF;
}  
.patient_monitor.active .container .sub_active{
    background-color: #FFBA00;
    color: #fff;
    border-radius: 4px;
}
.patient_monitor.active .container .sub_active_blue{
    background-color: #0062FF;
    color: #fff;
    border-radius: 4px;
}
.patient_monitor.active .container .sub_active .bell_name input[type="checkbox"]+ label span{
    background: url('/assets/images/theme/console/icon/btn_alarmOn.svg') no-repeat;
    filter:none;
}
.patient_monitor.active .container .sub_active .bell_name input[type="checkbox"]:checked + label span{
    background: url('/assets/images/theme/console/icon/btn_mute_off.png') no-repeat;
    filter:none;
}
.patient_monitor.active .container .sub_active_blue .bell_name input[type="checkbox"]+ label span{
    background: url('/assets/images/theme/console/icon/btn_alarmOn.svg') no-repeat;
    filter:none;
}
.patient_monitor.active .container .sub_active_blue .bell_name input[type="checkbox"]:checked + label span{
    background: url('/assets/images/theme/console/icon/btn_mute_off.png') no-repeat;
    filter:none;
}
</style>    
                <!-- 왼쪽 -->
                <section class="section management patient">
                    <div class="btn_list">
                    
                        <button type="button" class="emergencyProcess btn_alarm" data-process="" style="display: none">
                            경보해제
                        </button>

<!--                        &lt;!&ndash; 경보해제시 빨간 버튼 &ndash;&gt;-->
<!--                        <button type="button" class="btn_alarm_red">-->
<!--                            경보해제-->
<!--                        </button>-->

<!--                        &lt;!&ndash; 경보해제 버튼 누르면 나오는 버튼 &ndash;&gt;-->
<!--                        <div class="emergency_list">-->
<!--                            <button type="button" class="response">-->
<!--                                대응중-->
<!--                            </button>-->
<!--                -->
<!--                            <button type="button" class="circum">-->
<!--                                상황해제<br>-->
<!--                                <span>환자 대응을 마치고 상황을 종료합니다.</span>-->
<!--                            </button>-->
<!--                        </div>-->
                    </div>
                    

                    <div class="container" id="isMeasurementDetailLoading" data-is-loading="false">
                        <div class="title">
                            <div>
                                <h2>
                                    <span>{{measurementInfo.name}}</span>
                                    (<span>{{measurementInfo.age}}</span>.
                                    <span>{{measurementInfo.genderForParsing}}</span>)
                                </h2>
                            </div>
                            
                            <p>
                                <span>{{measurementInfo.patientCode}}</span>
                            </p>

                            <p>
                                <span>{{measurementInfo.ward}}</span>
                                <span>{{measurementInfo.sickRoom}}</span>
                                <span>{{measurementInfo.sickBed}}</span>
                            </p>
                        </div>

                        <div class="container">
                            <div class="management_list">
                                <div class="list on" onclick="etc.move('/monitoring/view?measurementCode={{measurementInfo.measurementCode}}');">
                                    <p>모니터링</p>
                                </div>
            
                                <div class="list off" onclick="etc.move('/arteriotony/index?measurementCode={{measurementInfo.measurementCode}}');" >
                                    <p>혈압 수동입력</p>
                                </div>
            
<!--                                <div class="list off doctor_send">-->
<!--                                    <p>담당의에게 메세지 보내기</p>-->
<!--            -->
<!--                                    <div>-->
<!--                                        <img src="/assets/images/theme/console/img/icon/share.png" alt="공유 아이콘">-->
<!--                                    </div>-->
<!--                                </div>-->
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 오른쪽 -->
                <section class="section vital_chart">
                    <div class="container patient_monitor" id="div{{measurementInfo.measurementCode}}">
                        <div class="title">
                            <div>
                                <p>vital monitor</p>
        
                                <p class="pati_info patient_info" data-unique-id="{{measurementInfo.measurementCode}}" data-emergency-red="{{#customIf measurementEmergency.red "===" true}}yes{{/customIf}}" data-emergency-redProcess="{{measurementEmergency.redProcess}}" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2=""  data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurementInfo.useDeviceList}}">
                                    <span>{{measurementInfo.name}}</span>
                                    (<span>{{measurementInfo.age}}</span>
                                    <span>{{measurementInfo.genderForParsing}}</span>)
                                    <span>{{measurementInfo.patientCode}}</span>
                                </p>    
                            </div>
                           
                            <div class="chart_time">
                                <p>
                                    마지막 업데이트 시간 : 
                                    <span id="contentsByStreamLastUpdateTimeView">-</span>
                                </p>
                            </div>
                        </div>

                        <div class="cont">
                            <div class="container">
                                <div class="btn_group">
                                    <!-- 탭메뉴 -->
                                    <ul class="tabs">
                                        <li class="tab-link current" data-tab="tab-1">Current Vital</li>
                                        <li class="tab-link" data-tab="tab-2">Tabular Trend</li>
                                        <li class="tab-link" data-tab="tab-3">Graphical Trend</li>
                                        <li class="tab-link" data-tab="tab-4">Alarm view</li>
                                        <li class="tab-link" data-tab="tab-5">Event</li>
                                        {{#if FUNCTION_ENVIRONMENT.useReport}}
                                        <li class="tab-link" data-tab="tab-6">Report</li>
                                        {{/if}}
                                        <li class="tab-link" data-tab="tab-7">Graphical Trend For Thync</li>
                                    </ul>

                                    <div>
                                        <button type="button" class="btn bl btn_set" data-type="GLOBAL">Setting</button>
                                        <button type="button" class="btn bl btn_re">Record</button>
                                    </div>
                                </div>
                                
                                <div class="graph ecg-chart-parent" style="padding-top: 32px;">
                                    <div class="ecg" id="contentsByMonitoringView" style="padding-bottom: 8px;">
                                        <div class="img_graph g_type ecg_graph" style="position: relative">
                                            <div id="chart-ecg" data-time-seconds="10" style="width: 1056px; height: 64px; margin-bottom: 20px;"></div>
                                            <div class="emergency_red_info" style="position: absolute; top: 68%; left: 50%; transform: translate(-50%, -50%); z-index: 99; width: 40%; height: 25%; text-align: center; opacity: 0.8; display: none">
                                                <div style="width: 100%; height: 100%;">
                                                    <p style="font-size: 11px; color: #ffffff; font-weight: bold; position: absolute;left: 50%;top: 70%;
                    transform: translate(-50%,-50%)">-</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div class="bell warning-hr" style="color: #888888;">
                                            <div class="bell_name">
                                                <p>HR. bpm</p>
                                                <input type="checkbox" id="mute-hr" class="device_mute" data-column="hrAlertAlarm"{{#customIf measurementInfo.measurementAlarmSetting.hrAlertAlarm "===" 0}} checked{{/customIf}}>
                                                <label for="mute-hr" class="device_mute_label">
                                                <span></span>
                                                </label>
                                            </div>

                                            <div class="bell_num" data-type="ECG">
                                                <div>
                                                    <p id="max-hr">{{measurementInfo.measurementAlarmSetting.heartRateMax}}</p>
                                                    <p id="min-hr">{{measurementInfo.measurementAlarmSetting.heartRateMin}}</p>
                                                </div>
                                                <p id="value-hr">{{measurementInfo.measurementAlarmSetting.nowValue.hrVal}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                    
                                <!-- current vital -->
                                <div id="tab-1" class="tab-content current" style="padding-top: 0px;"></div>

                                <!-- Tabular Trend -->
                                <div id="tab-2" class="tab-content" style="padding-top: 0px;"></div>

                                <!-- Graphical Trend -->
                                <div id="tab-3" class="tab-content" style="padding-top: 0px;"></div>

                                <!-- Alarm view -->
                                <div id="tab-4" class="tab-content" style="padding-top: 0px;"></div>

                                <!-- Event -->
                                <div id="tab-5" class="tab-content" style="padding-top: 0px;"></div>
                                
                                <!-- Report -->
                                {{#if FUNCTION_ENVIRONMENT.useReport}}
                                <div id="tab-6" class="tab-content" style="padding-top: 0px;"></div>
                                {{/if}}
                                
                                <!-- Graphical Trend For Thync -->
                                <div id="tab-7" class="tab-content" style="padding-top: 0px;"></div>
                            </div>
                            
                        </div>
                    </div>
                </section>

`;