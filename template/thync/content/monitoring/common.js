"use strict";
export const dataTableForHeader = `
        <style>
            .header-detail-patient .patient-device-status {
                margin-left: 0px;
            }
            .header-detail-patient .patient-information {
                width: 600px;
            }
            .current-vital-info {
                min-width: 534px;
            }
            .header-detail-patient .device-information {
                /*width: 755px; 우측에 알람 숫자가 있을 경우 */
                width: 700px;
            }            
            /* 심전도 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mc{
                background: url("/assets/images/theme/thync/mc-offline-unknown.svg") no-repeat;
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
                display: none;
                {{/if}}
            }
            .patient-device-info .patient-device-status .img.online-mc{
                background: url("/assets/images/theme/thync/mc-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mc{
                background: url("/assets/images/theme/thync/mc-online-low.svg") no-repeat;
            }       
            .patient-device-info .patient-device-status .img.lead-off-mc {
                background: url("/assets/images/theme/thync/mc-lead-off.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.disconnect-mc{
                background: url("/assets/images/theme/thync/mc-disconnect.svg") no-repeat;
            }     
            /* 산소포화도 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mp{
                background: url("/assets/images/theme/thync/mp-offline-unknown.svg") no-repeat;
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
                display: none;
                {{/if}}
            }
            .patient-device-info .patient-device-status .img.online-mp{
                background: url("/assets/images/theme/thync/mp-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mp{
                background: url("/assets/images/theme/thync/mp-online-low.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.lead-off-mp {
                background: url("/assets/images/theme/thync/mp-lead-off.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.disconnect-mp{
                background: url("/assets/images/theme/thync/mp-disconnect.svg") no-repeat;
            }
            /* 체온 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mt{
                background: url("/assets/images/theme/thync/mt-offline-unknown.svg") no-repeat;
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
                display: none;
                {{/if}}
            }
            .patient-device-info .patient-device-status .img.online-mt{
                background: url("/assets/images/theme/thync/mt-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mt{
                background: url("/assets/images/theme/thync/mt-online-low.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.lead-off-mt {
                background: url("/assets/images/theme/thync/mt-lead-off.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.disconnect-mt{
                background: url("/assets/images/theme/thync/mt-disconnect.svg") no-repeat;
            }
            /* 스카이 랩스 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-sl{
                background: url("/assets/images/theme/thync/sl-offline-unknown.svg") no-repeat;
                {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
                display: none;
                {{/if}}
            }
            .patient-device-info .patient-device-status .img.online-sl{
                background: url("/assets/images/theme/thync/sl-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-sl{
                background: url("/assets/images/theme/thync/sl-online-low.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.lead-off-sl {
                background: url("/assets/images/theme/thync/sl-lead-off.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.disconnect-sl{
                background: url("/assets/images/theme/thync/sl-disconnect.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img{
                width: 40px;
                height: 24px;
                margin-left: 8px;
            }
            .patient-device-info .patient-device-status .img:first-child{
                margin-left:0px;
            }
            .header-detail-patient .patient-information .div.patient-info {
                width: 170px;
            }
            .alarm-setting {
                margin-left: 0px;
            }
            
            .header-detail-patient .patient-information .btn-cont .btn.selected {
                background: var(--primary);
                color: var(--white);
            }
        </style>
        <div class="display-flex patient-information font-size-12" style="height: 100%">
            <div class="div display-flex patient-room">
                <p style="width: 52px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><span class="fw-700 font-size-16">{{measurement.sickRoom}}</span></p>
                <p>Bed <span class="fw-700 font-size-16">{{measurement.sickBed}}</span></p>
            </div>
            <div class="div display-flex patient-info">
                <!--<p><span class="fw-700 font-size-16 measurement-name">{{maskingName measurement.name '*'}}</span></p>-->
                <p><span class="fw-700 font-size-16 measurement-name">{{measurement.name}}</span></p>
                <p>(<span class=" measurement-gender">{{genderParsing measurement.gender false}}</span>,<span class=" measurement-age">{{ageParsing measurement.birthday measurement.age}}</span>)</p>
            </div>
            <div class="div patient-mrn" style="width: 130px;">
                <p class="display-flex">
                    MRN 
                    <span class="font-size-14" style="padding-left: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 1px;">{{measurement.patientCode}}</span>
                </p>
            </div>
            <div class="div display-flex btn-cont font-size-16 fw-500" style="position: relative">
                {{#if measurement.patientPaced}}<button class="btn selected" type="button" style="position: absolute;">Pacer</button>{{/if}}
                {{#if measurement.dnr}}<button class="btn ml-8 selected" type="button" style="position: absolute; left: 75px;">DNR</button>{{/if}}
            </div>
        </div>
        {{#if simple}}
        <div class="display-flex thync-measurement-info device-information" data-unique-id="{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode 'simple'}} simple>
        {{else}}
        <div class="display-flex thync-measurement-info device-information" data-unique-id="{{measurement.measurementCode}}">
        {{/if}}
            <div class="display-flex patient-device-status" style="border-bottom: 0px solid #000000; border-bottom: 0px solid #000000; width: 160px; gap: 0px;">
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
            <div class="display-flex current-vital-info ml-8 font-size-14" style="padding: 0px 14px; gap: 12px;">
                <p class="hr-status" style="width: 55px;">
                    HR : <span id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
                </p>
                <p class="resp-status" style="width:60px;">
                    Resp : <span id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
                </p>
                <p class="sp02-status" style="width: 72px;">
                    SpO2 : <span id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
                </p>
                <p class="temp-status" style="width: 78px;">
                    Temp : <span id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
                </p>
                <p class="nbp-status" style="width: 130px;">
                    NBP : <span><b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b> (<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                </p>
                <p class="pvc-status" style="width: 50px;">
                    PVC : <span id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
                </p>
            </div>
        </div>
`;

