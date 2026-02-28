"use strict";
export const defaultHeader =`
<div class="display-flex header-detail-monitoring">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">모니터링</h2>
    </div> 
    <div class="display-flex sort-type">       
        <p class="default-disable-color font-size-12 text-vertical-middle  p" >환자 정렬방식</p>                    
        <div class="select-box sort-type-select default-background">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">실시간 위험도 순서로 정렬</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="all">실시간 위험도 순서로 정렬</li>
                <li class="option-item default-background default-select-color" data-code="bed">병실별로 정렬</li>                     
            </ul>
        </div>                
    </div>
    <div class="display-flex view-type">
        <p class="default-disable-color font-size-12 text-vertical-middle p">View Mode</p>     
        <div class="display-flex view-type-button">
            <span class="img-btn card-view-btn selected"></span>
            <span class="img-btn list-view-btn" ></span>
        </div>            
    </div>
    <div class="display-flex monitor-status " style="padding-top: 8px;">
        <p class="p default-disable-color font-size-12 text-vertical-middle">모니터링 현황</p>        
        <div class="bar-chart " style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data measurementPercentNumber" style="width:0%;"></div>
        </div>
        <p class="p  default-data-color font-size-12 bar-chart-text measurementPercentString" >-%</p>
        <p class="p  font-size-12 default-disable-color status" style="margin-left: 23px;"><span class="default-data-color display-contents measurementCount">-</span> / <span class="display-contents totalCount">-</span> bed</p>        
    </div>
    <div class="display-flex patient-search">
        <div class="default-background common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="환자명 혹은 환자코드를 입력해 주세요">
        </div>
        <div class="display-flex bar-chart-background header-info-color patient-add-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/sign-up.png"><p class="font-size-14 font-weight-500 p">신규환자 등록</p></div>          
    </div>     
</div>
`;
export const subHeader =`
    <div class="thync-measurement-monitor-for-header patient-device-info display-flex header-detail-patient">
        <a class="btn-back">
            <img src="/assets/images/theme/thync/icon/arrow-left.svg" alt="모니터링 메인화면 가기 버튼 이미지" />
        </a>
        <div class="sub-patient-detail-info display-flex">회원 정보 로딩중..</div>
        <div class="alarm-setting display-flex">
            <!-- none/off/emergency-alarm/urgency-alarm/less-urgency-alarm -->
            <button class="btn btn-alarm-toggle urgency-alarm ml-8" type="button">
                <span class="icon"></span>
                <span class="txt fw-500 ml-8">+<b>9</b></span>
            </button>
            <a class="btn-common btn-alarm-setting ml-8">
                <img src="/assets/images/theme/thync/icon/setting-alarm-black.svg" alt="알림설정 아이콘" />
                알람설정
            </a>
            <a class="btn-common btn-patient-edit ml-8">
                <img src="/assets/images/theme/thync/icon/enroll.svg" alt="환자정보 수정 아이콘" />
                환자정보 수정
            </a>
        </div>
    </div>
`;
export const indexForLayoutCard = `
<section class="monitoring-cont card">
    <article>
        <div class="toggle-list selected emergency" >
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                    Current alarm
                    <span class="span">(<b class="alarm-count">13</b>)</span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type emergency-alarm">
                        <span class="dot"></span>
                        *** Red alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type urgency-alarm">
                        <span class="dot"></span>
                        ** Orange alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type less-urgency-alarm">
                        <span class="dot"></span>
                        * Yellow alarm :
                        <span class="count-number">2</span>
                    </p>      
                </div>
            </div> 
            <div class="option-list" id="">
                <div class="patient-card-list" id="emergencyListView">
                   
                </div>
                <div class="patient-card-list" id="orangeListView">
                       
                </div>
                <div class="patient-card-list" id="yellowListView">
                       
                </div>           
            </div>
        </div>    
        <div class="toggle-list selected vitalize monitoring">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                    Monitoring
                    <span class="span">(<b class="alarm-count">-</b>)</span>
                </p>
            </div>    
            <div class="patient-card-list option-list" id="monitoringListView">
                <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                        <img src="/assets/images/theme/default/loading.gif" alt="">    
                    </div>                
                </div>
            </div>           
        </div>      
    </article>
 </section>
`;
export const index = `
<section class="monitoring-cont card">
    <article>
        <div class="toggle-list selected vitalize monitoring">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                    Monitoring
                    <span class="span">(<b class="alarm-count">-</b>)</span>
                </p>
            </div>    
            <div class="patient-card-list option-list" id="monitoringListView">
                <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                        <img src="/assets/images/theme/default/loading.gif" alt="">    
                    </div>                
                </div>
            </div>           
        </div>      
    </article>
 </section>
`;
export const vital = `
    <section class="vital-monitoring-cont">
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
        <div class="vitals-cont">
            <div class="hr-cont vital-type-cont display-flex alarm">
                <div class="vital-wave" style="width:1232px;">
                    <div class="title-cont">
                        <p class="title">HR Wave</p>
                        <p class="title-txt">9.5 Sec, 128Hz</p>
                    </div>
                    <div class="wave-cont"></div>
                </div>
                <div class="vital-detail" style="width:184px;">
                    <div class="title-cont">
                        <p class="title">HR</p>
                        <button class="btn-alarm" type="button"><span class="icon"></span></button>
                    </div>
                    <div class="wave-cont display-flex">
                        <div class="left">
                            <p class="detail-title">LIMIT</p>
                            <p class="font-family-bebas">160</p>
                            <p class="font-family-bebas mt-4">55</p>
                        </div>
                        <div class="right">
                            <p class="detail-title">BPM</p>
                            <p class="font-family-bebas">82</p>
                        </div>
                    </div>
                </div>
                <div class="trend-cont" style="width:432px;">
                    <div class="title-cont">
                        <p class="title">Trend</p>
                    </div>
                    <div class="wave-cont">
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="resp-cont vital-type-cont display-flex">
                <div class="vital-wave" style="width:1232px;">
                    <div class="title-cont">
                        <p class="title">RESP Wave</p>
                        <p class="title-txt">9.5 Sec, 128Hz</p>
                    </div>
                    <div class="wave-cont"></div>
                </div>
                <div class="vital-detail" style="width:184px;">
                    <div class="title-cont">
                        <p class="title">RESP</p>
                        <button class="btn-alarm" type="button"><span class="icon"></span></button>
                    </div>
                    <div class="wave-cont display-flex">
                        <div class="left">
                            <p class="detail-title">LIMIT</p>
                            <p class="font-family-bebas">45</p>
                            <p class="font-family-bebas mt-4">10</p>
                        </div>
                        <div class="right">
                            <p class="detail-title">BPM</p>
                            <p class="font-family-bebas">-</p>
                        </div>
                    </div>
                </div>
                <div class="trend-cont" style="width:432px;">
                    <div class="title-cont">
                        <p class="title">Trend</p>
                    </div>
                    <div class="wave-cont">
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="spO2-cont vital-type-cont display-flex">
                <div class="vital-wave" style="width:1232px;">
                    <div class="title-cont">
                        <p class="title">SpO2 Wave</p>
                        <p class="title-txt">9.5 Sec, 128Hz</p>
                    </div>
                    <div class="wave-cont"></div>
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
                            <p class="font-family-bebas mt-4">85</p>
                        </div>
                        <div class="right">
                            <p class="detail-title">%</p>
                            <p class="font-family-bebas">-</p>
                        </div>
                    </div>
                </div>
                <div class="trend-cont" style="width:432px;">
                    <div class="title-cont">
                        <p class="title">Trend</p>
                    </div>
                    <div class="wave-cont">
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                        <div class="each-wave-cont">
                            <div class="wave-area"></div>
                            <div class="wave-time pl-8">22.10.12. 00:00</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="vitals-type-cont display-flex">
                <div class="nbp-cont vital-type-cont display-flex">
                    <div class="vital-wave" style="width:568px;">
                        <div class="title-cont">
                            <p class="title">NBP</p>
                            <p class="title-txt">Last measurement : <span>14:43:25</span></p>
                        </div>
                        <div class="wave-cont display-flex">
                            <div class="right" style="width:184px;">
                                <p class="detail-title">SYS mmHg</p>
                                <p class="font-family-bebas">131</p>
                            </div>
                            <div class="right" style="width:184px;">
                                <p class="detail-title">dia mmHg </p>
                                <p class="font-family-bebas">72</p>
                            </div>
                            <div class="right" style="width:200px;">
                                <p class="detail-title">Pulse BPM</p>
                                <p class="font-family-bebas">(<span class="font-family-bebas">82</span>)</p>
                            </div>
                        </div>
                    </div>
                    <div class="trend-cont" style="width:432px;">
                        <div class="title-cont">
                            <p class="title">Trend</p>
                        </div>
                        <div class="wave-cont">
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
                        </div>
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
                                <p class="font-family-bebas">15</p>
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
                                <p class="font-family-bebas">15</p>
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
                                <p class="font-family-bebas">39.0</p>
                                <p class="font-family-bebas mt-4">34.0</p>
                            </div>
                            <div class="right">
                                <p class="detail-title">°C</p>
                                <p class="font-family-bebas">36.3</p>
                            </div>
                        </div>
                    </div>
                    <div class="trend-cont" style="width:432px;">
                        <div class="title-cont">
                            <p class="title">Trend</p>
                        </div>
                        <div class="wave-cont">
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="wave-area"></div>
                                <div class="wave-time pl-8">22.10.12. 00:00</div>
                            </div>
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
    </section>
`;
export const review = `
    <section class="examine-monitoring-cont">
        <div class="examine-view-cont">
            <div class="examine-toolBar emergency-alarm">
                <div class="alarm-cont fw-500">
                    <p class="alarm-title display-flex">
                        <span class="img"></span>
                        <span class="alarm-text">
                            <b>Alarm message</b> / 
                            <b>mm-dd tt:mm:ss</b>
                        </span>                        
                    </p>
                    <p class="alarm-property">
                        <span>longest</span> / 
                        <span>58beats</span> / 
                        <span>19.203s</span> / 
                        <span>182bpm (92~261)</span>
                    </p>
                </div>
                <div class="vital-value display-flex">
                    <span class="span fw-500">Vital Record</span>
                    <p class="p ml-8 font-size-14">
                        <span class="span">
                            HR :
                            <b class="txt">241</b>
                        </span>
                        <span class="span">
                            Resp:
                            <b class="txt">47</b>
                        </span>
                        <span class="span">
                            SpO2 :
                            <b class="txt">98</b>
                        </span>
                        <span class="span">
                            Temp :
                            <b class="txt">36.5</b>
                        </span>
                        <span class="span">
                            NBP :
                            <b class="txt">149</b>/ <b class="txt">80</b> (<b class="txt">94</b>)
                        </span> 
                        <span class="span">
                            PVC :
                            <b class="txt">2</b>
                        </span>
                    </p>
                </div>
            </div>
            <div class="graph-cont display-flex">
                <div class="left-cont side-cont">
                    <button class="btn-timeline btn-time-prev" type="button">
                        <span class="icon-cont mr-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                        Prev 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">160</p>
                        <p class="txt-low mt-16">55</p>    
                    </div>
                    <div class="range-cont resp-cont">
                        <p class="txt-high">40</p>
                        <p class="txt-low mt-4">10</p>    
                    </div>
                    <div class="range-cont sp02-cont">
                        <p class="txt-high">85</p>
                    </div>
                    <div class="range-cont temp-cont">
                        <p class="txt-high">38.5</p>
                        <p class="txt-low mt-4">35.0</p>    
                    </div>
                    <div class="range-cont nbp-cont">
                        <p class="txt-high">140</p>
                        <p class="txt-low mt-4">50</p>    
                    </div>
                    <button class="btn-alarm-timeline"><-</button>
                </div>
                <div class="graph-area">
                    <div style="width:2000px; height:100%;"></div>
</div>
                <div class="right-cont side-cont">
                    <button class="btn-timeline btn-time-next" type="button">
                        Next 
                        <span class="icon-cont ml-4">
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                            <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                        </span> 
                    </button>
                    <div class="range-cont ecg-cont">
                        <p class="txt-high">160</p>
                        <p class="txt-low mt-16">55</p>    
                    </div>
                    <div class="range-cont resp-cont">
                        <p class="txt-high">40</p>
                        <p class="txt-low mt-4">10</p>    
                    </div>
                    <div class="range-cont sp02-cont">
                        <p class="txt-high">85</p>
                    </div>
                    <div class="range-cont temp-cont">
                        <p class="txt-high">38.5</p>
                        <p class="txt-low mt-4">35.0</p>    
                    </div>
                    <div class="range-cont nbp-cont">
                        <p class="txt-high">140</p>
                        <p class="txt-low mt-4">50</p>    
                    </div>
                    <button class="btn-alarm-timeline"><-</button>
                </div>
            </div>
            <div class="examine-review-cont">            
                <div class="ecg-wave-cont">
                    <p class="txt font-size-12 fw-400">
                        <span>HR : <b>105</b></span>
                        <span class="ml-16">PVC : <b>7</b></span>
                    </p>
                </div>
                <div class="strip-cont mt-8">
                    <div class="strip-toolBar">
                        <p class="strip-detail display-flex">Base Line : <span>-0.016</span>mV / Heart Rate Average : <span>54</span></p>
                        <div class="strip-edit-cont display-flex">
                            <p class="caliper-cont">
                                <span class="span mr-16">caliper</span>
                                <button type="button" class="btn-caliper btn-caliper-horizontal selected"></button>
                                <button type="button" class="btn-caliper btn-caliper-vertical ml-8"></button>
                            </p>
                            <div class="add-rhythm-cont display-flex">
                                <button class="btn-rhythm btn-add-rhythm" type="button">add rhythm</button>
<!--                                <button class="btn-rhythm btn-quit" type="button">Quit</button>-->
                                <div class="select-box sort-type-select ml-8 disabled">
                                    <input type="hidden" class="check" name="" id="">
                                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select</button>
                                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                        <li class="option-item default-background default-select-color" data-code="1">select</li>
                                    </ul>
                                </div>
                                <button class="btn-rhythm-select btn-rhythm-ok ml-8 selected" type="button">ok</button>
                                <button class="btn-rhythm-select btn-rhythm-delete ml-8" type="button">delete</button>
                            </div>
                        </div>
                    </div>
                    <div class="strip-ten-cont"></div>
                    <div class="strip-mid-cont mt-8">
                        <div class="mid-strip">
                            <p class="time-cont">04:05:30</p>
                        </div>                    
                        <div class="mid-strip mt-4">
                            <p class="time-cont">04:05:30</p>
                        </div>                   
                        <div class="mid-strip mt-4">
                            <p class="time-cont">04:05:30</p>
                        </div>                    
                    </div>
                </div>
            </div>
        </div>
        <div class="examine-control-cont">
            <div class="each-control-cont trend-scale-cont">
                <div class="cont">
                    <p class="left">확대 / 축소<br><span class="font-size-10">(마우스 휠 ↑,↓)</span></p>
                    <div class="control-cont trend-scale">
                        <button type="button" class="active btn-scale btn-scale-decrease">-</button>
                        <div class="control-slider-cont">
                            <ul class="detail-list">
                                <li class="active">6h</li>
                                <li>12h</li>
                                <li>18h</li>
                                <li>24h</li>
                                <li>48h</li>
                            </ul>
    <!--                        <div id="scale-range-output"></div>-->
                            <input type="range" min="0" max="4" value="0" step="1" class="scale-range" id="scale-range" />
                        </div>
                        <button type="button" class="btn-scale btn-scale-increase">+</button>
                    </div>
                </div>
                <div class="cont mt-16">
                    <p class="left">날짜 이동</p>
                    <div class="control-cont date-control-cont">
                        <button class="btn-prev-day btn-date-control">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class=" mr-4" alt="left arrow" />
                            Prev day
                        </button>
                        <div class="search-date"> 
                            <button type="button" class="calendar_btn" data-num="1" data-type="#endDate" disabled="disabled">
                                <span class="icon"></span>
                            </button>
                        </div>
                        <button class="btn-next-day btn-date-control">
                            Next day
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class=" ml-4" alt="left arrow" />
                        </button>
                    </div>
                </div>
            </div>
            <div class="each-control-cont trend-type-cont">
                <div class="cont">
                    <p class="left">ECG 를 제외한 나머지 트랜드 보이기</p>
                    <div class="slider-cont ml-12">
                        <label class="slider-box">
                            <input type="checkbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="cont cont-align-top mt-20">
                    <p class="left">트랜드 항목선택</p>
                    <div class="control-cont expect-trend-type mt-8">
                        <div class="div">
                            <p class="default-chk checkbox-box">
                                <i></i>
                                <span class="ml-8">ECG 같은</span>
                            </p>
                        </div>
                        <div class="div">
                            <label class="checkbox-box disabled" for="chk-resp">
                                <input type="checkbox" id="chk-resp" disabled>
                                <i></i>
                                <span class="ml-8">RESP</span>
                            </label>
                        </div>
                        <div class="div">
                            <label class="checkbox-box" for="chk-sp02">
                                <input type="checkbox" id="chk-sp02">
                                <i></i>
                                <span class="ml-8">SP02</span>
                            </label>
                        </div>
                        <div class="div">
                            <label class="checkbox-box" for="chk-temp">
                                <input type="checkbox" id="chk-temp">
                                <i></i>
                                <span class="ml-8">TEMP</span>
                            </label>
                        </div>
                        <div class="div">
                            <label class="checkbox-box" for="chk-nbp">
                                <input type="checkbox" id="chk-nbp">
                                <i></i>
                                <span class="ml-8">NBP</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="each-control-cont strip-option-cont">
                <div class="cont">
                    <p class="left">Scale</p>
                    <div class="control-cont scale-control">
                        <button type="button" class="btn selected">5 mm/mv</button>
                        <button type="button" class="btn">10 mm/mv</button>
                        <button type="button" class="btn">20 mm/mv</button>
                        <button type="button" class="btn">6.25 mm/s</button>
                        <button type="button" class="btn selected">12.5 mm/s</button>
                        <button type="button" class="btn">25.0 mm/s</button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">Baseline<br><span class="font-size-10">(이동키 ↑, ↓)</span></p>
                    <div class="control-cont baseline-control">
                        <button type="button" class="btn btn-baseline-move btn-baseline-up">
                            <img src="/assets/images/theme/{{THEME}}/icon/arrow-left.svg" alt="↑ icon" />↑</button>
                        <button type="button" class="btn btn-baseline-set">
                            <img src="/assets/images/theme/{{THEME}}/icon/ok.svg" alt="ok icon" class="mr-8" />
                            set
                        </button>
                        <button type="button" class="btn btn-baseline-move btn-baseline-down"><img src="/assets/images/theme/{{THEME}}/icon/arrow-left.svg" alt="↓ icon" />↓</button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">Strip 이동<br><span class="font-size-10">(이동키 ←, →)</span></p>
                    <div class="control-cont strip-control-cont">
                        <button type="button" class="btn btn-strip-left">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="mr-4" alt="arrow icon" />
                            10 sec
                        </button>
                        <!--<button type="button" class="btn btn-play-pause btn-play">
                            Play
                            <span class="icon"></span>
                        </button>-->
                        <button type="button" class="btn btn-play-pause btn-pause">
                            Pause
                            <span class="icon"></span>
                        </button>
                        <button type="button" class="btn btn-strip-right">
                            10 sec
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">가까운 알람으로 이동<br><span class="font-size-10">(ctrl + ←, →)</span></p>
                    <div class="control-cont move-near-control-cont">
                        <button type="button" class="btn btn-go-alarm-left">←</button>
                        <button type="button" class="btn btn-go-alarm-right">→</button>
                    </div>
                </div>
            </div>
            <div class="each-control-cont strip-mid-option-cont">
                <div class="cont">
                    <p class="left">mid Strip 이동<br><span class="font-size-10">(shift + ←, →)</span></p>
                    <div class="control-cont mid-strip-move">
                        <button type="button" class="btn btn-strip-left">
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="mr-4 img" alt="arrow icon" />
                            Prev
                        </button>
                        <button type="button" class="btn btn-strip-right">
                            Next
                            <img src="/assets/images/theme/{{THEME}}/arrow.svg" class="ml-4 img" alt="arrow icon" />
                        </button>
                    </div>
                </div>
                <div class="cont mt-24">
                    <p class="left">mid strip length</p>
                    <div class="control-cont mid-strip-length">
                        <button type="button" class="btn selected">30 sec</button>
                        <button type="button" class="btn ">60 sec</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;
export const recording = `
    <section class="recording-monitoring-cont">
        <div class="recording-list-cont">
            <div class="recording-toolBar">
                <div class="select-alarm-cont">
                    <label class="checkbox-box" for="chk-alarm-all">
                        <input type="checkbox" id="chk-alarm-all">
                        <i></i>
                        <span class="ml-12">전체 선택</span>
                    </label>
                    <div class="select-alarm-handling-cont display-flex">
                        <p class="txt fw-500">선택한 알람모두</p>
                        <div class="btn-cont">
                            <button type="button" class="btn btn-delete">삭제</button>
                            <button type="button" class="btn btn-contain-report ml-8">보고서에 포함</button>
                        </div>
                    </div>
                </div>
                <div class="select-period-cont radio-box">
                    <label for="radioBtn01" class="radio-btn">
                        <input type="radio" id="radioBtn01" name="radio-period" value="조회기간" checked />
                        <div class="display-flex select-box-period ml-16">
                            <span class="txt">조회기간</span>
                            <div class="select-box sort-type-select default-background ml-24">
                                <input type="hidden" class="check" name="" id="">
                                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">24 Hour</button>
                                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                    <li class="option-item default-background default-select-color" data-code="1">24 Hour</li>
                                    <li class="option-item default-background default-select-color" data-code="2">48 Hour</li>
                                    <li class="option-item default-background default-select-color" data-code="3">전체기간</li>
                                </ul>
                            </div>
                        </div> 
                    </label>
                    <label for="chk-period"  class="radio-btn chk-period">
                        <input type="radio" id="chk-period" name="radio-period" value="조회기간 선택" />
                        <div class="search-date-cont display-flex ml-16 disabled">
                            <span class="txt">조회기간 선택</span>
                            <div class="search-date ml-24"> 
                                <button type="button" class="calendar_btn" data-num="1" data-type="#endDate">
                                    <span class="icon"></span>
                                </button>
                                <input type="text" class="searchDateInput ml-8" id="startDate" readonly="" value="2022.10.10" style="width:104px;">
                            </div>
                            <p class="txt">부터</p>
                            <div class="search-date ml-12"> 
                                <button type="button" class="calendar_btn" data-num="1" data-type="#endDate">
                                    <span class="icon"></span>
                                </button>
                                <input type="text" class="searchDateInput ml-8" id="startDate" readonly="" value="2022.10.10" style="width:104px;">
                            </div>
                            <p class="txt">까지</p>
                        </div>
                    </label>
                    <button class="btn btn-date-inquiry" type="button">조회</button>
                </div>
            </div>
            <div class="recording-list-view">
                <ul class="recording-list">
                    <li class="recording-list-detail less-urgency-alarm">
                        <div class="top toggle-list">
                            <label class="checkbox-box" for="chk-alarm01">
                                <input type="checkbox" id="chk-alarm01">
                                <i></i>
                            </label>
                            <span class="numbering ml-12"><b>1</b>/ <b>128</b></span>
                            <span class="date">2022-10-12. 23:55:15</span>
                            <span class="alarm-caption-cont">
                                <a href="" class="alarm-caption">
                                    <span class="color-box"></span>
                                    <span class="name">AFIB</span>
                                </a>
                            </span>
                            <div class="vital-value">
                                <span class="vital-hr">HR :<b class="ml-8 value">100</b></span>
                                <span class="vital-pvc ml-20">PVC :<b class="ml-8 value">23</b></span>
                                <span class="vital-resp ml-20">Resp :<b class="ml-8 value">38</b></span>
                                <span class="vital-sp02 ml-20">Sp02 :<b class="ml-8 value">81</b></span>
                                <span class="vital-temp ml-20">Temp :<b class="ml-8 value">99.9</b></span>
                                <span class="vital-nbp">NBP :
                                    <span class="nbp-cont ml-16">
                                        <b class="value">999</b>/ <b class="value">999</b> (<b class="value">999</b>)
                                    </span>
                                </span>
                            </div>
                            <button type="button" class="btn-include-report selected">
                                <span class="img mr-8"></span>
                                <span class="txt">보고서에 포함</span>
                                <span class="txt include">보고서에 포함됨</span>
                            </button>
                            <button type="button" class="btn-expand-wave toggle-button"></button>
                        </div>
                        <div class="wave option-list"></div>
                    </li>
                    <li class="recording-list-detail urgency-alarm">
                        <div class="top toggle-list selected">
                            <label class="checkbox-box" for="chk-alarm02">
                                <input type="checkbox" id="chk-alarm02">
                                <i></i>
                            </label>
                            <span class="numbering ml-12"><b>2</b>/ <b>128</b></span>
                            <span class="date">2022-10-12. 23:55:15</span>
                            <span class="alarm-caption-cont">
                                <a href="" class="alarm-caption">
                                    <span class="color-box"></span>
                                    <span class="name">HR High</span>
                                </a>
                            </span>
                            <div class="vital-value">
                                <span class="vital-hr">HR :<b class="ml-8 value">100</b></span>
                                <span class="vital-pvc ml-20">PVC :<b class="ml-8 value">23</b></span>
                                <span class="vital-resp ml-20">Resp :<b class="ml-8 value">38</b></span>
                                <span class="vital-sp02 ml-20">Sp02 :<b class="ml-8 value">81</b></span>
                                <span class="vital-temp ml-20">Temp :<b class="ml-8 value">99.9</b></span>
                                <span class="vital-nbp">NBP :
                                    <span class="nbp-cont ml-16">
                                        <b class="value">999</b>/ <b class="value">999</b> (<b class="value">999</b>)
                                    </span>
                                </span>
                            </div>
                            <button type="button" class="btn-include-report">
                                <span class="img mr-8"></span>
                                <span class="txt">보고서에 포함</span>
                                <span class="txt include">보고서에 포함됨</span>
                            </button>
                            <button type="button" class="btn-expand-wave toggle-button selected"></button>
                        </div>
                        <div class="wave option-list" style="display:block;"></div>
                    </li>
                </ul>
                <ul class="pagination">
                    <li class="paging-btn paging-btn-double">
                        <button class="btn btn-page btn-page-first" type="button" aria-label="First">&lt;&lt;</button>
                    </li>
                    <li class="paging-btn ml-8 mr-12">
                        <button class="btn btn-page btn-page-prev" type="button" aria-label="Prev">&lt;</button>
                    </li>
                    <li class="paging-btn selected">
                        <span class="btn btn-number">1</span>
                    </li>
                    <li class="paging-btn">
                        <span class="btn btn-number">2</span>
                    </li>
                    <li class="paging-btn">
                        <span class="btn btn-number">3</span>
                    </li>
                    <li class="paging-btn">
                        <span class="btn btn-number">4</span>
                    </li>
                    <li class="paging-btn">
                        <span class="btn btn-number">5</span>
                    </li>
                    <li class="paging-btn mr-4 ml-12">
                        <button class="btn btn-page btn-page-next" type="button" aria-label="Next">&gt;</button>
                    </li>
                    <li class="paging-btn paging-btn-double">
                        <button class="btn btn-page btn-page-last" type="button" aria-label="Last">&gt;&gt;</button>
                    </li>
                </ul>
            </div>
            <div class="recording-list-view-none d-none">
                <p class="txt">새로운 알람이 없습니다.</p>
            </div>
        </div>
        <div class="recording-alarm-cont" >
            <h4 class="alarm-control-title font-size-12">알람 선택</h4>
            <div class="cont emergency-alarm-cont">
                <div class="top-cont">
                    <p class="txt">*** 모든 적색 알람 보기</p>
                    <div class="slider-cont">
                        <label class="slider-box">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="alarm-type-cont display-flex">
                    <p class="mt-16">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-01">
                            <input type="checkbox" id="chk-emergency-01" checked>
                            <i></i>
                            <span class="ml-12">Asystole</span>
                        </label>
                    </p>
                    <p class="mt-16">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-02">
                            <input type="checkbox" id="chk-emergency-02" checked>
                            <i></i>
                            <span class="ml-12">Desat</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-03">
                            <input type="checkbox" id="chk-emergency-03" checked>
                            <i></i>
                            <span class="ml-12">Extreme Brady</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-04">
                            <input type="checkbox" id="chk-emergency-04" checked>
                            <i></i>
                            <span class="ml-12">Vent Fib/Tach</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-05">
                            <input type="checkbox" id="chk-emergency-05" checked>
                            <i></i>
                            <span class="ml-12">Extreme Tachy</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="emergency-chk checkbox-box" for="chk-emergency-06">
                            <input type="checkbox" id="chk-emergency-06" checked>
                            <i></i>
                            <span class="ml-12">VTach</span>
                        </label>
                    </p>
                </div>
            </div>
            <div class="cont urgency-alarm-cont">
                <div class="top-cont">
                    <p class="txt">** 모든 주황색 알람 보기</p>
                    <div class="slider-cont">
                        <label class="slider-box">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="alarm-type-cont display-flex">
                    <p class="mt-16">
                        <label class="urgency-chk checkbox-box" for="chk-urgency-01">
                            <input type="checkbox" id="chk-urgency-01" checked>
                            <i></i>
                            <span class="ml-12">HR High</span>
                        </label>
                    </p>
                    <p class="mt-16">
                        <label class="urgency-chk checkbox-box" for="chk-urgency-02">
                            <input type="checkbox" id="chk-urgency-02" checked>
                            <i></i>
                            <span class="ml-12">HR Low</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="urgency-chk checkbox-box" for="chk-urgency-03">
                            <input type="checkbox" id="chk-urgency-03" checked>
                            <i></i>
                            <span class="ml-12">SpO2 High</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="urgency-chk checkbox-box" for="chk-urgency-04">
                            <input type="checkbox" id="chk-urgency-04" checked>
                            <i></i>
                            <span class="ml-12">SpO2 Low</span>
                        </label>
                    </p>
                </div>
            </div>
            <div class="cont less-urgency-alarm-cont">
                <div class="top-cont">
                    <p class="txt">* 모든 황색 알람 보기</p>
                    <div class="slider-cont">
                        <label class="slider-box">
                            <input type="checkbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div class="alarm-type-cont display-flex" style="display:none;">
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-01">
                            <input type="checkbox" id="chk-less-urgency-01" checked>
                            <i></i>
                            <span class="ml-12">AFIB</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-02">
                            <input type="checkbox" id="chk-less-urgency-02" checked>
                            <i></i>
                            <span class="ml-12">* Irregular HR</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-03">
                            <input type="checkbox" id="chk-less-urgency-03" checked>
                            <i></i>
                            <span class="ml-12">* Missed Beat</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-04">
                            <input type="checkbox" id="chk-less-urgency-04" checked>
                            <i></i>
                            <span class="ml-12">* Non-Sustain VT</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-05">
                            <input type="checkbox" id="chk-less-urgency-05" checked>
                            <i></i>
                            <span class="ml-12">* Pacer Not Capt</span>
                        </label>
                    </p>
                    <p class="mt-8">
                        <label class="less-urgency-chk checkbox-box" for="chk-less-urgency-06">
                            <input type="checkbox" id="chk-less-urgency-06" checked>
                            <i></i>
                            <span class="ml-12">* Pacer Not Pacing</span>
                        </label>
                    </p>
                </div>
            </div>
        </div>
    </section>
