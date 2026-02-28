"use strict";
export const header =`
<div class="display-flex header-detail-setting">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_USER.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view"></div>      
    <div class="btn-list">
        <button class="user-add-btn">+ {{LANGUAGE.ADMIN_USER.BUTTON.NEW}}</button>
    </div>  
</div>
`;

export const index =`
<style>
.user-setting .list-view-head .nickname-info-cont {
    width: 200px;
    font-weight: 500;
    font-size: 14px;
    line-height: 32px;
    color: #004488;
}
.user-setting .list-view-head .id-info-cont {
    width: 300px;
    font-weight: 500;
    font-size: 14px;
    line-height: 32px;
    color: #004488;
}
.user-setting .list-view-cont .user-list .nickname-info {
    width: 200px;
    font-weight: 500;
    font-size: 14px;
    line-height: 32px;
    color: #004488;
}
.user-setting .list-view-cont .user-list .id-info {
    width: 300px;
    font-weight: 500;
    font-size: 14px;
    line-height: 32px;
    color: #004488;
}

</style>
<section class="user-setting">
    <article class="user-list-view">
        <div class="list-view-search">
            <div class="user-check">
                <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.ALL}}</p>
                <button class="user-delete-btn" disabled><span class="icon"></span>{{LANGUAGE.ADMIN_USER.BUTTON.DELETE}}</button>
            </div>
            <div class="user-add">
                 <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.SEARCH}}</p>
                 <div class="common-search-input ml-12">
                    <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
                    <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="{{LANGUAGE.ADMIN_USER.SETTING.SEARCH_PLACEHOLDER}}">
                    <button type="button" class="btn-clear"><span class="icon"></span></button>
                </div>
            </div>
        </div>
        
        <ul class="list-view-head">
            <li class="checkbox-cont">
                <label class="checkbox-box" for="accountListAllCheck">
                    <input type="checkbox" id="accountListAllCheck">
                    <i></i>
                </label>
            </li>
            <li class="id-info-cont">{{LANGUAGE.ADMIN_USER.WARD.ID}}</li>
            <li class="nickname-info-cont">{{LANGUAGE.ADMIN_USER.WARD.NICK_NAME}}</li>
            <li class="email-info-cont">{{LANGUAGE.ADMIN_USER.WARD.EMAIL}}</li>
            <li class="class-info-cont">{{LANGUAGE.ADMIN_USER.WARD.ORGANIZATION}}</li>
            <li class="auth-info-cont">{{LANGUAGE.ADMIN_USER.WARD.PERMISSION}}</li>
            <li class="buttons-cont">{{LANGUAGE.ADMIN_USER.WARD.MANAGEMENT}}</li>
        </ul> 
        <ul class="list-view-cont" id="user-list-section"></ul>         
    </article>     
 </section>
`;

//{{#each userAccountSimpleList as |account|}}
export const userList = `
    {{#each userAccountSimpleList}}
        <li class="user-list" data-id="{{id}}" data-user-code="{{userCode}}">
            <label class="checkbox-box" for="checkbox_{{id}}" >
                <input type="checkbox" class="checkbox" id="checkbox_{{id}}">
                <i></i>                    
            </label>
            <p class="id-info">{{id}}</p>
            <p class="nickname-info">{{name}}</p>
            <p class="email-info">{{email}}</p>
            <p class="class-info">{{organizationCode}}</p>
            <p class="auth-info">{{constantsParsing ../CONSTANTS level}}</p>
            <button class="user-mod-btn"><span class="icon"></span>{{../LANGUAGE.ADMIN_USER.BUTTON.EDIT}}</button>
            <button class="user-del-btn"><span class="icon"></span>{{../LANGUAGE.ADMIN_USER.BUTTON.ACCOUNT_DELETE}}</button>
        </li>
    {{/each}}
`;

