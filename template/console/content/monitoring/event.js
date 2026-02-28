
export const index = `
<style>
.monitoring_patient .table_body .btn_list button {
    width: 80px;
    height: 26px;
    padding: 3px 8px;
    margin-bottom: 4px;
    border-radius: 4px;
}
.monitoring_patient .table_body .btn_print {
    background: #943400;
    color: #fff;
}
.monitoring_patient .table_body .btn_strip {
    background: #949200;
    color: #fff;
}

.monitoring_patient .table_body .btn_report_before {
    background: #184400;
    color: #fff;
}
.monitoring_patient .table_body .btn_report {
    background: #349400;
    color: #fff;
}
</style>    
<!--                                    <div class="ecg">-->
<!--                                        <div class="g_type ecg_graph">-->
<!--                                            <p>ECG</p>-->
<!--                                            <div id="ECG_chart_view_{{measurementInfo.measurementCode}}" style="width: 1026px; height: 24px;"></div>-->
<!--                                        </div>-->
<!--                                        -->
<!--                                        <div class="bell">-->
<!--                                            <div class="bell_name">-->
<!--                                                <p>HR. bpm</p>-->
<!--                                            </div>-->

<!--                                            <div class="bell_num">-->
<!--                                                <div>-->
<!--                                                    <p id="hrMax_{{measurementInfo.measurementCode}}">{{measurementInfo.measurementAlarmSetting.heartRateMax}}</p>-->
<!--                                                    <p id="hrMin_{{measurementInfo.measurementCode}}">{{measurementInfo.measurementAlarmSetting.heartRateMin}}</p>-->
<!--                                                </div>-->
<!--                                                <p id="hrVal_{{measurementInfo.measurementCode}}">-</p>-->
<!--                                            </div>-->
<!--                                        </div>-->
<!--                                    </div>-->


                                    <div class="tabular_table graphical event">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="alarm_des">Alarm Description</p>
                                            <p class="prior">Priority</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 354px; font-size: 12px;"></div>
                                        <div class="table_page">
                                            <ul id="event-pagination"></ul>
                                        </div>
                                    </div>

`;
export const indexForDashboardClone = `
<style>
.monitoring_patient .event .table_body {
    height: 255px;
    overflow-y: auto;
}

.monitoring_patient .event .table_body::-webkit-scrollbar{
    width: 8px;
}

.monitoring_patient .event .table_body::-webkit-scrollbar-thumb{
    border-radius: 10px;
    background: #ccc;
}

.monitoring_patient .table_body .btn_list button, .patient_focus .table_body .btn_list button {
    width: 80px;
    height: 26px;
    padding: 3px 8px;
    margin-bottom: 4px;
    border-radius: 4px;
}
.monitoring_patient .table_body .btn_print, .patient_focus .table_body .btn_print {
    background: #349400;
    color: #fff;
}
.monitoring_patient .table_body .btn_strip, .patient_focus .table_body .btn_strip {
    background: #949200;
    color: #fff;
}
.monitoring_patient .table_body .btn_event, .patient_focus .table_body .btn_event {
    background: #313130;
    color: #fff;
}
.monitoring_patient .tabular_table .table_page ul, .patient_focus .tabular_table .table_page ul{
    margin-top: 26px;
    text-align: center;
}
.monitoring_patient .table_body .table_content .ecg .ecg_graph> div::-webkit-scrollbar, .patient_focus .table_body .table_content .ecg .ecg_graph> div::-webkit-scrollbar{
    width: 3px;
    height: 8px;
}

.monitoring_patient .table_body .table_content .ecg .ecg_graph> div::-webkit-scrollbar-thumb, .patient_focus .table_body .table_content .ecg .ecg_graph> div::-webkit-scrollbar-thumb{
    border-radius: 10px;
    background: #ccc;
}

.monitoring_patient .cont .event .table_body, .patient_focus .event .table_body {
    height: 400px;
    overflow-y: auto;
}

.monitoring_patient .cont .event .table_body::-webkit-scrollbar, .patient_focus .event .table_body::-webkit-scrollbar{
    width: 8px;
}

.monitoring_patient .cont .event .table_body::-webkit-scrollbar-thumb, .patient_focus .event .table_body::-webkit-scrollbar-thumb{
    border-radius: 10px;
    background: #ccc;
}
</style>    

                                    <div class="tabular_table graphical event" style="width: 100%;">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="alarm_des">Alarm Description</p>
                                            <p class="prior">Priority</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 280px; font-size: 12px; width: 100%;"></div>
                                        <div class="table_page">
                                            <ul id="event-pagination"></ul>
                                        </div>
                                    </div>

`;

