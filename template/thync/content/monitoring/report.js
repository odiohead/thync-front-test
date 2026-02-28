"use strict";



export const addPage = `
                {{#if notFirst}}
                <div class="preview-page-divider {{divideDivClassName}}"></div>
                {{/if}}
                <div id="{{divIdName}}" class="{{divClassName}} previewTotal" style="page-break-after:always">
                    <div class="contents report-preview-inner-content"></div>
                </div>
`;
export const header = `
                <div class="report-header">
                    <div class="top display-flex header-info-background">
                        <div class="left display-flex">
                            <img style="width: 70px;" src="{{LOGO_URL}}" alt="thync 로고" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'">
                            <p class="code">MEAS. Code : <span>{{info.measurement.measurementCode}}</span></p>
                        </div>
                        <p class="page-counts">{{currentDateTime}} <span class="now-range-page" style="margin-left: 25px;">-</span> / <span class="total-page">-</span></p>
                    </div>
                </div>
                <div class="strip-cont contents"></div>
`;
// export const footer = `
//                 <div class="report-footer header-info-background">
//                     <div class="left display-flex">
//                         <img style="width: 70px;" src="{{LOGO_URL}} " alt="thync 로고">
//                         <p class="time">{{currentDateTime}}</p>
//                     </div>
//                     <img src="/assets/images/theme/{{THEME}}/logo-seers.svg" alt="seers 로고">
//                 </div>
// `;
export const footer = `
                <div class="report-footer"></div>
`;
export const titleForSummaryFirst = `
                <div class="previewReportSummary">
                    <h3 class="report-title">Monitoring Summary</h3>
                </div>
                <div class="report-summary">
                    <div class="hookup-info-cont">
                        <p class="summary-title fw-500 header-info-background">Patient Information</p>
                        <div class="cont-wrap display-flex">
                            <div class="cont left">
                                <ul class="summary-list-cont">
                                    <li class="summary-list">
                                        <span class="tit">Patient Code</span>
                                        <span class="txt">{{measurement.patientCode}}</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Patient Name</span>
                                        <span class="txt">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Date of Birth</span>
                                        <span class="txt">{{measurement.birthday}}</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Ward</span>
                                        <span class="txt">{{measurement.ward}}</span>
                                    </li>
                                </ul>
                            </div>
                            <div class="cont right">
                                <ul class="summary-list-cont">
                                    <li class="summary-list">
                                        <span class="tit">Age</span>
                                        <span class="txt">{{ageParsing measurement.birthday measurement.age}}</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Gender</span>
                                        <span class="txt">{{genderParsing measurement.gender true}}</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit"></span>
                                        <span class="txt"></span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Room</span>
                                        <span class="txt">{{measurement.sickRoom}}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="patient-info-cont">
                        <p class="summary-title fw-500 header-info-background">Measurement Information</p>
                        <div class="cont">
                            <ul class="summary-list-cont">
                                <li class="summary-list">
                                    <span class="tit">Start Date&Time</span>
                                    <span class="txt">{{measurement.startDateTime}}</span>
                                </li>
                                <li class="summary-list">
                                    <span class="tit">End Date&Time</span>
                                    {{#customIf measurement.parsingForEndDateTime '===' -1}}
                                    <span class="txt">{{measurement.endDateTime}}</span>
                                    {{else}}
                                    <span class="txt">{{LANGUAGE.MONITORING_REPORT.WORD.RECORDING}}</span>
                                    {{/customIf}}
                                </li>
                                <li class="summary-list">
                                    <span class="tit">Duration</span>
                                    {{#customIf measurement.parsingForEndDateTime '===' -1}}
                                    <span class="txt">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m_s'}}</span>
                                    {{else}}
                                    <span class="txt">{{LANGUAGE.MONITORING_REPORT.WORD.RECORDING}}</span>
                                    {{/customIf}}
                                </li>
                                <li class="summary-list">
                                    <span class="tit">Number of Episode</span>
                                    <span class="txt" id='contentsByEpisodeCount'>-</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
`;
export const titleForSummaryNull = `
                <div class="{{contentClassName}}" style="height: 15px;">
                    <h3 class="report-title"></h3>
                </div>
`;
export const summaryForParent = `
                {{{title}}}
                <div class="{{contentClassName}}"></div>
`;
export const summaryForInIo = `
                
                <div class="table-background-position report-monitoring-trend">
                    <div class="header-table-background"></div>
                    <div class="table-cont">
                        <div class="table-header">
                            <p class="table-header-title">Monitoring Trend</p>
                            <div class="table-header-date">
                                {{#each date.days}}
                                <div class="date-cont">
                                    <p class="date">{{this}}</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">06h</li>
                                        <li class="li">12h</li>
                                        <li class="li">18h</li>
                                    </ul>
                                </div>
                                {{/each}}
                            </div>
                        </div>
                        <div class="table-body">
                            <div class="each-wave-cont trend-wave-cont" style="height:216px;">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">HR Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt trend-duration">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m'}}</p>
                                            <p class="tit">Average HR</p>
                                            <p class="txt average-hr">{{parsingInfo.hr.average}} bpm</p>
                                            <p class="tit">HR Range</p>
                                            <p class="txt range-hr">{{parsingInfo.hr.min}}~{{parsingInfo.hr.max}} bpm</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li">220</li>
                                        <li class="li">200</li>
                                        <li class="li">180</li>
                                        <li class="li">160</li>
                                        <li class="li">140</li>
                                        <li class="li">120</li>
                                        <li class="li">100</li>
                                        <li class="li">80</li>
                                        <li class="li">60</li>
                                        <li class="li">40</li>
                                        <li class="li">20</li>
                                        <li class="li">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont" id="trend-hr" style="height: 100%"></div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">RESP Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt trend-duration">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m'}}</p>
                                            <p class="tit">Average RESP</p>
                                            <p class="txt average-resp">{{parsingInfo.resp.average}} bpm</p>
                                            <p class="tit">RESP Range</p>
                                            <p class="txt range-resp">{{parsingInfo.resp.min}}~{{parsingInfo.resp.max}} bpm</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li" style="line-height: 15px;">60</li>
                                        <li class="li" style="line-height: 15px;">50</li>
                                        <li class="li" style="line-height: 15px;">40</li>
                                        <li class="li" style="line-height: 15px;">30</li>
                                        <li class="li" style="line-height: 15px;">20</li>
                                        <li class="li" style="line-height: 15px;">10</li>
                                        <li class="li" style="line-height: 15px;">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont" id="trend-resp" style="height: 100%"></div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">SpO2 Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt trend-duration">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m'}}</p>
                                            <p class="tit">Average SpO2</p>
                                            <p class="txt average-spo2">{{parsingInfo.spo2.average}} %</p>
                                            <p class="tit">SpO2 Range</p>
                                            <p class="txt range-spo2">{{parsingInfo.spo2.min}}~{{parsingInfo.spo2.max}} %</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li" style="line-height: 19px;">100</li>
                                        <li class="li" style="line-height: 19px;">90</li>
                                        <li class="li" style="line-height: 19px;">80</li>
                                        <li class="li" style="line-height: 19px;">70</li>
                                        <li class="li" style="line-height: 19px;">60</li>
                                        <li class="li" style="line-height: 19px;">50</li>
                                    </ul>
                                </div>
                                <div class="wave-cont" id="trend-spo2" style="height: 100%"></div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">Temp Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt trend-duration">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m'}}</p>
                                            <p class="tit">Average Temp</p>
                                            <p class="txt average-temp">{{parsingInfo.temp.average}} °C</p>
                                            <p class="tit">Temp Range</p>
                                            <p class="txt range-temp">{{parsingInfo.temp.min}}~{{parsingInfo.temp.max}} °C</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li" style="line-height: 14px;">39.5</li>
                                        <li class="li" style="line-height: 14px;">38.5</li>
                                        <li class="li" style="line-height: 14px;">37.5</li>
                                        <li class="li" style="line-height: 14px;">36.5</li>
                                        <li class="li" style="line-height: 14px;">35.5</li>
                                        <li class="li" style="line-height: 14px;">34.5</li>
                                        <li class="li" style="line-height: 14px;">33.5</li>
                                    </ul>
                                </div>
                                <div class="wave-cont" id="trend-temp" style="height: 100%"></div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">NBP Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt trend-duration">{{measurementElapsedTimeParsing measurement.startDateTime measurement.endDateTime 'd_h_m'}}</p>
                                            <p class="tit">Average Pulse</p>
                                            <p class="txt average-pulse">{{parsingInfo.nbp.average}}</p>
                                            <p class="tit">Pulse Range</p>
                                            <p class="txt range-pulse">{{parsingInfo.nbp.min}}~{{parsingInfo.nbp.max}}</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li" style="line-height: 19px;">200</li>
                                        <li class="li" style="line-height: 19px;">160</li>
                                        <li class="li" style="line-height: 19px;">120</li>
                                        <li class="li" style="line-height: 19px;">80</li>
                                        <li class="li" style="line-height: 19px;">40</li>
                                        <li class="li" style="line-height: 19px;">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont" id="trend-nbp" style="height: 100%"></div>
                            </div>
                        </div>
                    </div>
                </div>
`;
export const titleForFirst = `
                <div class="previewReportRhythmCOMMENT">
                    <h3 class="report-title">Arrhythmia Strips</h3>
                </div>
`;
export const titleForNull = `
                <div class="{{contentClassName}}" style="height: 0px;">
                    <h3 class="report-title"></h3>
                </div>
`;
export const rhythmForParent = `
                {{{title}}}
                <div class="{{contentClassName}}"></div>
`;
export const rhythmForChartUnit = `
                    <div class="cont">
                        {{{title}}}
                        {{{chart}}}
                    </div>
`;
export const rhythmForChartUnitTitle = `
                        <div class="strip-header" style="margin-top: 15px;">
<!--                            <span style="display: flex;-->
<!--    justify-content: center;-->
<!--    align-items: center;-->
<!--    width: 32px;-->
<!--    height: 32px;-->
<!--    background: #002244;-->
<!--    color: var(&#45;&#45;white);-->
<!--    font-weight: bold;-->
<!--    font-size: 15px;">{{number}}</span>-->
<!--                            {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}-->
<!--                            <span style="display: flex;-->
<!--    justify-content: center;-->
<!--    align-items: center;-->
<!--    width: 32px;-->
<!--    height: 32px;-->
<!--    background: #002244;-->
<!--    color: var(&#45;&#45;white);-->
<!--    font-weight: bold;-->
<!--    font-size: 15px;">{{leadParsing lead}}</span>-->
<!--                            {{/if}}-->
                            <div class="strip-bg header-info-background">
                                <div class="left">
                                    <span style="
            width: 32px;
            height: 32px;
            background: #002244;
            color: var(--white);
            font-weight: bold;
            font-size: 15px; margin-right: 25px;">{{number}}</span>
                                    {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                                    <span style="
            width: 32px;
            height: 32px;
            background: #002244;
            color: var(--white);
            font-weight: bold;
            font-size: 15px; margin-right: 25px;"><span style="font-size: 10px">Lead</span> {{leadParsing lead}}</span>
                                    {{/if}}                                
                                    <label class="checkbox-box" for="chk-{{bioSignalEventId}}">
                                        <input type="checkbox" id="chk-{{bioSignalEventId}}" class='data-checkbox' value='{{bioSignalEventId}}'>
                                        <i></i>
                                    </label>
                                    <span class="ml-8">{{parsingForAlarmName}}&nbsp;&nbsp;{{eventDateTime}}</span>
                                </div>
                                <p>DURATION : {{parsingDuration}}</p>
                            </div>
                            <button type="button" class="btn-delete" data-unique-id="{{bioSignalEventId}}">삭제</button>
                        </div>
`;


