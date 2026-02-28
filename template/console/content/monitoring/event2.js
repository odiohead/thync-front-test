
export const index = `
<style>
.ECG-axis-grid line, .ECG-axis-grid .domain {
  stroke: #333333;
  stroke-opacity: 0.5;
  shape-rendering: crispEdges;
  z-index: 1
}
#contentsByStripFor10 path {
  z-index: 100
}
.tooltip_text {
    font-size: 12px;
    font-weight: 500;
}

.button-group {
    display: flex;
    justify-content: space-between;
}
.button-group > .btn {
    font-size: 9pt;
    text-align: center;
    border: none;
    font-weight: 300;
    /*border-right: 10px solid #fff;*/
    flex-grow: 1;
    /*margin: 0px 10px 0px 0px;*/
    color: #fff;
    text-decoration: none;
    background: #454545;
    border-radius: 4px;
}
.button-group > .btn:hover:not(:disabled), .button-group > .selected {
    font-weight: 700;
    background: #666e76;
}
.button-group > .select-new {
    font-size: 9pt;
    font-family: 'Noto Sans KR', sans-serif;
    padding-left: 10px;
    border: 1px solid #999;
    border-radius: 0px;
    background: #454545;
    color: #fff;
    appearance: auto;
}
.button-group > .input {
    font-size: 9pt;
    text-align: left;
    border: 1px solid #999;
    font-weight: 300;
    padding-left: 10px;
    text-decoration: none;
    line-height: 40px;
    height: 40px;
    background: #454545;
    color: #ffffff;
    font-family: 'Noto Sans KR', sans-serif;
}
.button-group > .input::placeholder {
  color: #ffffff;
}

.ySubGridLine{
   stroke-dasharray: 2, 2; 
}
</style>   



                                    <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 10px; margin-bottom: 10px;">
                                        <div style="width: 200px; margin-top: auto;" id="contentsByChoiceDatetime">{{choiceDatetime}}</div>
                                        <div style="display: flex;  justify-content: space-between; width: 340px;">
                                            <div class="button-group" style="width: 190px;">
                                                <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="horizontal" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">↔</button>
                                                <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="vertical" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">↕</button>
                                                <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="1" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▲</button>
                                                <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="-1" style="width: 40px; height: 40px; margin: 0px;">▼</button>
                                            </div>
                                            <div class="button-group" style="width: 150px;">&nbsp;</div>
                                        </div>
                                    </div>
                                    <div style="display: flex; justify-content: space-between;">
                                        <div style="width: calc(100% - 150px);">
                                            <div id="contentsByStripFor10" style="width: 100%; height: 180px; border: 1px solid #333333"></div>
                                        </div>
                                        <div style="width: 140px; display: flex; justify-content: space-between; flex-direction: column;">
                                            <div id="contentsChoiceArrhythmia" style="color: #FFFFFF">
                                                &nbsp;
                                            </div>
                                            <div class="button-group" style="width: 140px; display: flex; justify-content: space-between;">
                                                <select class="select-new selectForControl" data-event-mode="10" data-event-type="scale" style="width: 100%; height: 40px;">
                                                    <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>5 mm/mv</option>
                                                    <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}>10 mm/mv</option>
                                                    <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>20 mm/mv</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 10px;">
                                        <div class="button-group" style="width: 145px;">
                                            <button class="btn buttonForRecord" style="width: 145px; height: 40px;">Record</button>
                                        </div>
                                        <div style="display: flex;  justify-content: space-between; width: 340px;">
                                            <div class="button-group" style="width: 190px;">
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="first" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;"><span>◀</span><span style="margin-left: -5px;">◀</span></button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="prev" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">◀</button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="next" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▶</button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="last" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px"><span style="margin-right: -5px;">▶</span><span>▶</span></button>
                                            </div>
                                            <div class="button-group" style="width: 150px; margin-left: 10px;">
                                                <select class="select-new selectForControl" data-event-mode="10" data-event-type="time" style="width: 100%; height: 40px;">
                                                    <option value="40"{{#customIf param.range "===" 40}} selected{{/customIf}}>6.25 mm/s</option>
                                                    <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>12.5 mm/s</option>
                                                    <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}>25.0 mm/s</option>
                                                    <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>50.0 mm/s</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div style="width: calc(100%); height: 200px; color: #ffffff; margin-top: 40px;">
                                        <div style="text-align: left; height:100%; width: 100%;" id="contentsByArrhythmia"></div>
                                    </div>
                                    <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 10px;">
                                        <div class="button-group" style="width: 145px;">
                                            <button class="btn buttonForAlarmSet" style="width: 145px; height: 40px; text-align: ">
                                                <span style="font-size: 20px;">⚙</span> 
                                                <span style="vertical-align: middle; line-height: 32px;">Alarm Set</span>
                                            </button>
                                        </div>
                                        <div style="display: flex;  justify-content: space-between; width: 550px;">
                                            <div class="button-group" style="width: 210px;">
                                                <input type="text" class="input" id="dateMove" placeholder="input the datetime" autocomplete="off" style="margin-right: 10px; width: 150px;">
                                                <button class="btn buttonForJump" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">Move</button>
                                            </div>
                                            <div class="button-group" style="width: 190px;">
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="first" data-event-mode="arrhythmia" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;"><span>◀</span><span style="margin-left: -5px;">◀</span></button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="prev" data-event-mode="arrhythmia" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">◀</button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="next" data-event-mode="arrhythmia" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▶</button>
                                                <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="last" data-event-mode="arrhythmia" style="width: 40px; height: 40px; margin: 0px;"><span style="margin-right: -5px;">▶</span><span>▶</span></button>
                                            </div>
                                            <div class="button-group" style="width: 150px; margin-left: 10px;">
                                                <select class="select-new selectForControl" data-event-mode="arrhythmia" style="width: 100%; height: 40px;">
                                                    <option value="1"{{#customIf param.arrhythmiaRange "===" 1}} selected{{/customIf}}>1 Hours</option>
                                                    <option value="4"{{#customIf param.arrhythmiaRange "===" 4}} selected{{/customIf}}>4 Hours</option>
                                                    <option value="6"{{#customIf param.arrhythmiaRange "===" 6}} selected{{/customIf}}>6 Hours</option>
                                                    <option value="12"{{#customIf param.arrhythmiaRange "===" 12}} selected{{/customIf}}>12 Hours</option>
                                                    <option value="72"{{#customIf param.arrhythmiaRange "===" 72}} selected{{/customIf}}>72 Hours</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
`;

