"use strict";
export const index =`
<section>
    <div class="display-flex " style="padding: 16px 64px;">
        <button class="button-small border-solid-black  ml-12">Small</button>
        <button class="button-small border-solid-black default-color ml-12" style="background: var(--gray-100);">Small</button>
        <button class="button-middle border-solid-black  ml-12" style="background: var(--primary);">middle</button>
        <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--danger);">middle</button>
        <button class="button border-solid-black disabled-color ml-12" style="background: var(--warning);">Basic</button>
        <button class="button border-solid-black default-alarm-color ml-12" style="background: var(--alarm);">Basic</button>
 
         <div class="select-box sort-type-select default-background ml-12" >
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">커스텀 선택 상자</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">선택 1</li>
                <li class="option-item default-background default-select-color" data-code="2">선택 2</li>                     
            </ul>
        </div> 
    </div>
    <div class="display-flex " style="padding: 16px 64px;">
        <span class="dot ml-12" style=""></span>
        <span class="dot ml-12" style="background: var(--white)"></span>
        <span class="dot ml-12" style="background: var(--select)"></span>
        <span class="dot ml-12" style="background: var(--danger)"></span>
        <span class="dot ml-12" style="background: var(--warning)"></span>
    </div>
    <div class="display-flex " style="padding: 16px 64px;">
    
        <div class="radio-box">
            <label for="radioBtn01" class="radio-btn">
                <input type="radio" id="radioBtn01" name="radio" />
                <span class="span">라디오 1</span> 
            </label>
            <label for="radioBtn02"  class="radio-btn ml-20">
                <input type="radio" id="radioBtn02" name="radio" />
                <span class="span">라디오 2</span>
            </label>
        </div>
        
        <div class="slider-cont ml-12">
            <label class="slider-box">
                <input type="checkbox">
                <span class="slider"></span>
            </label>
        </div>
        
        <input type="text" class="input-txt ml-12" placeholder="text" />
        
        
        <div class="search-date ml-12"> 
            <input type="text" class="searchDateInput" id="startDate" readonly="">                     
            <img class="calendar_btn" data-num="1" src="/assets/images/theme/{{THEME}}/icon/calendar.png" data-type="#endDate" alt="달력아이콘" />
        </div>
                                
        <div class="default-background common-search-input ml-12">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="환자명 혹은 환자코드를 입력해 주세요">
        </div>
        
        <div class="bar-chart ml-12" style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data" style="width:50%;"></div>
        </div>
        
        <div class="bar-chart ml-12" style="margin-left: 16px;">
            <div class="bar-chart-value  monitor-data" style="width:90%;background: var(--warning);"></div>
        </div>        
    </div>        
    <div class="display-flex " style="padding: 16px 64px;">
        <label class="checkbox-box" for="same-txt">
            <input type="checkbox" id="same-txt">
            <i></i>
            <span class="ml-12">체크박스</span>
        </label>
        <label class="emergency-chk checkbox-box ml-12" for="same-txt01">
            <input type="checkbox" id="same-txt01">
            <i></i>
            <span class="ml-12">빨간 체크박스</span>
        </label>
        <label class="urgency-chk checkbox-box ml-12" for="same-txt02">
            <input type="checkbox" id="same-txt02">
            <i></i>
            <span class="ml-12">경고 체크박스</span>
        </label>
        <label class="less-urgency-chk checkbox-box ml-12" for="same-txt03">
            <input type="checkbox" id="same-txt03">
            <i></i>
            <span class="ml-12">알람 체크박스</span>
        </label>
        <p class="default-chk checkbox-box ml-12">
            <i></i>
            <span class="ml-12">ECG 같은</span>
        </p>
        <label class="disabled checkbox-box ml-12" for="same-txt04">
            <input type="checkbox" id="same-txt04" disabled>
            <i></i>
            <span class="ml-12">disabled</span>
        </label>
    </div>
    <div class="display-flex " style="padding: 16px 64px;">
        <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--danger);" id="toast1">에러</button>
        <button class="button-middle border-solid-black  ml-12" style="background: var(--primary);" id="toast2">알림</button>
        <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--white);" id="toast3">고정성공</button>
        <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--white);" id="toast4">고정경고</button>
        <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--white);" id="toast5">커스텀파랑</button>
         <button class="button-middle border-solid-black default-select-color ml-12" style="background: var(--white);" id="toast6">커스텀레드</button>
    </div>
</section>

`;