export const header = `
    <div class="display-flex header-detail-patient">
        <a class="btn-back">
            <img src="/assets/images/theme/thync/icon/arrow-left.svg" alt="모니터링 메인화면 가기 버튼 이미지" />
        </a>
        <div class="display-flex patient-information font-size-12">
            <div class="div display-flex patient-room">
                <p><span class="fw-700 font-size-16">1311</span></p>
                <p>Bed <span class="fw-700 font-size-16">01</span></p>
            </div>
            <div class="div display-flex patient-info">
                <p><span class="fw-700 font-size-16">조규현</span></p>
                <p>(<span>M</span>,<span>91</span>)</p>
            </div>
            <div class="div patient-mrn">
                <p class="display-flex">MRN <span class="font-size-14">32761196</span></p>
            </div>
            <div class="div display-flex btn-cont font-size-16 fw-500">
                <button class="btn" type="button">Pacer</button>
                <button class="btn ml-8" type="button">DNR</button>
            </div>
        </div>
        <!-- standby class로 변경 -->
        <div class="display-flex patient-device-status">
            <button type="button" class="btn"><span class="icon"></span></button>
            <p class="device-type mc200 low-battery"><span class="img"></span></p>
            <p class="device-type mp100 offline"><span class="img"></span></p>
            <p class="device-type mt100"><span class="img"></span></p>
            <!-- p class="device-type mt100 offline disconnect"><span class="img"></span></p> -->
        </div>
        <!-- unknown/alarm class -->
        <div class="display-flex current-vital-info ml-8 font-size-14">
            <p class="hr-status">
                HR : <span>105</span>
            </p>
            <p class="resp-status">
                Resp : <span>38</span>
            </p>
            <p class="sp02-status">
                SpO2 : <span>81</span>
            </p>
            <p class="temp-status">
                Temp : <span>36.5</span>
            </p>
            <p class="nbp-status" style="width:118px;">
                NBP : <span><b>149</b>/<b>80</b> (<b>94</b>)</span>
            </p>
            <p class="pvc-status">
                PVC : <span>7</span>
            </p>
        </div>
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

export  const leftMenu =`
    <ul class="main_depth gnb" id="side-menu">
        <li class="gnb_list off vital" data-info="{datas: ['vital','list']}" data-location="/vital/index">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>바이탈</span>
            </a>
        </li>
        <li class="gnb_list off review" data-info="{datas: ['examine']}"  data-location="/examine/index">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>검토</span>
            </a>
        </li>
        <li class="gnb_list off recording" data-info="{datas: ['recording','detail']}" data-location="/recording/index">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>기록실</span>
            </a>
        </li>
        <li class="gnb_list off report" data-info="{datas: ['report']}" data-location="/report/index">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>보고서</span>
            </a>
        </li>
    </ul>
`;

export const index = `
    <nav class="nav">
        {{{leftMenu}}}
    </nav>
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

