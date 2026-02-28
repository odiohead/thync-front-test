"use strict";

export const index = `
    <style>
    .strip-detail-toolBar.none-alarm .alarm-cont {
        background: linear-gradient(90deg, #9a9a9a 0%, #888 100%);
        color: var(--select);
    }
    
    .strip-option-cont .btn-strip-left img {
        transform: rotate(90deg);
    }
    .strip-option-cont .btn-strip-right img {
        transform: rotate(270deg);
    }
    .strip-option-cont .strip-control-cont .btn-play-pause .icon {
        width: 16px;
        height: 16px;
        margin-left: 2px;
    }
    .strip-option-cont .strip-control-cont .btn-play-pause .icon:before {
        display: block;
        content: '';
        width: 16px;
        height: 16px;
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: 100%;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: 100%;
        background: var(--white);
    }
    .strip-option-cont .strip-control-cont .btn-pause .icon:before {
        mask-image: url(/assets/images/theme/thync/icon/pause.svg);
        -webkit-mask-image: url(/assets/images/theme/thync/icon/pause.svg);
    }
    .recording-detail-cont .recording-detail-toolBar .btn-contain-report.selected .txt {
        color: var(--white);
    } 
    </style>
    <seciton class="recording-detail-cont">
        {{{loading}}}
    </seciton>              
`;

