"use strict";
export const header =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title {{#customIf APP_LOCALE '===' 'en-US'}}en-header-detail{{/customIf}}">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_DEVICE.SETTING.TITLE}}</h2>
    </div>    
    <div class="info-view">
        <span class="span">{{LANGUAGE.ADMIN_DEVICE.SETTING.SELECT_WARD}}</span>
        <div class="select-box ward-select-box" id="wardSelectBox">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.ADMIN_DEVICE.SETTING.SELECT_WARD}}</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="" style="">
                            
            </ul>
        </div>
        <span class="span" style="margin-left: 16px;">{{LANGUAGE.ADMIN_DEVICE.SETTING.SEARCH}}</span>
        <div class="select-box" id="searchDeviceType" >
            <input type="hidden" class="check" name="" >
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">all device</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color "  style="">
                <li class="option-item default-background default-select-color" data-code=""  data-type="device">all device</li>
                <li class="option-item default-background default-select-color" data-code="1" data-type="device">{{LANGUAGE.ADMIN_DEVICE.DEVICE.ECG}}</li>
                <li class="option-item default-background default-select-color" data-code="3" data-type="device">{{LANGUAGE.ADMIN_DEVICE.DEVICE.PULSE}}</li>  
                <li class="option-item default-background default-select-color" data-code="2" data-type="device">{{LANGUAGE.ADMIN_DEVICE.DEVICE.TEMPERATURE}}</li>  
                <li class="option-item default-background default-select-color" data-code="6" data-type="device">{{LANGUAGE.ADMIN_DEVICE.DEVICE.BLOOD_PRESSURE}}</li>
            </ul>
        </div> 
        <div class="common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png" alt="search icon" /> 
            <input type="text" class="font-size-14 font-weight-500 search-input-enter device-search" placeholder="{{LANGUAGE.ADMIN_DEVICE.SETTING.SEARCH_PLACEHOLDER}}">
        </div>
        <button class="device-search-btn"><span class="icon"></span></button>
        
    </div>      
    <div class="btn-list">
         <button class="device-add-btn">+ {{LANGUAGE.ADMIN_DEVICE.BUTTON.ADD_NEW}}</button>             
    </div>  
</div>
`;

export const index =`
<style>
#mbp100xList .ellipsis-start {
  direction: rtl;              /* 오른쪽에서 왼쪽으로 표시 */
  text-overflow: ellipsis;     /* 넘치는 부분을 ... 처리 */
  overflow: hidden;            /* 넘치는 텍스트 숨김 */
  white-space: nowrap;         /* 줄 바꿈 없이 한 줄로 표시 */
  max-width: 70px;            /* 원하는 너비 지정 */
}
.device-list-ul .device-info-list .device-serial-no.title {
    width: 54px;
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    text-align: left;
    padding-left: 10px;
}
.device-list-ul .device-info-list .device-serial-no.value  {
    width: 70px;
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    text-align: left;
}
</style>
<section class="device-setting width-blood-pressure">
    <article class="device-cont{{#customIf APP_LOCALE '===' 'en-US'}} en-cont{{/customIf}}">
        <div class="device-list mc200m" style="">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.ECG}}</span>     
                </div>
                <div class="status-info">
                    <span class="span" id="mc200mList_total">Total : 0</span>
                    <span class="span" style="color: #0088FF;" id="mc200mList_active">active : 0</span>
                    <span class="span" style="color: #888888;" id="mc200mList_ready">ready : 0</span>
                </div>
            </div>     
            <div class="device-list-view">
                <div class="list-status-info" data-device-type = 1 data-page-id = "#mc200mList">
                    <label class="checkbox-box " for="mc200mAllcheck">
                        <input type="checkbox" id="mc200mAllcheck" class="device-all-check">
                        <i></i>
                        <span class="span" style="">{{LANGUAGE.ADMIN_DEVICE.BUTTON.ALL}}</span>
                    </label>
                    <span class="span" style="margin-left: 4px;display: none;">선택 모두</span>
                    <button class="check-ward-mod"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.MOVE}}</button>
                    <button class="check-time-reset"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.RESET}}</button>
                    <button class="check-delete-btn"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.DELETE}}</button>
                    <button class="sort-active-btn search-sort selected" data-sort="DESC" data-type="active" id="mc200mList_sort_active"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.ACTIVATE}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg" /></button>
