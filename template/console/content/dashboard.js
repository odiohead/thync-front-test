


export const dataTable = `

                {{#each sickRoomList}}                
                <div class="ward_count" style="cursor: pointer;">
                    <div class="input_wrap">
                        <input type="checkbox" class="green_custom" id="room_{{sickRoomCode}}">
                        <label for="room_{{sickRoomCode}}" class="checkboxForSickRoom"></label>
                        <label for="room_{{sickRoomCode}}" style="font-size: 12px;">{{sickRoom}}</label>
                    </div>
                </div>

                <div class="patient_info" data-bed-count="{{sickBedList.length}}" >
                    {{#each sickBedList}}
                    <div class="input_wrap">
                        <input type="checkbox" class="green_custom checkboxForBed" id="bed_{{sickBedCode}}" value="{{sickBedCode}}">
                        <label for="bed_{{sickBedCode}}" class="checkboxForSickBed"></label>
                        <label for="bed_{{sickBedCode}}" style="font-size: 12px;"><span>{{sickBed}}{{{choiceDisplay ../../parsingDisplayDatas displayCode}}}</span></label>
                    </div>
                    {{/each}}
                </div>
                {{/each}}
                                            
`;



export const dataTableForChoice = `
            {{#each sickBedList}}
            {{#customIf @index "===" 0 }}
            <div class="check_pati sorttable-disabled" style="background: #007a94;">
                <div class="acc">
                    <p class="choiceDisplayInfo">{{../choiceDisplayName}}({{../choiceDisplayNumber}}번 화면)</p>
                    <p class="orderNumber" style="color: red;"></p>
                    <div class="delete displayName">병동이름설정<img src="/assets/images/theme/console/icon/btn_next_green.svg" alt=""></div>
                </div>
            </div>  
            {{/customIf}}
            <div class="check_pati" data-unique-id="{{sickBedCode}}">
                <div class="pati_inner">
                    <input type="checkbox" id="inpati_{{sickBedCode}}" class="checkboxForChoiceBed" value="{{sickBedCode}}">
                    <label for="inpati_{{sickBedCode}}">{{ward}} {{sickRoom}} {{sickBed}}</label>
                    <p class="orderNumber" style="color: red; margin-left: 10px;"></p>
                </div>
            </div>
            {{/each}}
            <div class="check_pati sorttable-disabled" style="background: #023844;">
                <div class="acc" style="justify-content: center; background: #023844;">
                    <div class="buttonForResetOrderNumber">순서저장</div>
                </div>
            </div>
                                            
`;

export const dataTableForDisplay = `
                 
                    {{#each displayDatas}}
                    {{#customIf @index '<=' 1}}
                    <button type="button" class="displayButton btn {{#customIf @index '===' 0}} btn_first on{{/customIf}}" data-unique-id="{{displayCode}}" data-display-name="{{displayName}}" data-display-number="{{displayNumber}}">{{math @index '+' 1}}번 화면</button>
                    {{else}}
                        {{#customIf @index '===' (math ../displayDatas.length '-' 1)}}
                        <button type="button" class="displayButton btn " data-unique-id="{{displayCode}}" data-display-name="{{displayName}}" data-display-number="{{displayNumber}}">
                            {{math @index '+' 1}}번 화면
                            <img src="/assets/images/theme/console/icon/delete.svg" class="displayButtonDelete" alt="화면삭제버튼 아이콘">
                        </button>
                        {{else}}
                        <button type="button" class="displayButton btn" data-unique-id="{{displayCode}}" data-display-name="{{displayName}}" data-display-number="{{displayNumber}}">{{math @index '+' 1}}번 화면</button>
                        {{/customIf}}
                    {{/customIf}}
                    {{/each}}
                    
                                 
`;

