"use strict";

export const index = `
    <section class="vital-list-cont">
        <div class="list-toolBar">
            <form id="dataForm"  class="list-toolBar-form">
                <a class="btn-go-back font-size-14 fw-500" onclick="">{{{LANGUAGE.ALARM_INSERT.BUTTON.VITAL}}}</a>
                <div class="sort-select-list display-flex">
                    <input type="hidden" name="checkTemperature" id="checkTemperature" value="1">
                    <input type="hidden" name="checkSp02" id="checkSp02" value="2">
                    <input type="hidden" name="checkNbp" id="checkNbp" value="3">
                    
                    <p class="txt fw-500 font-size-12">{{{LANGUAGE.ALARM_INSERT.VIEW.SORT}}}</p>
                     <label class="checkbox-box ml-8" for="chk-temp">
                        <input type="checkbox" id="chk-temp" checked>
                        <i></i>
                        <span class="ml-8">{{{LANGUAGE.ALARM_INSERT.VIEW.SORT_METHOD.TEMPERATURE}}}</span>
                    </label>
                     <label class="checkbox-box ml-8" for="chk-sp02">
                        <input type="checkbox" id="chk-sp02" checked>
                        <i></i>
                        <span class="ml-8">{{{LANGUAGE.ALARM_INSERT.VIEW.SORT_METHOD.SPO2}}}</span>
                    </label>
                     <label class="checkbox-box ml-8" for="chk-nbp">
                        <input type="checkbox" id="chk-nbp" checked>
                        <i></i>
                        <span class="ml-8">{{{LANGUAGE.ALARM_INSERT.VIEW.SORT_METHOD.BP}}}</span>
                    </label>
<!--                    <button class="btn btn-check-kind font-size-12" type="button">조회</button>-->
                </div>
                <div class="select-period-cont display-flex font-size-12 fw-500">
                    <input type="hidden" name="checkPeriod" id="checkPeriod" value="false">
                    <input type="hidden" name="checkStartDate" id="checkStartDate" value="">
                    <input type="hidden" name="checkEndDate" id="checkEndDate" value="">
                    
                     <label class="checkbox-box" for="chk-period">
                        <input type="checkbox" id="chk-period">
                        <i></i>
                    </label>
                    <span class="ml-8 txt">{{{LANGUAGE.ALARM_INSERT.VIEW.SEARCH.SELECT_PERIOD}}}</span>
                    <div class="search-date-cont ml-24 display-flex disabled">
                        <div class="search-date"> 
                            <button type="button" id="startDateAlarmInsertButton" class="calendar_btn" data-num="1" data-type="#startDateAlarmInsert" disabled>
                                <span class="icon"></span>
                            </button>
                            <input type="text" class="searchDateInput ml-8" id="startDateAlarmInsert" name="startDateAlarmInsert" readonly="" style="width:104px;" disabled />
                        </div>
                        <p class="txt">{{{LANGUAGE.ALARM_INSERT.VIEW.SEARCH.FROM}}}</p>
                        <div class="search-date ml-12"> 
                            <button type="button" id="endDateAlarmInsertButton" class="calendar_btn" data-num="2" data-type="#endDateAlarmInsert" disabled>
                                <span class="icon"></span>
                            </button>
                            <input type="text" class="searchDateInput ml-8" id="endDateAlarmInsert" readonly="" name="endDateAlarmInsert" style="width:104px;" disabled/>
                        </div>
                        <p class="txt">{{{LANGUAGE.ALARM_INSERT.VIEW.SEARCH.TO}}}</p>
                    </div>
                    <button class="btn btn-date-inquiry" type="button">{{{LANGUAGE.ALARM_INSERT.BUTTON.SEARCH}}}</button>
                </div>
                <div class="sort-view-number display-flex">
                    <p class="txt fw-500 font-size-12">{{{LANGUAGE.ALARM_INSERT.VIEW.PAGING_SORT_METHOD}}}</p>
                    <div class="select-box sort-type-select default-background ml-16" style="width:160px;">
                        <input type="hidden"  name="sortCount" id="sortCount" value="10">
                        <button type="button" class="label font-size-14 default-select-color font-weight-500" id="">{{{LANGUAGE.ALARM_INSERT.VIEW.PAGING_SORT_METHOD_10}}}</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color">
                            <li class="option-item default-background default-select-color" data-code="10">{{{LANGUAGE.ALARM_INSERT.VIEW.PAGING_SORT_METHOD_10}}}</li>
                            <li class="option-item default-background default-select-color" data-code="15">{{{LANGUAGE.ALARM_INSERT.VIEW.PAGING_SORT_METHOD_15}}}</li>
                            <li class="option-item default-background default-select-color" data-code="20">{{{LANGUAGE.ALARM_INSERT.VIEW.PAGING_SORT_METHOD_20}}}</li>
                        </ul>
                    </div>  
                </div>
            </form>
        </div>
        <div class="vital-list-wrap">
            <input type="hidden" name="temp" id="checkTempValue">
            <input type="hidden" name="spo2" id="checkSpo2Value">
            <input type="hidden" name="bloodPressureType" id="checkBloodPressureType">
            <input type="hidden" name="systolic" id="checkSystolic">
            <input type="hidden" name="diastolic" id="checkDiastolic">
            <input type="hidden" name="pulse" id="checkPulse">
            <ul class="list-ul dataTable" data-info='{{CONST.DATA.INFO.index}}' data-content-name="alarmInsertList" id="alarmInsertList">
            </ul>
            <ul id="pagination" class="pagination"></ul>
        </div>
    </section>   
`;