export const indexForDashboardClone = `
<style>
.ECG-axis-grid line, .ECG-axis-grid .domain {
  stroke: #CCCCCC;
  /*stroke-opacity: 0.5;*/
  shape-rendering: crispEdges;
  z-index: 1
}
#contentsByStripFor10 path {
  z-index: 100
}
.tooltip_text {
    font-size: 12px;
    font-weight: 500;
}

.button-group {
    display: flex;
    justify-content: space-between;
}
.button-group > .btn {
    font-size: 9pt;
    text-align: center;
    border: none;
    font-weight: 300;
    /*border-right: 10px solid #fff;*/
    flex-grow: 1;
    /*margin: 0px 10px 0px 0px;*/
    color: #fff;
    text-decoration: none;
    background: #007A94;
    border-radius: 4px;
}

.button-group > .btn2 {
    font-size: 9pt;
    text-align: center;
    border: none;
    font-weight: 300;
    border: 1px solid #007A94;
    flex-grow: 1;
    /*margin: 0px 10px 0px 0px;*/
    color: #007A94;
    text-decoration: none;
    background: #ffffff;
    border-radius: 4px;
}
.button-group > .btn:hover:not(:disabled), .button-group > .selected {
    font-weight: 700;
    background: #015263;
}
.button-group > .select-new {
    font-size: 9pt;
    font-family: 'Noto Sans KR', sans-serif;
    padding-left: 10px;
    border: 1px solid #007A94;
    border-radius: 0px;
    background: #007A94;
    color: #fff;
    appearance: auto;
}
.button-group > .select-new2 {
    font-size: 9pt;
    font-family: 'Noto Sans KR', sans-serif;
    padding-left: 10px;
    border: 1px solid #007A94;
    border-radius: 0px;
    background: #ffffff;
    color: #007A94;
    appearance: auto;
}
.button-group > .input {
    font-size: 9pt;
    text-align: left;
    /*border: 1px solid #007A94;*/
    font-weight: 300;
    padding-left: 10px;
    text-decoration: none;
    background: #007A94;
    color: #ffffff;
    font-family: 'Noto Sans KR', sans-serif;
}
.button-group > .input2 {
    font-size: 9pt;
    text-align: left;
    border: 1px solid #007A94;
    font-weight: 300;
    padding-left: 10px;
    text-decoration: none;
    background: #ffffff;
    color: #007A94;
    font-family: 'Noto Sans KR', sans-serif;
}
.button-group > .input::placeholder {
  color: #ffffff;
}
.button-group > .input2::placeholder {
  color: #007A94;
}
.ySubGridLine{
   stroke-dasharray: 2, 2; 
}
</style>   

                                    <div style="display: flex; flex-direction: column; justify-content: space-between; width: 100%">
                                        <div style="color: #ffffff; display: flex; justify-content: space-between; width: 100%; height: 160px;">
                                            <div id="contentsByStripFor10" style="width: calc(100% - 500px); height: 160px; border: 1px solid #101010;"></div>
                                            <div style="width: 290px; display: flex; justify-content: space-between; flex-direction: column;">
                                                <div style="width: 290px; margin-bottom: auto; margin-left: 10px; color: #007A94;" id="contentsByChoiceDatetime">{{choiceDatetime}}</div>
                                                <div id="contentsChoiceArrhythmia" style="margin-left: 10px; color: #007A94;">
                                                    &nbsp;
                                                </div>
                                            </div>
                                            <div style="display: flex; flex-direction: column; justify-content: space-between; width: 210px">
                                                <div style="display: flex;  justify-content: space-between; width: 100%;">
                                                    <div class="button-group" style="width: 100%;">
                                                        <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="horizontal" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">↔</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="vertical" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">↕</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="1" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">▲</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="-1" style="width: 40px; height: 35px; margin: 0px;">▼</button>
                                                    </div>
                                                </div>
                                                <div style="display: flex;  justify-content: space-between; width: 100%;">
                                                    <div class="button-group" style="width: 100%;">
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="first" data-event-mode="10" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;"><span>◀</span><span style="margin-left: -5px;">◀</span></button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="prev" data-event-mode="10" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">◀</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="next" data-event-mode="10" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">▶</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="last" data-event-mode="10" style="width: 40px; height: 35px; margin: 0px"><span style="margin-right: -5px;">▶</span><span>▶</span></button>
                                                    </div>
                                                </div>
                                                <div style="display: flex; justify-content: space-between; width: 100%;">
                                                    <div class="button-group" style="width: 100%;">
                                                        <select class="select-new2 selectForControl" data-event-mode="10" data-event-type="time" style="width: 100px; height: 35px;">
                                                            <option value="40"{{#customIf param.range "===" 40}} selected{{/customIf}}>6.25 mm/s</option>
                                                            <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>12.5 mm/s</option>
                                                            <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}>25.0 mm/s</option>
                                                            <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>50.0 mm/s</option>
                                                        </select>
                                                        <select class="select-new2 selectForControl" data-event-mode="10" data-event-type="scale" style="width: 100px; height: 35px;">
                                                            <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>5 mm/mv</option>
                                                            <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}>10 mm/mv</option>
                                                            <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>20 mm/mv</option>
                                                        </select>
                                                    </div>
                                                </div>      
                                                <div class="button-group" style="width: 100%;">
                                                    <button class="btn2 buttonForRecord" style="width: 100%; height: 35px;">Record</button>
                                                </div>                                                                                  
                                            </div>
                                        </div>
                                        <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 30px; width: 100%; height: 160px;">
                                            <div id="contentsByArrhythmia" style="width: calc(100% - 210px); height: 160px;"></div>
                                            <div style="display: flex; flex-direction: column; justify-content: space-between; width: 210px">
                                                <div class="button-group" style="width: 100%;">
                                                    <button class="btn2 buttonForAlarmSet" style="width: 100%; height: 35px; text-align: ">
                                                        <span style="font-size: 20px;">⚙</span> 
                                                        <span style="vertical-align: middle; line-height: 32px;">Alarm Set</span>
                                                    </button>
                                                </div>
                                                <div class="button-group" style="width: 100%;">
                                                    <input type="text" class="input2" id="dateMove" placeholder="input the datetime" autocomplete="off" style="margin-right: 10px; width: 140px; height: 35px;">
                                                    <button class="btn2 buttonForJump" style="width: 40px; height: 35px;">Move</button>
                                                </div>         
                                                <div class="button-group" style="width: 100%;">
                                                    <select class="select-new2 selectForControl" data-event-mode="arrhythmia" style="width: 100%; height: 35px;">
                                                        <option value="1"{{#customIf param.arrhythmiaRange "===" 1}} selected{{/customIf}}>1 Hours</option>
                                                        <option value="4"{{#customIf param.arrhythmiaRange "===" 4}} selected{{/customIf}}>4 Hours</option>
                                                        <option value="6"{{#customIf param.arrhythmiaRange "===" 6}} selected{{/customIf}}>6 Hours</option>
                                                        <option value="12"{{#customIf param.arrhythmiaRange "===" 12}} selected{{/customIf}}>12 Hours</option>
                                                        <option value="72"{{#customIf param.arrhythmiaRange "===" 72}} selected{{/customIf}}>72 Hours</option>
                                                    </select>
                                                </div>                                                          
                                                <div style="display: flex; justify-content: space-between; width: 100%;">
                                                    <div class="button-group" style="width: 100%;">
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="first" data-event-mode="arrhythmia" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;"><span>◀</span><span style="margin-left: -5px;">◀</span></button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="prev" data-event-mode="arrhythmia" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">◀</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="next" data-event-mode="arrhythmia" style="width: 40px; height: 35px; margin: 0px 10px 0px 0px;">▶</button>
                                                        <button class="btn buttonForControl" data-event-type="moveForEcg10Move" data-event-value="last" data-event-mode="arrhythmia" style="width: 40px; height: 35px; margin: 0px;"><span style="margin-right: -5px;">▶</span><span>▶</span></button>
                                                    </div>
                                                </div>                                                                              
                                            </div>                                        
                                        </div>
                                    </div>
                                    
                                    
                                    
<!--                                    <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 10px; width: 100%;">-->


<!--                                    </div>-->
<!--                                    <div style="width: calc(100%); height: 200px; color: #ffffff; margin-top: 40px;">-->
<!--                                        <div style="text-align: left; height:100%; width: 100%;" id="contentsByArrhythmia"></div>-->
<!--                                    </div>-->
<!--                                    <div style="color: #ffffff; display: flex; justify-content: space-between; margin-top: 10px;">-->

<!--                                        <div style="display: flex;  justify-content: space-between; width: 550px;">-->



<!--                                        </div>-->
<!--                                    </div>-->
`;







