"use strict";
export const header =`
<div class="display-flex header-detail-cont dashboard-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 title" >중앙모니터 설정</h2>
    </div>    
    <div class="info-view">
        <span class="span">새창에서 중앙모니터 열기</span>
        <button class="dashboard-view-btn"><span class="img"></span>중앙모니터</button>
    </div>      
    <div class="btn-list">
        <button class="complete-btn dashboard-complete-btn">
            <span class="icon"></span>설정완료
        </button>
        <button class="add-cancel-btn dashboard-cancel">
            <span class="icon"></span> 설정취소
        </button>        
    </div>
</div>
`;

export const index = `
<section class="dashboard-setting-section">
    <article class="dashboard-setting-article">
        
    </article>
    <aside class="right-cont-aside">
        <div class="patient-sort-type ">
            <div class="sort-type-select ">
                <p class="p">환자 목록</p>
                <div class="select-box  ward-select" >
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">모든 환자</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                        <li class="option-item default-background default-select-color" data-code="13">13 병동</li>
                        <li class="option-item default-background default-select-color" data-code="12">12 병동</li>   
                        <li class="option-item default-background default-select-color" data-code="11">11 병동</li>                       
                    </ul>
                </div>
                <div class="select-box  sick-room-select" >
                    <input type="hidden" class="check" name="" id="">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">모든 환자</button>
                    <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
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
            <label class="checkbox-box" for="same-txt01">
                <input type="checkbox" id="same-txt01">
                <i></i>
                <span class="ml-12 span">이미 모니터에 등록된 환자도 목록에 표시</span>
            </label>
        </div>
        <div class="search-result">
            <div class="search-result-select ">
                <label class="checkbox-box" for="same-txt01">
                    <input type="checkbox" id="same-txt01">
                    <i></i>
                    <span class="ml-12 span">모두</span>
                </label>
                <p class="p" style="margin-left: 34px;"><span class="span">0</span> <span>명을</span></p>
                <button class="arrow-icon-btn right selected horizontal-btn" style="margin-left: 12px;margin-top: 4px;"><span class="icon"></span></button>
                <button class="arrow-icon-btn down vertical-btn" style="margin-left: 4px;margin-top: 4px;"><span class="icon"></span></button>
                <p class="p" style="margin-left: 13px;">방향으로</p>
                <button class="patient-set-btn">모니터에 적용</button>
            </div>         
        </div>
        <div class="search-list">
            <ul class="patient-list">
                <li class="li selected">
                    <div class="list-btn" ><p class="list-btn-icon"></p></div>
                    <span class="patient-check"><input type="checkbox" class="check-box"/></span>
                    <span class="ward-info">1301 <span class="span">bed</span> 01</span>
                    <span class="patient-info">조규현 (M,91)</span>
                    <span class="dashboard-select-no">2번 모니터</span>
                    
                </li>
                <li class="li "> 
                    <div class="list-btn" ><p class="list-btn-icon"></p></div>
                    <span class="patient-check" class="check-box"><input type="checkbox"  class="check-box"/></span>
                    <span class="ward-info">1301 <span class="span">bed</span> 02</span>
                    <span class="patient-info">조규현 (M,91)</span>
                    <span class="dashboard-select-no">미지정</span>
                   
                </li>
            </ul>
        </div>
    </aside>
 </section>
`;

