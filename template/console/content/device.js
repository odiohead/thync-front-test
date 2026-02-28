
export const index = `
    
    <section class="section management">
        {{{subMenu}}}
    </section>
    
    <form id="dataFormForDelete"></form>
    <section class="section left new_device">
        <div class="container">
            <div class="title">
                <div>
                    <h2>사용가능 장치 현황</h2>
                    <button type="button" class="btn btn_new_device bl" id="buttonForAdd">+장치등록</button>
                </div>

                <p>생체신호 수집장치를 신규 등록합니다.</p>
            </div>

            <div class="cont" style="display: block;">
                <div class="device_count">
                    <div>
                        <p>심전도패치</p>
                        <h1 id="statistic_normal_ECG">{{statistic.normal.ECG}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

                    <div>
                        <p>체온패치</p>
                        <h1 id="statistic_normal_TEMP">{{statistic.normal.TEMP}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

                    <div>
                        <p>산소포화도</p>
                        <h1 id="statistic_normal_SPO2">{{statistic.normal.SPO2}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

<!--                    <div>-->
<!--                        <p>기타기기</p>-->
<!--                        <h1 id="statistic_normal_TAG">{{statistic.normal.TAG}}</h1>-->
<!--                        <p class="use_line">사용가능</p>-->
<!--                    </div>-->
                </div>

                <div class="device_list normal">
                    <div class="device_search">
                        <div class="selectBox2 select_device s_select normal">
                            <button class="label device_label" id="buttonForSelectDevice">전체</button>
                            <ul class="optionList device_option normal" style="font-size: 12px; display: none">
                                <li class="optionItem device_optionItem normal" style="padding: 10px 0 10px 15px;" data-device-type="">전체</li>
                                <li class="optionItem device_optionItem normal" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.ECG}}">심전도패치</li>
                                <li class="optionItem device_optionItem normal" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}">체온패치</li>
                                <li class="optionItem device_optionItem normal" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.SPO2}}">산소포화도</li>
<!--                                <li class="optionItem device_optionItem normal" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.TAG}}">기타기기</li>                        -->
                            </ul>
                        </div>

                        <div class="search_container normal">
                            <input type="hidden" name='deviceType' id='deviceType' value="">
                            <input type="hidden" name='deviceReturnStatus' id='deviceReturnStatus' value="{{DEVICE_RETURN_STATUS.NORMAL}}">
                            <input type="text" name='search' id='search' placeholder="시리얼 번호를 입력해주세요.">
                            <button type="button" id="buttonSearchForNormal">
                                <img src="/assets/images/theme/{{THEME}}/img/header/search.svg" alt="돋보기 아이콘">
                            </button>
                        </div>
                    </div>
                    
                    <div class="device_item data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="text-align: center; height: 330px;"></div>
                    
                    <nav aria-label="Page navigation" style="padding-top: 20px;">
                        <ul id="pagination_normal" class="pagination justify-content-center"></ul>
                    </nav>
                </div>
            </div>
        </div>
    </section>

    <section class="section right return_device">
        <div class="container">
            <div class="title">
                <div>
                    <h2>반납 요청 현황</h2>
                    <button type="button" class="btn btn_use_device rd" id="buttonForReturn">장치반납</button>
                </div>

                <p>환자가 사용한 생체신호 수집장치를 반납합니다.</p>
            </div>

            <div class="cont" style="display: block;">
                <div class="device_count">
                    <div>
                        <p>심전도패치</p>
                        <h1 id="statistic_return_ECG">{{statistic.return.ECG}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

                    <div>
                        <p>체온패치</p>
                        <h1 id="statistic_return_TEMP">{{statistic.return.TEMP}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

                    <div>
                        <p>산소포화도</p>
                        <h1 id="statistic_return_SPO2">{{statistic.return.SPO2}}</h1>
                        <p class="use_line">사용가능</p>
                    </div>

<!--                    <div>-->
<!--                        <p>기타기기</p>-->
<!--                        <h1 id="statistic_return_TAG">{{statistic.return.TAG}}</h1>-->
<!--                        <p class="use_line">사용가능</p>-->
<!--                    </div>-->
                </div>

                <div class="device_list return">
                    <div class="device_search">
                        <div class="selectBox2 select_device s_select return">
                            <button class="label device_label" id="buttonForSelectDevice">전체</button>
                            <ul class="optionList device_option return" style="font-size: 12px; display: none">
                                <li class="optionItem device_optionItem return" style="padding: 10px 0 10px 15px;" data-device-type="">전체</li>
                                <li class="optionItem device_optionItem return" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.ECG}}">심전도패치</li>
                                <li class="optionItem device_optionItem return" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}">체온패치</li>
                                <li class="optionItem device_optionItem return" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.SPO2}}">산소포화도</li>
<!--                                <li class="optionItem device_optionItem return" style="padding: 10px 0 10px 15px;" data-device-type="{{DEVICE_TYPE.TAG}}">기타기기</li>-->
                            </ul>
                        </div>

                        <div class="search_container return" style="border: 1px solid #940045;">
                            <input type="hidden" name='deviceType' id='deviceType' value="">
                            <input type="hidden" name='deviceReturnStatus' id='deviceReturnStatus' value="{{DEVICE_RETURN_STATUS.RETURN}}">
                            <input type="text" name='search' id='search' placeholder="시리얼 번호를 입력해주세요.">
                            <button type="button" id="buttonSearchForReturn">
                                <img src="/assets/images/theme/{{THEME}}/img/header/search.svg" alt="돋보기 아이콘" style="filter: invert(103%) sepia(79%) saturate(7126%) hue-rotate(322deg) brightness(59%) contrast(68%);">
                            </button>
                        </div>
                    </div>

                    <div class="device_item data_body" data-info='{{dataInfoForReturn}}' data-content-name="{{dataContentNameForReturn}}" style="text-align: center; height: 330px;"></div>
                    
                    <nav aria-label="Page navigation" style="padding-top: 20px;">
                        <ul id="pagination_return" class="pagination justify-content-center"></ul>
                    </nav>
                </div>
            </div>
        </div>
    </section>
`;

