"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700" id="settingMenuTitle">장치관리</h2>
    </div>    
    <div class="info-view">
        
        
    </div>      
    <div class="btn-list">
           <button class="complete-btn">
        <span class="icon"></span>적용
    </button>        
    </div>  
</div>
`;

export const index =` 
<nav class="nav">{{{leftMenu}}}</nav>
<section class="theme-setting">
    <article class="theme-setting-cont" >
        <div class="theme-select-view">
            <h2 class="div-title">테마 설정</h2>
            <div class="radio-box">
                <label for="radioBtn01" class="radio-btn" data-color="base">
                    <input type="radio" id="radioBtn01" name="radio" checked/>
                    <span class="span ">thynC 기본테마 사용</span> 
                </label>
                <label for="radioBtn02"  class="radio-btn " style="margin-left: 90px;" data-color="user-color">
                    <input type="radio" id="radioBtn02" name="radio" />
                    <span class="span ">사용자 지정 테마 사용</span>
                </label>
            </div>
            <span class="explanation-text">사용자 지정 색상 설정,사용자 지정 그라데이션 색상 설정,기관 로고를 테마에 적용할수 있습니다.</span>
        </div>
        <div class="theme-color-view ">
            <div class="designation-color">
                <span class="title">사용자 지정 색상</span>
                <button class="designation-color-btn select-color-btn">색상지정</button>
                <span class="dot" ></span>
                <span class="span">기관 고유의 색상을 지정해주세요.</span>
            </div>
            <div class="designation-color">
                <span class="title">사용자 그라데이션 색상</span>
                <button class="select-color-btn start-color-btn">색상지정.1</button>
                <span class="start dot" ></span>
                <p class="gradient-view"></p>
                <span class="end dot" style="margin-left: 16px"></span>
                <button class="select-color-btn end-color-btn">색상지정.2</button>
                <span class="span">※ Tip. 기관 고유의 색상 계열에서 살짝 어두운색과 많이 어두운색으로 조합하는 것을 권장합니다.</span>
            </div>
            <div class="designation-color">
                <span class="title">로고 등록</span>             
                <label for="inputName" class="file-select"> 
                     <input type="file" id="inputName" style="display: none;">
                     <span>파일 찾기</span>
                </label>
                <input type="text" class="logo-file-name" readonly>
               
                <span class="span">※ Tip. 되도록 배경이 없고, 밝은색 로고를 사용할 것을 권장합니다.</span>
            </div>
        </div>
        <div class="theme-preview-view ">
            <span class="title">미리보기</span>       
            <div class="preview-view-cont">
                <div class="preview-view-haeder">
                    <img src="/assets/images/theme/thync/logo.png">
                </div>
                <div class="preview-view-btn">
                    <button class="button">
                        <span class="icon organ"></span>
                        <span>기관정보</span>
                    </button> 
                    <button class="button">
                        <span class="icon user"></span>
                        <span>계정설정</span>
                    </button>  
                    <button class="button">
                        <span class="icon ward"></span>
                        <span>병동설정</span>
                    </button>  
                    <button class="button">
                        <span class="icon theme"></span>
                        <span>테마설정</span>
                    </button>              
                </div>
            </div>      
        </div>
    </article>     
 </section>
`;