export const modalForLatestAlarm = `
<section class="device-history-modal" id="latestAlarmModal">
    <style>
    .layer_popup {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background: rgba(0, 0, 0, 0.6);
    }
    .device-history-modal {
        {{#customIf useSearchOption.term '===' false}}
        width: 1163px;
        {{else}}
        width: 1583px;
        {{/customIf}}
        height: 700px;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--white);
        border: 1px solid #BBBBBB;
        box-shadow: 6px 6px 6px rgba(0, 0, 0, 0.25);
        border-radius: 8px;
    }
    .device-history-header {
        width: 100%;
        height: 96px;
        padding: 32px 30px 32px 30px;
        color: var(--select);
        display: flex;
        justify-content: space-between;
        /*border-bottom: 1px solid #004488;*/
    }
    .device-history-view {
        height: 400px;
        overflow-y: auto;
        margin-bottom: 0px;
    }
    .device-history-section .confirm-btn {
        width: 94px;
        height: 48px;
        background: #FFFFFF;
        border: 1px solid var(--select);
        border-radius: 4px;
    }
    .recording-list-cont2 .recording-list-detail2 .top {
        display: flex;
        align-items: center;
        width: 100%;
        height: 40px;
        background: var(--white);
        /*padding: 4px 24px 4px 24px;*/
        border-bottom: 1px solid #abc;
        color: var(--select);
        font-size: var(--font-size-middle);
        font-weight: var(--font-weight-medium);
    }
    .recording-list-detail2 .numbering {
        width: 80px;
    }
    .recording-list-detail2 .alarm-caption-cont {
        width: 275px;
    }
    .recording-list-detail2 .alarm-caption {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        width: fit-content;
        margin-left: 28px;
    }
    .recording-list-cont2 .recording-list-detail2 {
        width: 100%;
        height: auto;
    }
    .recording-list-detail2 .alarm-caption .color-box {
        display: block;
        width: 24px;
        height: 24px;
        margin-right: 5px;
        border-radius: 10px;
    }
    .less-urgency-alarm .alarm-caption .color-box { background: var(--alarm); }
    .less-urgency-alarm .alarm-caption .name:before{ content:'*'; }
    .urgency-alarm .alarm-caption .color-box{ background: var(--warning); }
    .urgency-alarm .alarm-caption .name:before{ content:'**'; }
    .emergency-alarm .alarm-caption .color-box{ background: var(--danger); }
    .emergency-alarm .alarm-caption .name:before{ content:'***'; }
    .recording-list-detail2 .vital-value {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    
    .search-date-cont .calendar_btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: var(--white);
        border: 1px solid var(--select);
        border-radius: 4px;
        cursor: pointer;
    }
    .search-date-cont .calendar_btn .icon {
        display: block;
        width: 16px;
        height: 16px;
        mask-image: url(/assets/images/theme/thync/icon/calendar.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/calendar.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--select);
    }
    .search-date-cont .search-date .searchDateInput {
        padding: 6px 9px;
        border-radius: 0;
        background: #d8d8d8;
        text-align: center;
        color: var(--default);
        cursor: default;
    }
    .search-date-cont .search-date input {
        flex: auto;
        padding: 7px 8px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
    }
    .select-period-cont .btn-date-inquiry {
        display: flex;
        align-items: center;
        justify-content: center;
        width: auto;
        min-width: 50px;
        height: 32px;
        margin-left: 24px;
        background: var(--primary);
        border-radius: 4px;
        color: var(--white);
        padding:0 4px;
    }
    .column-info-parent {
        display: flex;
        align-items: center;
        width: 100%;
        height: 40px;
        background: var(--white);
        border-bottom: 2px solid #004488;
        color: var(--select);
        font-size: var(--font-size-middle);
        font-weight: var(--font-weight-medium);
    }
    .column-info-content {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    </style>
    <form id='modalForSearchForm'>
    <input type='hidden' name='alarmCodeList' id='alarmCodeList' value=''>
    {{#customIf useSearchOption.term '===' false}}
    <input type="text" id="startDate" readonly="readonly" style="display: none">
    <input type="text" id="endDate" readonly="readonly" style="display: none">
    {{/customIf}}
    </form>
    <header class="device-history-header"> 
        <div class="left-header-div display-flex">
            {{#customIf useSearchOption.term '===' false}}
            <h2 class="h2" style="font-weight: 500; font-size: 22px; line-height: 32px;">{{LANGUAGE.MONITORING_INDEX.RECENT_ALARM.TITLE}}<span style="margin-left: 12px; font-size: 15px; font-weight: 400; font-size: 15px; ">{{LANGUAGE.MONITORING_INDEX.RECENT_ALARM.VIEW_24}}</span></h2>
            {{else}}
            <h2 class="h2" style="font-weight: 500; font-size: 22px; line-height: 32px;">{{LANGUAGE.MONITORING_INDEX.ALL_ALARM.TITLE}}</h2>
            {{/customIf}}
        </div>
        <div class="select-period-cont radio-box" style="display: flex; {{#customIf useSearchOption.term '===' false}}display: none{{/customIf}}">
            <label for="chk-period" class="radio-btn chk-period">
                <div class="search-date-cont display-flex ml-16 disabled">
                    <div class="search-date ml-24"> 
                        <button type="button" class="calendar_btn calendar-button" data-input-id="startDate" style="cursor: pointer;">
                            <span class="icon"></span>
                        </button>
                        <input type="text" class="searchDateInput ml-8" id="startDate" readonly="readonly" style="width:104px;">
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_INDEX.ALL_ALARM.FROM}}</p>
                    <div class="search-date ml-12"> 
                        <button type="button" class="calendar_btn calendar-button" data-input-id="endDate" style="cursor: pointer;">
                            <span class="icon"></span>
                        </button>
                        <input type="text" class="searchDateInput ml-8" id="endDate" readonly="readonly" style="width:104px;">
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_INDEX.ALL_ALARM.TO}}</p>
                </div>
            </label>
            <button class="btn btn-date-inquiry" type="button">{{LANGUAGE.MONITORING_INDEX.BUTTON.VIEW}}</button>
        </div>
        <div style="{{#customIf useSearchOption.total '===' false}}display: none;{{else}}display: flex;{{/customIf}}">
            {{LANGUAGE.MONITORING_INDEX.ALL_ALARM.TOTAL}}: <span class="total-count" style="min-width: 55px; text-align: right;">-</span>{{LANGUAGE.MONITORING_INDEX.ALL_ALARM.ITEMS}}
        </div>
    </header>
    <div class="column-info-parent">
        {{#customIf action '===' 'index'}} 
        <span class="column-info-content" style="width: 7%; justify-content: flex-start; padding-left: 10px;">병실</span>
        <span class="column-info-content" style="width: 13%; justify-content: flex-start; padding-left: 20px;">환자명(성별/연령)</span>
        <span class="column-info-content" style="width: 8%;">환자코드</span>
        {{/customIf}}
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}11%;{{else}}14%;{{/customIf}}">발생시간</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}3%;{{else}}6%;{{/customIf}}">Lead</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}13%;{{else}}17%;{{/customIf}} justify-content: flex-start; padding-left: 20px;">구분</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">HR</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">PVC</span>    
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">SpO2</span>    
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">Resp</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">Temp</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}10%;{{else}}13%;{{/customIf}}">NBP</span>
        <span class="column-info-content" style="width: {{#customIf action '===' 'index'}}6%;{{else}}9%;{{/customIf}}">ST</span>
    </div>
    <article class="device-history-section recording-list-cont2" style="display: flex; align-items: center; justify-content: center; flex-direction: column;">
        <div class="device-history-view" style="overflow-y: hidden; width: 100%; height: 400px;">
            <ul class="recording-list" style="height: 100%;"></ul>
        </div>
        <ul class="pagination" id="recording-pagination" style="height: 20px; margin: 30px 0 30px 0"></ul>
        <button class="confirm-btn" style="margin-left: 0px;">{{LANGUAGE.MONITORING_INDEX.BUTTON.CLOSE}}</button>
    </article>
</section>
`;
export const dataTableForLatestAlarm = `

<div class="top toggle-list">                            
                    {{#each datas}}
                    <li class="recording-list-detail2 {{alarmClass}}" data-id="{{bioSignalEventId}}" data-alarm-name="{{parsingForAlarmName}}" data-virtual-number="{{virtualNumber}}" data-total-count="{{../totalCount}}" data-alarm-level="{{alarmLevel}}" data-alarm-code="{{alarmCode}}" data-measurement-code="{{measurementCode}}">
                        <div class="top toggle-list" {{#if measurement}}{{#customIf ../MEASUREMENT_CONST.STATUS.CODE.RECODING_START '!==' measurement.measurementStatus}}style="background-color: #CCCCCC"{{/customIf}}{{/if}}>                            
                            {{#if measurement}}
                            <div class="column-info-content" style="width: 7%; justify-content: flex-start; padding-left: 10px;">
                                <p style="max-width: 52%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    <span class="fw-700 font-size-16">{{measurement.sickRoom}}</span>
                                </p>
                                <p style="width: 8%" class="column-info-content">-</p>
                                <p style="max-width: 40%;">
                                    <span class="fw-700 font-size-16">{{measurement.sickBed}}</span>
                                </p>
                            </div>
                            <div class="column-info-content" style="width: 13%; justify-content: flex-start; padding-left: 20px;">
                                <p><span class="fw-700 font-size-16">{{maskingName measurement.name '*'}}</span></p>
                                <p style="width: 40px; margin-left: 3px;">(<span>{{genderParsing measurement.gender false}}</span>,<span class=" measurement-age">{{ageParsing measurement.birthday measurement.age}}</span>)</p>
                            </div>
                            <div class="column-info-content" style="width: 8%;">
                                <p style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    <span class="font-size-14">{{measurement.patientCode}}</span>
                                </p>
                            </div>
                            {{/if}}
                            <span class="column-info-content" style="width: {{#if measurement}}11%;{{else}}14%;{{/if}}">{{eventDateTime}}</span>

                            {{#if ../FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                                {{#if parsingForIsLeadView}}
                            <span class="column-info-content" style="width: {{#if measurement}}3%;{{else}}6%;{{/if}}"><span style="font-size: 7px; margin-right: 3px;">Lead</span>{{leadParsing lead}}</span>
                                {{else}}
                            <span style="width: {{#if measurement}}3%;{{else}}6%;{{/if}}">&nbsp;</span>
                                {{/if}}
                            {{/if}}
                            
                            <span class="alarm-caption-cont column-info-content" style="width: {{#if measurement}}13%;{{else}}17%;{{/if}} justify-content: flex-start; padding-left: 20px;">
                                <span class="alarm-caption" style="cursor: pointer; margin-left: 0px;">
                                    <span class="color-box"></span>
                                    <div class="display-flex" style="width: 210px;">
                                        <span class="name">
                                        <span style="width: 200px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; justify-content: left">
                                        
<!--                                        {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}-->
<!--                                            <p>{{arrhythmiaType}}</p>-->
<!--                                        {{else}}-->
<!--                                            {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA}}-->
<!--                                            <p>{{arrhythmiaType}}</p> -->
<!--                                            {{else}}                   -->
<!--                                            <p>{{parsingEventType}}</p>-->
<!--                                            {{/customIf}}                                -->
<!--                                        {{/customIf}}-->
                                        {{parsingForAlarmName}}
</span>
                                    </span></div>
                                </span>
                            </span>
                            
                            {{#customIf parsingForIsArrhythmia '===' true}}
                            <span class="vital-hr column-info-content" style="width: {{#if measurement}}6%;{{else}}9;{{/if}}"><b class="value">{{bioSignalLastSimpleData.hr}}</b></span>
                            <span class="vital-pvc column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">{{bioSignalLastSimpleData.pvcCount}}</b></span>
                            <span class="vital-sp02 column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">{{bioSignalLastSimpleData.spo2}}</b></span>
                            <span class="vital-resp column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">{{bioSignalLastSimpleData.resp}}</b></span>
                            <span class="vital-temp column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">{{bioSignalLastSimpleData.temp}}</b></span>
                            <span class="vital-nbp column-info-content" style="width: {{#if measurement}}10%;{{else}}13%;{{/if}}">
                                <span class="nbp-cont">
                                    <b class="value">{{bioSignalLastSimpleData.systolic}}</b>/ <b class="value">{{bioSignalLastSimpleData.diastolic}}</b> (<b class="value">{{bioSignalLastSimpleData.pulse}}</b>)
                                </span>
                            </span>
                            <span class="vital-temp column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">{{bioSignalLastSimpleData.temp}}</b></span>
                            {{else}}
                            <span class="vital-hr column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}">
                                {{#checkArrhythmia 'HR' this}}
                                    {{#customIf parsingForAlarmName '===' 'HR Max'}}
                                    <b class="value" style="color: red">{{value}}<span style="color: var(--select);">({{maxValue}})</span></b>
                                    {{else}}
                                    <b class="value" style="color: blue">{{value}}<span style="color: var(--select);">({{minValue}})</span></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="value">-</b>
                                {{/checkArrhythmia}}
                            </span>
                            <span class="vital-pvc column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}"><b class="value">-</b></span>
                            <span class="vital-sp02 column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}">
                                {{#checkArrhythmia 'SpO2' this}}
                                    {{#customIf parsingForAlarmName '===' 'SpO2 Max'}}
                                    <b class="value" style="color: red">{{value}}<span style="color: var(--select);">({{maxValue}})</span></b>
                                    {{else}}
                                    <b class="value" style="color: blue">{{value}}<span style="color: var(--select);">({{minValue}})</span></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="value">-</b>
                                {{/checkArrhythmia}}
                            </span>
                            <span class="vital-resp column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}">
                                {{#checkArrhythmia 'RESP' this}}
                                    {{#customIf parsingForAlarmName '===' 'RESP Max'}}
                                    <b class="value" style="color: red">{{value}}<span style="color: var(--select);">({{maxValue}})</span></b>
                                    {{else}}
                                    <b class="value" style="color: blue">{{value}}<span style="color: var(--select);">({{minValue}})</span></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="value">-</b>
                                {{/checkArrhythmia}}
                            </span>
                            <span class="vital-temp column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}">
                                {{#checkArrhythmia 'TEMP' this}}
                                    {{#customIf parsingForAlarmName '===' 'TEMP Max'}}
                                    <b class="value" style="color: red">{{value}}<span style="color: var(--select);">({{maxValue}})</span></b>
                                    {{else}}
                                    <b class="value" style="color: blue">{{value}}<span style="color: var(--select);">({{minValue}})</span></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="value">-</b>
                                {{/checkArrhythmia}}
                            </span>
                            <span class="vital-nbp column-info-content" style="width: {{#if measurement}}10%;{{else}}13%;{{/if}}">
                                <span class="nbp-cont">
                                    <b class="value">-</b>/ <b class="value">-</b> (<b class="value">-</b>)
                                </span>
                            </span>
                            <span class="vital-sp02 column-info-content" style="width: {{#if measurement}}6%;{{else}}9%;{{/if}}">
                                {{#checkArrhythmia 'ST' this}}
                                    {{#customIf parsingForAlarmName '===' 'ST Max'}}
                                    <b class="value" style="color: red">{{value}}<span style="color: var(--select);">({{maxValue}})</span></b>
                                    {{else}}
                                    <b class="value" style="color: blue">{{value}}<span style="color: var(--select);">({{minValue}})</span></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="value">-</b>
                                {{/checkArrhythmia}}
                            </span>
                            {{/customIf}}
                        </div>
                    </li>
                    {{/each}}
                                            
`;
export const dataTableForLatestAlarm_ = `
                    {{#each datas}}
                    <li class="recording-list-detail2 {{alarmClass}}" data-id="{{bioSignalEventId}}" data-alarm-name="{{parsingForAlarmName}}" data-virtual-number="{{virtualNumber}}" data-total-count="{{../totalCount}}" data-alarm-level="{{alarmLevel}}" data-alarm-code="{{alarmCode}}" data-measurement-code="{{measurementCode}}">
                        <div class="top toggle-list" {{#if measurement}}{{#customIf ../MEASUREMENT_CONST.STATUS.CODE.RECODING_START '!==' measurement.measurementStatus}}style="background-color: #CCCCCC"{{/customIf}}{{/if}}>                            
                            {{#if measurement}}
                            <div class="display-flex" style="width: 135px; padding: 0 10px 0 10px;">
                                <p style="max-width: 60px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><span class="fw-700 font-size-16">{{measurement.sickRoom}}</span></p>
                                <p style="max-width: 40px;"> - <span class="fw-700 font-size-16">{{measurement.sickBed}}</span></p>
                            </div>
                            <div class="display-flex" style="width: 170px; padding: 0 10px 0 10px;">
                                <p><span class="fw-700 font-size-16">{{maskingName measurement.name '*'}}</span></p>
                                <p style="width: 40px; margin-left: 3px;">(<span>{{genderParsing measurement.gender false}}</span>,<span class=" measurement-age">{{ageParsing measurement.birthday measurement.age}}</span>)</p>
                            </div>
                            <div class="div patient-mrn" style="width: 115px;">
                                <p class="display-flex">
                                    <span class="font-size-14" style="padding-left: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 1px;">{{measurement.patientCode}}</span>
                                </p>
                            </div>
                            {{/if}}
                            
                            <span class="date" style="margin-left: 10px;">{{eventDateTime}}</span>
                            {{#if ../FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                                {{#if parsingForIsLeadView}}
                            <span class="lead" style="margin-left: 20px;"><span style="font-size: 7px; margin-right: 3px;">Lead</span>{{leadParsing lead}}</span>
                                {{else}}
                            <span style="width:44px">&nbsp;</span>
                                {{/if}}
                            {{/if}}
                            <span class="alarm-caption-cont">
                                <span class="alarm-caption" style="cursor: pointer">
                                    <span class="color-box"></span>
                                    <div class="display-flex" style="width: 210px;">
                                        <span class="name">
                                        <span style="width: 200px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; justify-content: left">
                                        
<!--                                        {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}-->
<!--                                            <p>{{arrhythmiaType}}</p>-->
<!--                                        {{else}}-->
<!--                                            {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA}}-->
<!--                                            <p>{{arrhythmiaType}}</p> -->
<!--                                            {{else}}                   -->
<!--                                            <p>{{parsingEventType}}</p>-->
<!--                                            {{/customIf}}                                -->
<!--                                        {{/customIf}}-->
                                        {{parsingForAlarmName}}
</span>
                                    </div>
                                </span>
                            </span>
                            <div class="vital-value" style="width: {{#if measurement}}42%{{else}}58%{{/if}}">
                                {{#customIf parsingForIsArrhythmia '===' true}}
                                <span class="vital-hr">HR :<b class="ml-8 value">{{bioSignalLastSimpleData.hr}}</b></span>
                                <span class="vital-pvc" style="margin-left: 10px">PVC :<b class="ml-8 value">{{bioSignalLastSimpleData.pvcCount}}</b></span>
                                <span class="vital-resp" style="margin-left: 10px">Resp :<b class="ml-8 value">{{bioSignalLastSimpleData.resp}}</b></span>
                                <span class="vital-sp02" style="margin-left: 10px">Sp02 :<b class="ml-8 value">{{bioSignalLastSimpleData.spo2}}</b></span>
                                <span class="vital-temp" style="margin-left: 10px">Temp :<b class="ml-8 value">{{bioSignalLastSimpleData.temp}}</b></span>
                                <span class="vital-nbp">NBP :
                                    <span class="nbp-cont" style="margin-left: 10px">
                                        <b class="value">{{bioSignalLastSimpleData.systolic}}</b>/ <b class="value">{{bioSignalLastSimpleData.diastolic}}</b> (<b class="value">{{bioSignalLastSimpleData.pulse}}</b>)
                                    </span>
                                </span>
                                {{else}}
                                <span class="vital-resp">Value :<b class="ml-8 value">{{value}}</b></span>
                                <span class="vital-hr" style="margin-left: 10px">Min :<b class="ml-8 value">{{minValue}}</b></span>
                                <span class="vital-pvc" style="margin-left: 10px">Max :<b class="ml-8 value">{{maxValue}}</b></span>
                                {{/customIf}}
                            </div>
                        </div>
                    </li>
                    {{/each}}
                                            
`;

