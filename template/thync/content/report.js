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
        리포트
    </section>
`;