export const indexForDashboard = `

                                    <div class="monitoring_tabular_table graphical event">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="alarm_des">Alarm Description</p>
                                            <p class="prior">Priority</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 320px; font-size: 12px;"></div>
                                        <div class="table_page">
                                            <ul id="event-pagination" style="display: table; margin-left: auto; margin-right: auto;"></ul>
                                        </div>
                                    </div>

            
`;


export const dataTable = `

                                            {{#each bioSignalEventSimpleList}}
                                            <div class="table_wrap" data-unique-id="{{bioSignalEventId}}">
                                                <div>
                                                    <div class="date_time">
                                                        <p><span>{{eventDateTime}}</span></p>
                                                    </div>
            
                                                    <div class="alarm_des" style="width: 815px;">
                                                    {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p>
                                                    {{else}}
                                                        {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p> 
                                                        {{else}}                   
                                                        <p>{{parsingEventType}}</p>
                                                        {{/customIf}}                                
                                                    {{/customIf}}
                                                    </div>
<!--                                                    <div class="alarm_des"><p>{{priority}}</p></div>-->
                                                    <div class="alarm_des"><p>-</p></div>
                                                </div>

                                                <div>
                                                    <p class="more">자세히</p>
                                                    <p class="close">닫기</p>
                                                    <span></span>
                                                </div>
                                            </div>
                                            <div class="table_content">
                                                <div class="cont_inner">
                                                    <div class="ecg">
                                                        <div class="ecg_graph">
                                                            <div class="ecg_parent" style="padding: 0px; height: 110px;">
                                                                <div id="ecg_event_chart_parent_{{bioSignalEventId}}" style="width: 1090px; height: 100px;"></div>
                                                            </div>
                                                        </div>
                                                            
                                                        <div class="bell">
                                                            <div class="bell_name">
                                                                <p style="color: {{eventTypeInfo.color}}">{{eventTypeInfo.title}}</p>
                                                            </div>
                            
                                                            <div class="bell_num">
                                                                <div>
                                                                    <p class="max" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                    <p class="min" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                </div>
                                                                <p class="value" style="color: {{eventTypeInfo.color}}" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                
                                                    <div class="btn_list" data-unique-id="{{bioSignalEventId}}" data-measurement-code="{{measurementCode}}" data-report="{{report}}">
                                                        <button type="button" class="btn_confirm" style="height: 18px; font-size: 9pt; padding: 0px;">confirm</button>
                                                        <button type="button" class="btn_delete" style="height: 18px; font-size: 9pt; padding: 0px;">delete</button>
                                                        {{#if ../FUNCTION_ENVIRONMENT.useReport}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.REPORT "===" report}}
                                                                <button type="button" class="buttonForReport btn_report" style="height: 18px; font-size: 9pt; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.PRINT "===" report}}
                                                                <button type="button" class="buttonForReport btn_report" style="height: 18px; font-size: 9pt; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.NONE "===" report}}
                                                                <button type="button" class="buttonForReport btn_report_before" style="height: 18px; font-size: 9pt; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                        {{/if}}
                                                        <button type="button" class="btn_print" style="height: 18px; font-size: 9pt; padding: 0px;">print</button>
                                                        <button type="button" class="btn_strip" style="height: 18px; font-size: 9pt; padding: 0px;">strip</button>
<!--                                                        <button type="button" class="btn_event" style="height: 22px; padding: 0px;">event go</button>-->
                                                    </div>
                                                </div>
                                            
                                            </div>
                                            {{/each}}
                                            
`;