export const registerHeader =`
<div class="display-flex header-detail-setting">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_USER.SETTING.NEW_TITLE}}</h2>
    </div>    
    <div class="info-view"></div>      
    <div class="btn-list">
         <button class="add-complete-btn">
   <span class="icon"></span>{{LANGUAGE.ADMIN_USER.BUTTON.COMPLETE}}
 </button>
 
 <button class="add-cancel-btn user-add-cancel">
    <img class="img" src="/assets/images/theme/{{THEME}}/icon/close-red.png"> 
    <span class="span">{{LANGUAGE.ADMIN_USER.BUTTON.CANCEL}}</span>
 </button>
    </div>  
</div>
`;

export const userRegister =`
<style>
.user-register .user-register-view .info-input-div .input.invalid-feedback {
    padding-right: calc(1.5em + 0.60rem);
}
</style>
<form id="form-data">
<section class="user-register">
    <article class="user-register-view" >
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.ID}}</p>
            <div style="position: relative;">
                <input class="input invalid-feedback" type="text" placeholder="{{LANGUAGE.ADMIN_USER.SETTING.ID_PLACEHOLDER2}}" id="accountId" maxlength="25">
                <p class="invalid-txt">{{LANGUAGE.ADMIN_USER.SETTING.ID_PLACEHOLDER2}}</p>
            </div>
        </div>      
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.NAME}}</p>
            <input class="input invalid-feedback" type="text" placeholder="{{LANGUAGE.ADMIN_USER.SETTING.NAME_PLACEHOLDER}}" id="accountName" maxlength="25">
        </div>     
         <!--<div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.DEPARTMENT}}</p><input class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.DEPARTMENT_PLACEHOLDER}}" id="accountDepartment" maxlength="50">
        </div>  --> 
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.EMAIL}}</p>
            <div style="position: relative;">
                <input class="input invalid-feedback" type="text" placeholder="{{LANGUAGE.ADMIN_USER.SETTING.EMAIL_PLACEHOLDER}}" id="accountEmail" maxlength="150">
                <p class="invalid-txt">{{LANGUAGE.ADMIN_USER.SETTING.EMAIL_CHECK}}</p>
            </div>
        </div>  
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.WARD}}</p>
            <div class="select-box sort-type-select default-background" id="wardSelectBoxButton" style="margin-left: 64px;width: 320px;">
                <input type="hidden" class="check" name="" id="">
                <button type="button" class="label font-size-14 default-select-color font-weight-500 select-box-text">{{LANGUAGE.ADMIN_USER.SETTING.WARD}}</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color" id="wardSelectBoxUl" style="">
                                      
                </ul>
           </div> 
        </div>    
        <div class=" info-input-div" style="width: 800px">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.AUTHORIZATION}}</p>   
            <div class="radio-box">
                {{#each CONSTANTS.USER_LEVEL.CODE}}
                <label for="level" class="radio-btn">
                    <input  type="radio" name="accountLevel" value="{{this}}" {{#customIf @index '===' 0}}checked{{/customIf}} />
                    <span>{{userLevelParsing ../CONSTANTS.USER_LEVEL this}}</span> 
                </label>
                {{/each}}
             </div>                
        </div>   
        <div class=" info-input-div">
            <p class="p">Password</p><input class="input" type="password" id="password" placeholder="{{LANGUAGE.ADMIN_USER.SETTING.PASSWORD_INPUT}}" maxlength="25">
        </div> 
        <div class=" info-input-div">
            <p class="p">Confirm Password</p><input class="input invalid-feedback" type="password" id="passwordCheck"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.PASSWORD_AGAIN}}" maxlength="25">
        </div> 
        {{#if FUNCTION_ENVIRONMENT.PRIVACY_ENHANCEMENT.IS_USE}}
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.WARD.ETC}}</p>
            <textarea class="text-area" id="auditMemo" placeholder="{{LANGUAGE.ADMIN_USER.WARD.ETC}}" style="width: 420px; margin-left: 64px;"></textarea>
        </div> 
        {{/if}}
    </article>     
 </section>
 </form>
`;
export const userModRegister =`
<style>
.form-control.is-invalid {
    border:1px solid #940045;
    padding-right: calc(1.5em + 0.75rem);
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23940045' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23940045' stroke='none'/%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right calc(0.375em + 0.1875rem) center;
    background-size: calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}

.form-control.is-invalid:focus {
    border-color: #940045;
    box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.invalid-feedback {
    position:absolute;
    display: none;
    width: 100%;
    margin-top: 0.25rem;
    font-size: 80%;
    color: #940045;
    /*margin-top: 50px;*/
    /*left: 145px;*/
}
.is-invalid ~ .invalid-feedback {
    display: block;
}
</style>
<form id="form-data">
<section class="user-register update">
    <article class="user-register-view" >
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.ID}}</p><input class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.ID_PLACEHOLDER}}" id="accountId" value="{{id}}" data-original="{{id}}" disabled>
        </div>      
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.NAME}}</p><input class="input form-control check" type="text"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.NAME_PLACEHOLDER}}" id="accountName" value="{{name}}" data-original="{{name}}" maxlength="25">
            <div class="invalid-feedback" style="position: absolute; text-align: left; width: 240px; margin-top: 30px; margin-left: 160px;">* {{LANGUAGE.ADMIN_USER.SETTING.REQUIRE}}</div>
        </div>     
         <!--<div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.DEPARTMENT}}</p><input class="input" type="text"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.DEPARTMENT_PLACEHOLDER}}" id="accountDepartment" value="{{department}}" data-original="{{department}}" maxlength="50">
        </div>  --> 
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.EMAIL}}</p><input class="input form-control check" type="text"  placeholder="{{LANGUAGE.ADMIN_USER.SETTING.EMAIL_PLACEHOLDER}}" id="accountEmail" value="{{email}}" data-original="{{email}}" data-type="email" maxlength="150">
            <div class="invalid-feedback" style="position: absolute; text-align: left; width: 240px; margin-top: 30px; margin-left: 160px;">* {{LANGUAGE.ADMIN_USER.SETTING.REQUIRE}}</div>
        </div>  
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.WARD}}</p>
            <div class="select-box sort-type-select default-background" id="wardSelectBoxButton" style="margin-left: 64px;width: 320px;">
                <input type="hidden" class="check" name="" id="">
                <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text">{{LANGUAGE.ADMIN_USER.SETTING.WARD}}</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">
                                      
                </ul>
           </div> 
        </div>    
        <div class=" info-input-div" style="width: 800px">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.AUTHORIZATION}}</p>   
            <div class="radio-box" data-original="{{level}}">
                {{#each CONSTANTS.USER_LEVEL.CODE}}
                <label for="level" class="radio-btn">
                    <input  type="radio" name="accountLevel" value="{{this}}" {{#customIf ../level '===' this}}checked{{/customIf}} />
                    <span>{{userLevelParsing ../CONSTANTS.USER_LEVEL this}}</span> 
                </label>
                {{/each}}
             </div>                
        </div>   
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.SETTING.RESET}}</p><btn class="password-reset-btn">{{LANGUAGE.ADMIN_USER.BUTTON.RESET}}</btn>
            <span class="span">{{LANGUAGE.ADMIN_USER.SETTING.RESET_PLACEHOLDER}}</span>
        </div>
        {{#if FUNCTION_ENVIRONMENT.PRIVACY_ENHANCEMENT.IS_USE}}
        <div class=" info-input-div">
            <p class="p">{{LANGUAGE.ADMIN_USER.WARD.ETC}}</p>
            <textarea class="text-area" id="auditMemo" placeholder="{{LANGUAGE.ADMIN_USER.WARD.ETC}}" style="width: 420px; margin-left: 64px;"></textarea>
        </div> 
        {{/if}}
    </article>     
 </section>
 </form>
`;

export const not_found = `
    <li class="display-flex user-list not-found" style="justify-content:center; align-items: center;">{{LANGUAGE.ADMIN_USER.SETTING.NO_DATA}}</li>
`;