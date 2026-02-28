"use strict";

export const index = `
    <style>
    .recording-list-detail .numbering {
        width: 80px; /* 우측 부정맥 조건 적용 + 부정맥 당시 정보 */
        /*width: 120px; !* 우측 부정맥 조건 적용시, 부정맥 당시 정보 표시 없이*!*/
    }
    .recording-list-detail .alarm-caption-cont {
        width: 275px; /* 우측 부정맥 조건 적용 + 부정맥 당시 정보 */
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
    
    .recording-list-cont .recording-list-detail2 .top {
        display: flex;
        align-items: center;
        width: 100%;
        height: 40px;
        background: var(--white);
        padding: 4px 24px 4px 24px;
        border-bottom: 1px solid #abc;
        color: var(--select);
        font-size: var(--font-size-middle);
        font-weight: var(--font-weight-medium);
    }
    
    .recording-list-cont .recording-list::-webkit-scrollbar {
        width: 10px;
        height: 8px;
    }
    .recording-list-cont .recording-list::-webkit-scrollbar-thumb {
        border-radius: 10px;
        background: var(--scroll-bar);
    }
    .recording-toolBar .btn-date-inquiry {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 32px;
        margin-left: 24px;
        background: var(--primary);
        border-radius: 4px;
        color: var(--white);
    }
    </style>
    <section class="recording-monitoring-cont">
        <div class="recording-list-cont">
            <div class="recording-toolBar">
                <form id='searchForm'>
                <input type='hidden' name='alarmCodeList' id='alarmCodeList' value=''>
                <input type='hidden' id='searchTerm' value='all'>
                <div class="select-period-cont radio-box">
<!--                    <label for="radioBtn01" class="radio-btn">-->
<!--                        <input type="radio" class="check-search-period-type" name="radio-period" value="term" checked />-->
<!--                        <div class="display-flex select-box-period ml-16">-->
<!--                            <span class="txt">{{LANGUAGE.BASE.WORD.SEARCH_PERIOD}}</span>-->
<!--                            <div class="select-box sort-type-select default-background ml-24">-->
<!--                                <button type="button" class="label font-size-14 default-select-color font-weight-500">{{LANGUAGE.BASE.WORD.TOTAL_PERIOD}}</button>-->
<!--                                <ul class="option-list default-background font-size-14 default-select-color">-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="24">24 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="48">48 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="72">72 Hour</li>-->
<!--                                    <li class="option-item default-background default-select-color" data-hour="all">{{LANGUAGE.BASE.WORD.TOTAL_PERIOD}}</li>-->
<!--                                </ul>-->
<!--                            </div>-->
<!--                        </div> -->
<!--                    </label>-->
                    <span class="txt">{{LANGUAGE.MONITORING_RECORDING.WORD.SEARCH_PERIOD}}</span>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="all" checked />
                            <span class="txt ml-8">{{LANGUAGE.BASE.WORD.ALL}}</span>    
                        </div>
                    </label>
                    <label class="radio-btn ml-24">
                        <div class="display-flex select-box-period">
                            <input type="radio" class="check-search-period-type" name="radio-period" value="term" data-hour="24" />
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
                    <button class="btn btn-date-inquiry button-search" type="button">{{LANGUAGE.BASE.BUTTON.SEARCH2}}</button>
                </div>
                </form>
                <div class="select-period-cont">
                    <span class="mr-16 font-size-12">{{LANGUAGE.EXCEL_DOWNLOAD.WORD.INCLUDE}}</span>
                    <label class="checkbox-box" for="use-hr">
                        <input type="checkbox" id="use-hr" class="use-data" data-type="hr" checked>
                        <i></i>
                        <span class="ml-4 font-size-12">HR</span>
                    </label>
                    <label class="checkbox-box ml-16" for="use-spo2">
                        <input type="checkbox" id="use-spo2" class="use-data" data-type="spo2" checked>
                        <i></i>
                        <span class="ml-4 font-size-12">SPO2</span>
                    </label>
                    <label class="checkbox-box ml-16" for="use-temp">
                        <input type="checkbox" id="use-temp" class="use-data" data-type="temp" checked>
                        <i></i>
                        <span class="ml-4 font-size-12">Temp</span>
                    </label>
                </div>
                <button class="btn btn-date-inquiry button-excel" type="button" style="width: 150px; margin-right: 10px;">{{LANGUAGE.EXCEL_DOWNLOAD.BUTTON.EXCEL_DOWNLOAD}}</button>
            </div>
            <div class="recording-list-view">
                <ul style="width: 100%;">
                    <li class="recording-list-detail2" style="width: 100%">
                        <div class="top toggle-list">
                            <span style="width: 5%;"><b>{{LANGUAGE.BASE.WORD.NO}}</b></span>
                            <span style="width: 9.9%;"><b>{{LANGUAGE.BASE.WORD.WARD}}</b></span>
                            <span style="width: 7.9%;"><b>{{LANGUAGE.BASE.WORD.ROOM}}</b></span>
                            <span style="width: 8%;"><b>{{LANGUAGE.BASE.WORD.BED2}}</b></span>
                            <span style="width: 13.7%;"><b>{{LANGUAGE.BASE.WORD.NAME}}</b></span>
                            <span style="width: 8%;"><b>{{LANGUAGE.BASE.GENDER.TITLE}}</b></span>
                            <span style="width: 8%;"><b>{{LANGUAGE.BASE.WORD.AGE}}</b></span>
                            <span style="width: 15%;"><b>MRN</b></span>
                            <div style="width: 15%; display: flex; justify-content: flex-end">
                                <span class="column-hr" style="width: 33.3%;"><b>HR</b></span>
                                <span class="column-spo2" style="width: 33.3%;"><b>SPO2</b></span>
                                <span class="column-temp" style="width: 33.3%;"><b>Temp</b></span>
                            </div>
                            <span style="width: 9%;"><b>{{LANGUAGE.BASE.WORD.TIME}}</b></span>
                        </div>
                    </li>
                </ul>
                <ul class="recording-list" style="height: calc(100% - 64px); overflow-y: scroll;">{{{loading}}}</ul>
                <ul class="pagination" id="recording-pagination" style="margin: 0px 0 0px"></ul>
            </div>
        </div>
    </section>
`;


