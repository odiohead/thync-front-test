export const header = `
    <div class="display-flex header-detail-setting" style="justify-content: space-between;">
        <div class="display-flex" style="flex:1;">
            <div class="default-system-color Bold font-size-22 header-detail-title">
                <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TITLE}}</h2>
            </div>    
            <div class="info-view" style="width: 100%; justify-content:space-between; padding-right:130px;{{#customIf APP_LOCALE '===' 'en-US'}}padding-right: 44px;{{/customIf}}">
                <nav class="alarm-setting-snb">
                    <ul class="alarm-sub-depth snb">
                         <li class="snb-list" data-info="hr">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.HR}}</li>
                            <li class="snb-list" data-info="resp" >{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.RESP}}</li>
                            <li class="snb-list" data-info="sp02">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.SPO2}}</li>
                            <li class="snb-list" data-info="temp">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.TEMP}}</li>
                            <li class="snb-list" data-info="bp">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.BP}}</li>
                            <li class="snb-list" data-info="arrhythmia">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.ARRHYTHMIA}}</li>
                            <li class="snb-list" data-info="st">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT_METHOD.ST}}</li>
                    </ul>
                </nav>
                <div class="display-flex">
                    <input type="hidden" name="checkAlarmTimeAlarm" id="checkAlarmTimeAlarm" value="">
                    <input type="hidden" name="checkApplyMonitoring" id="checkApplyMonitoring" value="">
                    <!--<label class="checkbox-box" for="alarmTimeAlarm" style="margin-left: 107px;">
                        <input type="checkbox" id="alarmTimeAlarm" name="alarmTimeAlarm" class="alarmTimeAlarm inputCheckbox">
                        <i></i>
                        <span class="ml-12 " style="font-size: 12px;">경보해제 사용</span>
                    </label>-->
                    <div class="time-setting-cont">
                        <p class="txt fw-500 font-size-12 mr-12">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.RELEASE_TIME}}</p>
                        <div class="manual-input width-wide">
                            <div class="input-cont disabled">
                                <div class="display-flex input-div">
                                    <input type="hidden" name="checkAlarmTimeValue" id="checkAlarmTimeValue" value="">
                                    <input class="form-control input" id="alarmTimeValue" type="number" step="1" min="1" value="1" maxlength="5" disabled>
                                    <div class="div"></div>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button" disabled="disabled"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button" disabled="disabled"><span class="icon"></span></button>
                                </div>
                            </div>
                            <span class="font-size-12 ml-4" style="color: var(--default);">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.MIN}}</span>
                        </div>
                    </div>
                    <label class="checkbox-box ml-24" for="applyMonitoring">
                        <input type="checkbox" id="applyMonitoring" name="applyMonitoring" class="applyMonitoring inputCheckbox">
                        <i></i>
                        <span class="ml-12" style="font-size:12px; width:max-content;">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.RELEASE_MONITORING}}</span>
                    </label>
                </div>
            </div>      
        </div>
        <div class="btn-list" style="width:auto">
            <button class="complete-btn alarm-complete-btn">
                <span class="icon"></span>{{LANGUAGE.ADMIN_ALARM_SETTING.BUTTON.COMPLETE}}
            </button>  
            <button class="add-cancel-btn alarm-cancel">
                <img class="img" src="/assets/images/theme/thync/icon/close-red.png" alt="x"> 
                <span class="span">{{LANGUAGE.ADMIN_ALARM_SETTING.BUTTON.CANCEL}}</span>
            </button>      
        </div>  
    </div>
`;

export const index = `
    <section class="alarm-setting-cont">
        <form id="dataForm" style="width:100%; height:100%;">
            <div class="setting-container">
                <div class="top-cont">
                    <p class="setting-title font-size-16"></p>
                    <div class="select-box default-background" id="wardSelectBoxButton">
                        <input type="hidden" class="check selectWard" id="checkSelectWard" name="selectWard" value="none">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT}}</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color" id="wardSelectBoxUl">
                            <li class="option-item default-background default-select-color" data-type="ward" id="noneSelectedWard" data-ward-code="none">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.SORT}}</li>
                        </ul>
                    </div>
                </div>
                <div id="setting-cont"></div>
            </div>
        </form>
    </section>
`;

