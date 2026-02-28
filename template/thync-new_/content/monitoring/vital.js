"use strict";

export const index = `
    <section class="vital-monitoring-cont">
        <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                <img src="/assets/images/theme/default/loading.gif" alt="">    
            </div>                
        </div> 
    </section>
`;
export const dataTableForContent = `
        <div class="vital-toolBar emergency-alarm">
            <div class="alarm-cont fw-500">
                <p class="alarm-title display-flex">
                    <span class="img"></span>
                    <span class="alarm-text font-size-22">Alarm message</span>
                </p>
                <div class="time-status display-flex">
                    <p>Last alarm : <span>22.10.12. 14:43:25</span></p>
                    <button class="btn" type="button"><span class="icon"></span>경보해제</button>
                </div>
            </div>
            <div class="scale-cont">
                <p>Scale</p>
                <button class="btn" type="button">AUTO</button>
            </div>
            <div class="recording-cont">
                <p>현재 파형 기록</p>
                <button class="btn" type="button">레코딩</button>
            </div>
        </div>
        <div class="vitals-cont thync-measurement-monitor" id="div{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode 'default'}}>
            <div class="thync-measurement-info" data-unique-id="{{measurement.measurementCode}}">
                <div class="hr-cont vital-type-cont display-flex">
                    <div class="vital-wave" style="width:1232px;">
                        <div class="title-cont">
                            <p class="title">HR Wave</p>
                            <p class="title-txt">10 Sec, 128Hz</p>
                        </div>
                        <div class="wave-cont" id="chart-ecg" data-time-seconds="10"></div>
                    </div>
                    <div class="vital-detail" style="width:184px;">
                        <div class="title-cont">
                            <p class="title">HR</p>
                            <button class="btn-alarm" type="button"><span class="icon"></span></button>
                        </div>
                        <div class="wave-cont display-flex">
                            <div class="left">
                                <p class="detail-title">LIMIT</p>
                                <p class="font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</p>
                                <p class="font-family-bebas mt-4" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</p>
                            </div>
                            <div class="right">
                                <p class="detail-title">BPM</p>
                                <p class="font-family-bebas" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</p>
                            </div>
                        </div>
                    </div>
                    <div class="trend-cont" style="width:432px;">
                        <div class="title-cont">
                            <p class="title">Trend</p>
                        </div>
                        <div class="wave-cont" id="trend-ecg"></div>
                    </div>
                </div>
                <div class="resp-cont vital-type-cont display-flex">
                    <div class="vital-wave" style="width:1232px;">
                        <div class="title-cont">
                            <p class="title">RESP Wave</p>
                            <p class="title-txt">9.5 Sec, 128Hz</p>
                        </div>
                        <div class="wave-cont" id="chart-resp" data-time-seconds="10"></div>
                    </div>
                    <div class="vital-detail" style="width:184px;">
                        <div class="title-cont">
                            <p class="title">RESP</p>
                            <button class="btn-alarm" type="button"><span class="icon"></span></button>
                        </div>
                        <div class="wave-cont display-flex">
                            <div class="left">
                                <p class="detail-title">LIMIT</p>
                                <p class="font-family-bebas" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</p>
                                <p class="font-family-bebas mt-4" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</p>
                            </div>
                            <div class="right">
                                <p class="detail-title">BPM</p>
                                <p class="font-family-bebas" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</p>
                            </div>
                        </div>
                    </div>
                    <div class="trend-cont" style="width:432px;">
                        <div class="title-cont">
                            <p class="title">Trend</p>
                        </div>
                        <div class="wave-cont" id="trend-resp"></div>
                    </div>
                </div>
                <div class="spO2-cont vital-type-cont display-flex">
                    <div class="vital-wave" style="width:1232px;">
                        <div class="title-cont">
                            <p class="title">SpO2 Wave</p>
                            <p class="title-txt">9.5 Sec, 128Hz</p>
                        </div>
                        <div class="wave-cont" id="chart-spo2" data-time-seconds="10"></div>
                    </div>
                    <div class="vital-detail" style="width:184px;">
                        <div class="title-cont">
                            <p class="title">SpO2</p>
                            <button class="btn-alarm" type="button"><span class="icon"></span></button>
                        </div>
                        <div class="wave-cont display-flex">
                            <div class="left">
                                <p class="detail-title">LIMIT</p>
                                <p class="font-family-bebas"></p>
                                <p class="font-family-bebas mt-4" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</p>
                            </div>
                            <div class="right">
                                <p class="detail-title">%</p>
                                <p class="font-family-bebas" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</p>
                            </div>
                        </div>
                    </div>
                    <div class="trend-cont" style="width:432px;">
                        <div class="title-cont">
                            <p class="title">Trend</p>
                        </div>
                        <div class="wave-cont" id="trend-spo2"></div>
                    </div>
                </div>
                <div class="vitals-type-cont display-flex">
                    <div class="nbp-cont vital-type-cont display-flex">
                        <div class="vital-wave" style="width:568px;">
                            <div class="title-cont">
                                <p class="title">NBP</p>
                                <p class="title-txt">Last measurement : <span id="value-nbpRecordDateTime">{{dateParsingForFormat measurement.measurementAlarmSetting.nowValue.nbpRecordDateTime 'yyyy-MM-dd HH:mm:ss'}}</span></p>
                            </div>
                            <div class="wave-cont display-flex">
                                <div class="right" style="width:184px;">
                                    <p class="detail-title" id="value-nbpSystolic">SYS mmHg</p>
                                    <p class="font-family-bebas">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</p>
                                </div>
                                <div class="right" style="width:184px;">
                                    <p class="detail-title">dia mmHg </p>
                                    <p class="font-family-bebas" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</p>
                                </div>
                                <div class="right" style="width:200px;">
                                    <p class="detail-title">Pulse BPM</p>
                                    <p class="font-family-bebas">(<span class="font-family-bebas" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</span>)</p>
                                </div>
                            </div>
                        </div>
                        <div class="trend-cont" style="width:432px;">
                            <div class="title-cont">
                                <p class="title">Trend</p>
                            </div>
                            <div class="wave-cont" id="trend-nbp"></div>
                        </div>
                    </div>
                    <div class="vital-type-cont display-flex hr-cont">
                        <div class="vital-detail" style="width:116px;">
                            <div class="title-cont">
                                <p class="title">PVC</p>
                            </div>
                            <div class="wave-cont">
                                <div class="right">
                                    <p class="detail-title">Min</p>
                                    <p class="font-family-bebas" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="vital-type-cont display-flex ews-cont">
                        <div class="vital-detail" style="width:116px;">
                            <div class="title-cont">
                                <p class="title">EWS</p>
                                <span class="img"></span>
                            </div>
                            <div class="wave-cont">
                                <div class="right">
                                    <p class="detail-title">Level</p>
                                    <p class="font-family-bebas" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="vital-type-cont display-flex temp-cont">
                        <div class="vital-detail" style="width:184px;">
                            <div class="title-cont">
                                <p class="title">Temp</p>
                                <button class="btn-alarm" type="button"><span class="icon"></span></button>
                            </div>
                            <div class="wave-cont display-flex">
                                <div class="left">
                                    <p class="detail-title">LIMIT</p>
                                    <p class="font-family-bebas" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</p>
                                    <p class="font-family-bebas mt-4" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</p>
                                </div>
                                <div class="right">
                                    <p class="detail-title">°C</p>
                                    <p class="font-family-bebas" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</p>
                                </div>
                            </div>
                        </div>
                        <div class="trend-cont" style="width:432px;">
                            <div class="title-cont">
                                <p class="title">Trend</p>
                            </div>
                            <div class="wave-cont" id="trend-temp"></div>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
        <div class="vital-input-wrap display-flex">
            <div class="type-input-cont">
                <p class="txt fw-500 font-size-12">체온 수동입력</p>
                <div class="manual-input ml-24">
                    <div class="input-cont disabled">
                        <div class="display-flex input-div">
                            <input class="input" type="number" min="34" max="42" step="0.1" value="37.5" style="width:38px;" />
                            <span>°C</span>
                        </div>
                        <div class="btn_cont">
                            <button class="btn btn-up" type="button"><span class="icon"></span></button>
                            <button class="btn btn-down" type="button"><span class="icon"></span></button>
                        </div>
                    </div>
                    <button class="btn-save disabled" type="button">
                        <span class="icon"></span> save
                    </button>
                </div>
            </div>
            <div class="type-input-cont sp02-input-cont">
                <p class="txt fw-500 font-size-12">Sp02 수동입력</p>
                <div class="manual-input ml-24">
                    <div class="input-cont disabled">
                        <div class="display-flex input-div">
                            <input class="input" type="number" step="1" min="0" max="200" value="100" style="width:28px;" />
                            <span>%</span>
                        </div>
                        <div class="btn_cont">
                            <button class="btn btn-up" type="button"><span class="icon"></span></button>
                            <button class="btn btn-down" type="button"><span class="icon"></span></button>
                        </div>
                    </div>
                    <button class="btn-save disabled" type="button">
                        <span class="icon"></span> save
                    </button>
                </div>
            </div>
            <div class="type-input-cont nbp-input-cont">
                <p class="txt fw-500 font-size-12">혈압 수동입력</p>
                <div class="select-box sort-type-select default-background ml-24">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">NBP</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                        <li class="option-item default-background default-select-color" data-code="1">NBP</li>
                        <li class="option-item default-background default-select-color" data-code="2">NIBP</li>
                        <li class="option-item default-background default-select-color" data-code="2">NABP</li>
                    </ul>
                </div>
                <p class="txt fw-500 font-size-12 ml-24">SYS</p>
                <div class="manual-input ml-8 width-wide">
                    <div class="input-cont disabled">
                        <div class="display-flex input-div">
                            <input class="input" type="number" step="1" min="0" max="200" value="128" style="width:28px;" />
                            <span>mmHg</span>
                        </div>
                        <div class="btn_cont">
                            <button class="btn btn-up" type="button"><span class="icon"></span></button>
                            <button class="btn btn-down" type="button"><span class="icon"></span></button>
                        </div>
                    </div>
                </div>
                <p class="txt fw-500 font-size-12 ml-24">DIA</p>
                <div class="manual-input ml-8 width-wide">
                    <div class="input-cont disabled">
                        <div class="display-flex input-div">
                            <input class="input" type="number" step="1" min="0" max="200" value="72" style="width:28px;" />
                            <span>mmHg</span>
                        </div>
                        <div class="btn_cont">
                            <button class="btn btn-up" type="button"><span class="icon"></span></button>
                            <button class="btn btn-down" type="button"><span class="icon"></span></button>
                        </div>
                    </div>
                </div>
                <p class="txt fw-500 font-size-12 ml-24">Pulse</p>
                <div class="manual-input ml-8">
                    <div class="input-cont disabled">
                        <div class="display-flex input-div">
                            <input class="input" type="number" step="1" min="0" max="200" value="88" style="width:28px;" />
                            <span>BPM</span>
                        </div>
                        <div class="btn_cont">
                            <button class="btn btn-up" type="button"><span class="icon"></span></button>
                            <button class="btn btn-down" type="button"><span class="icon"></span></button>
                        </div>
                    </div>
                </div>
                <div class="manual-input">
                    <button class="btn-save disabled" type="button">
                        <span class="icon"></span> save
                    </button>
                </div>
            </div>
            <button class="btn btn-manual-lookup fw-500 font-size-14">
                <img src="/assets/images/theme/thync/icon/report.svg" alt="입력 아이콘" />
                수동입력정보 조회
            </button>
        </div>
`;