<!--                    <button class="sort-time-btn search-sort" data-sort="DESC" data-type="usageTime" id="mc200mList_sort_time"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.TIME}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg" /></button>-->
                    <button class="sort-count-btn search-sort" data-sort="DESC" data-type="usageCount" id="mc200mList_sort_count"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COUNT}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg" /></button>
                </div>
                <ul class="device-list-ul" id = "mc200mList" style="min-height: 590px;">
                   
                </ul>
                <ul class="pagination" id="mc200mList-pagination" style="margin: 48px 0 55px"></ul>
            </div>
        </div> 
        <div class="device-list mp100w" style="">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.PULSE}}</span>     
                </div>
                <div class="status-info">
                    <span class="span" id="mp100wList_total">Total : 0</span>
                    <span class="span" style="color: #0088FF;" id="mp100wList_active">active : 0</span>
                    <span class="span" style="color: #888888;" id="mp100wList_ready">ready : 0</span>
                </div>  
            </div>
                <div class="device-list-view">
                    <div class="list-status-info" data-device-type = 3 data-page-id = "#mp100wList">
                        <label class="checkbox-box " for="mp100wAllcheck">
                            <input type="checkbox" id="mp100wAllcheck" class="device-all-check">
                            <i></i>
                            <span class="span" style="">{{LANGUAGE.ADMIN_DEVICE.BUTTON.ALL}}</span>
                        </label>    
                        <button class="check-ward-mod"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.MOVE}}</button>
                        <button class="check-time-reset"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.RESET}}</button>
                        <button class="check-delete-btn"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.DELETE}}</button>                
                        <button class="sort-active-btn search-sort selected" data-sort="DESC" data-type="active" id="mp100wList_sort_active"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.ACTIVATE}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/></button>
<!--                        <button class="sort-time-btn search-sort" data-sort="DESC" data-type="usageTime" id="mp100wList_sort_time"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.TIME}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>-->
                         <button class="sort-count-btn search-sort" data-sort="DESC" data-type="usageCount" id="mp100wList_sort_count"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COUNT}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>
                    </div>
                    <ul class="device-list-ul" id = "mp100wList" style="min-height: 590px;">
                       
                    </ul>
                    <ul class="pagination" id="mp100wList-pagination" style="margin: 48px 0 55px"></ul>
            </div>
        </div>
        <div class="device-list mt100d" style="">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.TEMPERATURE}}</span>     
                </div>
                <div class="status-info">
                    <span class="span" id="mt100dList_total">Total : 0</span>
                    <span class="span" style="color: #0088FF;" id="mt100dList_active">active : 0</span>
                    <span class="span" style="color: #888888;" id="mt100dList_ready">ready : 0</span>
                </div>
            </div>   
             <div class="device-list-view">
                <div class="list-status-info" data-device-type = 2 data-page-id = "#mt100dList">
                    <label class="checkbox-box " for="mt100dAllcheck">
                        <input type="checkbox" id="mt100dAllcheck" class="device-all-check">
                        <i></i>
                        <span class="span" style="">{{LANGUAGE.ADMIN_DEVICE.BUTTON.ALL}}</span>
                    </label>        
                    <button class="check-ward-mod"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.MOVE}}</button>
                    <button class="check-time-reset"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.RESET}}</button>
                    <button class="check-delete-btn"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.DELETE}}</button> 
                    <button class="sort-active-btn search-sort selected" data-sort="DESC" data-type="active" id="mt100dList_sort_active"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.ACTIVATE}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/></button>
<!--                    <button class="sort-time-btn search-sort" data-sort="DESC" data-type="usageTime" id="mt100dList_sort_time"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.TIME}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>-->
                     <button class="sort-count-btn search-sort" data-sort="DESC" data-type="usageCount" id="mt100dList_sort_count"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COUNT}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>
                </div>
                <ul class="device-list-ul" id = "mt100dList" style="min-height: 590px;">
                   
                </ul>
                <ul class="pagination" id="mt100dList-pagination" style="margin: 48px 0 55px"></ul>
            </div>   
        </div>
        
        
        <div class="device-list mbp100u" style="">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.BLOOD_PRESSURE}}</span>     
                </div>
                <div class="status-info">
                    <span class="span" id="mbp100uList_total">Total : 0</span>
                    <span class="span" style="color: #0088FF;" id="mt100uList_active">active : 0</span>
                    <span class="span" style="color: #888888;" id="mt100uList_ready">ready : 0</span>
                </div>
            </div>   
             <div class="device-list-view">
                <div class="list-status-info" data-device-type="6" data-page-id="#mbp100uList">
                    <label class="checkbox-box " for="mbp100uAllcheck">
                        <input type="checkbox" id="mbp100uAllcheck" class="device-all-check">
                        <i></i>
                        <span class="span" style="">{{LANGUAGE.ADMIN_DEVICE.BUTTON.ALL}}</span>
                    </label>        
                    <button class="check-ward-mod"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.MOVE}}</button>
                    <button class="check-time-reset"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.RESET}}</button>
                    <button class="check-delete-btn"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.DELETE}}</button> 
                    <button class="sort-active-btn search-sort selected" data-sort="DESC" data-type="active" id="mbp100uList_sort_active"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.ACTIVATE}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/></button>
