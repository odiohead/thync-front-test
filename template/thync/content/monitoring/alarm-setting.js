"use strict";

export const index = `
    <section class="alarm-setting-cont">
        <form id="dataForm" style="width:100%; height:100%;">
            <div class="alarm-setting-header">
                <div class="left display-flex">
                    <h3 class="header-title display-flex font-size-16 fw-500">
                        <img src="/assets/images/theme/{{THEME}}/icon/setting-alarm-black.svg" class="mr-8" alt="알람 아이콘" />
                        {{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TITLE}}
                    </h3>
                    <nav class="alarm-setting-snb">
                        <ul class="alarm-sub-depth snb">
                            <li class="snb-list" data-info="hr">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.HR}}</li>
                            <li class="snb-list" data-info="resp" >{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.RESP}}</li>
                            <li class="snb-list" data-info="sp02">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.SPO2}}</li>
                            <li class="snb-list" data-info="temp">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.TEMP}}</li>
                            <li class="snb-list" data-info="bp">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.BP}}</li>
                            <li class="snb-list" data-info="arrhythmia">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.ARRHYTHMIA}}</li>
                            <li class="snb-list" data-info="st">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.ST}}</li>
                        </ul>
                    </nav> 
                </div>
                <div class="right display-flex">
                    <div class="time-setting-cont">
                        <p class="txt fw-500 font-size-12 mr-12">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.RELEASE_TIME}}</p>
                        <div class="manual-input width-wide">
                            <div class="input-cont disabled">
                                <div class="display-flex input-div">
                                    <input type="hidden" name="checkAlarmTimeValue" id="checkAlarmTimeValue" value="">
                                    <input type="hidden" name="checkAlarmTimeAlarm" id="checkAlarmTimeAlarm" value="">
                                    <input class="form-control input" id="alarmTimeValue" type="number" step="1" min="1" value="1" maxlength="5" disabled>
                                    <div class="div"></div>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button" disabled="disabled"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button" disabled="disabled"><span class="icon"></span></button>
                                </div>
                            </div>
                            <span class="font-size-12 ml-4 fw-500" style="color: var(--default);">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.MIN}}</span>
                        </div>
                    </div>
                    <div class="btn-wrap display-flex"{{#customIf APP_LOCALE '===' 'en-US'}}style="margin-left: 50px"{{/customIf}}>
                        <div class="btn-cont">
                            <button type="button" class="btn btn-cancel mr-8">
                                <img src="/assets/images/theme/{{THEME}}/icon/cancel.svg" class="mr-8" alt="x 아이콘">
                                {{LANGUAGE.MONITORING_ALARM_SETTING.BUTTON.CANCEL}}
                            </button>
                            <button type="button" class="btn btn-ok" disabled>{{LANGUAGE.MONITORING_ALARM_SETTING.BUTTON.COMPLETE}}</button>
                        </div>
                    </div>
                </div>
            </div>
            <div id="setting-cont">
                <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                        <img src="/assets/images/theme/default/loading.gif" alt="">    
                    </div>                
                </div>   
<!--            <div class="setting-cont display-flex no-select">선택된 알람 설정이 없음</div>-->
            </div>
        </form>
    </section>
`;

export const hr = `
    <div class="setting-cont hr-setting" data-content="hr">
        <input type="hidden" name="check-hrAlertAlarm" id="check-hrAlertAlarm" class="hiddenInput" data-name="check-hrAlertAlarm" value="">
        <input type="hidden" name="check-heartRateMax" id="check-heartRateMax" class="hiddenInput" data-name="check-heartRateMax" value="">
        <input type="hidden" name="check-heartRateMin" id="check-heartRateMin" class="hiddenInput" data-name="check-heartRateMin" value="">
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.HR}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.HR}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="hrAlertAlarm" name="hrAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="heartRateMin" class="heartRateMin input-txt ml-12 text-end" min="30" max="99" style="width:48px;" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="heartRateMax" class="heartRateMax input-txt ml-16 text-end" min="50" max="99" style="width:48px;" value="" />
                        <p class="txt ml-8">/min</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const resp = `
    <div class="setting-cont resp-setting" data-content="resp">
        <input type="hidden" name="check-respAlertAlarm" id="check-respAlertAlarm" value="">
        <input type="hidden" name="check-respMax" id="check-respMax" value="">
        <input type="hidden" name="check-respMin" id="check-respMin" value="">
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.RESP}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.RESP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="respAlertAlarm" name="respAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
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
        <input type="hidden" name="check-spo2AlertAlarm" id="check-spo2AlertAlarm" value="">
        <input type="hidden" name="check-spo2Min" id="check-spo2Min" value="">
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.SPO2}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.SPO2}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="spo2AlertAlarm" name="spo2AlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="spo2Min" class="spo2Min input-txt ml-12 text-end" style="width:48px;" value="55" max="100"/>
                        <p class="txt ml-8">%</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

export const temp = `
    <div class="setting-cont temp-setting" data-content="temp">
        <input type="hidden" name="check-tempAlertAlarm" id="check-tempAlertAlarm" value="">
        <input type="hidden" name="check-tempMax" id="check-tempMax" value="">
        <input type="hidden" name="check-tempMin" id="check-tempMin" value="">
        <input type="hidden" name="check-tempUnit" id="check-tempUnit" value="">
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.TEMP}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.TEMP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="tempAlertAlarm" name="tempAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">low</p>
                        <input type="number" id="tempMin" class="tempMin input-txt ml-12 text-center" style="width:58px; padding-right:4px;" step="0.1" value="" />
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">high</p>
                        <input type="number" id="tempMax" class="tempMax input-txt ml-16 text-center" style="width:58px; padding-right:4px;" step="0.1" value="" />
                        <p class="txt ml-8 displayUnitView">°C</p>
                    </div>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.MEASURE}}</p>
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
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.BP}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.BP}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="bpAlertAlarm" name="bpAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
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
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.ARRHYTHMIA}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Relearn Arrhythmia
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">*** {{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.RED}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="redArrhythmiaAlarm" name="redArrhythmiaAlarm" class="redArrhythmiaAlarm inputCheckbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div id="alarmLevelOne" class="detail-alarm-conts"></div>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">* {{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.YELLOW}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="orangeArrhythmiaAlarm" name="orangeArrhythmiaAlarm" class="orangeArrhythmiaAlarm inputCheckbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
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
        <div class="top-cont">
            <p class="setting-title font-size-16">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.SORT_METHOD.ST}}</p>
            <button type="button" class="btn btn-reset">
                <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                Reset
            </button>
        </div>
        <div class="setting-control display-flex">
            <div class="cont">
                <p class="left-cont">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE_SETTING.ST}}</p>
                <div class="right-cont toggle-slider-cont">
                    <p class="txt disabled">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.OFF}}</p>
                    <div class="slider-cont mx-12">
                        <label class="slider-box">
                            <input type="checkbox" id="stAlertAlarm" name="stAlertAlarm">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <p class="txt">{{LANGUAGE.MONITORING_ALARM_SETTING.SETTING.TOGGLE.ON}}</p>
                </div>
            </div>
            <div class="cont">
                <p class="left-cont">Limit</p>
                <div class="right-cont">
                    <div class="input-cont display-flex">
                        <p class="txt">min</p>
                        <input type="number" id="stMin" class="stMin input-txt ml-16 text-end" style="width:54px;" value="" />
                        <p class="txt ml-8">mv</p>
                    </div>
                    <div class="input-cont display-flex ml-24">
                        <p class="txt">max</p>
                        <input type="number" id="stMax" class="stMax input-txt ml-12 text-end" style="width:54px;" value="" />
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
