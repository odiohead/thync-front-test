"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700" id="settingMenuTitle">기관 정보</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list">
              
    </div>  
</div>
`;
export const  completeBtn = `
    <button class="complete-btn">
        <span class="icon"></span>완료
    </button>
`

export const leftMenu = `
    <ul class="main_depth gnb" id="side-menu">
        <li class="gnb_list off organ" data-info="{datas: ['index']}" data-location="/admin-setting/index">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>기관정보</span>
            </a>
        </li>
        <li class="gnb_list off user" data-info="{datas: ['user','userRegister']}" data-location="/admin-setting/user">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>계정설정</span>
            </a>
        </li>
        <li class="gnb_list off ward" data-info="{datas: ['ward']}" data-location="/admin-setting/ward">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>병동설정</span>
            </a>
        </li>
        <li class="gnb_list off alarm" data-info="{datas: ['alarm']}" data-location="/admin-setting/alarm">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>알람설정</span>
            </a>
        </li>
        <li class="gnb_list off device" data-info="{['device','deviceRegister']}" data-location="/admin-setting/device">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>장치관리</span>
            </a>
        </li>
        <li class="gnb_list off theme" data-info="{['theme']}" data-location="/admin-setting/theme">
            <a class="link" style="cursor: pointer">
                <span class="icon"></span>
                <span>테마설정</span>
            </a>
        </li>
     </ul>`
;
export const index = `
<nav class="nav">{{{leftMenu}}}</nav>
<section class="organ-info-view">
    <article class="organ-info-cont" >
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">기관 정보 설정</h2>
            </div>
            <div class="base-info-input">
                <div class=" info-input-div">
                    <p class="p">기관 명칭</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
                </div>
                <div class=" info-input-div">
                    <p class="p">세부 정보</p><input class="input" type="text"  placeholder="세부정보를 입력해주세요">
                </div>
                <div class=" info-input-div" style="display: block;height: 104px">
                    <div class="display-flex">
                        <p class="p">기관 구분</p>
                        <div class="select-box " >
                            <input type="hidden" class="check" name="" id="">
                            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">시어스</button>
                            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                                <li class="option-item default-background default-select-color" data-code="13">기관1</li>
                                <li class="option-item default-background default-select-color" data-code="12">기관2</li>   
                                <li class="option-item default-background default-select-color" data-code="11">기관3</li>                      
                            </ul>
                        </div>
                    </div>                   
                    <input class="input organ-name-input" type="text"  placeholder="직접입력"> 
                    
                </div>
                <div class=" info-input-div">
                    <p class="p">HIS 연동</p>   
                    <div class="radio-box">
                        <label for="radioMan" class="radio-btn">
                            <input type="radio" id="radioMan" name="radioSex" checked/>
                            <span>HIS 연동기관</span> 
                        </label>
                        <label for="radioMale"  class="radio-btn" style="margin-left: 32px;"> 
                            <input type="radio" id="radioMale" name="radioSex" />
                            <span>HIS 연동하지 않음</span>
                        </label>
                     </div>                
                </div>               
            </div>
        </div>
        <div class="system-admin-setting">
            <div class="title-info">
                <h2 class="title-txt">시스템 담당자 설정</h2>
            </div>
            <div class="info-input-div">      
                  <p class="p">시스템 담당자</p>
                   <div class="select-box " >
                        <input type="hidden" class="check" name="" id="">
                        <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">시어스</button>
                        <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                            <li class="option-item default-background default-select-color" data-code="13">기관1</li>
                            <li class="option-item default-background default-select-color" data-code="12">기관2</li>   
                            <li class="option-item default-background default-select-color" data-code="11">기관3</li>            
                        </ul>
                   </div>
            </div>
        </div>
    </article>     
 </section>
`;

export const userAddBtn =`
 <button class="user-add-btn">
  + 신규계정 생성
 </button>