<!--                    <button class="sort-time-btn search-sort" data-sort="DESC" data-type="usageTime" id="mbp100uList_sort_time"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.TIME}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>-->
                     <button class="sort-count-btn search-sort" data-sort="DESC" data-type="usageCount" id="mbp100uList_sort_count"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COUNT}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>
                </div>
                <ul class="device-list-ul" id = "mbp100uList" style="min-height: 590px;">
                   
                </ul>
                <ul class="pagination" id="mbp100uList-pagination" style="margin: 48px 0 55px"></ul>
            </div>   
        </div>   
        
        
        <div class="device-list mbp100x">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100X.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.BASE.DEVICE.RING_BLOOD_PRESSURE}}</span>     
                </div>
                <div class="status-info">
                    <span class="span" id="mbp100uList_total">Total : 0</span>
                    <span class="span" style="color: #0088FF;" id="mt100xList_active">active : 0</span>
                    <span class="span" style="color: #888888;" id="mt100xList_ready">ready : 0</span>
                </div>
            </div>   
             <div class="device-list-view">
                <div class="list-status-info" data-device-type="10" data-page-id="#mbp100xList">
                    <label class="checkbox-box " for="mbp100xAllcheck">
                        <input type="checkbox" id="mbp100xAllcheck" class="device-all-check">
                        <i></i>
                        <span class="span" style="">{{LANGUAGE.ADMIN_DEVICE.BUTTON.ALL}}</span>
                    </label>        
                    <button class="check-ward-mod"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.MOVE}}</button>
                    <button class="check-time-reset"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.RESET}}</button>
<!--                    <button class="check-delete-btn"><span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.DELETE}}</button> -->
                    <button class="sort-active-btn search-sort selected" data-sort="DESC" data-type="active" id="mbp100uList_sort_active"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.ACTIVATE}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/></button>
<!--                    <button class="sort-time-btn search-sort" data-sort="DESC" data-type="usageTime" id="mbp100uList_sort_time"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.TIME}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>-->
                     <button class="sort-count-btn search-sort" data-sort="DESC" data-type="usageCount" id="mbp100uList_sort_count"><span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COUNT}}</span><img class="down-arrow-icon" src="/assets/images/theme/thync/icon/triangle-arrow.svg"/> </button>
                </div>
                <ul class="device-list-ul" id="mbp100xList" style="min-height: 590px;"></ul>
                <ul class="pagination" id="mbp100xList-pagination" style="margin: 48px 0 55px"></ul>
            </div>   
        </div>   
    </article>     
 </section>