export const hr = `
    <div class="setting-cont hr-setting" data-content="hr">
        <input type="hidden" name="check-hrAlertAlarm" id="check-hrAlertAlarm" class="hiddenInput" data-name="check-hrAlertAlarm" value="">
        <input type="hidden" name="check-heartRateMax" id="check-heartRateMax" class="hiddenInput" data-name="check-heartRateMax" value="">
        <input type="hidden" name="check-heartRateMin" id="check-heartRateMin" class="hiddenInput" data-name="check-heartRateMin" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.HR}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="hrAlertAlarm" name="hrAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="heartRateMin" class="heartRateMin input-txt ml-12 text-end" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="heartRateMax" class="heartRateMax input-txt ml-16 text-end" style="width:48px;" value="" />
                        <p class="txt ml-8">/min</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const resp = `
    <div class="setting-cont resp-setting" data-content="resp">
        <input type="hidden" name="check-respAlertAlarm" id="check-respAlertAlarm" class="hiddenInput" data-name="check-respAlertAlarm" value="">
        <input type="hidden" name="check-respMax" id="check-respMax" class="hiddenInput" data-name="check-respMax" value="">
        <input type="hidden" name="check-respMin" id="check-respMin" class="hiddenInput" data-name="check-respMin" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.RESP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="respAlertAlarm" name="respAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="respMin" class="respMin input-txt ml-12 text-end" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="respMax" class="respMax input-txt ml-16 text-end" style="width:48px;" value="" />
                        <p class="txt ml-8">/min</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const sp02 = `
    <div class="setting-cont sp02-setting" data-content="spO2">
        <input type="hidden" name="check-spo2AlertAlarm" id="check-spo2AlertAlarm" class="hiddenInput" data-name="check-spo2AlertAlarm" value="">
        <input type="hidden" name="check-spo2Min" id="check-spo2Min" class="hiddenInput" data-name="check-spo2Min" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.SPO2}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="spo2AlertAlarm" name="spo2AlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="spo2Min" class="spo2Min input-txt ml-12 text-end" style="width:48px;" value="" />
                        <p class="txt ml-8">%</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const temp = `
    <div class="setting-cont temp-setting" data-content="temp">
        <input type="hidden" name="check-tempAlertAlarm" id="check-tempAlertAlarm" class="hiddenInput" data-name="check-tempAlertAlarm" value="">
        <input type="hidden" name="check-tempMax" id="check-tempMax" class="hiddenInput" data-name="check-tempMax" value="">
        <input type="hidden" name="check-tempMin" id="check-tempMin" class="hiddenInput" data-name="check-tempMin" value="">
        <input type="hidden" name="check-tempUnit" id="check-tempUnit" class="hiddenInput" data-name="check-tempUnit" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.TEMP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="tempAlertAlarm" name="tempAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="tempMin" class="tempMin input-txt ml-12 text-center" step="0.1" style="width:58px; padding-right:4px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="tempMax" class="tempMax input-txt ml-16 text-center" step="0.1" style="width:58px; padding-right:4px;" value="" />
                        <p class="txt ml-8 displayUnitView">°C</p>
                    </div>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.MEASURE}}</p>
                <div class="right-cont">
                    <div class="radio-box">
                        <div class="radio-btn-cont">
                            <label for="rdTempUnitC" class="radio-btn">
                                <input type="radio" id="rdTempUnitC" name="rdTempUnit" class="radio-input" checked />
                            </label>
                            <span class="span ml-8">°C</span> 
                        </div>
                        <div class="radio-btn-cont">
                            <label for="rdTempUnitF" class="radio-btn">
                                <input type="radio" id="rdTempUnitF" name="rdTempUnit" class="radio-input" />
                            </label>
                            <span class="span ml-8">℉</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const bp = `
    <div class="setting-cont bp-setting" data-content="bp">
        <input type="hidden" name="check-bpAlertAlarm" id="check-bpAlertAlarm" class="hiddenInput" data-name="check-bpAlertAlarm" value="">
        <input type="hidden" name="check-sysMax" id="check-sysMax" class="hiddenInput" data-name="check-sysMax" value="">
        <input type="hidden" name="check-sysMin" id="check-sysMin" class="hiddenInput" data-name="check-sysMin" value="">
        <input type="hidden" name="check-diaMax" id="check-diaMax" class="hiddenInput" data-name="check-diaMax" value="">
        <input type="hidden" name="check-diaMin" id="check-diaMin" class="hiddenInput" data-name="check-diaMin" value="">
        <input type="hidden" name="check-pulseMax" id="check-pulseMax" class="hiddenInput" data-name="check-pulseMax" value="">
        <input type="hidden" name="check-pulseMin" id="check-pulseMin" class="hiddenInput" data-name="check-pulseMin" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.BP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="bpAlertAlarm" name="bpAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">SYS Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="sysMin" class="sysMin input-txt ml-12 text-end" min="0" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="sysMax" class="sysMax input-txt ml-16 text-end" max="999" style="width:48px;" value="" />
                        <p class="txt ml-8">mmHg</p>
                    </div>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">DIA Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="diaMin" class="diaMin input-txt ml-12 text-end" min="0" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="diaMax" class="diaMax input-txt ml-16 text-end" max="999" style="width:48px;" value="" />
                        <p class="txt ml-8">mmHg</p>
                    </div>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">MAP Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="pulseMin" class="pulseMin input-txt ml-12 text-end" min="0" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="pulseMax" class="pulseMax input-txt ml-16 text-end" max="999" style="width:48px;" value="" />
                        <p class="txt ml-8">mmHg</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const arrhythmia = `
    <div class="setting-cont arrhythmia-setting" data-content="arrhythmia">
        <div class="arrhythmia-hidden d-none"></div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">*** {{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.RED}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="redArrhythmiaAlarm" name="redArrhythmiaAlarm" class="redArrhythmiaAlarm inputCheckbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div id="alarmLevelOne" class="detail-alarm-conts"></div>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">* {{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.YELLOW}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="orangeArrhythmiaAlarm" name="orangeArrhythmiaAlarm" class="orangeArrhythmiaAlarm inputCheckbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div id="alarmLevelNotOne" class="detail-alarm-conts"></div>
            <div class="cont checkboxCont"></div>
        </div>
    </div>