export const dataTable = `

                        {{#each deviceRegisterList}}
                        <div class="item_row" data-unique-id="{{serialNumber}}" data-device-type="{{deviceType}}" style="padding: 3px 0 5px 0px;">
                            <p class="item_name" style="width: 20%; text-align: center; margin: 0px;">{{deviceTypeTitle}}</p>
                            <p class="item_num" style="width: 45%; margin: 0px;text-align: left; margin: 0px;">
                                {{serialNumber}}
                                {{#if deviceCode}}
                                <small style="color: #b4b4b4">(디바이스코드: {{deviceCode}})</small>
                                {{/if}}
                            </p>
                            <p class="item_num" style="width: 100px; margin: 0px;display: none;">{{serialNumber}}</p>
                            <p class="item_num" style="width: 160px; margin: 0px;display: none;">{{macAddress}}</p>
<!--                            <p class="use_line">사용가능</p>-->
                            <p class="item_num" style="width: 20%; margin: 0px;">{{parsingForTotalUseTime totalUseTime}}</p>

                            <button type="button" class="btn btn_delete rd buttonForDelete">
                                삭제
                            </button>
                        </div>
                        {{/each}}
                                                
`;

export const dataTableForReturn = `

                        {{#each deviceRegisterList}}
                        <div class="item_row" data-unique-id="{{serialNumber}}" data-mac-address="{{macAddress}}" data-device-type="{{deviceType}}" data-device-code="{{deviceCode}}" style="padding: 3px 0 5px 0px;">
                            <p class="item_name" style="width: 20%; text-align: center; margin: 0px;">{{deviceTypeTitle}}</p>
                            <p class="item_num" style="width: 60%; margin: 0px;text-align: left; margin: 0px;">
                                {{serialNumber}}
                                {{#if deviceCode}}
                                <small style="color: #b4b4b4">(디바이스코드: {{deviceCode}})</small>
                                {{/if}}
                            </p>
                            <p class="item_num" style="width: 100px; margin: 0px; display: none;">{{serialNumber}}</p>
                            <p class="item_num" style="width: 160px; margin: 0px; display: none;">{{macAddress}}</p>
<!--                            <p class="use_line">사용가능</p>-->

                            <button type="button" class="btn btn_delete rd buttonForDeleteForReturn">
                                취소
                            </button>
                        </div>
                        {{/each}}
                                                
`;




