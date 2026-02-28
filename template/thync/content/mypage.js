"use strict";
export const header =`
<div class="display-flex header-my-page">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_MYPAGE.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view"></div>      
    <div class="btn-list">
         <button class="add-complete-btn password-reset-btn">
           <span class="icon"></span>{{LANGUAGE.ADMIN_MYPAGE.BUTTON.COMPLETE}}
         </button>
         <button class="add-cancel-btn user-add-cancel">
            <img class="img" src="/assets/images/theme/{{THEME}}/icon/close-red.png"> 
            <span class="span">{{LANGUAGE.ADMIN_MYPAGE.BUTTON.CANCEL}}</span>
         </button>
    </div>  
</div>
`;

export const index =`
<style>
.p.check-p {
    position: relative;
    color: #940045 !important;
}
.p.check-p:before {
    position: absolute;
    left: -8px;
    top: -1px;
    display: block;
    content: '*';
    color: #940045;
}
.invalid-feedback.invalid-txt {
    position:absolute;
    display: none;
    width: 100%;
    margin-top: 0.25rem;
    font-size: 80%;
    color: #940045;
    /*margin-top: 50px;*/
    /*left: 145px;*/
}
.is-invalid ~ .invalid-feedback.invalid-txt {
    display: block;
}
</style>
<section class="my-page">
    <article id="my-page-data-form" class="my-page-view" style="position: relative">
        <div class="title-view">
            <h2 class="title">{{LANGUAGE.ADMIN_MYPAGE.SETTING.INFORMATION}}</h2>
        </div>
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.ID}}</p><input class="input" type="text"  placeholder="계정 ID를 입력해주세요(5자 이상)" id="accountId" value="{{id}}" data-original="{{id}}" disabled>
        </div>
        <div class="info-input-div">
            <p class="p check-p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.NAME}}</p>
            <input class="input form-control check" type="text"  placeholder="{{LANGUAGE.ADMIN_MYPAGE.SETTING.NAME_PLACEHOLDER}}" id="accountName" value="{{name}}" data-original="{{name}}" maxlength="25">
            <p class="invalid-feedback invalid-txt" style="margin-left: 170px; margin-top: 30px; font-size: 10px; width: 200px;"></p>
        </div>
        <div class="info-input-div">
            <p class="p check-p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.EMAIL}}</p>
            <input class="input form-control check" type="text"  placeholder="{{LANGUAGE.ADMIN_MYPAGE.SETTING.EMAIL_PLACEHOLDER}}" value="{{email}}" id="accountEmail" data-original="{{email}}" data-type="email" maxlength="150">
            <p class="invalid-feedback invalid-txt" style="margin-left: 170px; margin-top: 30px; font-size: 10px; width: 200px;"></p>
        </div>
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.WARD}}</p>
            <input class="input" type="text" id="accountWard" value="{{ward.ward}}" data-ward-code="{{ward.wardCode}}" disabled>
        </div>
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.AUTHORIZATION}}</p>
            <div class="radio-box">
                {{#each CONSTANTS.CODE}}
                <label for="level" class="radio-btn">
                    {{#customIf ../level '===' this}}
                    <span>{{userLevelParsing ../CONSTANTS this}}</span>
                    {{/customIf}} 
                </label>
                {{/each}}
            </div>
        </div>
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.CURRENT}}</p>
            <input class="input form-control" type="password" id="password" placeholder="{{LANGUAGE.ADMIN_MYPAGE.SETTING.CURRENT_PLACEHOLDER}}">
            <p class="invalid-feedback invalid-txt" style="margin-left: 170px; margin-top: 30px; font-size: 10px; width: 200px;"></p>
        </div>    
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.NEW}}</p>
            <input class="input form-control" type="password" id="modPassword" placeholder="{{LANGUAGE.ADMIN_MYPAGE.SETTING.PASSWORD_INPUT}}">
            <p class="invalid-feedback invalid-txt" style="margin-left: 170px; margin-top: 30px; font-size: 10px; width: 200px;"></p>
        </div> 
        <div class="info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_MYPAGE.SETTING.CONFIRM_NEW}}</p>
            <input class="input form-control" type="password" id="passwordCheck"  placeholder="{{LANGUAGE.ADMIN_MYPAGE.SETTING.PASSWORD_AGAIN}}">
            <p class="invalid-feedback invalid-txt" style="margin-left: 170px; margin-top: 30px; font-size: 10px; width: 200px;"></p>
        </div> 
    </article>     
 </section>
`;
