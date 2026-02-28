"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{{LANGUAGE.ADMIN_EMR.SETTING.TITLE}}}</h2>
    </div>    
    <div class="info-view">
      
    </div>      
    <div class="btn-list">
         <button type="button" class="complete-btn">
            <span class="icon"></span>{{{LANGUAGE.ADMIN_EMR.BUTTON.COMPLETE}}}
        </button>      
    </div>  
</div>
`;
export const index = `
<section class="organ-info-view">
    <article class="organ-info-cont" >
        <div class="base-info-setting">
            <div class="title-info">
                <h2 class="title-txt">{{{LANGUAGE.ADMIN_EMR.SETTING.EMR}}}</h2>
            </div>
            <div class="base-info-input">
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_EMR.SETTING.INTERFACE}}}</p>
                    <input class="input" type="text"  placeholder="{{{LANGUAGE.ADMIN_EMR.SETTING.ORGANIZATION_PLACEHOLDER}}}" value="{{emr.interfaceIp}}" disabled style="background: #CCCCCC; width: 150px;">
                </div>
                <div class=" info-input-div">
                    <p class="p">{{{LANGUAGE.ADMIN_EMR.SETTING.INTERVAL}}}</p>
                    <input class="input period" type="number" placeholder="{{{LANGUAGE.ADMIN_EMR.MESSAGE.INTERVAL_PLACEHOLDER}}}" value="{{emr.period}}" id="period"  oninput="this.value = this.value.slice(0,4);  if (Number(this.value) > 1440) {this.value = 1440;}" style=" width: 150px;"> 
                    <p class="p" style="width: auto; margin-left: 20px; margin-right: 5px;">{{{LANGUAGE.ADMIN_EMR.SETTING.APPLY}}}</p>
                    <input class="organization " type="checkbox" id="sync" name="sync" style="transform: scale(1.5); margin: 5px;" />
                </div>                
            </div>
        </div>
    </article>     
 </section>
`;