export const modalForEcgStripDataTable10 = `
                            <div style="text-align: left; height:100%; width: 100%;" id="{{graphId}}"></div>
`;


export const modalProcessForAddRhythm = `
                <div class="layer_popup_container" id="{{id}}" style="width:700px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>Record</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    <form id="dataFormForProcessRhythm" autocomplete="off">
                    <input type="hidden" name="measurementCode" value="{{measurementInfo.measurementCode}}">
                    <input type="hidden" name="eventType" value="{{EVENT_TYPE.ARRHYTHMIA_MANUAL}}">
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="arrhythmiaTypeCode1" id="arrhythmiaTypeCode1" value="{{ARRHYTHMIA.CODE.AFIB}}" style="zoom: 0.5; width: 40px;" checked /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.AFIB}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode2" id="arrhythmiaTypeCode2" value="{{ARRHYTHMIA.CODE.ASYSTOLE}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.ASYSTOLE}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode3" id="arrhythmiaTypeCode3" value="{{ARRHYTHMIA.CODE.BRADY}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.BRADY}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode4" id="arrhythmiaTypeCode4" value="{{ARRHYTHMIA.CODE.HIGH_HR}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.HIGH_HR}}</span>
                    </div>
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="arrhythmiaTypeCode5" id="arrhythmiaTypeCode5" value="{{ARRHYTHMIA.CODE.LOW_HR}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.LOW_HR}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode6" id="arrhythmiaTypeCode6" value="{{ARRHYTHMIA.CODE.MISSED}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.MISSED}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode7" id="arrhythmiaTypeCode7" value="{{ARRHYTHMIA.CODE.PAUSE}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.PAUSE}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode8" id="arrhythmiaTypeCode8" value="{{ARRHYTHMIA.CODE.SVT}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.SVT}}</span>
                    </div>       
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="arrhythmiaTypeCode9" id="arrhythmiaTypeCode9" value="{{ARRHYTHMIA.CODE.TACHY}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.TACHY}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode10" id="arrhythmiaTypeCode10" value="{{ARRHYTHMIA.CODE.VT}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.VT}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode11" id="arrhythmiaTypeCode11" value="{{ARRHYTHMIA.CODE.V_BIGEMINY}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_BIGEMINY}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode12" id="arrhythmiaTypeCode12" value="{{ARRHYTHMIA.CODE.V_MIN_HIGH}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_MIN_HIGH}}</span>
                    </div>        
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="arrhythmiaTypeCode13" id="arrhythmiaTypeCode13" value="{{ARRHYTHMIA.CODE.V_NON_SUSTAIN}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_NON_SUSTAIN}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode14" id="arrhythmiaTypeCode14" value="{{ARRHYTHMIA.CODE.V_PAIR}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_PAIR}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode15" id="arrhythmiaTypeCode15" value="{{ARRHYTHMIA.CODE.V_RHYTHM}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_RHYTHM}}</span>
                        <input type="checkbox" name="arrhythmiaTypeCode16" id="arrhythmiaTypeCode16" value="{{ARRHYTHMIA.CODE.V_RUN_HIGH}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_RUN_HIGH}}</span>
                    </div>
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="arrhythmiaTypeCode17" id="arrhythmiaTypeCode" value="{{ARRHYTHMIA.CODE.V_TRIGEMINY}}" style="zoom: 0.5; width: 40px;" /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px" >{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_TRIGEMINY}}</span>
                    </div>
                    
                    <div class="layer_popup_body" style="display: block">
                        <p style="margin-bottom: 10px; font-weight: 500; width: 300px;">부정맥(Arrhythmia)</p>
                        <input type="text" name="manualArrhythmiaType" id="manualArrhythmiaType" class="form-control" style="width: 100%">
                        <div class="invalid-feedback" style="margin-left: 0px; margin-top: 0px;"></div>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="button" class="btn_check">확인</button>
                    </div>                      
                    </form>
                    
                </div>
`;

