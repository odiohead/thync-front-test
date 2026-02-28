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

export const leftMenu = `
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

export const detail = `
    <nav class="nav">
        {{{leftMenu}}}
    </nav>
    <seciton class="recording-detail-cont">
        <div class="detail-strip-cont">
            <div class="recording-detail-toolBar">
                <a class="btn-go-back font-size-16 fw-500 px-12">알람목록</a>
                <div class="btn-cont">
                    <button type="button" class="btn btn-delete-alarm">현재 알람 삭제</button>
                    <button type="button" class="btn btn-contain-report ml-8">
                        <span class="txt">보고서에 포함</span>
                        <span class="txt contain">보고서에 포함됨</span>
                    </button>
                </div>
            </div>
            <div class="strip-detail-cont">
                <div class="strip-detail-toolBar urgency-alarm"> 
                    <div class="left display-flex">
                        <div class="numbering">
                            <span>1</span>/<span>128</span>
                        </div>
                        <div class="alarm-cont">
                            <p class="alarm-text">
                                <span>Alarm message</span> / 
                                <span>mm-dd tt:mm:ss</span>
                            </p>
                            <p class="alarm-property">
                                <span>longest</span> / 
                                <span>58beats</span> / 
                                <span>19.203s</span> / 
                                <span>182bpm (92~261)</span>
                            </p>
                        </div>
                    </div>
                    <div class="vital-record-cont display-flex">
                        <span class="span fw-500">Vital Record</span>
                        <p class="p ml-8">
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
                <div class="strip-cont">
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
        <div class="detail-control-cont">
            <div class="each-control-cont alarm-edit-cont">
                <div class="cont">
                    <p class="left">알람 수정</p>
                    <div class="control-cont">
                        <button type="button" class="btn btn-edit-alarm font-size-14">
                            <img src="/assets/images/theme/{{THEME}}/icon/setting-room.svg" alt="알람 편집 아이콘" class="mr-8" />
                            알람 편집
                        </button>
                    </div>
                </div>
            </div>
            <div class="each-control-cont alarm-print-cont">
                <div class="cont">
                    <p class="left">알람 인쇄</p>
                    <div class="control-cont">
                        <button type="button" class="btn btn-print font-size-14">Print</button>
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
                <div class="cont move-strip-cont">
                    <p class="left">Strip 이동<br><span class="font-size-10">(이동키 ←, →)</span></p>
                    <div class="control-cont strip-control-cont">
                        <button type="button" class="btn btn-strip-left">
                            <img src="/assets/images/theme/thync/arrow.svg" class="mr-4" alt="arrow icon">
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
                            <img src="/assets/images/theme/thync/arrow.svg" class="ml-4" alt="arrow icon">
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">mid Strip 이동<br><span class="font-size-10">(shift + ←, →)</span></p>
                    <div class="control-cont mid-strip-move">
                        <button type="button" class="btn btn-strip-left">
                            <img src="/assets/images/theme/thync/arrow.svg" class="mr-4 img" alt="arrow icon">
                            Prev
                        </button>
                        <button type="button" class="btn btn-strip-right">
                            Next
                            <img src="/assets/images/theme/thync/arrow.svg" class="ml-4 img" alt="arrow icon">
                        </button>
                    </div>
                </div>
                <div class="cont">
                    <p class="left">mid strip length</p>
                    <div class="control-cont mid-strip-length">
                        <button type="button" class="btn selected">30 sec</button>
                        <button type="button" class="btn ">60 sec</button>
                    </div>
                </div>
            </div>
        </div>
    </seciton>
`;