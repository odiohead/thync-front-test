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
