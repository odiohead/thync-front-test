"use strict";
export const html = `
<style>
.language-item {
    width: 100%;
    padding: 10px 15px;
    display: flex;
    justify-content: space-between;
}
.language-item.selected {
    background: var(--primary);
    color: var(--white);
}
.language-item.selected:hover {
    background: var(--primary);
    color: var(--white);
}
.language-item:hover{
    background: #F0F4FF;
}
</style>
<section class="thync">
    <article class="display-flex header-info-background header-info">
        <div class="HeaderLogo" >
<!--        <img class="header-info-logo" src="/assets/images/theme/{{THEME}}/logo.svg">-->
        <img class="header-info-logo" src="{{LOGO_URL}}" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'"></img>
        </div>
        <nav class="display-flex header-info-menu">
            {{#customIf ACCOUNT.level '>=' CONSTANTS.CODE.NURSE }}
            <div class="menu-tap " data-info='{"datas": ["patient"]}' data-location="/patient/index">{{{LANGUAGE.LAYOUT.MENU.PATIENT}}}</div>
            <div class="menu-tap " data-info='{"datas": ["device"]}' data-location="/device/index">{{{LANGUAGE.LAYOUT.MENU.DEVICE}}}</div>
            <div class="menu-tap " data-info='{"datas": ["monitoring"]}' data-location="/monitoring/index">{{{LANGUAGE.LAYOUT.MENU.MONITORING}}}</div>
            {{/customIf}}
            
            <div class="menu-tap " data-info='{"datas": ["dashboard-setting"]}' data-location="/dashboard-setting/index">{{{LANGUAGE.LAYOUT.MENU.CENTRAL-MONITOR}}}</div>
            {{#customIf ACCOUNT.level '>=' CONSTANTS.CODE.MANAGER }}
            <div class="menu-tap " data-info='{"datas": ["admin-setting"]}' data-location="{{#if FUNCTION_ENVIRONMENT.PRIVACY_ENHANCEMENT.IS_USE}}/admin-setting/ward{{else}}/admin-setting/organ{{/if}}">{{{LANGUAGE.LAYOUT.MENU.ADMIN}}}</div>
            {{/customIf}}
            {{#if FUNCTION_ENVIRONMENT.REMOTE_CONSULTATION.IS_USE}}
            <div class="menu-tap " data-info='{"datas": ["remote-consultation"]}' data-callback="MOVE_REMOTE_CONSULTATION">{{{LANGUAGE.LAYOUT.MENU.REMOTE}}}</div>
            {{/if}}
        </nav> 
        <div class="header-info-member" {{#if FUNCTION_ENVIRONMENT.UDI.IS_SHOW}} style="width: 510px;{{/if}}"> 
             <div class="display-flex" style="justify-content: space-between">
                {{{layoutWelcomeMessageForNameParsing ACCOUNT.name}}}
                <div style="display:flex; align-items: center; gap: 25px;">
                    {{#if FUNCTION_ENVIRONMENT.UDI.IS_SHOW}}
                    <div style="display:flex; align-items: center; gap: 5px;">
                        <button class="font-size-16 font-weight-1500 default-data-color default-background button udi-button" style="height: 32px; width: 50px;">UDI</button>
                        <button class="font-size-16 font-weight-500 default-data-color default-background button logout-button" >{{LANGUAGE.BASE.BUTTON.LOG_OUT}}</button>
                    </div>
                    {{else}}
                    <button class="font-size-16 font-weight-500 default-data-color default-background button logout-button" >{{LANGUAGE.BASE.BUTTON.LOG_OUT}}</button>
                    {{/if}}
                    <div class="button-language display-flex" style="height: 48px; margin-right: 20px; align-items: center; position: relative; cursor: pointer; display: {{#if FUNCTION_ENVIRONMENT.MULTI_LANGUAGE}}flex{{else}}none{{/if}}">
                        <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true" style="width: 35px; height: 35px;">
                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" fill="white"></path>
                        </svg>
                        <div class="language-select-box" style="display: none; flex-direction: column; background-color: rgb(255, 255, 255); border: 1px solid var(--primary); position: absolute; width: 120px; top: 48px; left: -85px; cursor: pointer; z-index: 10; justify-content: center;">
                            <p class="language-item {{#customIf APP_LOCALE '===' 'ko-KR'}}selected{{/customIf}}" data-code="ko-KR" data-name="한국어" style="width: 118px; text-align: center; ">한국어</p>
                            <p class="language-item {{#customIf APP_LOCALE '===' 'en-US'}}selected{{/customIf}}" data-code="en-US" data-name="English" style="width: 118px; text-align: center;">English</p>
                        </div>
                    </div> 
                </div> 
             </div>               
        </div>
    </article>
    <article class="header-detail"></article>
</section>      
`;