`;
export const report = `
    <section class="report-monitoring-cont">
        <div class="report-toolBar">
            <div class="select-report-cont">
                <label class="checkbox-box" for="chk-alarm-all">
                    <input type="checkbox" id="chk-alarm-all">
                    <i></i>
                    <span class="ml-12 font-size-12">전체 선택</span>
                </label>
                <div class="select-report-handling-cont display-flex">
                    <p class="txt">선택한 스트립 모두</p>
                    <button type="button" class="btn-remove-report">보고서에서 제거</button>
                </div>
            </div>
            <div class="sort-type-cont display-flex">
                <p class="txt font-size-12">보고서 인쇄</p>
                <div class="select-box sort-type-select default-background ml-16" style="width:160px;">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">유형 선택</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                        <li class="option-item default-background default-select-color" data-code="1">PDF</li>
                        <li class="option-item default-background default-select-color" data-code="2">JPG</li>
                        <li class="option-item default-background default-select-color" data-code="2">XML</li>
                    </ul>
                </div>  
                <button class="btn btn-save ml-8 font-size-14" type="button" disabled>저장</button>
            </div>
        </div>
        <div class="report-container">
            <div class="report-cont d-none">
                <div class="report-header">
                    <div class="top display-flex header-info-background">
                        <div class="left display-flex">
                            <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                            <p class="code">MEAS. Code : <span>W230101</span></p>
                        </div>
                        <p class="page-counts">Analysis Report. <span>1</span> of <span>5</span></p>
                    </div>
                    <h3 class="report-title">Monitoring Summary</h3>
                </div>
                <div class="report-summary">
                    <div class="patient-info-cont">
                        <p class="summary-title fw-500 header-info-background">Patient Information</p>
                        <div class="cont">
                            <ul class="summary-list-cont">
                                <li class="summary-list">
                                    <span class="tit">Patient Name</span>
                                    <span class="txt">조규현</span>
                                </li>
                                <li class="summary-list">
                                    <span class="tit">Patient Code</span>
                                    <span class="txt">32761196</span>
                                </li>
                                <li class="summary-list">
                                    <span class="tit">Gender</span>
                                    <span class="txt">Male</span>
                                </li>
                                <li class="summary-list">
                                    <span class="tit">Date of Birth</span>
                                    <span class="txt">1932. 10. 26</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="hookup-info-cont">
                        <p class="summary-title fw-500 header-info-background">Hookup Information</p>
                        <div class="cont-wrap display-flex">
                            <div class="cont left">
                                <ul class="summary-list-cont">
                                    <li class="summary-list">
                                        <span class="tit">Start Date&Time</span>
                                        <span class="txt">2022-10-12 19:43:00</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">End Date&Time</span>
                                        <span class="txt">2022-10-19 08:14:54</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Duration</span>
                                        <span class="txt">06D 12h 31m 54s</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Measurement Code</span>
                                        <span class="txt">T20221212kenny01</span>
                                    </li>
                                </ul>
                            </div>
                            <div class="cont right">
                                <ul class="summary-list-cont">
                                    <li class="summary-list">
                                        <span class="tit">Ordering Physician</span>
                                        <span class="txt">kenny</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Hookup Technician</span>
                                        <span class="txt">kenny2</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Analyzing Technician</span>
                                        <span class="txt">Reviewing</span>
                                    </li>
                                    <li class="summary-list">
                                        <span class="tit">Device Serial No.</span>
                                        <span class="txt">A011657</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="table-background-position report-monitoring-trend">
                    <div class="header-table-background"></div>
                    <div class="table-cont">
                        <div class="table-header">
                            <p class="table-header-title">Monitoring Trend</p>
                            <div class="table-header-date">
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                                <div class="date-cont">
                                    <p class="date">2022-10-12</p>
                                    <ul class="time">
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                        <li class="li">00h</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="table-body">
                            <div class="each-wave-cont trend-wave-cont" style="height:216px;">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">HR Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt">6D 12h 31m</p>
                                            <p class="tit">Average HR</p>
                                            <p class="txt">72 bpm</p>
                                            <p class="tit">HR Range</p>
                                            <p class="txt">43~194 bpm</p>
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
                                <div class="wave-cont">
                                    <p class="limit-txt fw-500">Limit High : 160</p>
                                </div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">RESP Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt">6D 12h 31m</p>
                                            <p class="tit">Average HR</p>
                                            <p class="txt">72 bpm</p>
                                            <p class="tit">HR Range</p>
                                            <p class="txt">43~194 bpm</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li">60</li>
                                        <li class="li">50</li>
                                        <li class="li">40</li>
                                        <li class="li">30</li>
                                        <li class="li">20</li>
                                        <li class="li">10</li>
                                        <li class="li">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont">
                                    <p class="limit-txt fw-500">Limit High : 160</p>
                                </div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">SpO2 Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt">6D 12h 31m</p>
                                            <p class="tit">Average SpO2</p>
                                            <p class="txt">97 %</p>
                                            <p class="tit">SpO2 Range</p>
                                            <p class="txt">84~100 %</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li">100</li>
                                        <li class="li">80</li>
                                        <li class="li">60</li>
                                        <li class="li">40</li>
                                        <li class="li">20</li>
                                        <li class="li">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont">
                                    <p class="limit-txt fw-500">Limit High : 160</p>
                                </div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">Temp Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt">6D 12h 31m</p>
                                            <p class="tit">Average Temp</p>
                                            <p class="txt">36.8 °C</p>
                                            <p class="tit">Temp Range</p>
                                            <p class="txt">43~194 °C</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li">39.5</li>
                                        <li class="li">38.5</li>
                                        <li class="li">37.5</li>
                                        <li class="li">36.5</li>
                                        <li class="li">35.5</li>
                                        <li class="li">34.5</li>
                                        <li class="li">33.5</li>
                                    </ul>
                                </div>
                                <div class="wave-cont">
                                    <p class="limit-txt fw-500">Limit High : 160</p>
                                </div>
                            </div>
                            <div class="each-wave-cont">
                                <div class="left-cont">
                                    <div class="text-cont">
                                        <p class="wave-title">NBP Trend</p>
                                        <div class="wave-range-txt">
                                            <p class="tit">Duration</p>
                                            <p class="txt">6D 12h 31m</p>
                                            <p class="tit">Average Pulse</p>
                                            <p class="txt">77 bpm</p>
                                            <p class="tit">Pulse Range</p>
                                            <p class="txt">52~142 bpm</p>
                                        </div>
                                    </div>
                                    <ul class="y-axis">
                                        <li class="li">200</li>
                                        <li class="li">180</li>
                                        <li class="li">160</li>
                                        <li class="li">120</li>
                                        <li class="li">80</li>
                                        <li class="li">0</li>
                                    </ul>
                                </div>
                                <div class="wave-cont">
                                    <p class="limit-txt fw-500">Limit High : 160</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="report-footer header-info-background">
                    <div class="left display-flex">
                        <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                        <p class="time">2022. 10. 16 16:16:03</p>
                    </div>
                    <img src="/assets/images/theme/{{THEME}}/logo-seers.svg" alt="seers 로고">
                </div>
            </div>
            <div class="report-cont d-none">
                <div class="report-header">
                    <div class="top display-flex header-info-background">
                        <div class="left display-flex">
                            <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                            <p class="code">MEAS. Code : <span>W230101</span></p>
                        </div>
                        <p class="page-counts">Analysis Report. <span>2</span> of <span>5</span></p>
                    </div>
                    <h3 class="report-title">Arrhythmia Summary</h3>
                </div>
                <div class="table-background-position">
                    <div class="header-table-background"></div>
                    <div class="table-cont">
                        <table class="table">
                            <colgroup>
                                <col style="width:120px;">
                                <col style="width:120px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                                <col style="width:88px;">
                            </colgroup>
                            <thead>
                                <tr>
                                    <th colspan="2" class="th title">Arrhythmia Summary</th>
                                    <th class="th">Day1<br />2022-10-12</th>
                                    <th class="th">Day2<br />2022-10-13</th>
                                    <th class="th">Day3<br />2022-10-14</th>
                                    <th class="th">Day4<br />2022-10-15</th>
                                    <th class="th">Day5<br />2022-10-16</th>
                                    <th class="th">Day6<br />2022-10-17</th>
                                    <th class="th">Day7<br />2022-10-18</th>
                                    <th class="th">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="has-rowspan">
                                    <td rowspan="3" class="td tit">VT</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="3" class="td tit">VF/ VFL</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="3" class="td tit">SVT</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">10 Beats 04.476s 120 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">10 Beats 04.476s 120 bpm</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">10 Beats 04.476s 120 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">10 Beats 04.476s 120 bpm</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="4" class="td tit">AF/ AFL</td>
                                    <td class="td">Burden</td>
                                    <td class="td">-</td>
                                    <td class="td">0.014%</td>
                                    <td class="td">-</td>
                                    <td class="td">0.047%</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">0.016%</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Duration</td>
                                    <td class="td">-</td>
                                    <td class="td">11.266s</td>
                                    <td class="td">-</td>
                                    <td class="td">38.727s</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">49.992s</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">11.265s<br>133 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">11.265s<br>133 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">19.203s 182 bpm</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">11.265s 133 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">19.203s 182 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">19.203s 182 bpm</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="3" class="td tit">SVT</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">2</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">2</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">42.633s 179 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">42.633s 179 bpm</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">42.633s 179 bpm</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">42.633s 179 bpm</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="3" class="td tit">Bradycardia</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Fastest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Longest</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="2" class="td tit">Pause</td>
                                    <td class="td">Episode</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">Max</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="has-rowspan">
                                    <td rowspan="5" class="td tit">AV Block</td>
                                    <td class="td">1st Degree</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">2nd Degree, M1</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">2nd Degree, M2</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">2nd Degree, H</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                                <tr class="no-rowspan">
                                    <td class="td">3rd Degree</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                    <td class="td">-</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="report-footer header-info-background">
                    <div class="left display-flex">
                        <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                        <p class="time">2022. 10. 16 16:16:03</p>
                    </div>
                    <img src="/assets/images/theme/{{THEME}}/logo-seers.svg" alt="seers 로고">
                </div>
            </div>
            <div class="report-cont">
                <div class="report-header">
                    <div class="top display-flex header-info-background">
                        <div class="left display-flex">
                            <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                            <p class="code">MEAS. Code : <span>W230101</span></p>
                        </div>
                        <p class="page-counts">Analysis Report. <span>2</span> of <span>5</span></p>
                    </div>
                    <h3 class="report-title">Arrhythmia Strip</h3>
                </div>
                <div class="strip-cont">
                    <div class="cont no-data">
                        <div class="strip-header">
                            <div class="strip-bg header-info-background">
                                <div class="left">
                                    <span class="ml-8">VT</span>
                                </div>
                                <p>no data</p>
                            </div>
                        </div>
                    </div>   
                    <div class="cont">
                        <div class="strip-header">
                            <div class="strip-bg header-info-background">
                                <div class="left">
                                    <label class="checkbox-box" for="chk-01">
                                        <input type="checkbox" id="chk-01">
                                        <i></i>
                                    </label>
                                    <span class="ml-8">Supraventricular Tachycardia</span>
                                </div>
                                <p>longest / 10beats / 4.476s / 120bpm (113~128)</p>
                            </div>
                            <button type="button" class="btn-delete">삭제</button>
                        </div>
                        <div class="strip-body"></div>
                        <div class="strip-body"></div>
                    </div>       
                    <div class="cont no-data">
                        <div class="strip-header">
                            <div class="strip-bg header-info-background">
                                <div class="left">
                                    <span class="ml-8">VT</span>
                                </div>
                                <p>no data</p>
                            </div>
                        </div>
                    </div>            
                </div>
                <div class="report-footer header-info-background">
                    <div class="left display-flex">
                        <img src="/assets/images/theme/{{THEME}}/logo.png" alt="thync 로고">
                        <p class="time">2022. 10. 16 16:16:03</p>
                    </div>
                    <img src="/assets/images/theme/{{THEME}}/logo-seers.svg" alt="seers 로고">
                </div>
            </div>
        </div>
    </section>