export const modalProcess = `
<style>
.selectBox2 .optionList::after {
    content: '';
    position: absolute;
    width: 92%;
    height: 1px;
    background: #ccc;
    top: 0px;
    left: 4%;
}
</style>
                <div class="layer_popup_container" id="{{id}}" style="width:650px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>장치 {{processTitle}}</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataForm">
                    <div class="layer_popup_body">
                        <p>장치종류</p>
                        
                        <input type="hidden" name="deviceType" id="deviceType" value="{{deviceType}}" />
                        <div class="selectBox2" style="width: 490px">
                            <button type="button" class="label left_label" id="buttonForSelectDevice">심전도패치</button>
                            <ul class="optionList left_option" style="font-size: 14px; display: none; width: 490px" id="contentsForSelectDevice">
                                {{#customIf deviceType "===" DEVICE_TYPE.ECG }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.ECG}}" selected="true" style="padding: 10px 0 10px 15px;">심전도패치</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.ECG}}" style="padding: 10px 0 10px 15px;">심전도패치</li>
                                {{/customIf}}
                                {{#customIf deviceType "===" DEVICE_TYPE.TEMPERATURE }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" selected="true" style="padding: 10px 0 10px 15px;">체온패치</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" style="padding: 10px 0 10px 15px;">체온패치</li>
                                {{/customIf}}
                                {{#customIf deviceType "===" DEVICE_TYPE.SPO2 }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.SPO2}}" selected="true" style="padding: 10px 0 10px 15px;">산소포화도</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.SPO2}}" style="padding: 10px 0 10px 15px;">산소포화도</li>
                                {{/customIf}}
<!--                                {{#customIf deviceType "===" DEVICE_TYPE.TAG }}-->
<!--                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TAG}}" selected="true" style="padding: 10px 0 10px 15px; border-bottom: 1px solid #CCCCCC;">기타기기</li>-->
<!--                                {{else}}-->
<!--                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TAG}}" style="padding: 10px 0 10px 15px; border-bottom: 1px solid #CCCCCC;">기타기기</li>-->
<!--                                {{/customIf}}-->
                            </ul>
                        </div>
                    </div>
                    
                    <div class="layer_popup_body">
                        <p>디바이스 코드</p>
                        <input type="text" name="deviceCode" id="deviceCode" class='form-control' value="{{deviceCode}}" placeholder="디바이스 코드를 입력해주세요." maxlength="15"/>
                        <div class="invalid-feedback" style="margin-left: 125px; margin-top: 50px; font-size: 10px;"></div>
                    </div>
                    
                    <div class="layer_popup_body">
                        <p>시리얼 넘버</p>
                        <input type="text"  name="serialNumber" id="serialNumber" class='form-control check' value="{{serialNumber}}" placeholder="시리얼 넘버를 입력해주세요."  autocomplete="off" maxlength="7"/>
                        <div class="invalid-feedback" style="margin-left: 125px; margin-top: 50px; font-size: 10px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="submit" class="btn_check">{{processTitle}}</button>
                    </div>                      
                    </form>
                    
                </div>
`;


export const modalProcessForReturn = `
<style>
.selectBox2 .optionList::after {
    content: '';
    position: absolute;
    width: 92%;
    height: 1px;
    background: #ccc;
    top: 0px;
    left: 4%;
}
</style>
                <div class="layer_popup_container" id="{{id}}" style="width:650px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title" style="border-bottom: 1px solid #940045;">
                            <h2 style="color: #940045;">장치 {{processTitle}}</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataForm">
                    <div class="layer_popup_body">
                        <p>장치종류</p>
                        
                        <input type="hidden" name="deviceType" id="deviceType" value="{{deviceType}}" />
                        <div class="selectBox2" style="width: 490px">
                            <button type="button" class="label left_label" id="buttonForSelectDevice">심전도패치</button>
                            <ul class="optionList left_option" style="font-size: 14px; display: none; width: 490px;" id="contentsForSelectDevice">
                                {{#customIf deviceType "===" DEVICE_TYPE.ECG }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.ECG}}" selected="true" style="padding: 10px 0 10px 15px;">심전도패치</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.ECG}}" style="padding: 10px 0 10px 15px;">심전도패치</li>
                                {{/customIf}}
                                {{#customIf deviceType "===" DEVICE_TYPE.TEMPERATURE }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" selected="true" style="padding: 10px 0 10px 15px;">체온패치</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TEMPERATURE}}" style="padding: 10px 0 10px 15px;">체온패치</li>
                                {{/customIf}}
                                {{#customIf deviceType "===" DEVICE_TYPE.SPO2 }}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.SPO2}}" selected="true" style="padding: 10px 0 10px 15px;">산소포화도</li>
                                {{else}}
                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.SPO2}}" style="padding: 10px 0 10px 15px;">산소포화도</li>
                                {{/customIf}}
<!--                                {{#customIf deviceType "===" DEVICE_TYPE.TAG }}-->
<!--                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TAG}}" selected="true" style="padding: 10px 0 10px 15px; border-bottom: 1px solid #CCCCCC;">기타기기</li>-->
<!--                                {{else}}-->
<!--                                <li class="optionItem left_list" data-device-type="{{DEVICE_TYPE.TAG}}" style="padding: 10px 0 10px 15px; border-bottom: 1px solid #CCCCCC;">기타기기</li>-->
<!--                                {{/customIf}}-->
                            </ul>
                        </div>
                    </div>
                     
                    <div class="layer_popup_body">
                        <p>디바이스 코드</p>
                        <input type="text" name="deviceCode" id="deviceCode" class='form-control ' value="{{deviceCode}}" placeholder="디바이스 코드를 입력해주세요." maxlength="15" />
                        <div class="invalid-feedback" style="margin-left: 125px; margin-top: 50px; font-size: 10px;"></div>
                    </div>
                    
                    <div class="layer_popup_body">
                        <p>시리얼 넘버</p>
                        <input type="text" name="serialNumber" id="serialNumber" class='form-control check' value="{{serialNumber}}" placeholder="시리얼 넘버를 입력해주세요." autocomplete="off" maxlength="7"/>
                        <div class="invalid-feedback" style="margin-left: 125px; margin-top: 50px; font-size: 10px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="submit" class="btn_check" style="background-color: #940045; border: 1px solid #940045">{{processTitle}}</button>
                    </div>                      
                    </form>
                    
                </div>
`;

