
export const index = `
<style>

.ui-widget-header {
border: 0px solid #dddddd;
background: #fff;
}

.ui-datepicker-calendar>thead>tr>th {
font-size: 14px !important;
}

.ui-datepicker .ui-datepicker-header {
position: relative;
padding: 10px 0;
}

.ui-state-default, .ui-widget-content .ui-state-default, .ui-widget-header .ui-state-default, .ui-button, html .ui-button.ui-state-disabled:hover, html .ui-button.ui-state-disabled:active {
border: 0px solid #c5c5c5;
background-color: transparent;
font-weight: normal;
color: #454545;
text-align: center;
}

.ui-datepicker .ui-datepicker-title {
margin: 0 0em;
line-height: 16px;
text-align: center;
font-size: 14px;
padding: 0px;
font-weight: bold;
}

.ui-datepicker {
display: none;
background-color: #fff;
border-radius: 4px;
margin-top: 10px;
margin-left: 0px;
margin-right: 0px;
padding: 20px;
padding-bottom: 10px;
width: 300px;
box-shadow: 10px 10px 40px rgba(0,0,0,0.1);
}
    
.ui-widget.ui-widget-content {
    border: 1px solid #eee;
}

#datepicker:focus>.ui-datepicker {
display: block;
}

.ui-datepicker-prev,
.ui-datepicker-next {
cursor: pointer;
}

.ui-datepicker-next {
float: right;
}

.ui-state-disabled {
cursor: auto;
color: hsla(0, 0%, 80%, 1);
}

.ui-datepicker-title {
text-align: center;
padding: 10px;
font-weight: 100;
font-size: 20px;
}

.ui-datepicker-calendar {
width: 100%;
}

.ui-datepicker-calendar>thead>tr>th {
padding: 5px;
font-size: 20px;
font-weight: 400;
}


.ui-datepicker-calendar>tbody>tr>td>a {
color: #000;
font-size: 12px !important;
font-weight: bold !important;
text-decoration: none;
    
}


.ui-datepicker-calendar>tbody>tr>.ui-state-disabled:hover {
cursor: auto;
background-color: #fff;
}
    
.ui-datepicker-calendar>tbody>tr>td {
    border-radius: 100%;
    width: 44px;
    height: 30px;
    cursor: pointer;
    padding: 5px;
    font-weight: 100;
    text-align: center;
    font-size: 12px;
}
    
.ui-datepicker-calendar>tbody>tr>td:hover {
    background-color: transparent;
    opacity: 0.6;
}

.ui-state-hover,
.ui-widget-content .ui-state-hover,
.ui-widget-header .ui-state-hover,
.ui-state-focus,
.ui-widget-content .ui-state-focus,
.ui-widget-header .ui-state-focus,
.ui-button:hover,
.ui-button:focus {
border: 0px solid #cccccc;
background-color: transparent;
font-weight: normal;
color: #2b2b2b;
}

.ui-widget-header .ui-icon {
background-image: url('/js/util/jquery/images/ui-datetimepicker-btns.png');
}
.ui-icon-circle-triangle-e {
background-position: -20px 0px;
background-size: 36px;
}

.ui-icon-circle-triangle-w {
background-position: -0px -0px;
background-size: 36px;
}
    
.ui-datepicker-calendar>tbody>tr>td:first-child a{
color: red !important;
}
    
.ui-datepicker-calendar>tbody>tr>td:last-child a{
color: #0099ff !important;
}
    
.ui-datepicker-calendar>thead>tr>th:first-child {
    color: red !important;
}
    
.ui-datepicker-calendar>thead>tr>th:last-child {
    color: #0099ff !important;
}

.ui-state-highlight, .ui-widget-content .ui-state-highlight, .ui-widget-header .ui-state-highlight {
    border: 0px;
    background: #f1f1f1;
    border-radius: 50%;
    /*padding-top: 10px;*/
    /*padding-bottom: 10px;*/
}

.ui-datepicker select.ui-datepicker-month,
.ui-datepicker select.ui-datepicker-year {
    width: 20%;
    background-color: white;
}

.ui-datepicker .ui-datepicker-prev-hover,
.ui-datepicker .ui-datepicker-next-hover {
    top: 2px;
}

.ui-datepicker .ui-datepicker-prev-hover {
    left: 2px;
}
.ui-datepicker .ui-datepicker-next-hover {
    right: 2px;
}
.ui-timepicker-div { 
    font-size: 12px; 
}
.ui-datepicker .ui-datepicker-buttonpane button {
    float: right;
    margin: 0.5em 0.2em 0.4em;
    cursor: pointer;
    padding: 0px;
    width: auto;
    overflow: visible;
    font-size: 13px;
}


.tooltip-text {
    background-color: #fff;
    font-size: 10pt;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
    color: #c0c0c0;
}
.mouse-line-selected-hr-text {
    background-color: #fff;
    font-size: 10pt;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
    color: #c0c0c0;
}

.trend-chart-container {
    display: flex;
    height: 300px;
    justify-content: space-between;  
    border: 1px solid white;
}
.trend-chart {
    width: 90%;
    border-left: 1px solid white;
    border-right: 1px solid white;
}
    
    
.button-group {
    display: flex;
    justify-content: space-between;
}
.button-group .btn {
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
.button-group .btn:hover:not(:disabled), .button-group .selected {
    font-weight: 700;
    background: #666e76;
}
.button-group .select-new {
    font-size: 9pt;
    font-family: 'Noto Sans KR', sans-serif;
    padding-left: 10px;
    border: 1px solid #999;
    border-radius: 0px;
    background: #454545;
    color: #fff;
    appearance: auto;
}
.button-group .input {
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
.button-group .input::placeholder {
  color: #ffffff;
}    
</style>    

                                    <div style="display: flex; justify-content: space-between;">
                                        <div style="width: 20%">
                                            <div class="button-group" style="width: 80px;">
                                                <button class="btn buttonForArrhythmia" style="width: 145px; height: 40px;">부정맥</button>
                                            </div>
                                        </div>
                                        <div style="width: 80%">
                                            <div id="trendChartForParent" class="trend-chart-container" style="width: 100%">
                                                <div style="width: 5%; color: white;">
                                                    <div>left</div>
                                                </div>
                                                <div class='trend-chart'>
                                                    <div id="trendChart" style="width: 100%; height: 300px; color: white">챠트 처리중..</div>
                                                </div>
                                                <div style="width: 5%; color: white;">
                                                    <div>right</div>
                                                </div>  
                                            </div>
                                            <div id="trendChartForArrhythmiaForParent" class="trend-chart-container" style="width: 100%; display: none">
                                                <div style="width: 5%; color: white;">
                                                    <div>left</div>
                                                </div>
                                                <div class='trend-chart'>
                                                    <div id="trendChartForArrhythmia" style="width: 100%; height: 300px;">챠트 처리중..</div>
                                                </div>
                                                <div style="width: 5%; color: white;">
                                                    <div>right</div>
                                                </div>  
                                            </div>
                                            <div id="stripFor10ForParent" style="width: 100%; margin-top: 20px; display: flex; flex-direction: column">
                                                <div style="width: 100%;">
                                                    <div class="button-group" style="width: 100%; display: flex; ">
                                                        <div style='width: 100%;'>
                                                            <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="horizontal" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">↔</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForCaliper" data-event-value="vertical" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">↕</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="1" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▲</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForBaseLine" data-event-value="-1" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▼</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="first" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;"><span>◀</span><span style="margin-left: -5px;">◀</span></button>
                                                            <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">◀</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▶</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="last" data-event-mode="10" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;"><span style="margin-right: -5px;">▶</span><span>▶</span></button>
                                                            <select class="select-new selectForControl" data-event-type="time" data-event-mode="10" style="width: 140px; height: 40px; margin: 0px 10px 0px 0px;">
                                                                <option value="40"{{#customIf param.range "===" 40}} selected{{/customIf}}>6.25 mm/s</option>
                                                                <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>12.5 mm/s</option>
                                                                <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}selected>25.0 mm/s</option>
                                                                <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>50.0 mm/s</option>
                                                            </select>
                                                            
                                                            <select class="select-new selectForControl" data-event-type="scale" data-event-mode="10" style="width: 140px; height: 40px; margin: 0px 10px 0px 0px;">
                                                                <option value="5"{{#customIf param.range "===" 5}} selected{{/customIf}}>5 mm/mv</option>
                                                                <option value="10"{{#customIf param.range "===" 10}} selected{{/customIf}}selected>10 mm/mv</option>
                                                                <option value="20"{{#customIf param.range "===" 20}} selected{{/customIf}}>20 mm/mv</option>
                                                            </select>
                                                            <button class="btn buttonForControl" data-event-type="moveForArrhythmia" data-event-value="prev" data-event-mode="10" style="width: 70px; height: 40px; margin: 0px 10px 0px 0px;">◀ 부정맥</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForArrhythmia" data-event-value="next" data-event-mode="10" style="width: 70px; height: 40px; margin: 0px 10px 0px 0px;"> 부정맥 ▶</button>
                                                        </div>
                                                        
                                                    </div>
                                                </div>
                                                <div style="width: 100%; margin-top: 5px; ">
                                                    <div class="button-group" style="width: 100%; display: flex; ">
                                                        <div style='width: 100%;'>
                                                            <button class="btn buttonForControl" data-event-type="changeForMiddleRange" data-event-value="90" style="width: 70px; height: 40px; margin: 0px 10px 0px 0px;">미들 30초</button>
                                                            <button class="btn buttonForControl" data-event-type="changeForMiddleRange" data-event-value="180" style="width: 70px; height: 40px; margin: 0px 10px 0px 0px;">미들 60초</button>
                                                             <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="middle" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">◀</button>
                                                            <button class="btn buttonForControl" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="middle" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">▶</button>
                                                            <input type="text" class="input" id="dateMove" placeholder="input the datetime" autocomplete="off" style="margin-right: 10px; width: 150px;">
                                                            <button class="btn buttonForJump" style="width: 40px; height: 40px; margin: 0px 10px 0px 0px;">Move</button>
                                                        </div>
                                                        
                                                    </div>
                                                </div>
                                                <div style="clear: both; width: 100%; margin-top: 5px;">
                                                    <div id="stripFor100" style="width: 100%; height: 180px; border: 1px solid white; color: white;">챠트 처리중..</div>
                                                </div>
                                                
                                                <div style="clear: both; width: 100%; margin-top: 5px;">
                                                    <div id="stripForMiddle0" style="width: 100%; height: 62px; display: flex; justify-content: space-between; width: 100%; margin-top: 5px;">챠트 처리중..</div>
                                                </div>  
                                                <div style="clear: both; width: 100%; margin-top: 5px;">
                                                    <div id="stripForMiddle1" style="width: 100%; height: 62px; display: flex; justify-content: space-between; width: 100%; margin-top: 5px;">챠트 처리중..</div>
                                                </div>
                                                <div style="clear: both; width: 100%; margin-top: 5px;">
                                                    <div id="stripForMiddle2" style="width: 100%; height: 62px; display: flex; justify-content: space-between; width: 100%; margin-top: 5px;">챠트 처리중..</div>
                                                </div>   
                                            </div>                                   
                                        </div>
                                    </div>

`;