export const monitoringSetting =`
<div class="monitor-setting">
    <h2 class="title"> 중앙 모니터 정렬</h2>      
    <div class="monitor-setting-cont">
        <div class="monitor-list">
            <button class="monitor-card selected">1</button>
            <button class="monitor-card">2</button>
        </div>
        <button class="monitor-add-btn">+모니터 추가</button>
    </div>
    <button class="monitor-del-btn">선택한 모니터 제거</button>
</div>
<div class="monitor-set-info">
    <div class="monitor-set-header">
         <label class="checkbox-box" for="same-txt01">
            <input type="checkbox" id="same-txt01">
            <i></i>
            <span class="ml-12 span">전체선택</span>
         </label>
         <span class="span" style="margin-left: 52px;">선택한 대상을 다음 방향으로 이동</span>
         <button class="arrow-icon-btn left disabled " style="margin-left: 18px;margin-top: 4px">
            <span class="icon"></span>
         </button>
         <button class="arrow-icon-btn right disabled " style="margin-left: 4px;margin-top: 4px">
            <span class="icon"></span>
         </button>
         <button class="arrow-icon-btn up disabled " style="margin-left: 4px;margin-top: 4px">
            <span class="icon"></span>
         </button>
         <button class="arrow-icon-btn down disabled " style="margin-left: 4px;margin-top: 4px">
            <span class="icon"></span>
         </button>
         <span class="span" style="margin-left: 52px;">선택한 대상 모두</span>
         <button class="select-del-btn " style="">
            <span class="icon"></span>제거
         </button>
         <span class="span" style="margin-left: 364px;">모니터 레이아웃</span>     
         <button class="monitoring-type-btn" id="">30인,3x10<span class="icon"></span></button>
    
    </div>
    <div class="dashboard-type-select" style="display: none;">
        <div class="radio-box">          
            <label for="radioBtn01" class=" img-radio">
                <img class="img-ani type3x10" src="/assets/images/theme/thync/animation/3x10off.svg"></img>
                <p class="p">30인 모니터 (3×10)</p> 
                <input class="radio" type="radio" id="radioBtn01" name="radio" />
            </label>
            <label for="radioBtn02"  class=" img-radio">
               <img class="img-ani layout-24" src="/assets/images/theme/thync/animation/3x8off.svg"></img>
                <p class="p">24인 모니터 (3×8)</p>
                <input class="radio" type="radio" id="radioBtn02" name="radio" />
               
            </label>
            <label for="radioBtn02"  class=" img-radio">
                <img class="img-ani layout-18" src="/assets/images/theme/thync/animation/3x6off.svg"></img>
                <p class="p">18인 모니터 (3×6)</p>
                <input class="radio" type="radio" id="radioBtn02" name="radio" />
               
            </label>
            <label for="radioBtn02"  class="-btn img-radio">
                 <img class="img-ani layout-20" src="/assets/images/theme/thync/animation/2x10off.svg"></img>
                <p class="p">20인 모니터 (2×10)</p>
                <input class="radio" type="radio" id="radioBtn02" name="radio" />
                
            </label>
            <label for="radioBtn02"  class=" img-radio">
               <img class="img-ani layout-16" src="/assets/images/theme/thync/animation/2x8off.svg"></img>
                <p class="p">16인 모니터 (2×8)</p>
                <input class="radio" type="radio" id="radioBtn02" name="radio" />
               
            </label>
            <label for="radioBtn02"  class=" img-radio">
                <img class="img-ani layout-12" src="/assets/images/theme/thync/animation/2x6off.svg"></img>
                <p class="p">12인 모니터 (2×6)</p>
                <input class="radio" type="radio" id="radioBtn02" name="radio" />
                
            </label>
        </div>              
        <button class="close-btn">x</button>
    </div>
    <div class="monitor-set-list">
    
    </div>
</div>
`;
export const dashBoardMonitoring =`
{{#each monitorList}}
    {{#if patientInfo}}
        <div class="dashboard-monitoring-card patient-set">
            <div class="list-btn" ><p class="list-btn-icon"></p></div>
            <span class="patient-check"><input type="checkbox" class="check-box"/></span>
            <span class="ward-info" >1301 <span class="span">bed</span> 01</span>
            <span class="patient-info">조규현 (M,91)</span>         
            <button class="patient-set-delete"><span class="icon"></span>제거</button>
        </div>
    {{else}}
        <div class="dashboard-monitoring-card empty">
            <p class="p"><span>{{orderNo}}</span><span style="margin-left: 8px">Empty</span></p>        
            <span>목록에서 환자를 끓어다 놓이세요</span>
        </div>
    {{/if}}
    
{{/each}}
`;