export const modalDeviceFind = `
                <div class="layer_popup_container" id="{{id}}" style="width:650px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>{{deviceTypeTitle}} 장치조회</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataFormForDeviceFind">
                    <input type="hidden" id="serialNumberColumn" value="{{serialNumberColumn}}">
                    <input type="hidden" id="deviceCodeColumn" value="{{deviceCodeColumn}}">
                    <input type="hidden" id="macAddressColumn" value="{{macAddressColumn}}">
                    <input type="hidden" id="viewColumn" value="{{viewColumn}}">
                    <input type="hidden" id="initColumn" value="{{initColumn}}">
                    <input type="hidden" id="deviceType" value="{{deviceType}}">
                    <input type="hidden" id="modalId" value="{{id}}">
                    <div class="layer_popup_body">
                        <p>검색어</p>
                        <div class="search_container">
                            <input type="text" name="search" id="search" placeholder="코드명을 입력하세요">
                            <button type="button" class="btn_search" id="buttonForDeviceFindSearch">
                                <img src="/assets/images/theme/{{THEME}}/img/header/search.svg" alt="검색표시">
                            </button>
                        </div>
                    </div>
                    </form>
                    
                    <div class="layer_popup_body" style="padding: 0 20px 20px 20px">
                        <div class="container" id="dataContentForDeviceFind">
                        </div>
                    </div>
                    
                    <div class="frame-wrap" style="margin-bottom: 0px;">
                        <nav aria-label="Page navigation">
                            <ul id="devicePagination" class="pagination justify-content-center" style="margin-bottom: 0px;"></ul>
                        </nav>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="submit" class="btn_check">확인</button>
                    </div>    
                </div>
`;
export const modalDeviceFindForDataTable = `
                            {{#if listExist}}
                            {{#each deviceRegisterList}}
                            <div class="status_list deviceSerialNumber" data-serial-number="{{serialNumber}}" data-device-code="{{deviceCode}}" data-mac-address="{{macAddress}}" data-device-code="{{deviceCode}}">
                                <p style="width: 60%; margin-bottom: 10px; padding-left: 100px;">
                                    <span>
                                        {{serialNumber}}
                                        {{#if deviceCode}}
                                        <small style="color: #b4b4b4; margin: 0px; font-size: 11px;">(디바이스코드: {{deviceCode}})</small>
                                        {{/if}}
                                    </span>
                                </p>
                                <p style="width: 20%; text-align: center"><span style="width: 100px;">{{parsingForTotalUseTime totalUseTime}}</span></p>
                        
                                <div class="device_list" style="width: 18%">
                                    <button type="button" class="btn_modify buttonForSelect">선택</button>
                                </div>
                            </div>
                            {{/each}}
                            {{else}}
                            <div class="status_list">
                                <p style="width: 100%; margin-bottom: 10px; padding-left: 100px; text-align: center;">
                                    <span>검색된 장치가 없습니다.</span>
                                </p>
                            </div>
                            {{/if}}
`;