`;





export const dataTableForCard =`
{{#each allBedDatas}}    
    {{#if measurement}}
        <div class="patient_monitor patient-card no-alarm" id="div{{measurement.measurementCode}}" {{runSubscribe measurement.measurementCode}}>
            <div class="card-header-view display-flex" >                
                <p class="alarm-text">{{measurementRespondingStatusParsing ../MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</p>
                <p class="alarm-count-text">
<!--                    <span class="bell-icon"></span>+ -->
<!--                    <span class="num">20</span>-->
                </p>
            </div>
            <div class="patient_info card-patient-info" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');"> 
                <div class="display-flex hospital-info">
                    <p class="fw-700 font-size-16 card-ward-info" style="overflow: hidden"><span>{{measurement.sickRoom}}</span></p>               
                    <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">{{measurement.sickBed}}</span></p>
                    <p class="font-size-12 card-mrn-info" >{{measurement.patientCode}}</p>      
                    <p class="card-ews-info"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ewsVal}}</span></p>                   
                </div>  
                <div class="display-flex patient-device-info">
                   <div class="patient-name">
                        <span>{{maskingName measurement.name 'O'}}({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</span>
                   </div>                                              
                   <div class="display-flex patient-device-status">
                       <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                       <p class="mp100 img {{measurement.deviceClass.SPO2}}">                
                       <p class="mt100 img {{measurement.deviceClass.TEMP}}">  
                   </div>                       
                </div>             
                <div class="display-flex vital-info">
                    <div class=" vital-info-left" > 
                        <div class="card-alarm-contents "> 
                            <p class="p">
                                 <span class="span ">HR</span>    
                                 <span class="fw-700 float-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hrVal}}</span>   
                            </p>                            
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p">
                               <span class="span ">RESP</span>   
                               <span class="fw-700 float-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.respVal}}</span>   
                            </p>   
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                               <span class="span ">SpO2</span>   
                               <span class="fw-700 float-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2Val}}</span>   
                            </p>   
                        </div>                        
                    </div>
                    <div class="vital-info-right" >                        
                        <div class="card-alarm-contents">
                            <p class="p">
                               <span class="span ">PVC</span>   
                               <span class="fw-700 float-end" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvcVal}}</span>   
                            </p>
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p">
                                <span class="span" style="">Temp </span>
                                <span class="fw-700 float-end"><span id="value-temp">{{measurement.measurementAlarmSetting.nowValue.tempVal}}</span>°C</span>  
                            </p>
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p">
                                <span class="span nbp-cont" style="">NBP</span>
                                <span  class="fw-700 float-end">
                                    <b class="fw-700 text-right" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 text-right" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 text-right" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)
                                </span>  
                            </p>
                        </div>
                    </div>     
                </div>
            </div>
        </div>
    {{else}}
         <div class="patient-card empty">                    
            <div class="card-header-view display-flex " >                
                <p class="alarm-text">empty</p>
            </div>
            <div class="no-patient-info"> 
                <div class="display-flex hospital-info">
                    <p class="fw-700 font-size-16 card-ward-info"><span>0000</span></p>               
                    <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>           
                    <p class="card-ews-info"><span class="font-size-12" style="text-align: right; padding-right: 10px;">지정되지 않음</span></p>                   
                </div>                                
                <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;">
                    <button class="patient-add-btn">+ 신규환자 등록</button>  
                </div>
            </div>
        </div>
    {{/if}}
{{/each}}
`;
export const dataTableForList = `
{{#each allBedDatas}}    
    {{#if measurement}}
        <div class="patient_monitor list vitalize" id="div{{measurement.measurementCode}}">
            <div class="top-cont">
                <div class="name-cont font-size-14">
                    <span class="fw-700">{{measurementRespondingStatusParsing ../MEASUREMENT_CONST.RESPONSE.TITLE measurement.respondingStatus}}</span>
                </div>
                <div class="alarm-number-cont fw-500 font-size-14">
                    <span class="icon"></span>
                    + <span class="num">-</span>
                </div>
            </div>
            <div class="patient_info patient-info-cont default-select-color" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" onclick="etc.move('/monitoring/vital?measurementCode={{measurement.measurementCode}}');">
                <span class="span fw-700 font-size-16" style="width: 54px; white-space: nowrap; overflow: hidden">{{measurement.sickRoom}}</span>
                <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">{{measurement.sickBed}}</b></span>
                <span class="span info-name fw-700 font-size-16">{{maskingName measurement.name 'O'}}<b class="ml-4 fw-400 font-size-12">({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})</b></span>
                <span class="span">{{measurement.patientCode}}</span>
                
            </div>
            <div class="alarm-cont default-select-color">
                 <span class="span">HR <b class="fw-700 ml-4 text-end" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hrVal}}</b></span>
                 <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                 <span class="span">RESP <b class="fw-700 ml-4 text-end" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.respVal}}</b></span>
                 <span class="span">SpO2 <b class="fw-700 ml-4 text-end" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2Val}}</b> %</span>
                 <span class="span">Temp <b class="fw-700 ml-4 text-end" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.tempVal}}</b> °C</span>
                 <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end" id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b class="fw-700 ml-4 text-end" id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>(<b class="fw-700 ml-4 text-end" id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                 <span class="span">EWS <b class="fw-700 ml-4 text-end" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ewsVal}}</b></span>
            </div>
            <div class="battery-cont px-12 patient-device-info display-flex">
                <div class="display-flex patient-device-status" style="border-bottom: 0px solid #000000; height: 27px; padding: 0px;">
                   <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                   <p class="mp100 img {{measurement.deviceClass.SPO2}}">                
                   <p class="mt100 img {{measurement.deviceClass.TEMP}}">  
               </div>                    
            </div>                    
        </div>
    {{else}}
        <div class="list disabled" style="height: 43px;">
            <div class="top-cont">
                <div class="name-cont font-size-14">
                    <span class="fw-700">Empty</span>
                </div>
                <div class="alarm-number-cont fw-500 font-size-14">
                    <span class="icon"></span>
                    + <span class="num">20</span>
                </div>
            </div>
            <div class="patient-info-cont default-select-color">
                <span class="span fw-700 font-size-16">0000</span>
                <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">00</b></span>
                <span class="span info-name fw-700 font-size-16">+ 신규환자 등록</span>
                <span class="span"></span>
            </div>
            <div class="alarm-cont default-select-color">
                 <span class="span disabled">HR <b class="fw-700 ml-4 text-end">-</b></span>
                 <span class="span disabled">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                 <span class="span disabled">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                 <span class="span disabled">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                 <span class="span disabled">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                 <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">000</b>/<b class="fw-700 ml-4 text-end">000 </b>(<b class="fw-700 ml-4 text-end">000</b>)</span>
                 <span class="span">EWS <b class="fw-700 ml-4 text-end">00</b></span>
            </div>
            <div class="battery-cont px-12"">
                <span><img src="/assets/images/theme/thync/mc-offline-unknown.svg" alt="battery icon"></span>                    
                <span><img src="/assets/images/theme/thync/mp-offline-unknown.svg" alt="battery icon"></span>                    
                <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                    
            </div>                       
        </div> 
    {{/if}}
{{/each}}
`;








export const patientCard222 =`
{{#each patientList}} 
    {{#if patientInfo}}
        <div class="patient-card">                    
            <table class="content-info-table ">
                <colgroup>
                    <col style="width: 70px;"> 
                    <col style="width: 58px;">
                    <col style="width: 86px;">  
                    <col style="width: 74px;">
                </colgroup>
                <tbody class="fw-400 default-select-color tbody ">
                    <tr style="height: 32px;">    
                        <td colspan="4" class="td {{alarmType}}" style="border-radius: 4px 4px 0px 0px;">  
                            <div class="default-alarm-color card-header-view display-flex">
                                <p class="alarm-text">{{alarmTypeText}}</p>
                                <p class="alarm-count-text">
                                    <span class="bell-icon"></span>+ 
                                    <span class="num">20</span>
                                </p>
                            </div>                               
                        </td>                           
                    </tr>
                    <tr style="height: 32px;">    
                        <td class="td border-right border-bottom">
                            <p class="fw-700 font-size-16">0000</p>
                        </td>
                        <td class="td border-right border-bottom"> 
                            <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                         <td class="td border-right border-bottom">
                            <p class="font-size-12" >0000000000</p>
                        </td>
                         <td class="td border-bottom">
                            <p><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                    </tr>
                    <tr style="height: 40px;">    
                        <td class="td border-right border-bottom" colspan="2">
                            <p>김이박 (M,99)</p>
                        </td>
                        <td class="td border-bottom" colspan="2">
                           <div class="display-flex  patient-device-status">
                               <p class="img offline-mc"  alt="battery icon">             
                               <p class="img online-mp"  alt="battery icon">                
                               <p class="img low-battery-mt"  alt="battery icon">  
                           </div>
                        </td>                                  
                    </tr>
                    <tr style="height: 88px;" class="device-value" >    
                        <td class="font-size-12 td" colspan="2" style="border-right: none;border-radius: 0px 0px 0px 4px;" >
                            <div class=" " style="padding: 16px 16px;" > 
                                <div class="card-alarm-contents "> 
                                    <p class="p ">
                                         <span class="span ">HR</span>    
                                         <span class="fw-700 float-end">-</span>   
                                    </p>                            
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                       <span class="span ">RESP</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>   
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p ">
                                       <span class="span ">SpO2</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>   
                                </div>                        
                            </div>                      
                        </td> 
                        <td class="font-size-12 td" colspan="2"  style="border-radius: 0px 0px 4px 0px;">
                            <div class="" style="padding: 20px 16px;">                        
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                       <span class="span ">PVC</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                        <span class="span" style="">Temp </span>
                                        <span class="fw-700 float-end"><span>37.0</span>°C</span>    
                                    </p>
                                   
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p ">
                                        <span class="span nbp-cont" style="">NBP</span>
                                        <span  class="fw-700 float-end">
                                            <b class="fw-700 text-right">167</b>/
                                            <b class="fw-700 text-right">54</b>(
                                            <b class="fw-700 text-right">99</b>)
                                        </span>  
                                    </p>
                                </div>
                            </div>                      
                        </td>                                                                 
                    </tr>
                </tbody>
            </table> 
        </div>
    {{else}}
         <div class="patient-card empty">                    
            <table class="content-info-table ">
                <colgroup>
                    <col style="width: 70px;"> 
                    <col style="width: 58px;">
                    <col style="width: 86px;">  
                    <col style="width: 74px;">
                </colgroup>
                <tbody class="fw-400 disabled-color tbody ">
                    <tr style="height: 32px;">    
                        <td colspan="4" class="td empty" style="border-radius: 4px 4px 0px 0px;">  
                            <div class="card-header-view display-flex">
                                <p class="alarm-text">Empty</p>
                                <p class="alarm-count-text">
                                    
                                </p>
                            </div>                               
                        </td>                           
                    </tr>
                    <tr style="height: 32px;">    
                        <td class="td border-right border-bottom">
                            <p class="fw-700 font-size-16">0000</p>
                        </td>
                        <td class="td border-right border-bottom"> 
                            <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                        <td colspan="2" class="td border-right border-bottom">
                            <p class="font-size-12 text-end pr-12" >지정되지 않음</p>
                        </td>                      
                    </tr>
                    <tr style="height: 122px;">    
                        <td class="td  " colspan="4">
                           <button class="patient-add-btn">+ 신규환자 등록</button>
                        </td>                                                    
                    </tr>             
                </tbody>
            </table> 
        </div>
    {{/if}} 

{{/each}}
`;

export const noPatientCard =`
<div class="patient-card">                    
    <table class="content-info-table ">
        <colgroup>
            <col style="width: 70px;"> 
            <col style="width: 58px;">
            <col style="width: 86px;">
            <col style="width: 74px;">
        </colgroup>
        <tbody class="fw-400 default-select-color tbody">
            <tr style="height: 32px;">    
                <td colspan="4" class="td {{alarmType}}" style="border-radius: 4px 4px 0px 0px;">  
                    <div class="default-alarm-color card-header-view display-flex">
                        <p class="alarm-text">{{alarmTypeText}}</p>
                        <p><span class="bell-icon" style="background: white;"></span>
                        + <span class="num">20</span></p>
                    </div>                               
                </td>                           
            </tr>
            <tr style="height: 32px;">    
                <td class="td border-right border-bottom">
                    <p class="fw-700 font-size-16">0000</p>
                </td>
                <td class="td border-right border-bottom"> 
                    <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                </td>
                 <td class="td border-right border-bottom">
                    <p class="font-size-12" >0000000000</p>
                </td>
                 <td class="td border-bottom">
                    <p><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                </td>
            </tr>
            <tr style="height: 40px;">    
                <td class="td border-right border-bottom" colspan="2">
                    <p>김이박 (M,99)</p>
                </td>
                <td class="td border-bottom" colspan="2">
                   <div class="display-flex  patient-device-status">
                       <p class="img offline-mc"  alt="battery icon">             
                       <p class="img online-mp"  alt="battery icon">                
                       <p class="img low-battery-mt"  alt="battery icon">  
                   </div>
                </td>                                  
            </tr>
            <tr style="height: 88px;">    
                <td class="font-size-12 td" colspan="2" style="border-right: none;border-radius: 0px 0px 0px 4px;" >
                    <div class=" left-content" style="padding: 16px 16px;"> 
                        <div class="card-alarm-contents "> 
                            <p class="p ">
                                 <span class="span ">HR</span>    
                                 <span class="fw-700 float-end">-</span>   
                            </p>
                            
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">RESP</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                               <span class="span ">SpO2</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>                        
                    </div>                      
                </td> 
                <td class="font-size-12 td" colspan="2"  style="border-radius: 0px 0px 4px 0px;">
                    <div class="padding-20-16 right-content" style="padding: 20px 16px;">                        
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">PVC</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                                <span class="span" style="">Temp </span>
                                <span class="fw-700 float-end"><span>37.0</span>°C</span>    
                            </p>
                           
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                                <span class="span nbp-cont" style="">NBP</span>
                                <span  class="fw-700 float-end">
                                    <b class="fw-700 text-right">167</b>/
                                    <b class="fw-700 text-right">54</b>(
                                    <b class="fw-700 text-right">99</b>)
                                </span>  
                            </p>
                        </div>
                    </div>                      
                </td>                                                                  
            </tr>
        </tbody>
    </table> 
</div>
`;
