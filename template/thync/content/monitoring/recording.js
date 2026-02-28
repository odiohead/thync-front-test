"use strict";

export const index = `
    <style>
    .recording-list-detail .numbering {
        width: 80px; /* 우측 부정맥 조건 적용 + 부정맥 당시 정보 */
        /*width: 120px; !* 우측 부정맥 조건 적용시, 부정맥 당시 정보 표시 없이*!*/
    }
    .recording-list-detail .alarm-caption-cont {
        /*width: 275px;*/ /* 우측 부정맥 조건 적용 + 부정맥 당시 정보 */
        /*width: 806px; !* 우측 부정맥 조건 적용시, 부정맥 당시 정보 표시 없이*!*/
        /*width: 1185px;*/
    }
    .recording-toolBar .select-alarm-handling-cont .btn.active:before {
        background: var(--white);
    }
    .recording-list-detail .wave > div > div::-webkit-scrollbar {
        width: 3px;
        height: 8px;
    }
    .recording-list-detail .wave > div > div::-webkit-scrollbar-thumb {
        border-radius: 10px;
        background: #ccc;
    }
    .recording-list-cont {
        width: calc(100%);
        height: 100%;
    }
    
    .less-urgency-chk.checkbox-box input[type="checkbox"]:checked + i + span {
        color: var(--alarm);
    }
    
    .recording-alarm-cont .alarm-control-title {
         width: auto; 
    }
    
    .none-alarm .alarm-caption .color-box {
        background: var(--default);
    }
    .none-alarm .alarm-caption .name:before {
        content: '';
    }
    
    .recording-list-detail .wave {
        height: 240px;
    }
    .recording-list-detail .btn-expand-wave:before {
        display: block;
        content: '{{LANGUAGE.MONITORING_RECORDING.WORD.OPEN_ECG_STRIP}}';
    }
    
    {{#customIf FUNCTION_ENVIRONMENT.FALL_BED.IS_USE '===' true}}
    .fall-accident {
        display: flex; 
        align-items: center; 
        width:273px; 
        padding-left: 56px;
    }
    .fall-accident .icon-container {
        width: 32px; 
        background-color: #DD1111;
        border-radius: 4px;
    }
    .fall-accident .icon-container .icon-image {
        mask-image: url(/js/module/fall-bed/assets/images/fall-bed-warning.svg);
        -webkit-mask-image: url(/js/module/fall-bed/assets/images/fall-bed-warning.svg);
        background: var(--white);margin: 8px;
        width: 16px;
        height: 16px;
        display: block;
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
    }
    .fall-accident .title {
        color: #DD1111; 
        font-size: 14px; 
        font-weight: 500;
        padding-left: 12px;
    }   
    
    .recording-alarm-cont .fall-accident-alarm-cont {
        border-bottom: 1px solid #abc;
        border-top: 1px solid #abc;
    }
    {{/customIf}}
    </style>
    <section class="recording-monitoring-cont">
        <div class="recording-list-cont" style="width: 1472px;">
            <div class="recording-toolBar">
                <div class="select-alarm-cont">
                    <label class="checkbox-box" for="chk-alarm-all">
                        <input type="checkbox" id="chk-alarm-all">
                        <i></i>
                        <span class="ml-12">{{LANGUAGE.BASE.WORD.SELECT_ALL}}</span>
                    </label>
                    <div class="select-alarm-handling-cont display-flex">
                        <p class="txt fw-500">{{LANGUAGE.MONITORING_RECORDING.WORD.ALL_SELECTED_ALARM}}</p>
                        <div class="btn-cont">
                            <button type="button" class="btn btn-delete" style="cursor: default">{{LANGUAGE.BASE.BUTTON.DELETE2}}</button>
                            <button type="button" class="btn btn-contain-report ml-8" style="cursor: default">{{LANGUAGE.MONITORING_RECORDING.WORD.ADD_TO_REPORT}}</button>
                        </div>
                    </div>
                </div>
                <form id='searchForm'>
                <input type='hidden' name='alarmCodeList' id='alarmCodeList' value=''>
                <input type='hidden' id='searchTerm' value='all'>            
                <div class="select-period-cont radio-box"">
<!--                    <label for="radioBtn01" class="radio-btn">-->
<!--                        <input type='hidden' name='alarmCodeList' id='alarmCodeList' value=''>-->
<!--                        <input type='hidden' id='searchTerm' value='24'>-->
<!--                        <input type="radio" class="check-search-period-type" name="radio-period" value="term" checked />-->
<!--                        <div class="display-flex select-box-period ml-16">-->
<!--                            <span class="txt">{{LANGUAGE.MONITORING_RECORDING.WORD.SEARCH_PERIOD}}</span>-->
<!--                            <div class="select-box sort-type-select default-background ml-24">-->
<!--                                <button type="button" class="label font-size-14 default-select-color font-weight-500">24 Hour</button>-->
<!--                                <ul class="option-list default-background font-size-14 default-select-color">-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="24">24 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="48">48 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="72">72 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="all">{{LANGUAGE.MONITORING_RECORDING.WORD.TOTAL_PERIOD}}</li>-->
<!--                                </ul>-->
<!--                            </div>-->
<!--                        </div> -->
<!--                    </label>-->
                    <span class="txt">{{LANGUAGE.MONITORING_RECORDING.WORD.SEARCH_PERIOD}}</span>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="all" />
                            <span class="txt ml-8">{{LANGUAGE.BASE.WORD.ALL}}</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="24" checked />
                            <span class="txt ml-8">{{LANGUAGE.BASE.WORD.SELECT_PERIOD_TODAY}}</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="48" />
                            <span class="txt ml-8">{{LANGUAGE.BASE.WORD.SELECT_PERIOD_2}}</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="72" />
                            <span class="txt ml-8">{{LANGUAGE.BASE.WORD.SELECT_PERIOD_3}}</span>    
                        </div>
                    </label>
                    <label class="radio-btn chk-period ml-24">
                        <input type="radio" class="check-search-period-type" name="radio-period" value="choice" />
                        <div class="search-date-cont display-flex ml-8 disabled">
                            <span class="txt">{{LANGUAGE.BASE.WORD.SELECT_PERIOD2}}</span>
                            <div class="search-date ml-24"> 
                                <button type="button" class="calendar_btn" data-input-id="startDate" disabled="disabled">
                                    <span class="icon"></span>
                                </button>
                                <input type="text" class="searchDateInput ml-8" id="startDate" readonly="readonly" disabled='disabled' style="width:104px;">
                            </div>
                            <p class="txt">&nbsp;&nbsp;&nbsp;~</p>
                            <div class="search-date ml-12"> 
                                <button type="button" class="calendar_btn" data-input-id="endDate" disabled="disabled">
                                    <span class="icon"></span>
                                </button>
                                <input type="text" class="searchDateInput ml-8" id="endDate" readonly="readonly" disabled='disabled' style="width:104px;">
                            </div>
<!--                            <p class="txt">까지</p>-->
                        </div>
                    </label>
                    <button class="btn btn-date-inquiry" type="button">{{LANGUAGE.BASE.BUTTON.SEARCH2}}</button>
                </div>
                </form>
            </div>
            <div class="recording-list-view">
                <ul class="recording-list" style="height: 600px;">{{{loading}}}</ul>
                <ul class="pagination" id="recording-pagination" style="margin: 48px 0 0 0"></ul>
            </div>
        </div>
        <div class="recording-alarm-cont" style="position: relative">
            <div style="display: flex; flex-direction: column; align-items: flex-start; padding: 5px 22px 9px 15px; border-bottom: 1px solid #abc; font-weight: var(--font-weight-medium); color: var(--default);">
                <p class="left">{{LANGUAGE.BASE.WORD.SEARCH_PAST_RECORDINGS}}</p>
                <div id="measurement-history-select-box" class="select-box ward default-background" style="width: 100%; margin-left: 0px;">
                    <button type="button" class="label font-size-14 default-select-color font-weight-500" data-code="{{choiceMeasurement.measurementCode}}">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{choiceMeasurement.parsingEndDateTime}}</button>
                    <ul class="option-list default-background font-size-14 default-select-color" style="top: -3px; width: 160px; display: none;">
                        {{#each historyMeasurements}}
                        <li class="option-item default-background default-select-color" data-code="{{this.measurementCode}}" data-type="measurement-history">{{../LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{this.parsingEndDateTime}}</li>
                        {{/each}}
                    </ul> 
                </div>
<!--                <h4 class="alarm-control-title font-size-12">알람 선택</h4>-->
<!--                <div class="slider-cont">-->
<!--                    <label class="slider-box" for="chk-alarm-red-all">-->
<!--                        <input type="checkbox" id="chk-alarm-red-all" checked>-->
<!--                        <span class="slider"></span>-->
<!--                    </label>-->
<!--                </div>-->
            </div>
            
            <div class="cont emergency-alarm-cont">
                <div class="top-cont">
                    <p class="txt">*** {{LANGUAGE.MONITORING_RECORDING.WORD.VIEW_ALL_RED_ALARMS}}</p>
                    <div class="slider-cont">
                        <label class="slider-box" for="chk-alarm-red-all">
                            <input type="checkbox" id="chk-alarm-red-all" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="alarm-type-cont display-flex">
                    {{#customIf ACCOUNT.organizationCode '!==' "amc"}}
                    <input type="checkbox" class="search-alarm-no d-none" value="{{RECORDING_CONST.EVENT_TYPE.HARD_CORDING.NONE}}" checked>
                    {{/customIf}}
                    {{#each searchAlarmData.reds}}
                    <p class="mt-16">
                        <label class="emergency-chk checkbox-box" for="search-alarm-red{{@index}}">
                            <input type="checkbox" id="search-alarm-red{{@index}}" class="search-alarm-red" value="{{alarmCode}}" checked>
                            <i></i>
                            <span class="ml-12">{{displayName}}</span>
                        </label>
                    </p>
                    {{/each}}
                </div>
            </div>
            <div class="cont less-urgency-alarm-cont">
                <div class="top-cont">
                    <p class="txt">* {{LANGUAGE.MONITORING_RECORDING.WORD.VIEW_ALL_YELLOW_ALARMS}}</p>
                    <div class="slider-cont" style="margin-left: 12px;">
                        <label class="slider-box" for="chk-alarm-yellow-all">
                            <input type="checkbox" id="chk-alarm-yellow-all" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="alarm-type-cont display-flex">
                    {{#each searchAlarmData.yellows}}
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="search-alarm-yellow{{@index}}">
                            <input type="checkbox" id="search-alarm-yellow{{@index}}" class="search-alarm-yellow" value="{{alarmCode}}" checked>
                            <i></i>
                            <span class="ml-12">{{displayName}}</span>
                        </label>
                    </p>
                    {{/each}}
                </div>
            </div>
            {{#customIf FUNCTION_ENVIRONMENT.FALL_BED.IS_USE '===' true}}
            <div class="cont fall-accident-alarm-cont">
                <input type="checkbox" class="search-alarm-fall-accident d-none" value="{{RECORDING_CONST.EVENT_TYPE.HARD_CORDING.FALL_DETECTION}}" checked>
                <div class="top-cont">
                    <p class="txt">* {{LANGUAGE.MONITORING_RECORDING.WORD.VIEW_FALL_ACCIDENT_ALARMS}}</p>
                    <div class="slider-cont" style="margin-left: 36px;">
                        <label class="slider-box" for="chk-alarm-fall-accident">
                            <input type="checkbox" id="chk-alarm-fall-accident" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </div>
            {{/customIf}}
            {{#customIf ACCOUNT.organizationCode '===' "amc"}}
            <div class="cont fall-accident-alarm-cont" style="border-top: 0px;">
                <input type="checkbox" class="search-alarm-no d-none" value="{{RECORDING_CONST.EVENT_TYPE.HARD_CORDING.NONE}}" checked>
                <div class="top-cont">
                    <p class="txt">* 기타 알람 보기</p>
                    <div class="slider-cont" style="margin-left: 36px;">
                        <label class="slider-box" for="chk-alarm-no">
                            <input type="checkbox" id="chk-alarm-no" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </div>
            {{/customIf}}
        </div>
    </section>
`;


