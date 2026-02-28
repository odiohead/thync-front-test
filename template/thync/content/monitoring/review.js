"use strict";

export const index = `
    <style>
    /* 상단 바이탈 출력 되는 부분 , min/max 표시때 소수점 표현으로 디자인 깨짐 */
    {{#if (isTrendCandle)}}
    .examine-toolBar {
        padding: 12px 16px 11px 16px;
    }
    .examine-toolBar .vital-value div {
        width: 530px !important;
        gap: 14px !important;
    }
    .examine-toolBar .vital-value div p:nth-of-type(1) {
        width: 65px !important;
    }
    .examine-toolBar .vital-value div p:nth-of-type(2) {
        width: 66px !important;
    }
    .examine-toolBar .vital-value div p:nth-of-type(3) {
        width: 73px !important;
    }          
    {{/if}}
    .ui-timepicker-div {
        display: block
    }
    .examine-view-cont .graph-cont .graph-area {
        width: 100%;
        overflow-x: hidden;
    }
    .chartScrollParent::-webkit-scrollbar{height: 15px;background: var(--disabled);}
    .chartScrollParent::-webkit-scrollbar-thumb{background:var(--default);border-radius: 2px;background-clip: padding-box;border: 2px solid transparent;}
    .chartScrollParent::-webkit-scrollbar-button:horizontal:increment{ width:0px; background-image:url(/assets/images/theme/thync/icon/scrollbar-right-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; }
    .chartScrollParent::-webkit-scrollbar-button:horizontal:decrement{ width:0px; background-image:url(/assets/images/theme/thync/icon/scrollbar-left-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; }
    .examine-view-cont .graph-cont .side-cont {
        position: relative;
        left: 0;
        width: 48px;
    }
    .examine-view-cont .graph-cont {
        border-bottom: 1px solid #abc;
    }
    /*.examine-view-cont .graph-cont .range-cont.resp-cont {*/
    /*    height: 36px;*/
    /*}*/
    /*.examine-view-cont .graph-cont .range-cont.sp02-cont {*/
    /*    height: 36px;*/
    /*}*/
    /*.examine-view-cont .graph-cont .range-cont.temp-cont {*/
    /*    height: 36px;*/
    /*}*/
    /*.examine-view-cont .graph-cont .range-cont.nbp-cont {*/
    /*    height: 36px;*/
    /*}*/
    .vital-toolBar .alarm-cont {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 64px;
        background: var(--select);
        padding: 0 24px 0 16px;
        color: var(--white);
    }
    .vital-toolBar .alarm-title .img {
        display: inline-block;
        width: 32px;
        height: 32px;
        background-image: url(/assets/images/theme/thync/logo-white.png);
        background-size: cover;
        margin-right: 16px;
    }    
    
    .strip-option-cont {
        height: 390px;
        padding-top: 24px;
        border-bottom: 0;
    }
    .control-cont .btn-caliper {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 32px;
        background: var(--white);
        border: 1px solid var(--select);
        border-radius: 4px;
    }
    .control-cont .btn-caliper:before {
        content: '';
        display: block;
        width: 16px;
        height: 16px;
        mask-image: url(/assets/images/theme/thync/icon/caliper.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/caliper.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--select);
    }
    .control-cont .btn-caliper.selected:before {
        background: var(--white);
    }
    .control-cont .btn-caliper.btn-caliper-vertical:before {
        transform: rotate(90deg);
    }
    .control-cont .btn-caliper.selected {
        background: var(--select);
        border: 0;
        color: var(--white);
    }
    .control-cont .btn-rhythm.btn-add-rhythm.selected {
        background: var(--select);
        border: 0;
        color: var(--white);
    }
    
    .examine-toolBar.none-alarm .alarm-cont {
        background: linear-gradient(90deg, #898888 0%, #505050 100%);
    }
    .examine-toolBar.none-alarm .alarm-title .alarm-text::before {
        content: '';
    }
    
    
    .radio-box-lead input[type="radio"]:checked { 
        background-color:var(--primary); 
        border-color:var(--primary); 
    }
    .radio-box-lead input[type="radio"] { 
        display:inline-block; 
        -webkit-appearance:none; 
        -moz-appearance:none; 
        appearance:none; 
        padding:0; 
        margin:0; 
        outline:0; 
        border:1px solid var(--disabled); 
        width:13px; 
        height:13px; 
        transition:0.2s all; 
        border-radius:50%; 
        cursor:pointer; 
        background:var(--white);
    }
    .parent-radio-box-lead .option-radio-box-lead {
        background-color: var(--white);
        color: #0f0;
    }
    .parent-radio-box-lead .option-radio-box-lead.selected {
        background-color: var(--primary);
        color: var(--white);
    }
    
    .btn-play.btn-selected {
        background: var(--select);
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-medium);
        color: var(--white);
        border: 0;
    }
    .btn-play.btn-disabled {
        background: var(--default);
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-medium);
        color: var(--white);
        border-color: var(--disabled);
    }
    .examine-toolBar .vital-value .p .span {
        margin-left: 0px;
    }
    </style>
    <section class="examine-monitoring-cont">
        <div class="examine-view-cont">
<!--            <div class="vital-toolBar" style="height: 100%; width: 100%">-->
<!--                <div class="alarm-cont fw-500" style="background: var(&#45;&#45;select)">-->
<!--                    <p class="alarm-title display-flex">-->
<!--                        <span class="img"></span>-->
<!--                        <span class="alarm-text font-size-22">Monitoring</span>-->
<!--                    </p>-->
<!--                </div>-->
<!--            </div>            -->
            <div class="examine-toolBar none-alarm">        
                <div class="alarm-cont fw-500">
                    <p class="alarm-title display-flex">
<!--                        <span class="img"></span>-->
                        <span class="alarm-text">
                            <b id="contents-by-choice-arrhythmia-name">Monitoring</b>
                        </span>                        
                    </p>
<!--                    <p class="alarm-title display-flex">-->
<!--                        <span class="img"></span>-->
<!--                        <span class="alarm-text">-->
<!--                            <b>Alarm message</b> / -->
<!--                            <b>mm-dd tt:mm:ss</b>-->
<!--                        </span>                        -->
<!--                    </p>-->
<!--                    <p class="alarm-property">-->
<!--                        <span>longest</span> / -->
<!--                        <span>58beats</span> / -->
<!--                        <span>19.203s</span> / -->
<!--                        <span>182bpm (92~261)</span>-->
<!--                    </p>-->
                </div>
                <div class="vital-value display-flex">
                    <span class="span fw-500">Vital Record</span>
                    <div class="p ml-16 font-size-14" style="display: flex; width: 500px; gap: 15px;">
                        <p class="span" style="width: 53px;">
                            HR :
                            <b class="txt" id="contents-by-choice-arrhythmia-hr">-</b>
                        </p>
                        <p class="span" style="width: 55px;">
                            Resp:
                            <b class="txt" id="contents-by-choice-arrhythmia-resp">-</b>
                        </p>
                        <p class="span" style="width: 69px;">
                            SpO2 :
                            <b class="txt" id="contents-by-choice-arrhythmia-spo2">-</b>
                        </p>
                        <p class="span" style="width: 75px;">
                            Temp :
                            <b class="txt" id="contents-by-choice-arrhythmia-temp">-</b>
                        </p>
                        <p class="span" style="width: 130px;">
                            NBP :
                            <b class="txt" id="contents-by-choice-arrhythmia-nbp-systolic">-</b>/ <b class="txt" id="contents-by-choice-arrhythmia-nbp-diastolic">-</b> (<b class="txt" id="contents-by-choice-arrhythmia-nbp-pulse">-</b>)
                        </p> 
                        <p class="span" style="width: 44px">
                            PVC :
                            <b class="txt" id="contents-by-choice-arrhythmia-pvc">-</b>
                        </p>
                    </div>
                </div>
            </div>
            <div id='trend-chart-for-parent' class="graph-cont display-flex">
                <div class="left-cont side-cont">
                    <button class="button-for-scroll btn-timeline btn-time-prev" type="button" data-value='-10'>
                        <span class="icon-cont mr-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                        Prev 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">HR</p>    
                    </div>
                    <div class="range-cont resp-cont">
                        <p class="txt-high">RESP</p>    
                    </div>
                    <div class="range-cont sp02-cont">
                        <p class="txt-high">SpO2</p>
                    </div>
                    <div class="range-cont temp-cont">
                        <p class="txt-high">TEMP</p>    
                    </div>
                    <div class="range-cont nbp-cont">
                        <p class="txt-high">NBP</p>    
                    </div>
                    <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="prev"><-</button>
                    <div class='button-for-scroll' data-value='-10' style="background-image:url(/assets/images/theme/thync/icon/scrollbar-left-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px; cursor: pointer"></div>
                </div>
                <div class="graph-area">
                    <div id="trendChart" style="width:100%; height:100%;">챠트 처리중..</div>
                </div>
                <div class="right-cont side-cont">
                    <button class="button-for-scroll btn-timeline btn-time-next" type="button" data-value="10">
                        Next 
                        <span class="icon-cont ml-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">HR</p>    
                    </div>
                    <div class="range-cont resp-cont">
                        <p class="txt-high">RESP</p>    
                    </div>
                    <div class="range-cont sp02-cont">
                        <p class="txt-high">SpO2</p>
                    </div>
                    <div class="range-cont temp-cont">
                        <p class="txt-high">TEMP</p>    
                    </div>
                    <div class="range-cont nbp-cont">
                        <p class="txt-high">NBP</p>    
                    </div>
                    <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="next"><-</button>
                    <div class='button-for-scroll' data-value='10' style="background-image:url(/assets/images/theme/thync/icon/scrollbar-right-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px; cursor: pointer"></div>                    
                </div>
            </div>
            <div id='trend-arrhythmia-chart-for-parent' class="graph-cont display-flex" style="display: none">
                <div class="left-cont side-cont">
                    <button class="button-for-scroll btn-timeline btn-time-prev" type="button" data-value='-10'>
                        <span class="icon-cont mr-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                        Prev 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">HR</p>    
                    </div>
                    <div class="range-cont resp-cont" style="background-color: #8a9296; border-bottom: 0px;"></div>
                    <div class="range-cont sp02-cont" style="background-color: #b0babf; border-bottom: 0px;"></div>
                    <div class="range-cont temp-cont" style="background-color: #8a9296; border-bottom: 0px;"></div>
                    <div class="range-cont nbp-cont" style="background-color: #b0babf; border-bottom: 0px;"></div>
                    <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="prev"><-</button>
                    <div style="background-image:url(/assets/images/theme/thync/icon/scrollbar-left-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px;"></div>
                </div>
                <div class="graph-area">
                    <div id="trendChartForArrhythmia" style="width:100%; height:100%;">챠트 처리중..</div>
                </div>
                <div class="right-cont side-cont">
                    <button class="button-for-scroll btn-timeline btn-time-next" type="button" data-value="10">
                        Next 
                        <span class="icon-cont ml-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">HR</p>    
                    </div>
                    <div class="range-cont resp-cont" style="background-color: #8a9296; border-bottom: 0px;"></div>
                    <div class="range-cont sp02-cont" style="background-color: #b0babf; border-bottom: 0px;"></div>
                    <div class="range-cont temp-cont" style="background-color: #8a9296; border-bottom: 0px;"></div>
                    <div class="range-cont nbp-cont" style="background-color: #b0babf; border-bottom: 0px;"></div>
                    <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="next"><-</button>
                    <div style="background-image:url(/assets/images/theme/thync/icon/scrollbar-right-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px;"></div>
                </div>
            </div>
            <div class="examine-review-cont">
                <div class="thync-measurement-monitor" id="div{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode 'default'}}>
                    <div class="thync-measurement-info" data-unique-id="{{measurement.measurementCode}}">
                        <div class="ecg-wave-cont" id="chart-ecg" data-interval-term="50" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REVIEW.real.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.REVIEW.real.volt}}" data-stroke="#74DF00" data-stroke-width="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.other}}"  data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="url(/assets/images/theme/console/h_10strip_cell_25.png)" data-background-image-size="25px 25px"></div>                        
                    </div>
                </div>            
                <div class="strip-cont mt-8" style="position: relative">
<!--                    <div class="strip-toolBar">-->
<!--                        <p class="strip-detail display-flex" style="width: 300px;">&lt;!&ndash;Base Line : <span>-0.016</span>mV / Heart Rate Average : <span>54</span>&ndash;&gt;</p>-->
<!--                        <div class="strip-edit-cont display-flex" style="width: 350px;">-->
<!--                            <p class="caliper-cont">-->
<!--                                <span class="span mr-16">caliper</span>-->
<!--                                <button type="button" class="button-for-control btn-caliper btn-caliper-horizontal" data-event-type="moveForCaliper" data-event-value="horizontal" ></button>-->
<!--                                <button type="button" class="button-for-control btn-caliper btn-caliper-vertical ml-8" data-event-type="moveForCaliper" data-event-value="vertical"></button>-->
<!--                            </p>-->
<!--                            <div class="add-rhythm-cont display-flex">-->
<!--                                <button class="btn-rhythm btn-add-rhythm" type="button">add rhythm</button>-->
<!--&lt;!&ndash;                                <button class="btn-rhythm btn-quit" type="button">Quit</button>&ndash;&gt;-->
<!--&lt;!&ndash;                                <div class="select-box-add-rhythm select-box sort-type-select ml-8 disabled">&ndash;&gt;-->
<!--&lt;!&ndash;                                    <input type="hidden" class="check" name="" id="">&ndash;&gt;-->
<!--&lt;!&ndash;                                    <button type="button" class="select-box-label label font-size-14  default-select-color font-weight-500" id="">select</button>&ndash;&gt;-->
<!--&lt;!&ndash;                                    <ul class="select-box-add-rhythm-option-list option-list default-background font-size-14 default-select-color" >&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="AFIB">Afib</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="ASYSTOLE">Asystole</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="BRADY">Extreme Bradycardia</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="HIGH_HR">High Heart Rate</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="LOW_HR">Low Heart Rate</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="MISSED">Missed Beat</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="PAUSE">Pause</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="SVT">SVT</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="TACHY">Extreme Tachycardia</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="VT">VTach</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_BIGEMINY">Vent Bigeminy</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_MIN_HIGH">PVCs/min HIGH</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_NON_SUSTAIN">Non-sustain VT</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_PAIR">Pair PVCs</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_RHYTHM">Vent Rhythm</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_RUN_HIGH">Run PVCs High</li>&ndash;&gt;-->
<!--&lt;!&ndash;                                        <li class="select-box-add-rhythm-option-list-option-item option-item default-background default-select-color" data-code="V_TRIGEMINY">Vent Trigeminy</li>&ndash;&gt;-->

<!--&lt;!&ndash;                                    </ul>&ndash;&gt;-->
<!--&lt;!&ndash;                                </div>&ndash;&gt;-->
<!--&lt;!&ndash;                                <button class="btn-rhythm-select btn-rhythm-ok ml-8 selected" type="button">ok</button>&ndash;&gt;-->
<!--&lt;!&ndash;                                <button class="btn-rhythm-select btn-rhythm-delete ml-8" type="button">delete</button>&ndash;&gt;-->
<!--                            </div>-->
<!--                        </div>-->
<!--                    </div>-->
                    <div id="stripFor100" class="strip-ten-cont" style="height: 235px;"></div>
                    {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                    <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                    <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                    <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                    <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 20px; left: 25px; cursor: pointer">II</div>
                    <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 20px; left: 25px; cursor: pointer">
<!--                        <label class="radio-box-lead" style="padding: 3px;">-->
<!--                            <input type="radio" class="option-radio-box-lead" name="input-lead" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                            <span>I</span> -->
<!--                        </label>-->
<!--                        <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                            <input type="radio" class="option-radio-box-lead" name="input-lead" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                            <span>II</span>-->
<!--                        </label>-->
<!--                        <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                            <input type="radio" class="option-radio-box-lead" name="input-lead" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                            <span>III</span>-->
<!--                        </label>-->
                        <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                        <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                        <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                    </div>
                    {{/if}}
                    <div class="strip-mid-cont mt-8">
                        <div id="stripForMiddle0" class="mid-strip" style="height: 48px;"></div>                    
                        <div id="stripForMiddle1" class="mid-strip mt-4" style="height: 48px;"></div>                   
                        <div id="stripForMiddle2" class="mid-strip mt-4" style="height: 48px;"></div>                    
                    </div>
<!--                    <div id="stripForMiddle0" class="mid-strip" style="height: 48px;"></div>                    -->
<!--                    <div id="stripForMiddle1" class="mid-strip mt-4" style="height: 48px;"></div>                   -->
<!--                    <div id="stripForMiddle2" class="mid-strip mt-4" style="height: 48px;"></div>       -->
                </div>
            </div>
        </div>
        <div class="examine-control-cont">
            <div class="each-control-cont trend-scale-cont">
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.ZOOM.IN}} / {{LANGUAGE.MONITORING_REVIEW.WORD.ZOOM.OUT}}<br><span class="font-size-10">({{LANGUAGE.MONITORING_REVIEW.WORD.MOUSE_WHEEL}} ↑,↓)</span></p>
                    <div class="control-cont trend-scale">
                        <button type="button" class="btn-scale btn-scale-decrease">-</button>
                        <div class="control-slider-cont">
                            <ul class="detail-list">
                                <li data-range='6' data-range-pt='0' class="active" style='cursor: pointer'>6h</li>
                                <li data-range='12' data-range-pt='1' style='cursor: pointer'>12h</li>
                                <li data-range='18' data-range-pt='2' style='cursor: pointer'>18h</li>
                                <li data-range='24' data-range-pt='3' style='cursor: pointer'>24h</li>
                                <li data-range='48' data-range-pt='4' style='cursor: pointer'>48h</li>
                                <li data-range='72' data-range-pt='5' style='cursor: pointer'>72h</li>
                            </ul>
                            <input type="range" min="0" max="5" value="0" step="1" class="scale-range" id="scale-range"/>
                        </div>
                        <button type="button" class="active btn-scale btn-scale-increase">+</button>
                    </div>
                </div>
                <div class="cont mt-16">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_TO}}</p>
                    <div class="control-cont date-control-cont">
<!--                        <button class="btn-prev-day btn-date-control">-->
<!--                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class=" mr-4" alt="left arrow" />-->
<!--                            Prev day-->
<!--                        </button>-->
                        <div class="search-date"> 
                            <button type="button" class="button-for-calender calendar_btn">
                                <span class="icon"></span>
                            </button>
                        </div>
                        <input type="text" id='date-move' style="border-radius: 4px; border: 1px solid var(--select); width: 120px; height: 32px; font-size: var(--font-size-small); line-height: 1; color: var(--select); text-align: center;" readonly="true" disabled>
                        <button class="button-for-jump btn-date-control" style="width: 50px;">
                            Move
                        </button>
<!--                        <button class="btn-next-day btn-date-control">-->
<!--                            Next day-->
<!--                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class=" ml-4" alt="left arrow" />-->
<!--                        </button>-->
                    </div>
                </div>
            </div>
            <div class="each-control-cont trend-type-cont">
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.ARRHYTHMIA_TIMELINE}}</p>
                    <div class="slider-cont ml-12">
                        <label class="slider-box">
                            <input id='button-for-arrhythmia' type="checkbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="cont mt-16" style="flex-direction: column; align-items: flex-start">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.ARRHYTHMIA_CATEGORY}}</p>
                    <div id="arrhythmia-category-select-box" class="select-box ward default-background" style="width: 100%; margin-left: 0px;">
                        <button type="button" class="label font-size-14 default-select-color font-weight-500" data-code="{{CONSTANTS.REVIEW_CATEGORY.CODE.ALL-ALARMS}}">{{constantsParsing CONSTANTS.REVIEW_CATEGORY CONSTANTS.REVIEW_CATEGORY.CODE.ALL-ALARMS}}</button>
                        <ul class="option-list default-background font-size-14 default-select-color" style="top: -3px; width: 160px; display: none;">
                            {{#each CONSTANTS.REVIEW_CATEGORY.CODE}}
                            <li class="option-item default-background default-select-color" data-code="{{this}}" data-type="arrhythmia-category">{{constantsParsing ../CONSTANTS.REVIEW_CATEGORY this}}</li>
                            {{/each}}
                            
                        </ul> 
                    </div>
                </div>                
<!--                <div class="cont cont-align-top mt-20">-->
<!--                    <p class="left">트랜드 항목선택</p>-->
<!--                    <div class="control-cont expect-trend-type mt-8">-->
<!--                        <div class="div">-->
<!--                            <p class="default-chk checkbox-box">-->
<!--                                <i></i>-->
<!--                                <span class="ml-8">ECG</span>-->
<!--                            </p>-->
<!--                        </div>-->
<!--                        <div class="div">-->
<!--                            <label class="checkbox-box disabled" for="chk-resp">-->
<!--                                <input type="checkbox" id="chk-resp" disabled>-->
<!--                                <i></i>-->
<!--                                <span class="ml-8">RESP</span>-->
<!--                            </label>-->
<!--                        </div>-->
<!--                        <div class="div">-->
<!--                            <label class="checkbox-box" for="chk-sp02">-->
<!--                                <input type="checkbox" id="chk-sp02">-->
<!--                                <i></i>-->
<!--                                <span class="ml-8">SP02</span>-->
<!--                            </label>-->
<!--                        </div>-->
<!--                        <div class="div">-->
<!--                            <label class="checkbox-box" for="chk-temp">-->
<!--                                <input type="checkbox" id="chk-temp">-->
<!--                                <i></i>-->
<!--                                <span class="ml-8">TEMP</span>-->
<!--                            </label>-->
<!--                        </div>-->
<!--                        <div class="div">-->
<!--                            <label class="checkbox-box" for="chk-nbp">-->
<!--                                <input type="checkbox" id="chk-nbp">-->
<!--                                <i></i>-->
<!--                                <span class="ml-8">NBP</span>-->
<!--                            </label>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </div>-->
            </div>
            <div class="each-control-cont history-type-cont">
                <div class="cont" style="flex-direction: column; align-items: flex-start">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.SEARCH_PAST_RECORDINGS}}</p>
                    <div id="measurement-history-select-box" class="select-box ward default-background" style="width: 100%; margin-left: 0px;">
                        <button type="button" class="label font-size-14 default-select-color font-weight-500" data-code="{{choiceMeasurement.measurementCode}}">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{choiceMeasurement.parsingEndDateTime}}</button>
                        <ul class="option-list default-background font-size-14 default-select-color" style="top: -3px; width: 160px; display: none;">
                            {{#each historyMeasurements}}
                            <li class="option-item default-background default-select-color" data-code="{{this.measurementCode}}" data-type="measurement-history">{{../LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{this.parsingEndDateTime}}</li>
                            {{/each}}
                        </ul> 
                    </div>
                </div>
            </div>
            <div class="each-control-cont strip-option-cont">
                <div class="cont">
                    <p class="left">Scale</p>
                    <div class="control-cont scale-control">
                        <button type="button" class="button-for-control btn" data-event-type="changeForRange" data-event-value="5">5 mm/mv</button>
                        <button type="button" class="button-for-control btn selected" data-event-type="changeForRange" data-event-value="10">10 mm/mv</button>
                        <button type="button" class="button-for-control btn" data-event-type="changeForRange" data-event-value="20">20 mm/mv</button>
                        <button type="button" class="button-for-control btn" data-event-type="changeForTerm" data-event-value="40">6.25 mm/s</button>
                        <button type="button" class="button-for-control btn" data-event-type="changeForTerm" data-event-value="20">12.5 mm/s</button>
                        <button type="button" class="button-for-control btn selected" data-event-type="changeForTerm" data-event-value="10">25.0 mm/s</button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">Baseline<br><span class="font-size-10">({{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_WITH}}} ↑, ↓)</span></p>
                    <div class="control-cont baseline-control">
                        <button type="button" class="button-for-control btn btn-baseline-move btn-baseline-up" data-event-type="moveForBaseLine" data-event-value="1">
                            <img src="/assets/images/theme/{{THEME}}/icon/arrow-left.svg" alt="↑ icon" />↑</button>
<!--                        <button type="button" class="btn btn-baseline-set" style=" border-color: var(&#45;&#45;disabled); color: var(&#45;&#45;default); background: var(&#45;&#45;disabled)">-->
<!--                            <img src="/assets/images/theme/{{THEME}}/icon/ok.svg" alt="ok icon" class="mr-8" />-->
<!--                            set-->
<!--                        </button>-->
                        <button type="button" class="button-for-control btn btn-baseline-move btn-baseline-down" data-event-type="moveForBaseLine" data-event-value="-1"><img src="/assets/images/theme/{{THEME}}/icon/arrow-left.svg" alt="↓ icon" />↓</button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_STRIP}}<br><span class="font-size-10">({{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_WITH}}} ←, →)</span></p>
                    <div class="control-cont strip-control-cont">
                        <button type="button" class="button-for-control btn btn-strip-left ten" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="10">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="mr-4" alt="arrow icon" />
                            10 sec
                        </button>
                        <button type="button" class="btn btn-play" data-play-type="left" data-play-speed="1" style="width: 18px;">
                            ◀
                        </button>
                        <button type="button" class="btn btn-play selected" data-play-type="pause" style="width: 18px; margin-left: -3px; margin-right: -3px;">
                            Ⅱ
                        </button>
                        <button type="button" class="btn btn-play" data-play-type="right" data-play-speed="1" style="width: 18px;">
                            ▶
                        </button>
<!--                        <button type="button" class="btn btn-play" data-play-type="right" data-play-speed="2" style="width: 18px; margin-left: -3px;">-->
<!--                            <span style="margin-left: 3px;">▶</span>-->
<!--                            <span style="margin-left: -8px; margin-top: -12px; font-size: 10px;">X2</span>-->
<!--                        </button>-->
<!--                        <button type="button" class="btn btn-play-pause btn-play">-->
<!--                            Play-->
<!--                            <span class="icon"></span>-->
<!--                        </button>-->
<!--                        <button type="button" class="btn btn-play-pause btn-pause" style="border-color: var(&#45;&#45;disabled); color: var(&#45;&#45;default); background: var(&#45;&#45;disabled)">-->
<!--                            Pause-->
<!--                            <span class="icon"></span>-->
<!--                        </button>-->
                        <button type="button" class="button-for-control btn btn-strip-right tem" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="10">
                            10 sec
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_TO_CLOSE_ALARM}}<br><span class="font-size-10">(ctrl + ←, →)</span></p>
                    <div class="control-cont move-near-control-cont">
                        <button type="button" class="button-for-control btn btn-go-alarm-left" data-event-type="moveForArrhythmia" data-event-value="prev">←</button>
                        <button type="button" class="button-for-control btn btn-go-alarm-right" data-event-type="moveForArrhythmia" data-event-value="next">→</button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">Caliper</p>
                    <p class="control-cont">
                        <button type="button" class="button-for-control btn-caliper btn-caliper-horizontal" data-event-type="moveForCaliper" data-event-value="horizontal" ></button>
                        <button type="button" class="button-for-control btn-caliper btn-caliper-vertical" data-event-type="moveForCaliper" data-event-value="vertical"></button>
                    </p>
                </div>
                <div class="cont">
                    <p class="left">Rhythm</p>
                    <div class="control-cont">
                        <button type="button" class="btn btn-rhythm btn-add-rhythm" style="width:136px;">Add</button>
                    </div>
                </div>
            </div>
            <div class="each-control-cont strip-mid-option-cont">
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_MID_STRIP}}<br><span class="font-size-10">(shift + ←, →)</span></p>
                    <div class="control-cont mid-strip-move" data-event-type="moveForEcgMove" data-event-value="prev">
                        <button type="button" class="button-for-control btn btn-strip-left middle" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="middle">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="mr-4 img" alt="arrow icon" />
                            Prev
                        </button>
                        <button type="button" class="button-for-control btn btn-strip-right middle" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="middle">
                            Next
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4 img" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont mt-20">
                    <p class="left">Mid strip length</p>
                    <div class="control-cont mid-strip-length">
                        <button type="button" class="button-for-control btn" data-event-type="changeForMiddleRange" data-event-value="90">30 sec</button>
                        <button type="button" class="button-for-control btn selected" data-event-type="changeForMiddleRange" data-event-value="180">60 sec</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;