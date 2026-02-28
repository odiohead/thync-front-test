"use strict";
export const modalProcessForAddRhythm = `
<style>
/* layer_popup */
.fl-l{ float: left; }
.fl-r{ float: right; }
.layer_popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
}
.layer_popup_container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  width: 640px;
  box-sizing: border-box;
  border-radius: 4px;
}
.layer_popup_container .layer_popup_body .btn_list{
  position:absolute;
  bottom: 0px;
  right: 32px;
}

.form-control.is-invalid {
  border:1px solid #940045;
  padding-right: calc(1.5em + 0.75rem);
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23940045' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23940045' stroke='none'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right calc(0.375em + 0.1875rem) center;
  background-size: calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}

.form-control.is-invalid:focus {
  border-color: #940045;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.invalid-feedback {
  position:absolute;
  display: none;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: var(--danger);
  text-align: right;
  /*margin-top: 50px;*/
  /*left: 145px;*/
}
.is-invalid ~ .invalid-feedback {
  display: block;
}
</style>
                <div class="layer_popup_container" id="{{id}}">
                    <div class="layer_popup_header processForRhythm-header">
                        <div class="layer_popup_modal_title">
                            <h2 class="h2">
                                <img class="img" src="/assets/images/theme/thync/icon/vital.svg" alt="바이탈 이미지">
                                <span>{{LANGUAGE.BASE.WORD.TITLE}}</span>
                            </h2>
<!--                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>-->
                        </div>
                    </div>
                    <form id="dataFormForProcessRhythm" autocomplete="off" class="processForRhythm-section">
                    <input type="hidden" name="measurementCode" value="{{measurementInfo.measurementCode}}">
                    <input type="hidden" name="eventType" value="{{EVENT_TYPE.MANUAL_ARRHYTHMIA}}">
                    <h3 class="h3">{{LANGUAGE.BASE.WORD.SELECT_SYMPTOM}}</h3>
                    
                    {{#each bioSignalAlarmLevelList}}
                        {{#if newLineStart}}
                    <div class="layer_popup_body">
                        {{/if}}
                        <div class="input-cont">
                            <label class="checkbox-box" for="arrhythmiaTypeCode{{math @index '+' 1}}">
                                <input type="checkbox" name="arrhythmiaTypeCode{{math @index '+' 1}}" id="arrhythmiaTypeCode{{math @index '+' 1}}" class="input" value="{{alarmCode}}">
                                <i></i>
                                <span class="ml-4">{{displayName}}</span>
                            </label>
                        </div>
                        {{#if newLineEnd}}
                    </div>
                        {{/if}}
                    {{/each}}

                    
                    <div class="layer_popup_body mt-24" style="flex-direction: column;">
                        <p style="color: var(--select); margin-bottom: 10px; font-weight: 500; font-size: 14px;">{{LANGUAGE.BASE.WORD.ARRHYTHMIA}}</p>
                        <input type="text" name="manualArrhythmiaType" id="manualArrhythmiaType" class="form-control" placeholder="{{LANGUAGE.BASE.MESSAGE.INPUT_SYMPTOMS}}">
                        <div class="invalid-feedback" style="margin-left: 0px; margin-top: 0px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn btn_cancel">
                            <img src="/assets/images/theme/thync/icon/cancel.svg" alt="x">
                            {{LANGUAGE.BASE.BUTTON.CANCEL}}
                        </button>
                        <button type="button" class="btn btn_check" style="margin-left: 10px;">
                            <span class="icon"></span>
                            <span class="txt">OK</span>
                        </button>
                    </div>                      
                    </form>
                    
                </div>
`;



