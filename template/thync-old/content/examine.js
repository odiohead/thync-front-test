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