`;
export const deviceList =`
{{#each deviceRegisterList}}
<li class="device-info-list {{#customIf deviceUseStatus '===' 1}}active{{else}}ready{{/customIf}}" data-serial-number="{{serialNumber}}" data-device-type="{{deviceType}}" data-mac-address="{{macAddress}}" data-ward-code="{{wardCode}}"> 
    <span class="patient-check"><input type="checkbox" class="check-box {{#customIf deviceUseStatus '===' 1}}active{{else}}ready{{/customIf}}"></span>
    <p class="list-no" style="">{{setIdx @index}}</p>
    <button class="ward-select-btn">{{wardName wardCode ../wardList}}</button>
    <p class="device-serial-no.title" style="">serial. </p>
    <p class="device-serial-no.value ellipsis-start" style="">{{serialNumber}}</p>
    <p class="device-status">{{#customIf deviceUseStatus '===' 1}}active{{else}}ready{{/customIf}}</p>
<!--    <p class="device-use-time"><span class="use-time-span">{{parsingForTotalUseTime totalUseTime}}</span>&lt;!&ndash;/<span style="color: #004488">100h</span>&ndash;&gt;</p>-->
    <p class="device-use-count"><span class="use-time-span">{{totalUseCount}}{{#customIf ../APP_LOCALE '===' 'ko-KR'}}회{{/customIf}}<!--</span>/<span style="color: #004488">90{{#customIf ../APP_LOCALE '===' 'ko-KR'}}회{{/customIf}}</span>--></p>
    {{#customIf deviceType '!==' 10}}
    <button class="device-del-btn"><span class="img" ></span></button>
    {{/customIf}}
    <button class="device-refresh-btn"><span class="img" ></span></button>
</li>
{{/each}}
`;
export const deviceNotList =`
<p class="no-search-list">{{LANGUAGE.ADMIN_DEVICE.REGISTER.NO_DEVICE_TEXT}}</p>
`;

export const registerHeader =`
<div class="display-flex header-detail-setting ">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700 en-header-tit" id="settingMenuTitle">{{LANGUAGE.ADMIN_DEVICE.REGISTER.TITLE}}</h2>
    </div>    
    <div class="info-view">
       
        
    </div>      
    <div class="btn-list">
        <button class="complete-btn " id="deviceAddComplete" disabled>
            <span class="icon"></span>{{LANGUAGE.ADMIN_DEVICE.BUTTON.COMPLETE}}
        </button>  
        <button class="add-cancel-btn device-register-cancel">
            <img class="img" src="/assets/images/theme/thync/icon/close-red.png"> 
            <span class="span">{{LANGUAGE.ADMIN_DEVICE.BUTTON.CANCEL}}</span>
        </button> 
    </div>  
</div>
`;

export const registerIndex =`
<section class="device-register width-blood-pressure">
    <article class="device-register-cont" >
        <div class="device-register-input">
           <span class="title">{{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_NEW}}</span>      
           <div class="select-box sort-type-select default-background" id="wardSelectBoxButton">
                <input type="hidden" class="check" name="" id="">
                <button type="button" class="label font-size-14  default-select-color font-weight-500 select-box-text">{{LANGUAGE.ADMIN_DEVICE.SETTING.SELECT_WARD}}</button>
                <ul class="option-list ward_option default-background font-size-14 default-select-color " id="wardSelectBoxUl" style="">
                                      
                </ul>
           </div> 
           <div class="common-search-input ">
                <input type="text" class="font-size-14 font-weight-500 search-input-enter device" placeholder="serial no.">
           </div>
           <button class="device-register-btn">
            <img class="img" src="/assets/images/theme/{{THEME}}/icon/ok.svg">
           </button>
           <span class="span">{{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_TEXT}}</span>
        </div> 
        <div class="device-register-list no-device mc200m" style="order: 2; margin-left: 16px;">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MC200M.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.ECG}}</span>
                </div>     
                <span class="span add-device-count" style="">+ {{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_NEW}} : 0</span>             
            </div>     
            <div class="register-list-view">               
                <ul class="register-ul">
                    <span class="no-device-text">{{LANGUAGE.ADMIN_DEVICE.REGISTER.NO_DEVICE}}</span>      
                </ul>                 
            </div>
        </div> 
        <div class="device-register-list no-device mp100w" style="order: 3;">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MP100W.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.PULSE}}</span>     
                </div>
                <span class="span add-device-count" style="">+ {{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_NEW}} : 0</span>             
            </div>  
            <div class="register-list-view">
                 <ul class="register-ul">
                    <span class="no-device-text">{{LANGUAGE.ADMIN_DEVICE.REGISTER.NO_DEVICE}}</span>      
                </ul>             
            </div>  
        </div>
        <div class="device-register-list no-device mt100d" style="order: 4;">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MT100D.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.TEMPERATURE}}</span>      
                </div>                  
                <span class="span add-device-count" style="">+ {{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_NEW}} : 0</span>             
            </div>    
            <div class="register-list-view">
                <ul class="register-ul">
                    <span class="no-device-text">{{LANGUAGE.ADMIN_DEVICE.REGISTER.NO_DEVICE}}</span>      
                </ul>           
            </div> 
        </div>   
        <div class="device-register-list no-device mbp100u" style="order: 5; margin-right: 16px;">
            <div class="header-info">
                <div class="display-flex">
                    <div class="icon-view"><img class="img" src="/assets/images/theme/thync/icon/MBP100U.svg"></div>
                    <span class="span" style="font-size: 14px;margin-left: 8px;">{{LANGUAGE.ADMIN_DEVICE.DEVICE.BLOOD_PRESSURE}}</span>         
                </div>  
                <span class="span add-device-count" style="">+ {{LANGUAGE.ADMIN_DEVICE.REGISTER.REGISTER_NEW}} : 0</span>             
            </div>    
            <div class="register-list-view">
                <ul class="register-ul">
                    <span class="no-device-text">{{LANGUAGE.ADMIN_DEVICE.REGISTER.NO_DEVICE}}</span>      
                </ul>           
            </div> 
        </div>      
    </article>     
 </section>
`;

export const registerList =` 
    <li class="register-list" data-ward-code="{{wardCode}}" data-device-type="{{deviceType}}" data-serial-number="{{serialNumber}}">
        <p class="span">serial.{{serialNumber}}</p>
        <div class="device-del-btn"><span class="img" src="/assets/images/theme/thync/icon/delete.svg"></span></div>
    </li>
`;