export const index = `
    
    <style>
    .dashboard .taget_view .title .displayButtonList::-webkit-scrollbar{
        height: 12px;
    }
    .dashboard .label.backDel::after {
        content: '';
        background: none;
    }
    </style>
    <!-- 모니터링 대상 -->
    <section class="section left taget_list">
        <div class="title">
            <div>
                <div>
                    <img src="/assets/images/theme/console/header/dashboard.svg" alt="대시보드 아이콘">
                </div>

                <h2>모니터링 대상</h2>
            </div>

            <p>대시보드에 등록할 모니터링 대상자를 설정합니다.</p>

        </div>

        <div class="taget_select">
            <div class="select_head">
                <div class="input_wrap">
                    <input type="checkbox" class="green_custom" id="ward_check">
                    <label for="ward_check" class="checkboxForWard"></label>
                    <label for="ward_check" style="font-size: 12px;">병동선택</label>
                </div>

                <div class="selectBox2 select_ward">
                    <button class="label ward_label" data-ward-code="{{firstWardCode}}">{{firstWard}}</button>

                    <ul class="optionList ward_option">
                        {{#each wardDatas}}
                        <li class="optionItem ward_list" data-ward-code="{{@key}}">{{this}}</li>
                        {{/each}}
                    </ul>
                </div>
            </div>

            <!-- 호실별 대상 체크 -->
            <div class="select_inner" id="contentsBySource" data-room-count="">

                <div>조회중...</div>
                
            </div>
        </div>
    </section>

    <!-- 추가, 제거 버튼 -->
    <section class="section middle">
        <div>
            <button type="button" class="btn bl btn_add buttonAddForBedInDisplay">추가</button>
            <button type="button" class="btn rd btn_delete buttonDeleteForBedInDisplay">제거</button>
        </div>
    </section>

    <!-- 대시보드 화면 -->
    <section class="section right taget_view" data-display-count="{{displayCount}}">
        <div class="title" style="margin-bottom: 30px;">
            <div>
                <h2 style="margin-right: 58px;">대시보드 화면</h2>

                <div class="btn_list displayButtonList" style="max-width: 750px; overflow-x: scroll; height: 62px;">
                    {{{displayDatas}}}
                </div>
                
                 
            </div>
            
            <div>
            <button type="button" class="displayButtonAdd" style="margin: 0 8px 22px; 32px; width: 96px; height: 40px; padding: 11px; border-radius: 4px; font-size: 12px; background: #fff; border: 1px solid #007A94; color: #007A94;">+ 화면추가</button>
            <button type="button" class="btn btn_state buttonForFullMonitoring" disabled style="margin: 0 0 22px 0;" data-theme="console">대시보드 보기</button>
            {{#customIf ACCOUNT.organizationCode "===" "SEERS"}}
            <button type="button" class="btn btn_state buttonForFullMonitoring" disabled style="margin: 0 0 22px 10px;" data-theme="khospital">대시보드 보기(khosiptal)</button>
            {{/customIf}}
            </div>
        </div>

        <div class="inpat" id="contentsByTarget" data-choice-display-code="{{choiceDisplay.displayCode}}" data-choice-display-number="{{choiceDisplay.displayNumber}}" data-choice-display-name="{{choiceDisplay.displayName}}">

            <div>조회중...</div>
        </div>
    </section>


`;


export const modalProcessForDisplay = `
                <div class="layer_popup_container" id="{{id}}" style="width:450px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>화면이름 설정</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    <form id="dataForm">
                    <div class="layer_popup_body">
                        <input type="hidden" name="displayCode" id="displayCode" value="{{displayCode}}" />
                        <input type="hidden" name="displayNumber" id="displayNumber" value="{{displayNumber}}" />
                        <p>화면이름</p>
                        <input type="text" name="displayName" id="displayName" class='form-control check' value="{{displayName}}" />
                        <div class="invalid-feedback" style="margin-left: 170px; margin-top: 36px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="submit" class="btn_check">수정</button>
                    </div>                      
                    </form>
                    
                </div>
`;