export const dataTable = `

                    {{#each datas}}
                        {{#customIf alarmClass '!==' 'fall-accident-alarm'}}
                        <li class="recording-list-detail {{alarmClass}}" data-id="{{bioSignalEventId}}" data-alarm-name="{{parsingForAlarmName}}" data-virtual-number="{{virtualNumber}}" data-total-count="{{../totalCount}}" data-alarm-level="{{alarmLevel}}" data-alarm-code="{{alarmCode}}" data-measurement-code="{{measurementCode}}">
                            <div class="top toggle-list">
                                <label class="checkbox-box">
                                    <input type="checkbox" class="data-checkbox" data-id="{{bioSignalEventId}}">
                                    <i></i>
                                </label>
                                <span class="numbering ml-12"><b>{{virtualNumber}}</b>/ <b>{{../totalCount}}</b></span>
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
                                        <div class="display-flex" >
                                            <span class="name">
                                            <span >
                                            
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
                                <div class="vital-value" style="width: 580px;">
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
                                <button type="button" class="btn-include-report{{#customIf ../CONST.REPORT_TYPE.CODE.NONE "!==" report}} selected{{/customIf}}{{#customIf ../APP_LOCALE '===' 'en-US'}} px-4{{/customIf}}">
                                    <span class="img {{#customIf ../APP_LOCALE '===' 'ko-KR'}}mr-8{{/customIf}}{{#customIf ../APP_LOCALE '===' 'en-US'}}mr-2{{/customIf}}"></span>
                                    {{#customIf ../CONST.REPORT_TYPE.CODE.NONE "===" report}}
                                    <span class="txt">{{../LANGUAGE.MONITORING_RECORDING.WORD.ADD_TO_REPORT}}</span>
                                    {{else}}
                                    <span class="txt include">{{../LANGUAGE.MONITORING_RECORDING.WORD.ADDED_TO_REPORT}}</span>
                                    {{/customIf}}
                                </button>
                                <button type="button" class="btn-expand-wave toggle-button"></button>
                            </div>
                            <div class="wave option-list" style="padding: 0px; margin: 0px; background-color: var(--white); position: relative;">
                                <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1472px; height: 240px;" data-volt="{{../FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.RECORDING.volt}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div> <!--우측 부정맥 조건 있을때 -->
    <!--                            <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1848px; height: 160px; "></div>-->
                            </div>
                        </li>
                        {{else}}
                        <li class="recording-list-detail {{alarmClass}}" data-id="{{bioSignalEventId}}" data-alarm-name="{{parsingForAlarmName}}" data-virtual-number="{{virtualNumber}}" data-total-count="{{../totalCount}}" data-alarm-level="{{alarmLevel}}" data-alarm-code="{{alarmCode}}" data-measurement-code="{{measurementCode}}">
                            <div class="top toggle-list">
                                <span style="width: 24px; display: block;"></span>
                                <span class="numbering ml-12"><b>{{virtualNumber}}</b>/ <b>{{../totalCount}}</b></span>
                                <span class="date" style="margin-left: 10px;">{{eventDateTime}}</span>
                                
                                <div class="fall-accident">
                                    <div class="icon-container">
                                        <span class="icon-image"></span>
                                    </div>
                                    <span class="title">Fall Accident</span>
                                </div>
                                
                                <div class="vital-value" style="width: 580px;">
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
                                <span style="width: 271px; display: block;"></span>
                            </div>
                            <div class="wave option-list" style="padding: 0px; margin: 0px; background-color: var(--white)">
                                <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1472px; height: 240px;" data-volt="{{../FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.RECORDING.volt}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div> <!--우측 부정맥 조건 있을때 -->
    <!--                            <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1848px; height: 160px; "></div>-->
                            </div>
                        </li>
                        {{/customIf}}
                    {{/each}}
                                            
`;