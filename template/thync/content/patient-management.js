"use strict";
export const defaultHeader =`
<div class="display-flex header-detail-ward ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">환자관리</h2>
    </div> 
    <div class="display-flex sort-type">       
        <p class="default-disable-color font-size-12 text-vertical-middle  p" >병동 선택</p>                    
        <div class="select-box sort-type-select default-background" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text" id="wardSelectBoxButton">13 병동</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">
                                  
            </ul>
        </div>                
    </div>
    <div class="display-flex view-type">
               
    </div>
    <div class="display-flex monitor-status " style="padding-top: 8px;">
        <p class="p default-disable-color font-size-12 text-vertical-middle">모니터링 현황</p>        
        <div class="bar-chart " style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data" style="width:87%;"></div>
        </div>
        <p class="p  default-data-color font-size-12 bar-chart-text " >87%</p>
        <p class="p  font-size-12 default-disable-color status" style="margin-left: 23px;"><span class="default-data-color display-contents" id="monitoringUseCount">34</span> / <span class="display-contents" id="monitoringTotalCount">39</span> bed</p>        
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

export const index = `
<section class="patient-cont">
    <article class="ward-cont">
        <div class="sick-room" data-content-name="sickRoomList">
           
        </div>
    </article>
    <aside class="patient-right-cont">
        <div class="patient-sort-type ">
            <div class="sort-type-select ">
                <p class="p">환자 목록</p>
                <div class="select-box  ward-select-box" >
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">모든 환자</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                        <li class="option-item default-background default-select-color" data-code="13">13 병동</li>
                        <li class="option-item default-background default-select-color" data-code="12">12 병동</li>   
                        <li class="option-item default-background default-select-color" data-code="11">11 병동</li>                       
                    </ul>
                </div>
            </div>
            <div class="patient-select">
                <p class="p">환자 검색</p>
                <div class="default-background common-search-input">
                    <img class="search-icon" src="/assets/images/theme/thync/icon/search.png">
                    <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="환자명 혹은 환자코드를 입력해 주세요">
                </div>
            </div>
        </div>
        <div class="search-result">
            <div class="search-result-select ">
                <p class="p">모두 <span>2</span> 명의 환자를 <span></span></p>
                <div class="select-box  default-background" >
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">병실 선택</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                        <li class="option-item default-background default-select-color" data-code="13">13 병동</li>
                        <li class="option-item default-background default-select-color" data-code="12">12 병동</li>   
                        <li class="option-item default-background default-select-color" data-code="11">11 병동</li>                     
                    </ul>
                </div>
                <p style="width: 12px;height: 32px;line-height: 32px;margin-left: 4px;">에</p>
                <button class="patient-set-btn">지정</button>
            </div>         
        </div>
        <div class="search-list">
            <ul class="patient-list">
                <li class="li selected">
                    <div class="list-btn" ><p class="list-btn-icon"></p></div>
                    <span class="patient-check"><input type="checkbox" class="check-box"/></span>
                    <span class="patient-info">조규현 (M,91)</span>
                    <span class="patient-no">32761195</span>
                    <span class="ward-info">1301 <span class="span">bed</span> 01</span>
                </li>
                <li class="li "> 
                    <div class="list-btn" ><p class="list-btn-icon"></p></div>
                    <span class="patient-check" class="check-box"><input type="checkbox"  class="check-box"/></span>
                    <span class="patient-info">조규현 (M,91)</span>
                    <span class="patient-no">32761195</span>
                    <span class="ward-info">미지정</span>
                </li>
            </ul>
        </div>
    </aside>
 </section>