export const contents = `
        <div class="detail-strip-cont">
            <input type="text" id="choiceEventDateTime" style="display: none">
            <div class="recording-detail-toolBar">
                <a class="btn-go-back font-size-16 fw-500 px-12">{{LANGUAGE.MONITORING_RECORDING.BUTTON.ALARM_LIST}}</a>
                <div class="btn-cont">
                    <button type="button" class="btn btn-delete-alarm">{{LANGUAGE.MONITORING_RECORDING.BUTTON.DELETE_PRESENT_ALARM}}</button>
                    <button type="button" class="btn btn-contain-report ml-8 {{#customIf CONST.REPORT_TYPE.CODE.PRINT "===" bioSignalEvent.report}}selected{{/customIf}}">
                        {{#customIf CONST.REPORT_TYPE.CODE.NONE "===" bioSignalEvent.report}}
                        <span class="txt">{{LANGUAGE.MONITORING_RECORDING.WORD.ADD_TO_REPORT}}</span>
                        {{else}}
                        <span class="txt contain">{{LANGUAGE.MONITORING_RECORDING.WORD.ADDED_TO_REPORT}}</span>
                        {{/customIf}}
                    </button>
                </div>
            </div>
            <div class="strip-detail-cont">
                <div class="strip-detail-toolBar {{bioSignalEvent.parsingForClass}}"> 
                    <div class="left display-flex" style="margin-left: -8px">
                        {{#customIf virtualNumber '!==' 0}}
                        <div class="numbering">
                            <span>{{virtualNumber}}</span>/<span>{{totalCount}}</span>
                        </div>
                        {{/customIf}}
                        <div class="alarm-cont">
                            <p class="alarm-text">
                                <span>{{bioSignalEvent.parsingForAlarmName}}</span> / 
                                <span>{{bioSignalEvent.eventDateTime}}</span>
                            </p>
<!--                            <p class="alarm-property">-->
<!--                                <span>longest</span> / -->
<!--                                <span>58beats</span> / -->
<!--                                <span>19.203s</span> / -->
<!--                                <span>182bpm (92~261)</span>-->
<!--                            </p>-->
                        </div>
                    </div>
                    <div class="vital-record-cont display-flex">
                        <span class="span fw-500">Vital Record</span>
                        <p class="p ml-8">
                            {{#if bioSignalEvent.bioSignalLastSimpleData}}
                            <span class="span">HR :<b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.hr}}</b></span>
                            <span class="span" style="margin-left: 10px">PVC :<b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.pvcCount}}</b></span>
                            <span class="span" style="margin-left: 10px">Resp :<b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.resp}}</b></span>
                            <span class="span" style="margin-left: 10px">Sp02 :<b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.spo2}}</b></span>
                            <span class="span" style="margin-left: 10px">Temp :<b class="txte">{{bioSignalEvent.bioSignalLastSimpleData.temp}}</b></span>
                            <span class="span">NBP :
                                <b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.systolic}}</b>/ <b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.diastolic}}</b> (<b class="txt">{{bioSignalEvent.bioSignalLastSimpleData.pulse}}</b>)
                            </span>
                            {{else}}
                            <span class="span">Value :<b class="txt">{{bioSignalEvent.value}}</b></span>
                            <span class="span" style="margin-left: 10px">Min :<b class="txt">{{bioSignalEvent.minValue}}</b></span>
                            <span class="span" style="margin-left: 10px">Max :<b class="txt">{{bioSignalEvent.maxValue}}</b></span>
                            {{/if}}
                        </p>
                    </div>
                </div>
                <div class="strip-cont" style="margin-top: 0px;">
                    <div id="stripFor100" class="strip-ten-cont" style="width: 100%; height: 233px;"></div>
                    <div class="strip-mid-cont mt-8">
                        <div id="stripForMiddle0" class="mid-strip" style="height: 48px;"></div>                    
                        <div id="stripForMiddle1" class="mid-strip mt-4" style="height: 48px;"></div>                   
                        <div id="stripForMiddle2" class="mid-strip mt-4" style="height: 48px;"></div>  
                    </div>
                </div>
            </div>
        </div>
        <div class="detail-control-cont">
            <div class="each-control-cont alarm-edit-cont">
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_RECORDING.WORD.EDIT_ALARM}}</p>
                    <div class="control-cont">
                        <button type="button" class="btn btn-edit-alarm font-size-14" style="width: 208px;" data-type-code="{{bioSignalEvent.alarmCode}}" data-unique-code="" data-unique-id="{{bioSignalEvent.bioSignalEventId}}" data-start-seconds="{{bioSignalEvent.dataStartSeconds}}" data-end-seconds="{{bioSignalEvent.dataEndSeconds}}" data-event-type="{{bioSignalEvent.parsingForEventType}}">
                            <img src="/assets/images/theme/{{THEME}}/icon/setting-room.svg" alt="알람 편집 아이콘" class="mr-8" />
                            {{LANGUAGE.MONITORING_RECORDING.BUTTON.EDIT_ALARM2}}
                        </button>
                    </div>
                </div>
            </div>
            <div class="each-control-cont alarm-print-cont">
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_RECORDING.WORD.PRINT_ALARM}}</p>
                    <div class="control-cont">
                        <button type="button" class="btn btn-print font-size-14" style="width: 208px;">Print</button>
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
                <div class="cont move-strip-cont">
                    <p class="left">{{LANGUAGE.BASE.WORD.MOVE_STRIP}}<br><span class="font-size-10">({{{LANGUAGE.BASE.WORD.MOVE_WITH}}} ←, →)</span></p>
                    <div class="control-cont strip-control-cont">
                        <button type="button" class="button-for-control btn btn-strip-left" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="10">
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
                        <!--<button type="button" class="btn btn-play-pause btn-play">
                            Play
                            <span class="icon"></span>
                        </button>-->
<!--                        <button type="button" class="btn btn-play-pause btn-pause" style="border-color: var(&#45;&#45;disabled); color: var(&#45;&#45;default); background: var(&#45;&#45;disabled)">-->
<!--                            Pause-->
<!--                            <span class="icon"></span>-->
<!--                        </button>-->
                        <button type="button" class="button-for-control btn btn-strip-right" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="10">
                            10 sec
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">{{LANGUAGE.MONITORING_REVIEW.WORD.MOVE_MID_STRIP}}<br><span class="font-size-10">(shift + ←, →)</span></p>
                    <div class="control-cont mid-strip-move">
                        <button type="button" class="button-for-control btn btn-strip-left" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="middle">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="mr-4 img" alt="arrow icon" />
                            Prev
                        </button>
                        <button type="button" class="button-for-control btn btn-strip-right" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="middle">
                            Next
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4 img" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">mid strip length</p>
                    <div class="control-cont mid-strip-length">
                        <button type="button" class="button-for-control btn" data-event-type="changeForMiddleRange" data-event-value="90">30 sec</button>
                        <button type="button" class="button-for-control btn selected" data-event-type="changeForMiddleRange" data-event-value="180">60 sec</button>
                    </div>
                </div>
            </div>
        </div>              
`;