export const modalProcessForAlarmRhythm = `
                <div class="layer_popup_container" id="{{id}}" style="width:700px;">
                    <div class="layer_popup_header">
                        <div class="layer_popup_modal_title">
                            <h2>Alarm Settings</h2>
                            <span class="close fl-r" onclick="modal.globalClose('{{id}}');" style="cursor: pointer">&times;</span>
                        </div>
                    </div>
                    <form id="dataFormForProcessAlarmSetRhythm" autocomplete="off">
                    <input type="hidden" name="measurementCode" value="{{measurementInfo.measurementCode}}">
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="afibAlarm" id="afibAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.afibAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.AFIB}}</span>
                        <input type="checkbox" name="asystoleAlarm" id="asystoleAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.asystoleAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.ASYSTOLE}}</span>
                        <input type="checkbox" name="extremeBradycardiaAlarm" id="extremeBradycardiaAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.extremeBradycardiaAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.BRADY}}</span>
                        <input type="checkbox" name="highHeartRateAlarm" id="highHeartRateAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.highHeartRateAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.HIGH_HR}}</span>
                    </div>
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="lowHeartRateAlarm" id="lowHeartRateAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.lowHeartRateAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.LOW_HR}}</span>
                        <input type="checkbox" name="missedBeatAlarm" id="missedBeatAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.missedBeatAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.MISSED}}</span>
                        <input type="checkbox" name="pauseAlarm" id="pauseAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.pauseAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.PAUSE}}</span>
                        <input type="checkbox" name="svtAlarm" id="svtAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.svtAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.SVT}}</span>
                    </div>       
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="extremeTachycardiaAlarm" id="extremeTachycardiaAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.extremeTachycardiaAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.TACHY}}</span>
                        <input type="checkbox" name="vtachAlarm" id="vtachAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.vtachAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.VT}}</span>
                        <input type="checkbox" name="ventBigeminyAlarm" id="ventBigeminyAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.ventBigeminyAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_BIGEMINY}}</span>
                        <input type="checkbox" name="pvcsMinHighAlarm" id="pvcsMinHighAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.pvcsMinHighAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_MIN_HIGH}}</span>
                    </div>        
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="nonSustainVtAlarm" id="nonSustainVtAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.nonSustainVtAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_NON_SUSTAIN}}</span>
                        <input type="checkbox" name="pairPvcsAlarm" id="pairPvcsAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.pairPvcsAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_PAIR}}</span>
                        <input type="checkbox" name="ventRhythmAlarm" id="ventRhythmAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.ventRhythmAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_RHYTHM}}</span>
                        <input type="checkbox" name="runPvcsHighAlarm" id="runPvcsHighAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.runPvcsHighAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_RUN_HIGH}}</span>
                    </div>
                    <div class="layer_popup_body" style="padding-top: 0px; padding-bottom: 10px;">
                        <input type="checkbox" name="ventTrigeminyAlarm" id="ventTrigeminyAlarm" value="1" style="zoom: 0.5; width: 40px;"{{#customIf arrhythmiaAlarmSetting.ventTrigeminyAlarm "===" 1}} checked{{/customIf}} /> <span style="width: calc(25% - 5px); padding-left: 5px; padding-top: 3px; font-size: 12px">{{getArrhythmiaName ARRHYTHMIA.STRING ARRHYTHMIA.CODE.V_TRIGEMINY}}</span>
                    </div>
                    
                    <div class="layer_popup_footer fl-r">
                        <button type="button" class="btn_cancel" onclick="modal.globalClose('{{id}}');">취소</button>
                        <button type="button" class="btn_check">확인</button>
                    </div>                      
                    </form>
                    
                </div>
`;