export const udiModal =`
<style>
.udi-modal {
    {{#customIf APP_LOCALE '===' 'ko-KR'}}
    height: 640px;
    width: 850px;
    {{else}}
    height: 670px;
    width: 990px;    
    {{/customIf}}
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: var(--white);
    border: 1px solid #BBBBBB;
    box-shadow: 6px 6px 6px rgba(0, 0, 0, 0.25);
    border-radius: 8px;
}


.modal-search-btn.device {
    width: auto;
    padding: 0 10px 0 10px;
}
.udi-ul .udi-data .use-count {
    width: 220px;
}
.udi-ul .udi-data .use-time {
    width: 190px;
}
.udi-ul .udi-data .choice-device-btn {
    width: auto;
    margin-left: 50px;
}
.udi-ul .udi-data .serial {
    width: 460px;
}
.udi-modal-header .total-use-count {
    margin-left: 365px;
}
.udi-modal-header .total-use-time {
    margin-left: 225px;
}
.udi-modal-header .div-cont .h4 {
    font-weight: var(--font-weight-medium);
    font-size: 2.4rem;
    color: var(--select);
    text-align: center;
    margin-bottom: 40px;
}
.udi-modal-header .modal-close-btn .img {
    width: 32px;
    height: 32px;
    filter: none;
}
button svg {
  color: #048;
}
.udi-modal-view {
    max-height: 400px;
    overflow-y: scroll;
}
.udi-modal-view .udi-info {
    font-size: 15px;
    margin-left: 40px;
}
.udi-modal-view .udi-version {
    font-weight: var(--font-weight-medium);
    font-size: 15px;
    {{#customIf APP_LOCALE '===' 'ko-KR'}}
    margin-left: 640px;
    {{else}}    
    margin-left: 830px;
    {{/customIf}}
}
.udi-modal-view .udi-copyright {
    font-weight: var(--font-weight-medium);
    font-size: 15px;
    {{#customIf APP_LOCALE '===' 'ko-KR'}}
    margin-left: 525px;
    {{else}}    
    margin-left: 715px;
    {{/customIf}}
}
</style>
<section class="udi-modal" id="udiModal">
    <header class="udi-modal-header"> 
        <div class="display-flex" style="justify-content: center; align-items: center; flex-direction: column">
            <div class="login_module_logo" style="margin: 40px 0 20px 0; padding: 0px;">
                <img src="/js/module/login/assets/images/thync/logo_new.svg" alt="로고" style="filter: brightness(0) saturate(100%) invert(15%) sepia(77%) saturate(3101%) hue-rotate(197deg) brightness(93%) contrast(101%); width: 200px;">
            </div>
            <div class="div-cont">
                <h4 class="h4">Patient Monitoring System</h4>
                <button class="btn-download" style="position: absolute; top: 20px; right: 60px;">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" role="img" aria-label="download">
                        <title>{{{LANGUAGE.LAYOUT.MESSAGE.DOWNLOAD}}}</title>
                            <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 3v12" />
                            <path d="M8 11l4 4 4-4" />
                            <path d="M5 19h14a0 0 0 0 1 0 0v0a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v0a0 0 0 0 1 0 0z" />
                        </g>
                    </svg>
                </button>
            </div>
        </div>
        
        <button type="button" class="modal-close-btn" style="position: absolute; top: 20px; right: 20px;">
            <img src="/assets/images/theme/thync/icon/cancel.svg" alt="x" class="img">
        </button>
    </header>
    <article class="udi-modal-section">
        <div class="udi-modal-view">
            <p class="udi-info">
{{{LANGUAGE.LAYOUT.MESSAGE.UDI_INFO}}}
            </p>
           
            <pre class="udi-copyright">
ⓒ 2025 seerstech. All rights reserved.
            </pre>            
        </div>
    </article>
</section>
`;