`;

export const userList =`
<nav class="nav">{{{leftMenu}}}</nav>
<section class="user-setting">
    <article class="user-list-view" >
        <div class="list-view-search">
            <div class="user-check">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>
                    <span class="ml-12">전체선택</span>
                </label>
                <p class="p" style="margin-left: 132px">선택계정 모두</p>
                <button class="user-delete-btn"><span class="icon"></span>삭제</button>
            </div>
            <div class="user-add">
                 <p class="p">계정검색</p>
                 <div class="common-search-input ml-12">
                    <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
                    <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="계정명 혹은 ID,소속을 입력해주세요">
                </div>
            </div>
        </div>  
       
        <ul class="list-view-cont">
            <li class="user-list">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>                    
                </label>
                <p class="name-info">홍길동 (계정명)</p>
                <p class="email-info">12qr@thynC.com (계정정보)</p>
                <p class="class-info">소속</p>
                <p class="auth-info">권한수준</p>
                <button class="user-mod-btn"><span class="icon"></span>수정</button>
                <button class="user-del-btn"><span class="icon"></span>계정삭제</button>
            </li>
            <li class="user-list">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>                    
                </label>
                <p class="name-info">홍길동 (계정명)</p>
                <p class="email-info">12qr@thynC.com (계정정보)</p>
                <p class="class-info">소속</p>
                <p class="auth-info">권한수준</p>
                <button class="user-mod-btn"><span class="icon"></span>수정</button>
                <button class="user-del-btn"><span class="icon"></span>계정삭제</button>
            </li>
            <li class="user-list">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>                    
                </label>
                <p class="name-info">홍길동 (계정명)</p>
                <p class="email-info">12qr@thynC.com (계정정보)</p>
                <p class="class-info">소속</p>
                <p class="auth-info">권한수준</p>
                <button class="user-mod-btn"><span class="icon"></span>수정</button>
                <button class="user-del-btn"><span class="icon"></span>계정삭제</button>
            </li>
            <li class="user-list">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>                    
                </label>
                <p class="name-info">홍길동 (계정명)</p>
                <p class="email-info">12qr@thynC.com (계정정보)</p>
                <p class="class-info">소속</p>
                <p class="auth-info">권한수준</p>
                <button class="user-mod-btn"><span class="icon"></span>수정</button>
                <button class="user-del-btn"><span class="icon"></span>계정삭제</button>
            </li>
            <li class="user-list">
                <label class="checkbox-box" for="same-txt">
                    <input type="checkbox" id="same-txt">
                    <i></i>                    
                </label>
                <p class="name-info">홍길동 (계정명)</p>
                <p class="email-info">12qr@thynC.com (계정정보)</p>
                <p class="class-info">소속</p>
                <p class="auth-info">권한수준</p>
                <button class="user-mod-btn"><span class="icon"></span>수정</button>
                <button class="user-del-btn"><span class="icon"></span>계정삭제</button>
            </li>
        </ul>         
    </article>     
 </section>
`;

export const userRegisterBtnList =`
 <button class="add-complete-btn">
   <span class="icon"></span>등록완료
 </button>
 
 <button class="add-cancel-btn user-add-cancel">
    <img class="img" src="/assets/images/theme/{{THEME}}/icon/close-red.png"> 
    <span class="span">취소</span>
 </button>
`;
export const userRegister =`
<nav class="nav">{{{leftMenu}}}</nav>
<section class="user-register">
    <article class="user-register-view" >
        <div class=" info-input-div">
            <p class="p">계정명</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
        </div>      
        <div class=" info-input-div">
            <p class="p">이메일</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
        </div>  
        <div class=" info-input-div">
            <p class="p">소속</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
        </div>    
        <div class=" info-input-div">
            <p class="p">HIS 연동</p>   
            <div class="radio-box">
                <label for="radioMan" class="radio-btn">
                    <input type="radio" id="radioMan" name="radioSex" checked/>
                    <span>관리자</span> 
                </label>
                <label for="radioMale"  class="radio-btn" style="margin-left: 105px;"> 
                    <input type="radio" id="radioMale" name="radioSex" />
                    <span>일반 사용자</span>
                </label>
             </div>                
        </div>   
        <div class=" info-input-div">
            <p class="p">Password</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
        </div> 
        <div class=" info-input-div">
            <p class="p">Password repeat</p><input class="input" type="text"  placeholder="기관이름을 입력해주세요">
        </div> 
    </article>     
 </section>
`;