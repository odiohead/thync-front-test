"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{{LANGUAGE.ADMIN_ORGAN.SETTING.TITLE}}}</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list">
         <button type="button" class="complete-btn">
            <span class="icon"></span>{{{LANGUAGE.ADMIN_ORGAN.BUTTON.COMPLETE}}}
        </button>      
    </div>  
</div>
`;
export const index = `
<section class="organ-info-view">
    <article class="organ-info-cont" >
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{{LANGUAGE.ADMIN_ORGAN.SETTING.ORGANIZATION}}}</h2>
            </div>
            <div class="base-info-input">
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.NAME}}}</p><input class="input organization" type="text"  placeholder="{{{LANGUAGE.ADMIN_ORGAN.SETTING.ORGANIZATION_PLACEHOLDER}}}" value="{{organization.organizationName}}" id="organizationName" maxlength="50">
                </div>
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.DETAIL}}}</p><input class="input organization" type="text"  placeholder="{{{LANGUAGE.ADMIN_ORGAN.SETTING.DETAIL_PLACEHOLDER}}}" value="{{organization.organizationInfo}}" id="organizationInfo" maxlength="100">
                </div>             
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.HIS}}}</p>   
                    <div class="radio-box">
                        <label for="hisConnect" class="radio-btn">
                            <input class="organization syncHis" type="radio" id="hisConnect" name="syncHis" {{#customIf organization.syncHis '===' 1}} checked {{/customIf}} value = 1 />
                            <span class="span">{{{LANGUAGE.ADMIN_ORGAN.SETTING.HIS_SORT.OK}}}</span> 
                        </label>
                        <label for="hisNoConnect" class="radio-btn" style=""> 
                            <input class="organization syncHis" type="radio" id="hisNoConnect" name="syncHis" {{#customIf organization.syncHis '===' 0}} checked {{/customIf}} value = 0 />
                            <span class="span">{{{LANGUAGE.ADMIN_ORGAN.SETTING.HIS_SORT.NO}}}</span>
                        </label>
                     </div>                
                </div>
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.DEVICE}}}</p>   
                    <div class="radio-box">
                        <label for="deviceSeers" class="radio-btn">
                            <input class="organization deviceManagerType" type="radio" id="deviceSeers" name="deviceManagerType" {{#customIf organization.deviceManagerType '===' 0}} checked {{/customIf}} value = 0 />
                            <span class="span">{{{LANGUAGE.ADMIN_ORGAN.SETTING.DEVICE_SORT.SEERS}}}</span> 
                        </label>
                        <label for="deviceNoSeers"  class="radio-btn" style=""> 
                            <input class="organization deviceManagerType" type="radio" id="deviceNoSeers" name="deviceManagerType" {{#customIf organization.deviceManagerType '===' 1}} checked {{/customIf}} value = 1 />
                            <span class="span">{{{LANGUAGE.ADMIN_ORGAN.SETTING.DEVICE_SORT.HOSPITAL}}}</span>
                        </label>
                     </div>                
                </div>                      
            </div>
        </div>
<!--        <div class="system-admin-setting" style="height: 192px;">-->
<!--            <div class="title-info">-->
<!--                <h2 class="title-txt">{{{LANGUAGE.ADMIN_ORGAN.SETTING.SYSTEM_TITLE}}}</h2>-->
<!--            </div> -->
<!--            <div class=" info-input-div">-->
<!--                <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.SYSTEM_NAME}}}</p><input class="input organization" type="text"  placeholder="{{{LANGUAGE.ADMIN_ORGAN.SETTING.SYSTEM_PLACEHOLDER}}}" value="{{organization.systemManager}}" id="systemManager" maxlength="150">-->
<!--            </div>        -->
<!--        </div>-->
        <div class="system-admin-setting">
            <div class="title-info">
                <h2 class="title-txt">{{{LANGUAGE.ADMIN_ORGAN.SETTING.LOGO_TITLE}}}</h2>
            </div>
            <div class="info-input-div">
                <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.LOGO_NAME}}}</p>
                <input type="file" id="file" value="{{{LANGUAGE.ADMIN_ORGAN.BUTTON.FIND}}}" style="display: none;" placeholder="{{{LANGUAGE.ADMIN_ORGAN.BUTTON.FIND}}}" />
                <label for="file" class="search-logo-btn">{{{LANGUAGE.ADMIN_ORGAN.BUTTON.FIND}}}</label>       
                <input class="input organization" type="text" style="margin-left: 24px;"  placeholder="{{{LANGUAGE.ADMIN_ORGAN.SETTING.FILE_PLACEHOLDER}}}" id="organizationLogo">
                <button class="img-upload-logo">{{{LANGUAGE.ADMIN_ORGAN.BUTTON.UPLOAD}}}</button>
                <p class="img-upload-txt">{{{LANGUAGE.ADMIN_ORGAN.SETTING.LOGO_INFO}}}</p>
            </div>
            <div class="info-input-div">
                <p class="p">{{{LANGUAGE.ADMIN_ORGAN.SETTING.PREVIEW}}}</p>
                <div class="logo-preview">
<!--                    <img class="logo-icon" src="/assets/images/theme/{{THEME}}/logo.svg"></img>-->
                    <img class="logo-icon" src="{{LOGO_URL}}" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'" />
                </div>
            </div>        
        </div>
    </article>     
 </section>
`;