`;


export const wardCardView =`
{{#each wardList}}
    {{#each sickRoomList}}
    <div class="room-card-list" >
        <div class="card-header">
            <h2 class="sick-room-name">{{sickRoom}}</h2>
            <p  class="sickbed-count">{{numberPatientRoom}}인실</p>
        </div>
        <div class="card-cont"> 
            <ul>      
                {{#each sickBedList}}  
                    {{#if measurementCode}}
                         <li class="card-cont-list" {{measurementCode}} data-ward-code="{{wardCode}}" data-sick-room="{{sickRoomCode}}" data-sick-bed="{{sickBedCode}}">
                            <div class="list-btn"><p class="list-btn-icon"></p></div>
                            <span class="sickbed-info">bed {{sickBed}}</span>
                            <p class="patient-info">{{name}} </p>
                            <p class=" gender-age-info">({{genderParsing gender}},{{age}})</p>
                            <div class="display-flex device-info">
                                <div style="display: flex;width: 84px;">
                                     {{{deviceSettingView useDeviceList}}}
                                </div>                               
                                <p class="device-info-text">{{measurementStatus measurementStatus}}</p>
                            </div>
                            <div class="measuring-end">
                                <p class="measuring-end-icon"></p>
                            </div>
                        </li>
                
                    {{else}}
                            <li class="card-cont-list no-patient" data-ward-code="{{wardCode}}" data-sick-room="{{sickRoomCode}}" data-sick-bed="{{sickBedCode}}">
                                <div  class="list-btn"></div>
                                <span class="sickbed-info">bed {{sickBed}}</span>
                                <span >+ 신규환자 등록</span>
                    <!--                            <span style="margin-left: 65px;">목록에서 환자를 끌어다 놓으세요</span>                         -->
                            </li>
                    {{/if}}
                {{/each}}
            </ul>
        </div> 
    </div>
    {{/each}}
{{/each}}
`;
export const subHeader =`
<div class="display-flex header-detail-register ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">환자정보</h2>
    </div> 
    <div class="display-flex sort-type">       
        <p class="default-disable-color font-size-12 text-vertical-middle  p" >병상선택</p>                    
        <div class="select-box ward default-background" id="wardSelectBox">
            <input type="hidden" class="check" name="" >
            <button type="button" class="label font-size-14  default-select-color font-weight-500 " >선택</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="" >
                            
            </ul> 
        </div>  
        <div class="select-box sick-room default-background" id="sickRoomSelectBox" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">선택</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="" >
                           
            </ul>
        </div>
        <div class="select-box sick-bed default-background" id="sickBedSelectBox">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">선택</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="">
                                   
            </ul>
        </div>    
         <p class=" font-size-12 text-vertical-middle  p" style="margin-left: 16px;">에 등록</p>                 
    </div>
   
    <div class="display-flex patient-search">
         <div class="radio-box">
            <label for="newRegister" class="radio-btn register-radio">
                <input type="radio" id="newRegister" name="radio" checked/>
                <span style="">신규등록</span> 
            </label>
            <label for="reRegister"  class="radio-btn register-radio" style="margin-left: 48px;">
                <input type="radio" id="reRegister" name="radio" />
                <span style="">재등록</span>
            </label>
        </div>
        <div class="default-background common-search-input disabled" id="reRegisterSearch">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="환자명 혹은 환자코드를 입력해 주세요" disabled>
        </div>          
    </div>      
    <div class="display-flex button-list">   
        <button class="cancel-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/close-red.png"> </img><span class="span">취소</span></button>
        <button class=" measuring-end-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/end-white.png"></img><span class="span">측정종료</span></button>
        <button class=" complete-btn"><img class="img"  src="/assets/images/theme/{{THEME}}/icon/check-blue.png"></img><span class="span">등록 완료</span></button>
    </div>
</div>
`;
export const register = `
<section class="patient-register">
   
    <article class="patient-add">
        <div class="basic-info">
            <h2 class="title">기본 정보</h2>
            <div class="display-flex patient-info-input">
            <form class="display-flex" id="pateintRegisterInfo">
                 <p class="p">환자명</p>
                <input class="patient-name check" type="text"  placeholder="환자명" name="patientName">
                <p class="p" style="margin-left: 64px;">MRN</p>
                <input class="mrn-code check" type="text" placeholder="MRNCODE" name="patientMrnCode">
                <p class="p" style="width: 45px;margin-left: 64px;">생년월일</p>
                <div class="select-box birthday year">
                    <input type="hidden" class="birth-info" name="patientBirthYear" >
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">year</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthYear" >
                                      
                    </ul>
                </div>
                <div class="select-box  birthday month" >
                    <input type="hidden" class="birth-info" name="patientBirthMonth" >
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">month</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthMonth" >
                                    
                    </ul>
                </div>
                <div class="select-box  birthday date" >
                    <input type="hidden" class="birth-info" name="patientBirthDate">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">day</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="birthDay" >
                                      
                    </ul>
                </div>
            </div>
            <div class="patient-setting">
                 <p class="p">성별</p>
                 <div class="radio-box">
                    <label for="radioMan" class="radio-btn">
                        <input class="patient-sex-radio" type="radio" id="radioMan" name="radioSex" value="1" checked/>
                        <span>남</span> 
                    </label>
                    <label for="radioMale"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-sex-radio" type="radio" id="radioMale" name="radioSex" value="2"/>
                        <span>여</span>
                    </label>
                 </div>
             
                <label class="checkbox-box" for="checkPaced" style="margin-left: 236px;">
                    <input type="checkbox" id="checkPaced" name="checkPaced" value="no">
                    <i></i>
                    <span class="span">Patient Paced</span>
                </label>
                <label class="checkbox-box" for="checkDnr" style="margin-left: 17px;">
                    <input type="checkbox" id="checkDnr" name="checkDnr" value="no">
                    <i></i>
                    <span class="span">DNR</span>
                </label>
                <div class="radio-box" style="margin-left: 110px;">
                    <label for="radioAdult" class="radio-btn">
                        <input class="patient-age-radio" type="radio" id="radioAdult"  name="patientAgeType" value="1" checked />
                        <span name="radioAdult">Adult</span> 
                    </label>
                    <label for="radioPediatric"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-age-radio" type="radio" id="radioPediatric"  name="patientAgeType" value="2" />
                        <span name="radioAdult">Pediatric</span>
                    </label>
                    <label for="radioNeonatal"  class="radio-btn" style="margin-left: 32px;"> 
                        <input class="patient-age-radio" type="radio" id="radioNeonatal"  name="patientAgeType" value="3" />
                        <span name="radioAdult">Neonatal</span>
                    </label>
                 </div>
            </form>
               
            </div>
        </div>
        <div class="device-info" id="patientUseDevice">
            <div class="display-flex">
                 <h2 class="title">웨어러블 장치등록</h2>
                 <button class="standby-btn"><img src="/assets/images/theme/{{THEME}}/icon/pause.png"></img>stand by</button>
            </div>
           
            <div>
                <div class=" device-set">
                    <p class="cardio-icon"></p>
                    <div class="select-box  " data-type="1"  data-name="MC200M">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list cardio_option default-background font-size-14 default-select-color " id="" >
                                             
                        </ul>
                    </div>
                    <button class="barcode-btn">Barcode</button>
                       <div class="mod-btn-list">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">장치변경</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">장치제거</span></button>
                    </div>
                </div>
                <div class=" device-set">
                     <p class="spo2-icon"></p>
                    <div class="select-box  " data-type="3" data-name="MP100W">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                        
                        </ul>
                    </div>
                    <button class="barcode-btn">Barcode</button>
                    <div class="mod-btn-list">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">장치변경</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">장치제거</span></button>
                    </div>
                </div>
                <div class=" device-set" >
                     <p class="temp-icon"></p>
                    <div class="select-box  " data-type="2" data-name="MT100D">
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">select device</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                                          
                        </ul>
                    </div>
                    <button class="barcode-btn">Barcode</button>
                       <div class="mod-btn-list">
                        <button class="device-mod-btn"><img src="/assets/images/theme/{{THEME}}/icon/reload.svg"></img><span class="span">장치변경</span></button>
                        <button class="device-del-btn"><img src="/assets/images/theme/{{THEME}}/icon/delete.png"></img><span class="span">장치제거</span></button>
                    </div>
                </div>
               
            </div>           
        </div>
        <div class="etc-info">
            <h2 class="title">기타 정보</h2>
            <div style="padding: 16px;">
                <textarea class="text-area" placeholder="기타정보"></textarea>
            </div>
        </div>
    </article>
    <aside class="patient-right-cont">
        <div class="patient-info-load">         
            <p class="p">HIS에서 환자정보 가져오기</p>           
            <button class="patient-load-btn">환자정보 가져오기</button>
        </div>
        <div class="info-load-result">
            <p class="p">총 <span >1</span> 명의 환자를 등록할 수 있습니다.</p>           
            <button class="reload-btn">
                <span><img src="/assets/images/theme/thync/icon/refresh.png"></img></span>
                Reload
            </button>   
        </div>
        <div class="info-load-list">
            <ul class="patient-list">
                <li class="li selected">                 
                    <p class="patient-info">조규현 <span>(M,91)</span></p>
                    <p class="patient-no">32761195</p>
                    <button class="patient-select-btn">적용</button>
                </li>          
            </ul>
        </div>
    </aside>
 </section>
`;

export const not_found =`<p>조회된 내역이 없습니다.</p>`;