export const dataTableForDashboardClone = `
<style>
.monitoring_patient .event .table_body .table_wrap, .patient_focus .event .table_body .table_wrap{
    height: 28px;
    padding: 7px 16px 7px 16px;
    border-bottom: 1px solid #888;
    display: flex;
    justify-content: space-between;
    cursor: pointer;
}
.monitoring_patient .event .table_body .table_wrap .close, .patient_focus .event .table_body .table_wrap .close{
    display: none;
}
.monitoring_patient .table_body .table_content .ecg .bell, .patient_focus .table_body .table_content .ecg .bell {
    width: 160px;
    height: 104px;
    padding: 8px 16px;
    margin-left: 30px;
    cursor: pointer;
}
.monitoring_patient .table_body .table_content .ecg .ecg_graph> div {
    width: 1300px;
    height: 70px;
    padding: 0px;
    margin-top: 0px;
    overflow-x: scroll;
    overflow-y: hidden;
}
.patient_focus .table_body .table_content .ecg .ecg_graph> div {
    width: 1450px;
    height: 70px;
    padding: 0px;
    margin-top: 0px;
    overflow-x: scroll;
    overflow-y: hidden;
}

.patient_focus .event .table_body .table_wrap> div {
    display: flex;
}
.monitoring_patient .table_body .table_content .cont_inner, .patient_focus .table_body .table_content .cont_inner{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.monitoring_patient .table_body .table_content .cont_inner .btn_list, .patient_focus .table_body .table_content .cont_inner .btn_list{
    width: 80px;
    display: block;
}

.monitoring_patient .table_body .btn_confirm, .patient_focus .table_body .btn_confirm{
    background: #007A94;
    color: #fff;
}

.monitoring_patient  .table_body .btn_confirm:hover, .patient_focus  .table_body .btn_confirm:hover{
    background: #004F60;
}

.monitoring_patient .table_body .btn_confirm:disabled, .patient_focus .table_body .btn_confirm:disabled{
    background: #888;
    color: #444;
}

.monitoring_patient .table_body .btn_delete, .patient_focus .table_body .btn_delete{
    background: #940045;
    color: #fff;
}

.monitoring_patient .tabular_table .table_body .btn_delete:hover, .patient_focus .tabular_table .table_body .btn_delete:hover{
    background: #60002D;
}

.monitoring_patient .event .table_body .date_time, .patient_focus .event .table_body .date_time {
    margin-right: 0px; 
    width: 175px;
    display: flex;
}
</style>
                                            {{#each bioSignalEventSimpleList}}
                                            <div class="table_wrap" data-unique-id="{{bioSignalEventId}}" style="width: 100%">
                                                <div>
                                                    <div class="date_time">
                                                        <p><span>{{eventDateTime}}</span></p>
                                                    </div>
            
                                                    <div class="alarm_des" style="width: 200px; margin-right: 0px;">
                                                    {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p>
                                                    {{else}}
                                                        <p>{{parsingEventType}}</p>                                                    
                                                    {{/customIf}}
                                                    </div>
<!--                                                    <div class="alarm_des"><p>{{priority}}</p></div>-->
                                                    <div class="alarm_des" style="width: 80px; margin-right: 0px;"><p>-</p></div>
                                                </div>

                                                <div>
                                                    <p class="more">자세히</p>
                                                    <p class="close">닫기</p>
                                                    <span></span>
                                                </div>
                                            </div>
                                            <div class="table_content" style="height: 116px; display: none">
                                                <div class="cont_inner">
                                                    <div class="ecg" style="padding-top: 0px; padding-bottom: 0px; height: 70px;">
                                                        <div class="ecg_graph" style="height: 70px;">
                                                            <div class="ecg_parent">
                                                                <div id="ecg_event_chart_parent_{{bioSignalEventId}}" style="width: 900px; height: 70px; margin-top: 0px;"></div>
                                                            </div>
                                                        </div>
                                                            
                                                        <div class="bell" style="margin-top: 0px;">
                                                            <div class="bell_name">
                                                                <p style="color: {{eventTypeInfo.color}}">{{eventTypeInfo.title}}</p>
                                                            </div>
                            
                                                            <div class="bell_num">
                                                                <div>
                                                                    <p class="max" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                    <p class="min" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                </div>
                                                                <p class="value" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                
                                                    <div class="btn_list" data-unique-id="{{bioSignalEventId}}" data-measurement-code="{{measurementCode}}">
                                                        <button type="button" class="btn_confirm" style="height: 22px; padding: 0px;">confirm</button>
                                                        <button type="button" class="btn_delete" style="height: 22px; padding: 0px;">delete</button>
                                                        {{#if ../FUNCTION_ENVIRONMENT.useReport}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.REPORT "===" report}}
                                                                <button type="button" class="buttonForReport btn_report" style="height: 22px; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.PRINT "===" report}}
                                                                <button type="button" class="buttonForReport btn_report" style="height: 22px; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                            {{#customIf ../CONST.REPORT_TYPE.CODE.NONE "===" report}}
                                                                <button type="button" class="buttonForReport btn_report_before" style="height: 22px; padding: 0px;">report</button>
                                                            {{/customIf}}
                                                        {{/if}}
                                                        <button type="button" class="btn_print" style="height: 22px; padding: 0px;">print</button>
                                                        <button type="button" class="btn_strip" style="height: 22px; padding: 0px;">strip</button>
                                                    </div>
                                                </div>
                                            
                                            </div>
                                            {{/each}}
                                            
`;