export const manual_list = `
    <nav class="nav">
        {{{leftMenu}}}
    </nav>
    <section class="vital-list-cont">
        <div class="list-toolBar">
            <a class="btn-go-back font-size-14 fw-500">바이탈 모니터</a>
            <div class="sort-select-list display-flex">
                <p class="txt fw-500 font-size-12">수동입력정보 선택</p>
                 <label class="checkbox-box ml-8" for="chk-temp">
                    <input type="checkbox" id="chk-temp">
                    <i></i>
                    <span class="ml-8">체온 수동입력</span>
                </label>
                 <label class="checkbox-box ml-8" for="chk-sp02">
                    <input type="checkbox" id="chk-sp02">
                    <i></i>
                    <span class="ml-8">SpO2 수동입력</span>
                </label>
                 <label class="checkbox-box ml-8" for="chk-nbp">
                    <input type="checkbox" id="chk-nbp">
                    <i></i>
                    <span class="ml-8">혈압 수동입력</span>
                </label>
            </div>
            <div class="select-period-cont display-flex font-size-12 fw-500">
                 <label class="checkbox-box" for="chk-period">
                    <input type="checkbox" id="chk-period">
                    <i></i>
                </label>
                <span class="ml-8 txt">조회기간 선택</span>
                <div class="search-date-cont ml-24 display-flex disabled">
                    <div class="search-date"> 
                        <button type="button" class="calendar_btn" data-num="1" data-type="#endDate">
                            <span class="icon"></span>
                        </button>
                        <input type="text" class="searchDateInput ml-8" id="startDate" readonly="" value="2022.10.10" style="width:104px;" />
                    </div>
                    <p class="txt">부터</p>
                    <div class="search-date ml-12"> 
                        <button type="button" class="calendar_btn" data-num="1" data-type="#endDate">
                            <span class="icon"></span>
                        </button>
                        <input type="text" class="searchDateInput ml-8" id="startDate" readonly="" value="2022.10.10" style="width:104px;"/>
                    </div>
                    <p class="txt">까지</p>
                </div>
                <button class="btn btn-date-inquiry" type="button">조회</button>
            </div>
            <div id="ui-datepicker-div" class="ui-datepicker ui-widget ui-widget-content ui-helper-clearfix ui-corner-all"></div>
            <div class="sort-view-number display-flex">
                <p class="txt fw-500 font-size-12">페이지에 표시되는 내용의 갯수</p>
                <div class="select-box sort-type-select default-background ml-16" style="width:160px;">
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">10 개씩 표시</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                        <li class="option-item default-background default-select-color" data-code="1">10 개씩 표시</li>
                        <li class="option-item default-background default-select-color" data-code="2">15 개씩 표시</li>
                        <li class="option-item default-background default-select-color" data-code="2">20 개씩 표시</li>
                    </ul>
                </div>  
            </div>
        </div>
        <div class="vital-list-wrap">
            <ul class="list-ul">
                <li class="list-detail">
                    <span class="time"><b class="b">2022. 10. 12. 20:35:45</b></span>
                    <div class="sort-cont">
                        <div class="sort-vital">
                            <b class="b">Temp</b>
                        </div>
                        <div class="manual-numbers">
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">36.5</b> °C</p>
                                <div class="input-cont d-none">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="42" step="0.1" value="36.5" style="width:32px;" />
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
                        마지막 수정시간 :
                        <b class="b ml-4">2022. 10. 12. 20:36:24</b>
                    </span>        
                    <span class="writer">
                        작성자
                        <b class="b ml-16">13 병동</b> 
                    </span>         
                    <div class="btn-cont">
                        <button class="btn btn-edit" type="button">
                            <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                            <span class="txt">수정</span>
                        </button>
                        <button class="btn btn-complete d-none" type="button">
                            <span class="icon"></span>
                            <span class="txt">완료</span>
                        </button> 
                        <button class="btn btn-delete ml-8" type="button">
                            <span class="icon"></span>
                            <span class="txt">삭제</span>
                        </button> 
                    </div>           
                </li> 
                <li class="list-detail">
                    <span class="time"><b class="b">2022. 10. 12. 20:35:45</b></span>
                    <div class="sort-cont">
                        <div class="sort-vital">
                            <b class="b">Sp02</b>
                        </div>
                        <div class="manual-numbers">
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">100</b> %</p>
                                <div class="input-cont d-none">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="100" style="width:27px;" />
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
                        마지막 수정시간 :
                        <b class="b ml-4">2022. 10. 12. 20:36:24</b>
                    </span>        
                    <span class="writer">
                        작성자
                        <b class="b ml-16">13 병동</b> 
                    </span>         
                    <div class="btn-cont">
                        <button class="btn btn-edit" type="button">
                            <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                            <span class="txt">수정</span>
                        </button>
                        <button class="btn btn-complete d-none" type="button">
                            <span class="icon"></span>
                            <span class="txt">완료</span>
                        </button> 
                        <button class="btn btn-delete ml-8" type="button">
                            <span class="icon"></span>
                            <span class="txt">삭제</span>
                        </button> 
                    </div>           
                </li>
                <li class="list-detail nbp-cont" data-list="nbp">
                    <span class="time"><b class="b">2022. 10. 12. 20:35:45</b></span>
                    <div class="sort-cont">
                        <div class="sort-vital">
                            <b class="b" data-idx="1">NBP</b>
                            <div class="select-box sort-type-select default-background d-none">
                                <input type="hidden" class="check" name="" id="">
                                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">NBP</button>
                                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                    <li class="option-item default-background default-select-color" data-code="NBP">NBP</li>
                                    <li class="option-item default-background default-select-color" data-code="NIBP">NIBP</li>
                                    <li class="option-item default-background default-select-color" data-code="NABP">NABP</li>
                                </ul>
                            </div>
                        </div>
                        <div class="manual-numbers">
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">128</b> mmHg</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">SYS</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="128" style="width:26px;" />
                                        <span>mmHg</span>
                                    </div>
                                    <div class="btn_cont">
                                        <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                        <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                    </div>
                                </div>
                            </div>
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">72</b> mmHg</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">DIA</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="72" style="width:26px;" />
                                        <span>mmHg</span>
                                    </div>
                                    <div class="btn_cont">
                                        <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                        <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                    </div>
                                </div>
                            </div>
                            <div class="manual-number manual-input pulse">
                                <p class="p"><b class="b">88</b> BPM</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">Pulse</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="88" style="width:26px;" />
                                        <span>BPM</span>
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
                        마지막 수정시간 :
                        <b class="b ml-4">2022. 10. 12. 20:36:24</b>
                    </span>        
                    <span class="writer">
                        작성자
                        <b class="b ml-16">13 병동</b> 
                    </span>         
                    <div class="btn-cont">
                        <button class="btn btn-edit" type="button">
                            <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                            <span class="txt">수정</span>
                        </button>
                        <button class="btn btn-complete d-none" type="button">
                            <span class="icon"></span>
                            <span class="txt">완료</span>
                        </button> 
                        <button class="btn btn-delete ml-8" type="button">
                            <span class="icon"></span>
                            <span class="txt">삭제</span>
                        </button> 
                    </div>           
                </li>
                <li class="list-detail nbp-cont" data-list="nbp">
                    <span class="time"><b class="b">2022. 10. 12. 20:35:45</b></span>
                    <div class="sort-cont">
                        <div class="sort-vital">
                            <b class="b" data-idx="2">NBP</b>
                            <div class="select-box sort-type-select default-background d-none">
                                <input type="hidden" class="check" name="" id="">
                                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">NBP</button>
                                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                    <li class="option-item default-background default-select-color" data-code="NBP">NBP</li>
                                    <li class="option-item default-background default-select-color" data-code="NIBP">NIBP</li>
                                    <li class="option-item default-background default-select-color" data-code="NABP">NABP</li>
                                </ul>
                            </div>
                        </div>
                        <div class="manual-numbers">
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">128</b> mmHg</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">SYS</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="128" style="width:26px;" />
                                        <span>mmHg</span>
                                    </div>
                                    <div class="btn_cont">
                                        <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                        <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                    </div>
                                </div>
                            </div>
                            <div class="manual-number manual-input">
                                <p class="p"><b class="b">72</b> mmHg</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">DIA</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="72" style="width:26px;" />
                                        <span>mmHg</span>
                                    </div>
                                    <div class="btn_cont">
                                        <button class="btn btn-up" type="button"><span class="icon"></span></button>
                                        <button class="btn btn-down" type="button"><span class="icon"></span></button>
                                    </div>
                                </div>
                            </div>
                            <div class="manual-number manual-input pulse">
                                <p class="p"><b class="b">88</b> BPM</p>
                                <p class="txt fw-500 font-size-12 mr-8 d-none">Pulse</p>
                                <div class="input-cont d-none" style="width:120px;">
                                    <div class="display-flex input-div">
                                        <input class="input" type="number" min="34" max="200" step="1" value="88" style="width:26px;" />
                                        <span>BPM</span>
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
                        마지막 수정시간 :
                        <b class="b ml-4">2022. 10. 12. 20:36:24</b>
                    </span>        
                    <span class="writer">
                        작성자
                        <b class="b ml-16">13 병동</b> 
                    </span>         
                    <div class="btn-cont">
                        <button class="btn btn-edit" type="button">
                            <img src="/assets/images/theme/thync/icon/edit.svg" alt="수정 아이콘" />
                            <span class="txt">수정</span>
                        </button>
                        <button class="btn btn-complete d-none" type="button">
                            <span class="icon"></span>
                            <span class="txt">완료</span>
                        </button> 
                        <button class="btn btn-delete ml-8" type="button">
                            <span class="icon"></span>
                            <span class="txt">삭제</span>
                        </button> 
                    </div>           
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
    </section>   
`;