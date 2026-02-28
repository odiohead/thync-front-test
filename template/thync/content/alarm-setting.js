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
    <section class="alarm-setting-cont">
        <div class="alarm-setting-header">
            <div class="left display-flex">
                <h3 class="header-title display-flex font-size-16 fw-500">
                    <img src="/assets/images/theme/{{THEME}}/icon/setting-alarm-black.svg" class="mr-8" alt="알람 아이콘" />
                    알람설정
                </h3>
                <nav class="alarm-setting-snb">
                    <ul class="alarm-sub-depth snb">
                        <li class="snb-list on" data-info="hr">HR 설정</li>
                        <li class="snb-list" data-info="resp">RESP 설정</li>
                        <li class="snb-list" data-info="spO2">SpO2 설정</li>
                        <li class="snb-list" data-info="temp">Temp 설정</li>
                        <li class="snb-list" data-info="arrhythmia">부정맥 알람 설정</li>
                    </ul>
                </nav>
            </div>
            <div class="right display-flex">
                <div class="time-setting-cont">
                    <p class="txt fw-500 font-size-12 mr-12">경보해제 시간설정</p>
                    <div class="manual-input width-wide">
                        <div class="input-cont default">
                            <div class="display-flex input-div">
                                <input class="input" type="number" step="1" min="0" max="200" value="5" style="width:28px;" disabled="disabled">
                            </div>
                            <div class="btn_cont">
                                <button class="btn btn-up" type="button" disabled="disabled"><span class="icon"></span></button>
                                <button class="btn btn-down" type="button" disabled="disabled"><span class="icon"></span></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="btn-wrap display-flex">
                    <p class="txt fw-500 font-size-12 mr-12">개인설정 완료</p>
                    <div class="btn-cont">
                        <button type="button" class="btn btn-cancel mr-8">
                            <img src="/assets/images/theme/{{THEME}}/icon/cancel.svg" class="mr-8" alt="x 아이콘">
                            취소
                        </button>
                        <button type="button" class="btn btn-ok">설정완료</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="setting-cont hr-setting" data-content="hr">
            <div class="top-cont">
                <p class="setting-title font-size-16">HR 설정</p>
                <button type="button" class="btn btn-reset">
                    <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                    Reset
                </button>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">HR 알람 켜기</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Limit</p>
                    <div class="right-cont">
                        <div class="input-cont display-flex">
                            <p class="txt">high</p>
                            <input type="text" class="input-txt ml-16 text-end" style="width:48px;" value="160" />
                        </div>
                        <div class="input-cont display-flex ml-24">
                            <p class="txt">low</p>
                            <input type="text" class="input-txt ml-12 text-end" style="width:48px;" value="55" />
                            <p class="txt ml-8">/min</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">ECG wave filter</p>
                    <div class="right-cont">
                        <div class="radio-box">
                            <label for="rdEcgFilterM" class="radio-btn">
                                <input type="radio" id="rdEcgFilterM" name="rdEcgFilter" checked />
                                <span class="span ml-12">0.5–40Hz M</span> 
                            </label>
                            <label for="rdEcgFilterST"  class="radio-btn" style="margin-left:36px;">
                                <input type="radio" id="rdEcgFilterSTs" name="rdEcgFilter" />
                                <span class="span ml-12">0.05–40Hz ST</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">무수축 임계값</p>
                    <div class="right-cont">
                        <div class="toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="input-cont display-flex" style="margin-left:64px;">
                            <input type="text" class="input-txt text-end disabled" style="width:48px;" value="2.50">
                            <p class="txt ml-4">sec</p>
                             <p class="txt disabled" style="margin-left:60px;">모니터에서 QRS 복합파가 감지되지 않는 시점과 무수축알람이 표시되는 시점 사이의 시간 간격을 조정합니다. 설정 범위는 부정맥 알람 설정메뉴에서 조정할 수 있습니다.</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">부정맥 알람</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="setting-cont resp-setting d-none" data-content="resp">
            <div class="top-cont">
                <p class="setting-title font-size-16">RESP 설정</p>
                <button type="button" class="btn btn-reset">
                    <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                    Reset
                </button>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">RESP 알람 켜기</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Limit</p>
                    <div class="right-cont">
                        <div class="input-cont display-flex">
                            <p class="txt">high</p>
                            <input type="text" class="input-txt ml-16 text-end" style="width:48px;" value="160" />
                        </div>
                        <div class="input-cont display-flex ml-24">
                            <p class="txt">low</p>
                            <input type="text" class="input-txt ml-12 text-end" style="width:48px;" value="55" />
                            <p class="txt ml-8">/min</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">호흡수 측정</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">무호흡 시간 설정</p>
                    <div class="right-cont">
                        <div class="radio-box radio-box-large">
                            <div class="radio-btn-cont">
                                <label for="rdApneaOff" class="radio-btn">
                                    <input type="radio" id="rdApneaOff" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">Off</span> 
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea10" class="radio-btn">
                                    <input type="radio" id="rdApnea10" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">10 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea15" class="radio-btn">
                                    <input type="radio" id="rdApnea15" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">15 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea20" class="radio-btn">
                                    <input type="radio" id="rdApnea20" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">20 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea25" class="radio-btn">
                                    <input type="radio" id="rdApnea25" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">25 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea30" class="radio-btn">
                                    <input type="radio" id="rdApnea30" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">30 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea35" class="radio-btn">
                                    <input type="radio" id="rdApnea35" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">35 sec</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdApnea40" class="radio-btn">
                                    <input type="radio" id="rdApnea40" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">40 sec</span>
                            </div>
                            <div class="radio-btn-cont" style="width:auto;">
                                <label for="rdApnea40" class="radio-btn">
                                    <input type="radio" id="rdApnea40" name="rdApneaTime" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">직접입력</span>
                                <div class="input-cont">
                                    <input type="text" class="input-txt text-end ml-24 disabled" value="15" style="width:48px;" />
                                </div>
                                <p class="txt ml-4">sec</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Sweep Speed</p>
                    <div class="right-cont">
                        <div class="radio-box radio-box-large">
                            <div class="radio-btn-cont">
                                <label for="rdSweepSpeed6" class="radio-btn">
                                    <input type="radio" id="rdSweepSpeed6" name="rdSweepSpeed" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">6.25 mm/s</span> 
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdSweepSpeed12" class="radio-btn">
                                    <input type="radio" id="rdSweepSpeed12" name="rdSweepSpeed" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">12.5 mm/s</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdSweepSpeed25" class="radio-btn">
                                    <input type="radio" id="rdSweepSpeed25" name="rdSweepSpeed" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">25.0 mm/s</span>
                            </div>
                            <div class="radio-btn-cont">
                                <label for="rdSweepSpeed50" class="radio-btn">
                                    <input type="radio" id="rdSweepSpeed50" name="rdSweepSpeed" class="radio-input" checked />
                                </label>
                                <span class="span ml-8">50.0 mm/s</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="setting-cont sp02-setting d-none" data-content="spO2">
            <div class="top-cont">
                <p class="setting-title font-size-16">SpO2 설정</p>
                <button type="button" class="btn btn-reset">
                    <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                    Reset
                </button>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">SpO2 알람 켜기</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Limit</p>
                    <div class="right-cont">
                        <div class="input-cont display-flex">
                            <p class="txt">high</p>
                            <input type="text" class="input-txt ml-16 text-end" style="width:48px;" value="100" />
                        </div>
                        <div class="input-cont display-flex ml-24">
                            <p class="txt">low</p>
                            <input type="text" class="input-txt ml-12 text-end" style="width:48px;" value="55" />
                            <p class="txt ml-8">%</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">불포화도 한계 조정</p>
                    <div class="right-cont">
                        <div class="toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="input-cont display-flex" style="margin-left:64px;">
                            <p class="txt">Limit</p>
                            <input type="text" class="input-txt text-end ml-12" style="width:48px;" value="70">
                            <p class="txt ml-4">%</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">SpO2 맥박 활성화</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="setting-cont temp-setting d-none" data-content="temp">
            <div class="top-cont">
                <p class="setting-title font-size-16">Temp 설정</p>
                <button type="button" class="btn btn-reset">
                    <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                    Reset
                </button>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">Temp 알람 켜기</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Limit</p>
                    <div class="right-cont">
                        <div class="input-cont display-flex">
                            <p class="txt">high</p>
                            <input type="text" class="input-txt ml-16 text-end" style="width:48px;" value="38.5" />
                        </div>
                        <div class="input-cont display-flex ml-24">
                            <p class="txt">low</p>
                            <input type="text" class="input-txt ml-12 text-end" style="width:48px;" value="35.5" />
                            <p class="txt ml-8">°C</p>
                        </div>
                        <div class="input-cont display-flex" style="margin-left:64px;">
                            <p class="txt">지속시간</p>
                            <input type="text" class="input-txt text-end ml-12" style="width:48px;" value="60">
                            <p class="txt ml-4">sec</p>
                        </div> 
                    </div>
                </div>
            </div>
        </div>
        <div class="setting-cont arrhythmia-setting d-none" data-content="arrhythmia">
            <div class="top-cont">
                <p class="setting-title font-size-16">부정맥 알람 설정</p>
                <button type="button" class="btn btn-reset">
                    <img class="img mr-8" src="/assets/images/theme/{{THEME}}/icon/reload.svg" alt="리셋 아이콘">
                    Relearn Arrhythimia
                </button>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">*** 적색 부정맥 알람</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Asystole Thresh</p>
                    <div class="right-cont">
                        <div class="input-cont display-flex">
                            <input type="text" class="input-txt text-end" style="width:192px;" value="2.50" />
                            <p class="txt ml-12">sec</p>
                        </div>
                        <p class="txt disabled" style="margin-left:56px;">모니터에서 QRS 복합파가 감지되지 않는 시점과 무수축알람이 표시되는 시점 사이의 시간 간격을 조정합니다. 범위는 2.50 ~ 4.00초(0.25초 단위)입니다.</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">VTach</p>
                    <div class="right-div">
                        <div class="right-cont">
                             <div class="input-cont display-flex">
                                <p class="txt" style="margin-right:2px;">HR</p>
                                <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="150" />
                                <p class="txt ml-12">bpm</p>
                            </div>
                            <p class="txt disabled" style="margin-left:48px;">심실빈맥 HR 알람 임계값을 조정합니다. 범위는 20 ~ 300bpm(5bpm 단위)입니다.</p>
                        </div>
                        <div class="right-cont mt-16">
                             <div class="input-cont display-flex">
                                <p class="txt">Run</p>
                                <input type="text" class="input-txt ml-16 text-end" style="width:152px;" value="5" />
                                <p class="txt ml-12">PVCs</p>
                            </div>
                            <p class="txt disabled" style="margin-left:48px;">심실빈맥 진행 알람 임계값을 조정합니다. 범위는 3 ~ 99회 심실 박동(1회 박동 단위)입니다.</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Extreme Tachy</p>
                    <div class="right-cont">
                         <div class="input-cont display-flex">
                            <p class="txt icon-txt" style="margin-right:2px;">
                                <img src="/assets/images/theme/{{THEME}}/arrow-limit.svg"  alt="" class="img">
                            </p>
                            <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="140" />
                            <p class="txt ml-12">over bpm</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Extreme Brady</p>
                    <div class="right-cont">
                         <div class="input-cont display-flex">
                            <p class="txt icon-txt" style="margin-right:2px;">
                                <img src="/assets/images/theme/{{THEME}}/arrow-limit.svg"  alt="" class="img extreme-brady-img">
                            </p>
                            <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="140" />
                            <p class="txt ml-12">over bpm</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="setting-control display-flex">
                <div class="cont">
                    <p class="left-cont">** 주황색/ * 황색 부정맥 알람</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Pause Threshold</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                        <div class="input-cont display-flex">
                            <input type="text" class="input-txt text-end" style="width:192px; margin-left:64px;" value="1.50" />
                            <p class="txt ml-12">sec</p>
                        </div>
                        <p class="txt disabled" style="margin-left:66px;">시스템에서 QRS 복합파가 감지되지 않는 시점과 일시 중지 알람이 표시되는 시점 사이의 시간 간격을 조정합니다. 범위는 1.50 ~ 2.50초(0.25초 단위)입니다.</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Afib/IHR End Dly</p>
                    <div class="right-wrap">
                        <div class="right-cont toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="right-div" style="margin-left:66px;">
                            <div class="right-cont">
                                <p class="txt disabled">심방세동 및 불규칙 HR 조건이 얼마 동안 감지되지 않아야 End Afib 및 End Irregular HR 알람이 공지되도록 할지를 정합니다. 심방세동 종료 알람 또는 불규칙 HR 종료 알람에 대해서는 별도의 켜짐/꺼짐 설정이 없습니다.<br>해당 알람은 Afib 및/또는 IHR 알람의 상태에 따라 좌우됩니다.</p>
                            </div>
                            <div class="right-cont mt-16">
                                <div class="radio-box radio-box-large">
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly0" class="radio-btn">
                                            <input type="radio" id="rdEndDly0" name="rdEndDly" class="radio-input" checked>
                                        </label>
                                        <span class="span ml-8">0 min</span> 
                                    </div>
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly1" class="radio-btn">
                                            <input type="radio" id="rdEndDly1" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">1 min</span> 
                                    </div>
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly3" class="radio-btn">
                                            <input type="radio" id="rdEndDly3" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">3 min</span> 
                                    </div>
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly5" class="radio-btn">
                                            <input type="radio" id="rdEndDly5" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">5 min</span> 
                                    </div>
                                </div>
                            </div>
                            <div class="right-cont mt-16">
                                <div class="radio-box radio-box-large" style="width:748px;">
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly10" class="radio-btn">
                                            <input type="radio" id="rdEndDly10" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">10 min</span> 
                                    </div>
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly15" class="radio-btn">
                                            <input type="radio" id="rdEndDly15" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">15 min</span> 
                                    </div>
                                    <div class="radio-btn-cont">
                                        <label for="rdEndDly30" class="radio-btn">
                                            <input type="radio" id="rdEndDly30" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">30 min</span> 
                                    </div>
                                    <div class="radio-btn-cont" style="width:172px;">
                                        <label for="rdEndDlyAuto" class="radio-btn">
                                            <input type="radio" id="rdEndDlyAuto" name="rdEndDly" class="radio-input">
                                        </label>
                                        <span class="span ml-8">직접입력</span>
                                        <div class="input-cont ml-16">
                                            <input type="text" class="input-txt text-end disabled" value="15" style="width:48px;">
                                        </div>
                                        <p class="txt ml-8">sec</p>
                                    </div>
                                </div>
                            </div>                    
                        </div>        
                    </div>                               
                </div>
                <div class="cont">
                    <p class="left-cont">Vent Rhythm</p>
                    <div class="right-cont">
                        <div class="right-cont toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="input-cont display-flex" style="margin-left:64px;">
                            <p class="txt icon-txt" style="margin-right:2px;">
                                <img src="/assets/images/theme/{{THEME}}/arrow-limit.svg"  alt="" class="img">
                            </p>
                            <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="140" />
                            <p class="txt ml-12">over PVCs</p>
                            <p class="txt disabled" style="margin-left:30px;">심실 리듬 짧은 황색 알람이 공지되도록 임계값을 조정합니다. 범위는 3 ~ 99회 심실 박동입니다.</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">SVT</p>
                    <div class="right-wrap">
                        <div class="right-cont toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="right-div" style="margin-left:66px;">
                            <div class="right-cont">
                                 <div class="input-cont display-flex">
                                    <p class="txt" style="margin-right:2px;">HR</p>
                                    <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="180" />
                                    <p class="txt ml-12">bpm</p>
                                </div>
                                <p class="txt disabled" style="margin-left:60px;">SVT HR 알람 임계값을 조정합니다. 범위는 120 ~ 300bpm(5bpm 단위)입니다.</p>
                            </div>  
                            <div class="right-cont mt-16">
                                 <div class="input-cont display-flex">
                                    <p class="txt">Run</p>
                                    <input type="text" class="input-txt ml-16 text-end" style="width:152px;" value="5" />
                                    <p class="txt ml-12">SVBs</p>
                                </div>
                                <p class="txt disabled" style="margin-left:60px;">SVT 진행 알람 임계값을 조정합니다. 범위는 3 ~ 99회 심실 박동(1회 박동 단위)입니다.</p>
                            </div>
                        </div>        
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">PVCs/min</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                        <div class="input-cont display-flex">
                            <input type="text" class="input-txt text-end" style="width:192px; margin-left:64px;" value="14" />
                            <p class="txt ml-12">min</p>
                        </div>
                        <p class="txt disabled" style="margin-left:66px;">분당 PVC 발생률 알람 임계값을 조정합니다. 범위는 1 ~ 99PVC/분 (1PVC/분 단위)입니다.</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Run PVCs</p>
                    <div class="right-cont">
                        <div class="right-cont toggle-slider-cont">
                            <p class="txt disabled">끄기</p>
                            <div class="slider-cont mx-12">
                                <label class="slider-box">
                                    <input type="checkbox" checked="">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <p class="txt">켜기</p>
                        </div>
                        <div class="input-cont display-flex" style="margin-left:64px;">
                            <p class="txt icon-txt" style="margin-right:2px;">
                                <img src="/assets/images/theme/{{THEME}}/arrow-limit.svg"  alt="" class="img">
                            </p>
                            <input type="text" class="input-txt ml-20 text-end" style="width:152px;" value="140" />
                            <p class="txt ml-12">over PVCs</p>
                        </div>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Pair PVCs</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">R-ON-T PVC</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Vent Bigeminy</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Vent Trigeminy</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Multiform PVC</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Pacer Not Capture</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Pacer Not Pace</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Missed Beat</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">AFIB</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
                <div class="cont">
                    <p class="left-cont">Irregular HR</p>
                    <div class="right-cont toggle-slider-cont">
                        <p class="txt disabled">끄기</p>
                        <div class="slider-cont mx-12">
                            <label class="slider-box">
                                <input type="checkbox" checked="">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p class="txt">켜기</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;