export const dataTableForDashboard = `
<style>
.pop.monitor .ecg_graph_for_detail {
    width: 560px;
}
.pop.monitor .monitoring_tabular_table .table_body .table_content .ecg .ecg_graph_for_detail> div {
    width: 560px;
    height: 70px;
    overflow-x: scroll;
    overflow-y: hidden;
}
.pop.monitor .monitoring_tabular_table .table_body .table_content .ecg .ecg_graph_for_detail> div::-webkit-scrollbar{
  width: 3px;
  height: 8px;
}
.pop.monitor .monitoring_tabular_table .table_body .table_content .ecg .ecg_graph_for_detail> div::-webkit-scrollbar-thumb{
  border-radius: 10px;
  background: #ccc;
}
</style>
                                            {{#each bioSignalEventSimpleList}}
                                            <div class="table_wrap" data-unique-id="{{bioSignalEventId}}">
                                                <div>
                                                    <div class="date_time">
                                                        <p><span>{{eventDateTime}}</span></p>
                                                    </div>
            
                                                    <div class="alarm_des" style="width: 285px; margin-right: 0px;">
                                                    {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p>
                                                    {{else}}
                                                        <p>{{parsingEventType}}</p>                                                    
                                                    {{/customIf}}
                                                    </div>
<!--                                                    <div class="alarm_des"><p>{{priority}}</p></div>-->
                                                    <div class="alarm_des" style="width: 80px; margin-right: 0px;"><p>-</p></div>
                                                </div>

                                                <div>
                                                    <p class="more">자세히</p>
                                                    <p class="close">닫기</p>
                                                    <span></span>
                                                </div>
                                            </div>
                                            <div class="table_content" style="height: 86px; display: none">
                                                <div class="cont_inner">
                                                    <div class="ecg" style="padding-top: 0px; padding-bottom: 0px; height: 70px;">
                                                        <div class="ecg_graph_for_detail" style="height: 70px;">
                                                            <div class="ecg_parent" style="padding: 0px; margin-top: 0px; width: 550px;">
                                                                <div id="ecg_event_chart_parent_{{bioSignalEventId}}" style="width: 900px; height: 70px; margin-top: 0px;"></div>
                                                            </div>
                                                        </div>
                                                            
                                                        <div class="bell" style="margin-top: 0px;">
                                                            <div class="bell_name">
                                                                <p style="color: {{eventTypeInfo.color}}">{{eventTypeInfo.title}}</p>
                                                            </div>
                            
                                                            <div class="bell_num">
                                                                <div>
                                                                    <p class="max" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                    <p class="min" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                                </div>
                                                                <p class="value" style="color: {{eventTypeInfo.color}}">{{-}}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                
                                                    <div class="btn_list" data-unique-id="{{bioSignalEventId}}">
                                                        <button type="button" class="btn_confirm">confirm</button>
                                                        <button type="button" class="btn_delete">delete</button>
                                                    </div>
                                                </div>
                                            
                                            </div>
                                            {{/each}}
                                            
`;