export const dataTable = `
                    
                    {{#each bioSignalsTrendDataList}}
                    <li class="recording-list-detail">
                        <div class="top toggle-list">
                            <span style="width: 5%;"><b>{{virtualNumber}}</b></span>
                            <span style="width: 10%;"><b>{{ward}}</b></span>
                            <span style="width: 8%;"><b>{{sickRoom}}</b></span>
                            <span style="width: 8%;"><b>{{sickBed}}</b></span>
                            <span style="width: 14%;"><b>{{parsingMaskingName}}</b></span>
                            <span style="width: 8%;"><b>{{parsingGender}}</b></span>
                            <span style="width: 8%;"><b>{{parsingAge}}</b></span>
                            <span style="width: 15%;"><b>{{patientCode}}</b></span>
                            <div style="width: 15%; display: flex; justify-content: flex-end; margin-left: 10px;">
                                <span class="column-hr" style="width: 33.3%;{{#if isHrMax}} color: red; font-weight: bold;{{/if}}{{#if isHrMin}} color: blue; font-weight: bold;{{/if}}"><b>{{hr}}</b></span>
                                <span class="column-spo2" style="width: 33.3%;{{#if isSpo2Max}} color: red; font-weight: bold;{{/if}}{{#if isSpo2Min}} color: blue; font-weight: bold;{{/if}}"><b>{{spo2}}</b></span>
                                <span class="column-temp" style="width: 33.3%;{{#if isTempMax}} color: red; font-weight: bold;{{/if}}{{#if isTempMin}} color: blue; font-weight: bold;{{/if}}"><b>{{temp}}</b></span>
                            </div>
                            <span style="width: 9%;"><b>{{dateTime}}</b></span>
                        </div>
                    </li>
                    {{/each}}
                                            
`;