export const modalForStSegment = `
<section class="custom-layer-modal" id="stSegmentModal">
    <header class="custom-layer-modal-header">
        <h4 class="h4"><span class="icon"></span>ST segment</h4>
        <p class="current-time">{{nowDate}}</p>
    </header>
    <article class="custom-layer-modal-section">
        <div class="display-flex">
            <div class="wave-section">
                <div class="wave-cont" id="st-segment-parent1" data-time-seconds="10" data-stroke="#00FF00" data-stroke-width="2" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="transparent" data-background-image-size="0"></div>
                <div class="value-cont">
                    <div class="st-cont detail-cont">
                        <p class="title">ST(<span class="type">I</span>)</p>
                        <p class="value st-value">{{value}}</p>
                        <p class="unit">mv</p>
                    </div>
                    <div class="hr-cont detail-cont">
                        <p class="title">HR</p>
                        <p class="value hr-value">{{_heartRate}}</p>
                        <p class="unit">bpm</p>
                    </div>
                </div>
            </div>
            <div class="wave-section">
                <div class="wave-cont" id="st-segment-parent2" data-time-seconds="10" data-stroke="#00FF00" data-stroke-width="2" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="transparent" data-background-image-size="0"></div>
                <div class="value-cont">
                    <div class="st-cont detail-cont">
                        <p class="title">ST(<span class="type">II</span>)</p>
                        <p class="value st-value">{{value}}</p>
                        <p class="unit">mv</p>
                    </div>
                    <div class="hr-cont detail-cont">
                        <p class="title">HR</p>
                        <p class="value hr-value">{{_heartRate}}</p>
                        <p class="unit">bpm</p>
                    </div>
                </div>
            </div>
            <div class="wave-section">
                <div class="wave-cont" id="st-segment-parent3" data-time-seconds="10" data-stroke="#00FF00" data-stroke-width="2" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="transparent" data-background-image-size="0"></div>
                <div class="value-cont">
                    <div class="st-cont detail-cont">
                        <p class="title">ST(<span class="type">III</span>)</p>
                        <p class="value st-value">{{value}}</p>
                        <p class="unit">mv</p>
                    </div>
                    <div class="hr-cont detail-cont">
                        <p class="title">HR</p>
                        <p class="value hr-value">{{_heartRate}}</p>
                        <p class="unit">bpm</p>
                    </div>
                </div>
            </div>
        </div>
        <button class="confirm-btn">확인</button>
    </article>
</section>
`;