export const modalEditForAddRhythm = `
<style>
/* layer_popup */
.fl-l{ float: left; }
.fl-r{ float: right; }
.layer_popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
}
.layer_popup_container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  width: 640px;
  box-sizing: border-box;
  border-radius: 4px;
}

.layer_popup_container .layer_popup_body textarea{
  width: calc(100% - 120px);
  padding: 14px 16px;
  border-radius: 4px;
  background: #eee;
  font-size: 14px;
  vertical-align: middle;
}
.layer_popup_container .layer_popup_body .btn_list{
  position:absolute;
  bottom: 0px;
  right: 32px;
}
.form-control.is-invalid {
  border:1px solid #940045;
  padding-right: calc(1.5em + 0.75rem);
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23940045' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23940045' stroke='none'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right calc(0.375em + 0.1875rem) center;
  background-size: calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}

.form-control.is-invalid:focus {
  border-color: #940045;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.invalid-feedback {
  position:absolute;
  display: none;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #940045;
  /*margin-top: 50px;*/
  /*left: 145px;*/
}
.is-invalid ~ .invalid-feedback {
  display: block;
}
</style>
                <div class="layer_popup_container" id="{{id}}">
                    <div class="layer_popup_header processForRhythm-header">
                        <div class="layer_popup_modal_title">
                            <h2 class="h2">
                                <img class="img" src="/assets/images/theme/thync/icon/vital.svg" alt="바이탈 이미지">
                                {{LANGUAGE.BASE.WORD.TITLE}}({{typeCode}}){{#customIf EVENT_ARRHYTHMIA_TYPE.CUSTOM '===' dataEventType}}<small style="font-size: 7pt">({{LANGUAGE.BASE.MESSAGE.EDIT_ALARM_ARRHYTHMIA}})</small>{{/customIf}}
                            </h2>
<!--                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>-->
                        </div>
                    </div>
                    <form id="dataFormForProcessRhythm" autocomplete="off" class="processForRhythm-section">
                    <input type="hidden" name="measurementCode" value="{{measurementInfo.measurementCode}}">
                    <input type="hidden" name="eventType" value="{{EVENT_TYPE.MANUAL_ARRHYTHMIA}}">
                    <input type="hidden" name="bioSignalEventId" value="{{dataUniqueId}}">
                    <input type="hidden" name="dataUniqueCode" value="{{dataUniqueCode}}">
                    <input type="hidden" name="dataStartSeconds" value="{{dataStartSeconds}}">
                    <input type="hidden" name="dataEndSeconds" value="{{dataEndSeconds}}">
                    {{#each bioSignalAlarmLevelList}}
                        {{#if newLineStart}}
                    <div class="layer_popup_body radio-box" style="display: flex; padding-top: 0px; padding-bottom: 10px;">
                        {{/if}}
                        <div class="radio-btn-cont">
                            <label for="{{alarmCode}}" class="radio-btn">
                                <input type="radio" name="arrhythmiaTypeCode1" id="{{alarmCode}}" value="{{alarmCode}}" class="input" {{#customIf ../typeCode '===' alarmCode}} checked{{/customIf}}/>
                                <span class="span ml-4">{{displayName}}</span> 
                            </label>
                        </div>
                        {{#if newLineEnd}}
                    </div>
                        {{/if}}
                    {{/each}}
                    
                    <div class="layer_popup_body mt-24" style="flex-direction: column;">
                         <p style="color: var(--select); margin-bottom: 10px; font-weight: 500; font-size: 14px;">{{LANGUAGE.BASE.WORD.ARRHYTHMIA}}</p>
                        <input type="text" name="manualArrhythmiaType" id="manualArrhythmiaType" class="form-control" style="width: 100%">
                        <div class="invalid-feedback" style="margin-left: 0px; margin-top: 0px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn btn_cancel">
                            <img src="/assets/images/theme/thync/icon/cancel.svg" alt="x">
                            {{LANGUAGE.BASE.BUTTON.CANCEL}}
                        </button>
                        <button type="button" class="btn btn_delete" style="margin-left: 10px;">{{LANGUAGE.BASE.BUTTON.DELETE2}}</button>
                        {{#customIf EVENT_ARRHYTHMIA_TYPE.DEFAULT '===' dataEventType}}
                        <button type="button" class="btn btn_check" style="margin-left: 10px;">
                            <span class="icon"></span>
                            <span class="txt">OK</span>
                            </button>
                        {{/customIf}}
                    </div>                      
                    </form>
                    
                </div>
`;