export const bioSignalMergeList= `
    {{#customIf ACCOUNT.level '<' CONSTANTS.CODE.MANAGER }}
        <style>
        .vital-list-wrap .list-detail .sort-cont {
            width: 890px;
        }
        </style>
    {{/customIf}}
    {{#each bioSignalMergeList}}
        {{#customIf bioSignalType "===" 1}}
            <li class="list-detail temp-cont" data-index="{{indexId}}" data-biosignaltype="{{bioSignalType}}" data-tempature="{{temp}}" data-temp="{{temp}}">
                <span class="time"><b class="b">{{dateParsingForFormat recordDateTime 'yyyy. MM. dd. HH:mm:ss'}}</b></span>
                <div class="sort-cont">
                    <div class="sort-vital">
                        <b class="b">Temp</b>
                    </div>
                    <div class="manual-numbers">
                        <div class="manual-number manual-input">
                            <p class="p"><b class="b b-temp">{{temp}}</b> °C</p>
                            <div class="input-cont d-none">
                                <div class="display-flex input-div">
                                    <input class="input input-temp" type="number" min="0" max="99" step="0.1" value="{{temp}}" style="width:32px;" />
                                    <span>°C</span>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <span class="last-time">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.LAST_TIME}}} :
                    <b class="b ml-4">{{dateParsingForFormat dateTime 'yyyy. MM. dd. HH:mm:ss'}}</b>
                </span>        
                <span class="writer">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.WRITER}}}
                    <b class="b ml-16">{{recordUserName}}</b> 
                </span>            
                {{#customIf ../ACCOUNT.level '>=' ../CONSTANTS.CODE.MANAGER }}
                <div class="btn-cont">
                    <button class="btn btn-edit" type="button">
                        <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.EDIT}}}</span>
                    </button>
                    <button class="btn btn-complete d-none" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.COMPLETED}}}</span>
                    </button> 
                    <button class="btn btn-delete ml-8" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.DELETE}}}</span>
                    </button> 
                </div>           
                {{/customIf}}
            </li> 
        {{/customIf}}
        {{#customIf bioSignalType "===" 2}} 
            <li class="list-detail spo2-cont" data-index="{{indexId}}" data-biosignaltype="{{bioSignalType}}" data-spo2="{{spo2}}">
                <span class="time"><b class="b">{{dateParsingForFormat recordDateTime 'yyyy. MM. dd. HH:mm:ss'}}</b></span>
                <div class="sort-cont">
                    <div class="sort-vital">
                        <b class="b">Sp02</b>
                    </div>
                    <div class="manual-numbers">
                        <div class="manual-number manual-input">
                            <p class="p"><b class="b b-spo2">{{spo2}}</b> %</p>
                            <div class="input-cont d-none">
                                <div class="display-flex input-div">
                                    <input class="input input-spo2" type="number" min="1" max="200" step="1" value="{{spo2}}" style="width:27px;" />
                                    <span>%</span>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <span class="last-time">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.LAST_TIME}}} :
                    <b class="b ml-4">{{dateParsingForFormat dateTime 'yyyy. MM. dd. HH:mm:ss'}}</b>
                </span>        
                <span class="writer">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.WRITER}}}
                    <b class="b ml-16">{{recordUserName}}</b> 
                </span>            
                {{#customIf ../ACCOUNT.level '>=' ../CONSTANTS.CODE.MANAGER }}
                <div class="btn-cont">
                    <button class="btn btn-edit" type="button">
                        <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.EDIT}}}</span>
                    </button>
                    <button class="btn btn-complete d-none" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.COMPLETED}}}</span>
                    </button> 
                    <button class="btn btn-delete ml-8" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.DELETE}}}</span>
                    </button> 
                </div>   
                {{/customIf}}        
            </li>
        {{/customIf}}
        {{#customIf bioSignalType "===" 3}}
             <li class="list-detail nbp-cont" data-index="{{indexId}}" data-biosignaltype="{{bioSignalType}}" data-systolic="{{systolic}}" data-diastolic="{{diastolic}}" data-pulse="{{pulse}}" data-bloodType="{{bloodPressureType}}">
                <span class="time"><b class="b">{{dateParsingForFormat recordDateTime 'yyyy. MM. dd. HH:mm:ss'}}</b></span>
                <div class="sort-cont">
                    <div class="sort-vital">
                        <b class="b">
                            {{#customIf bloodPressureType "===" 1}}
                                NBP
                                {{else}}
                                ABP
                            {{/customIf}}
                        </b>
                        <div class="select-box sort-nbp-type default-background d-none">
                            <input type="hidden" class="check npb-type" name="" id="" value="{{bloodPressureType}}">
                            <button type="button" class="label font-size-14 default-select-color font-weight-500" id="">
                                {{#customIf bloodPressureType "===" 1}}
                                    NBP
                                    {{else}}
                                    ABP
                                {{/customIf}}
                            </button>
                            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                <li class="option-item default-background default-select-color" data-code="1">NBP</li>
                                <li class="option-item default-background default-select-color" data-code="2">ABP</li>
                            </ul>
                        </div>
                    </div>
                    <div class="manual-numbers">
                        <div class="manual-number manual-input">
                            <p class="p"><b class="b b-systolic">{{systolic}}</b> mmHg</p>
                            <p class="txt fw-500 font-size-12 mr-8 d-none">SYS</p>
                            <div class="input-cont d-none" style="width:120px;">
                                <div class="display-flex input-div">
                                    <input class="input input-systolic" type="number" min="1" max="200" step="1" value="{{systolic}}" name="systolic" style="width:26px;" />
                                    <span>mmHg</span>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                </div>
                            </div>
                        </div>
                        <div class="manual-number manual-input">
                            <p class="p"><b class="b b-diastolic">{{diastolic}}</b> mmHg</p>
                            <p class="txt fw-500 font-size-12 mr-8 d-none">DIA</p>
                            <div class="input-cont d-none" style="width:120px;">
                                <div class="display-flex input-div">
                                    <input class="input input-diastolic" type="number" min="1" max="200" step="1" value="{{diastolic}}" name="diastolic" style="width:26px;" />
                                    <span>mmHg</span>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                </div>
                            </div>
                        </div>
                        <div class="manual-number manual-input pulse">
                            <p class="p"><b class="b b-pulse">{{pulse}}</b> mmHg</p>
                            <p class="txt fw-500 font-size-12 mr-8 d-none">MAP</p>
                            <div class="input-cont d-none" style="width:120px;">
                                <div class="display-flex input-div">
                                    <input class="input input-pulse" type="number" min="1" max="200" step="1" value="{{pulse}}" name="pulse" style="width:26px;" />
                                    <span>mmHg</span>
                                </div>
                                <div class="btn_cont">
                                    <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                    <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <span class="last-time">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.LAST_TIME}}} :
                    <b class="b ml-4">{{dateParsingForFormat dateTime 'yyyy. MM. dd. HH:mm:ss'}}</b>
                </span>        
                <span class="writer">
                    {{{../LANGUAGE.ALARM_INSERT.VIEW.WRITER}}}
                    <b class="b ml-16">{{recordUserName}}</b> 
                </span>            
                {{#customIf ../ACCOUNT.level '>=' ../CONSTANTS.CODE.MANAGER }}
                <div class="btn-cont">
                    <button class="btn btn-edit" type="button">
                        <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.EDIT}}}</span>
                    </button>
                    <button class="btn btn-complete d-none" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.COMPLETED}}}</span>
                    </button> 
                    <button class="btn btn-delete ml-8" type="button">
                        <span class="icon"></span>
                        <span class="txt">{{{../LANGUAGE.ALARM_INSERT.BUTTON.DELETE}}}</span>
                    </button> 
                </div>   
                {{/customIf}}
            </li>
        {{/customIf}}
    {{/each}}
`;