`;

export const st = `
    <div class="setting-cont st-setting" data-content="st">
        <input type="hidden" name="check-stAlertAlarm" id="check-stAlertAlarm" class="hiddenInput" data-name="check-stAlertAlarm" value="">
        <input type="hidden" name="check-stMax" id="check-stMax" class="hiddenInput" data-name="check-stMax" value="">
        <input type="hidden" name="check-stMin" id="check-stMin" class="hiddenInput" data-name="check-stMin" value="">
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE_SETTING.ST}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="stAlertAlarm" name="stAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.ADMIN_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">min</p>
                        <input type="number" id="stMin" class="stMin input-txt ml-16 text-end" style="width:48px;" value="" />
                        <p class="txt ml-8">mv</p>
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">max</p>
                        <input type="number" id="stMax" class="stMax input-txt ml-12 text-end" style="width:48px;" value="" />
                        <p class="txt ml-8">mv</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const arrhythimaLevelOneCont = `
{{#each arrhythmiaAlarmParamList}}
    {{#customIf alarmLevel "===" 1}}
        <div class="cont">
            <p class="left-cont">{{displayName}}</p>
            {{#customIf valueList.listAble "===" 2}}
            <div class="right-div">
            {{/customIf}}
            {{#each valueList.detail}}
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        {{#customIf preLabel "!==" null}}
                        <p class="txt icon-txt" style="width:40px;">
                            {{#customIf preLabel "===" "upArrow"}}
                            <img src="/assets/images/theme/thync/arrow-limit.svg" alt="아래로 내려가는 이미지 ↓" class="img extreme-brady-img">
                            {{/customIf}}
                            {{#customIf preLabel "===" "downArrow"}}
                            <img src="/assets/images/theme/thync/arrow-limit.svg"  alt="위로 올라가는 이미지 ↑" class="img">
                            {{/customIf}}
                            <span class="span">{{preLabel}}</span>
                        </p>
                        {{/customIf}}
                        <input type="number" id="{{parameter}}" name="{{parameter}}" class="{{parameter}} input-txt text-end pointInput" {{#customIf preLabel "===" null}} style="width:192px;"{{else}} style="width:152px;"{{/customIf}} value="" step="1" min="" max="" maxlength="3" />
                        <p class="txt ml-12" style="width: 70px;">{{postLabel}}</p>
                    </div> 
                    <p class="txt disabled" style="margin-left:56px;">{{description}}</p>
                </div>
            {{/each}}
            {{#customIf valueList.listAble "===" 2}}
            </div>
            {{/customIf}}
        </div>
    {{/customIf}}
{{/each}}
`;
export const arrhythimaLevelNotOneCont = `
{{#each arrhythmiaAlarmParamList}}
    {{#customIf alarmLevel "!==" 1}}
        {{#customIf valueList "!==" null}}
        <div class="cont">
            <p class="left-cont">
            <label class="checkbox-box" for="{{parameter}}">
                <input type="checkbox" id="{{parameter}}" name="{{parameter}}" class="{{parameter}} inputCheckbox inputCheckboxNotOne" checked>
                <i></i>
                <span class="ml-8">{{displayName}}</span>
             </label>
            </p>
            {{#customIf valueList.listAble "===" 2}}
            <div class="right-div">
            {{/customIf}}
            {{#each valueList.detail}}
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        {{#customIf preLabel "!==" null}}
                        <p class="txt icon-txt" style="width:40px;">
                            {{#customIf preLabel "===" "upArrow"}}
                            <img src="/assets/images/theme/thync/arrow-limit.svg" alt="아래로 내려가는 이미지 ↓" class="img extreme-brady-img">
                            {{/customIf}}
                            {{#customIf preLabel "===" "downArrow"}}
                            <img src="/assets/images/theme/thync/arrow-limit.svg"  alt="위로 올라가는 이미지 ↑" class="img">
                            {{/customIf}}
                            <span class="span">{{preLabel}}</span>
                        </p>
                        {{/customIf}}
                        <input type="number" id="{{parameter}}" name="{{parameter}}" class="{{parameter}} input-txt text-end pointInput" {{#customIf preLabel "===" null}} style="width:192px;"{{else}} style="width:152px;"{{/customIf}} value="" step="1" min="" max="" maxlength="3" />
                        <p class="txt ml-12" style="width: 70px;">{{postLabel}}</p>
                    </div> 
                    <p class="txt disabled" style="margin-left:56px;">{{description}}</p>
                </div>
            {{/each}}
            {{#customIf valueList.listAble "===" 2}}
            </div>
            {{/customIf}}
        </div>
        {{/customIf}}
    {{/customIf}}
{{/each}}
`;
export const arrhythimaLevelNotOneCheckboxCont = `
{{#each arrhythmiaAlarmParamList}}
    {{#customIf alarmLevel "!==" 1}}
        {{#customIf valueList "===" null}}
        <div class="left-cont checkBox-cont">
            <label class="checkbox-box" for="{{parameter}}">
                <input type="checkbox" id="{{parameter}}" name="{{parameter}}" class="{{parameter}} inputCheckbox inputCheckboxNotOne" checked>
                <i></i>
                <span class="ml-8">{{displayName}}</span>
             </label>
        </div>
        {{/customIf}}
    {{/customIf}}
{{/each}}
`;
export const inputHiddenCont = `
{{#each arrhythmiaAlarmParamList}}
    {{#customIf alarmLevel "===" 1}}
            <input type="hidden" name="check-{{parameter}}" id="check-{{parameter}}" data-alarm="{{alarmLevel}}" value="">
            {{#each valueList.detail}}
            <input type="hidden" name="check-{{parameter}}" id="check-{{parameter}}" value="">
            {{/each}}
    {{else}}
        {{#customIf valueList "!==" null}}
            <input type="hidden" name="check-{{parameter}}" id="check-{{parameter}}" data-alarm="{{alarmLevel}}" value="">
            {{#each valueList.detail}}
            <input type="hidden" name="check-{{parameter}}" id="check-{{parameter}}" value="">
            {{/each}}
        {{else}}
        <input type="hidden" name="check-{{parameter}}" id="check-{{parameter}}" data-alarm="{{alarmLevel}}" value="">
        {{/customIf}}
    {{/customIf}}
{{/each}}
`;