export const modalForEcgStrip = `
<style>




/* DivTable.com */
.divTable { 
    display: table;
    width: 100%;
    text-align: left;
    border-collapse: collapse;
    border: 1px solid #000000; 
}
.divTableRow { display: table-row; }
.divTableCell, .divTableHead { display: table-cell;}

.divTable .divTableRow {
  /*border-left: 1px solid #000000;*/
}
.divTable .divTableCell, .divTable .divTableHead {
    
    /*border-top: 1px solid #000000;*/
    /*border-right: 1px solid #000000;*/
    padding: 5px 4px;
}
.divTable .divTableCell {
  font-size: 13px;
}
.divTable .divTableHead {
  font-size: 15px;
  font-weight: bold;
  color: #000000;
  text-align: left;
}


.fl-l{ float: left; }
.c-btn-group {
    display: flex;
}
.c-btn-group > .c-btn {
    font-size: 9pt;
    text-align: center;
    border: none;
    font-weight: 300;
    /*border-right: 10px solid #fff;*/
    flex-grow: 1;
    width: 50%;
    margin: 0px 10px 0px 0px;
    color: #fff;
    text-decoration: none;
    background: #868e96;
    line-height: 25px;
    border-radius: 0px;
}
.c-btn-group > .c-btn:hover:not(:disabled), .c-btn-group > .selected {
    font-weight: 700;
    background: #666e76;
}
.c-btn-group > .select_new {
    height: 25px;
    font-size: 9pt;
    font-family: 'Noto Sans KR', sans-serif;
    padding-left: 10px;
    width: 100%;
    border: 1px solid #999;
    border-radius: 0px; 
    -webkit-appearance: none; 
    -moz-appearance: none;
    appearance: none;
    background: url('/assets/images/theme/console/img/under_arrow.svg') no-repeat 95% 50%;
    filter: brightness(0) saturate(100%) invert(13%) sepia(6%) saturate(13%) hue-rotate(90deg) brightness(95%) contrast(87%);
}

/*.c-btn-group > .c-input {*/
/*    font-size: 9pt;*/
/*    text-align: left;*/
/*    border: none;*/
/*    font-weight: 300;*/
/*    flex-grow: 1;*/
/*    width: 50%;*/
/*    margin: 0px 10px 0px 0px;*/
/*    text-decoration: none;*/
/*    border: 1px solid #999;*/
/*    line-height: 25px;*/
/*    height: 25px;*/
/*    padding: 0 0 0 10px;*/
/*    border-radius: 0px;*/
/*    background: #ffffff;*/
/*}*/


</style>
                <div class="layer_popup_container" id="{{id}}" style="width:1600px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>Event ECG Strip</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    
                    
                    <div class="layer_popup_body" style="display: block; height: 720px;">                            
                        <div style="width: 100%;" id="contentsByStrip">
                            <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                                    <img src="/assets/images/theme/default/loading.gif" alt="">    
                                </div>                
                            </div>
                        </div>
                        <div class="fl-l" style="margin-top: 20px; margin-right: 10px;"  id="contentsByStripFor10"></div>
                        <div class="fl-r" style="margin-top: 20px; width: 270px;">
                            <div class="c-btn-group">
                                <span class="c-btn buttonForControl" data-event-type="moveForEcgStripMove" data-event-value="prev" style="cursor: pointer">&lt; Previous</span>
                                <span class="c-btn buttonForControl" data-event-type="moveForEcgStripMove" data-event-value="next" style="cursor: pointer">Next &gt;</span>
                            </div>
                            <div class="c-btn-group" style="margin-top: 10px;">
                                <span class="c-btn buttonForControl" data-event-type="moveForCaliper" data-event-value="horizontal" style="cursor: pointer">↔</span>
                                <span class="c-btn buttonForControl" data-event-type="moveForCaliper" data-event-value="vertical" style="cursor: pointer">↕</span>
                                <span class="c-btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="1" style="cursor: pointer">▲</span>
                                <span class="c-btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="-1" style="cursor: pointer">▼</span>
                            </div>                            
                            <div class="c-btn-group" style="margin-top: 10px;">
                                <span class="c-btn buttonForControl" data-event-type="changeForRange" data-event-value="5" style="cursor: pointer">5mm/mv</span>
                                <span class="c-btn selected buttonForControl" data-event-type="changeForRange" data-event-value="10" style="cursor: pointer">10mm/mv</span>
                                <span class="c-btn buttonForControl" data-event-type="changeForRange" data-event-value="20" style="cursor: pointer">20mm/mv</span>
                            </div>
                            <div class="c-btn-group" style="margin-top: 10px;">
                                <span class="c-btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="prev" style="cursor: pointer">&lt; 10 Sec</span>
                                <span class="c-btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="next" style="cursor: pointer">10 Sec &gt;</span>
                            </div>
                            <div class="c-btn-group">
                                <select class="select_new selectForControl" style="margin-top: 10px; margin-right: 10px; width: 125px;">
                                    <option value="40">6.25 mm/s</option>
                                    <option value="20">12.5 mm/s</option>
                                    <option value="10" selected>25.0 mm/s</option>
                                    <option value="5">50.0 mm/s</option>
                                </select>
                                <span class="c-btn buttonForAction" data-event-type="addRhythm" data-event-value="horizontal" style="cursor: pointer; margin-top: 10px; width: 125px;">Record</span>
                            </div>
                            <div class="c-btn-group">
                                <input type="text" class="c-input" id="dateMove" placeholder="input the datetime" autocomplete="off" style="margin-top: 10px; margin-right: 10px; width: 185px; height: 25px; padding: 0 0 0 10px; border-radius: 0px; border: 1px solid #999; background: #ffffff; font-weight: 300; font-size: 9pt;">
                                <span class="c-btn buttonForJump" style="cursor: pointer; margin-top: 10px; margin-right: 10px; width: 65px;">Move</span>
                            </div>
                        </div>
                        <div style="clear: both"></div>
                    </div>


                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_check" onclick="modal.globalClose('{{id}}');">닫기</button>
                    </div>                      
                    
                </div>
`;


export const modalForEcgStripDataTable = `
                            <div style="text-align: left; height: 40px; width: 100%; border: 1px solid #333333; margin-top: -1px;">
                                <div class="fl-l" style="height: 100%; width: calc(10%); text-align: center;">
                                    <p style="width: 100%; font-size: 11px; color: #2d2d2d;" id="contentsByStripDate{{pt}}">{{parsingForDate}}</p>
                                    <p style="width: 100%; font-size: 13px; color: #2d2d2d; font-weight: bold" id="contentsByStripTime{{pt}}">{{parsingForTime}}</p>
                                </div>
                                <div class="fl-l" style="height: 100%; width: calc(90% - 1px); border-left: 1px solid #333333;" id="{{graphId}}"></div>
                            </div>
`;
export const modalForEcgStripDataTable10 = `
                            <div style="text-align: left; height:200px; width: 1250px; border: 1px solid #333333;" id="{{graphId}}"></div>
`;