export const editCheck = `
<section class="alarm-insert-modal edit-check-modal" id="{{id}}">
    <header class="alarm-insert-header"> 
        <div class="left">
            <span class="img"></span>
            <h2 class="h2">수동입력정보 수정</h2>
        </div>
        <button class="btn-close" type="button" onclick="modal.globalClose('{{id}}')">
            <img src="/assets/images/theme/{{THEME}}/icon/cancel.svg" alt="x">
        </button>
    </header>
    <article class="alarm-insert-section">
        <div class="input-div">
            <div class="input-cont">
                <input type="password" placeholder="비밀번호를 입력해주세요" class="input">
                <span class="img"></span>
            </div>
            <p class="error-txt">비밀번호가 올바르지 않습니다.</p>
        </div>
        <button class="btn-check btn-ok-check" type="button">
<!--        <button class="btn-check btn-ok-check" type="button" onclick="modal.globalClose('editCheckModal')">-->
            <span class="img"></span>OK
        </button>
    </article>
</section>
`;

export const deleteCheck = `
<section class="alarm-insert-modal delete-check-modal" id="{{id}}">
    <header class="alarm-insert-header"> 
        <div class="left">
            <span class="img"></span>
            <h2 class="h2">수동입력정보 삭제</h2>
        </div>
        <button class="btn-close" type="button" onclick="modal.globalClose('{{id}}')">
            <img src="/assets/images/theme/{{THEME}}/icon/cancel.svg" alt="x">
        </button>
    </header>
    <article class="alarm-insert-section">
        <div class="input-div">
            <div class="input-cont">
                <input type="password" placeholder="비밀번호를 입력해주세요" class="input">
                <span class="img"></span>
            </div>
            <p class="error-txt">비밀번호가 올바르지 않습니다.</p>
        </div>
        <button class="btn-check btn-delete-check" type="button">
<!--        <button class="btn-check btn-delete-check" type="button" onclick="modal.globalClose('deleteCheckModal')">-->
            <span class="img"></span>delete
        </button>
    </article>
</section>
`;

export const not_found =`<li class="list-detail display-flex" style="justify-content:center;"><b class="b">{{{LANGUAGE.ALARM_INSERT.VIEW.NO_DATA}}}</b></li>`;