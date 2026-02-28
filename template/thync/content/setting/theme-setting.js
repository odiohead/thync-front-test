"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_THEME.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view">
        
        
    </div>      
    <div class="btn-list">        
        <button class="complete-btn" type="button"><span class="icon"></span>{{LANGUAGE.ADMIN_THEME.BUTTON.APPLY}}</button>    
        <button class="theme-reset-btn" type="button"><span class="icon"></span>{{LANGUAGE.ADMIN_THEME.BUTTON.RESET}}</button>    
    </div>  
</div>
`;

export const index =` 
<section class="theme-setting">
<form id="form-theme">
    <article class="theme-setting-cont" >
        <div class="theme-select-view">
            <h2 class="div-title">{{LANGUAGE.ADMIN_THEME.SETTING.TITLE}}</h2>
            <div class="radio-box">
                <input type="hidden" name="" class="check" value="{{themeType}}">
                <label for="baseTheme" class="radio-btn" data-color="base">
                    <input class="theme-radio active-check" type="radio" id="baseTheme" name="radio" value=0 {{#customIf themeType '===' 0}} checked {{/customIf}} />
                    <span class="span ">{{LANGUAGE.ADMIN_THEME.SETTING.SORT.THYNC}}</span> 
                </label>
                <label for="customTheme"  class="radio-btn " style="margin-left: 90px;" data-color="user-color">
                    <input class="theme-radio active-check" type="radio" id="customTheme" value=1 name="radio" {{#customIf themeType '===' 1}} checked {{/customIf}} />
                    <span class="span ">{{LANGUAGE.ADMIN_THEME.SETTING.SORT.CUSTOM}}</span>
                </label>
            </div>
            <span class="explanation-text">{{LANGUAGE.ADMIN_THEME.SETTING.DESCRIPTION}}</span>
        </div>
        <div class="theme-color-view {{#customIf themeType '===' 1}} selected {{/customIf}}">
            <div class="designation-color">
                <span class="title">{{LANGUAGE.ADMIN_THEME.SETTING.CUSTOM}}</span>
                <button class="designation-color-btn select-color-btn" type="button">{{LANGUAGE.ADMIN_THEME.BUTTON.SET_COLOR}}</button>
                {{#customIf themeType '===' 1}} 
                     <input class="select-color active-check" type="color" style="" value="{{userColor}}" id="themeTextColor" name="themeTextColor"/> 
                {{else}}
                     <input class="select-color active-check" type="color" style="" value="#888888" id="themeTextColor" name="themeTextColor" disabled/>
                {{/customIf}}
               
                <span class="span">{{LANGUAGE.ADMIN_THEME.SETTING.SET_COLOR}}</span>
            </div>
            <div class="designation-color">
                <span class="title">{{LANGUAGE.ADMIN_THEME.SETTING.CUSTOM_GRADIENT}}</span>
                <button class="select-color-btn start-color-btn" type="button">{{LANGUAGE.ADMIN_THEME.BUTTON.SET_COLOR}}.1</button>              
                {{#customIf themeType '===' 1}} 
                     <input class="start select-color active-check" type="color" value="{{userGradient1}}" id="gradientStartColor" name="gradientStartColor" />
                {{else}}
                     <input class="start select-color active-check" type="color" value="#888888" id="gradientStartColor" name="gradientStartColor" disabled />
                {{/customIf}}
                <p class="gradient-view" style=" {{#customIf themeType '===' 1}} background: linear-gradient(90deg, {{userGradient1}} 0%, {{userGradient2}} 100%) {{else}} background: linear-gradient(90deg, #888888 0%, #BBBBBB  100%) {{/customIf}}"></p> 
                {{#customIf themeType '===' 1}} 
                     <input class="start select-color active-check" type="color"  value="{{userGradient2}}" style="margin-left: 16px;" id="gradientEndColor" name="gradientEndColor" />
                {{else}}
                    <input class="start select-color active-check" type="color"  value="#888888" style="margin-left: 16px;" id="gradientEndColor" name="gradientEndColor" disabled />
                {{/customIf}}
                <button class="select-color-btn end-color-btn" type="button">{{LANGUAGE.ADMIN_THEME.BUTTON.SET_COLOR}}.2</button>
                <span class="span">※ Tip. {{LANGUAGE.ADMIN_THEME.SETTING.GRADIENT_TIP}}</span>
            </div>
        </div>
        <div class="theme-preview-view ">
            <span class="title">{{LANGUAGE.ADMIN_THEME.SETTING.PREVIEW}}</span>       
            <div class="preview-view-cont">
                <div class="preview-view-haeder" style=" {{#customIf themeType '===' 1}} background: linear-gradient(90deg, {{userGradient1}} 0%, {{userGradient2}} 100%) {{else}} background: linear-gradient(90deg, #002244 0%, #0066BB  100%) {{/customIf}}">
                  <img src="{{LOGO_URL}} " style="max-width: 64px;max-height: 36px;" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'" />
                </div>
                <div class="preview-view-btn">
                    <button class="button" type="button">
                        <span class="icon organ"></span>
                        <span {{#customIf APP_LOCALE '===' 'en-US'}}style="font-size:9px;"{{/customIf}}>{{LANGUAGE.ADMIN_THEME.SETTING.PREVIEW_MENU.ORGANIZATION}}</span>
                    </button> 
                    <button class="button" type="button">
                        <span class="icon user"></span>
                        <span>{{LANGUAGE.ADMIN_THEME.SETTING.PREVIEW_MENU.ACCOUNT}}</span>
                    </button>  
                    <button class="button" type="button">
                        <span class="icon ward"></span>
                        <span>{{LANGUAGE.ADMIN_THEME.SETTING.PREVIEW_MENU.WARD}}</span>
                    </button>  
                    <button class="button" type="button">
                        <span class="icon theme"></span>
                        <span>{{LANGUAGE.ADMIN_THEME.SETTING.PREVIEW_MENU.THEME}}</span>
                    </button>              
                </div>
            </div>      
        </div>
    </article>     
 </section>
 </form>
`;