export const rhythmForChartUnitOne = `
                        <div class="strip-body" id="{{rhythmStripChart}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;
export const rhythmForChartUnitTwo = `
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Onset</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart1}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Termination</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart2}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;
export const rhythmForChartUnitThree = `
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Onset</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart1}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Ongoing</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart2}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Termination</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart3}}" data-stroke="#2D2D2D" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REPORT.volt}}" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;
export const index = `
    <style>
    .preview-page-divider {
        display: block;
        height: 20px;
        width: 100%;
        /*border: 1px solid #cccccc;*/
        /*background: #e5e5e5;*/
        border: 0px solid #cccccc;
        background: white;
    }
    .report-cont .strip-cont .report-title {
        margin: 16px 0 48px 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .strip-cont {
        width: 100%;
        margin-top: 0px;
    }
    .report-monitoring-cont .report-cont {
        position: relative;
        width: 1170px;
        height: auto;
        background: var(--white);
        padding: 0 60px;
    }
    .report-cont .report-header {
        width: 1050px;
    }
    .report-cont .report-header .top {
        height: 50px;
    }
    .report-cont .strip-cont .report-title {
        margin: 0px;
        padding: 15px 0 0 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .previewRhythmCOMMENT {
        height: 1550px;
    }
    .previewReportRhythmCOMMENT {
        height: 125px;
    }
    .previewReportRhythmCOMMENT2 {
        height: 1310px;
    }
    .report-footer {
        width: 1050px;
        height: 50px;
    }
    .report-footer {
        position: relative;
        left: 0px;
        margin-top: 0px; 
    }
    .strip-cont .cont .strip-body {
        height: 168px;
    }
    
    .report-cont .report-summary .hookup-info-cont .cont-wrap {
        height: 128px;
    }
    .strip-cont .cont + .cont {
        margin-top: 0px;
    }
    .report-cont .report-summary .hookup-info-cont {
        width: 692px;
    }
    .report-cont .report-summary .patient-info-cont {
        width: 334px;
    }
    .report-cont .report-summary .hookup-info-cont .cont {
        width: 334px;
    }
    
    .table-cont .each-wave-cont .wave-cont {
        width: 890px;
    }    
    .report-monitoring-cont .table-background-position {
        margin-bottom: 145px;
    }
    .report-cont .report-summary {
        width: 1050px;
    }
    .report-monitoring-cont .table-background-position {
        width: 1050px;
    }
    .strip-cont .cont .strip-header {
        width: 1050px;
    }
    </style>
    <section class="report-monitoring-cont">
        <div class="report-toolBar">
            <div class="select-report-cont">
                <label class="checkbox-box" for="chk-alarm-all">
                    <input type="checkbox" id="chk-alarm-all">
                    <i></i>
                    <span class="ml-12 font-size-12">{{LANGUAGE.BASE.WORD.SELECT_ALL}}</span>
                </label>
                <div class="select-report-handling-cont display-flex">
                    <p class="txt">{{LANGUAGE.MONITORING_REPORT.WORD.ALL_SELECTED_STRIP}}</p>
                    <button type="button" class="btn-remove-report" style="cursor: default">{{LANGUAGE.MONITORING_REPORT.WORD.DELETE_FROM_REPORT}}</button>
                </div>
            </div>
            <div class="sort-type-cont display-flex">
                <p class="txt font-size-12">{{LANGUAGE.MONITORING_REPORT.WORD.PRINT_REPORT}}</p>
                <div id="download-type-select-box" class="select-box sort-type-select default-background ml-16" style="width:160px;">
                    <input type="hidden" class="check" name="" id="report-save-type" value="NONE">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</button>
                    <ul class="option-list default-background font-size-14 default-select-color">
                        <li class="option-item default-background default-select-color" data-type="NONE" data-mode="download">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</li>
                        <li class="option-item default-background default-select-color" data-type="PDF" data-mode="download">PDF</li>
                        <li class="option-item default-background default-select-color" data-type="JPG" data-mode="download">JPG</li>
                        <li class="option-item default-background default-select-color" data-type="JPG_PER_PAGE" data-mode="download">JPG_PER_PAGE</li>
                        <li class="option-item default-background default-select-color" data-type="PRINT" data-mode="download">PRINT</li>
                        <li class="option-item default-background default-select-color" data-type="XML" data-mode="download">XML</li>
                    </ul>
                </div>  
                <button class="btn btn-save ml-8 font-size-14" type="button" style="cursor: default" disabled>{{LANGUAGE.MONITORING_REPORT.BUTTON.SAVE}}</button>
            </div>
            <div class="display-flex" style="align-items: center; justify-content: center; margin-left: -170px;">
                <p class="txt font-size-12">{{LANGUAGE.BASE.WORD.SEARCH_PAST_RECORDINGS}}</p>
                <div id="measurement-history-select-box" class="select-box default-background" style="width: 260px;">
                    <button type="button" class="label font-size-14 default-select-color font-weight-500" data-code="{{choiceMeasurement.measurementCode}}">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{choiceMeasurement.parsingEndDateTime}}</button>
                    <ul class="option-list default-background font-size-14 default-select-color" style="top: -3px; width: 160px; display: none;">
                        {{#each historyMeasurements}}
                        <li class="option-item default-background default-select-color" data-code="{{this.measurementCode}}" data-mode="measurement-history">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{this.parsingEndDateTime}}</li>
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
        </div>
        <div class="report-container">
            <div class="report-cont" id="reportParentDiv">
                <div id="reportPreviewContents">
<!--                    <div id="previewSummary0" class="previewSummary" style="page-break-after:always"></div>-->
<!--                    <div class="preview-page-divider"></div>-->
<!--                    <div id="previewRhythmCOMMENT0" class="previewRhythmCOMMENT" style="page-break-after:always"></div>-->
                </div>
            </div>
        </div>
    </section>
`;
export const indexForOnpremise = `
    <style>
    .preview-page-divider {
        display: block;
        height: 20px;
        width: 100%;
        /*border: 1px solid #cccccc;*/
        /*background: #e5e5e5;*/
        border: 0px solid #cccccc;
        background: white;
    }
    .report-cont .strip-cont .report-title {
        margin: 16px 0 48px 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .strip-cont {
        width: 100%;
        margin-top: 0px;
    }
    .report-monitoring-cont .report-cont {
        position: relative;
        width: 1170px;
        height: auto;
        background: var(--white);
        padding: 0 60px;
    }
    .report-cont .report-header {
        width: 1050px;
    }
    .report-cont .report-header .top {
        height: 50px;
    }
    .report-cont .strip-cont .report-title {
        margin: 0px;
        padding: 15px 0 0 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .previewRhythmCOMMENT {
        height: 1550px;
    }
    .previewReportRhythmCOMMENT {
        height: 125px;
    }
    .previewReportRhythmCOMMENT2 {
        height: 1310px;
    }
    .report-footer {
        width: 1050px;
        height: 50px;
    }
    .report-footer {
        position: relative;
        left: 0px;
        margin-top: 0px; 
    }
    .strip-cont .cont .strip-body {
        height: 168px;
    }
    
    .report-cont .report-summary .hookup-info-cont .cont-wrap {
        height: 128px;
    }
    .strip-cont .cont + .cont {
        margin-top: 0px;
    }
    .report-cont .report-summary .hookup-info-cont {
        width: 692px;
    }
    .report-cont .report-summary .patient-info-cont {
        width: 334px;
    }
    .report-cont .report-summary .hookup-info-cont .cont {
        width: 334px;
    }
    
    .table-cont .each-wave-cont .wave-cont {
        width: 890px;
    }    
    .report-monitoring-cont .table-background-position {
        margin-bottom: 145px;
    }
    .report-cont .report-summary {
        width: 1050px;
    }
    .report-monitoring-cont .table-background-position {
        width: 1050px;
    }
    .strip-cont .cont .strip-header {
        width: 1050px;
    }
    </style>
    <section class="report-monitoring-cont">
        <div class="report-container">
            <div class="report-cont" id="reportParentDiv">
                <div id="reportPreviewContents">

                </div>
            </div>
        </div>
    </section>
`;