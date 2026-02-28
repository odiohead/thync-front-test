
export const index = `
    <style>
        .tooltip_text {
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
        
        .chartScrollParent::-webkit-scrollbar{
            height: 10px;
        }
        
        .chartScrollParent::-webkit-scrollbar-thumb{
            width: 17%;
            border-radius: 10px;
            background: #ccc;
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

                                    <div class="tabular_table graphical">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body">
                                            <div class="table_content">
                                                <div class="date_time">
                                                    <p>
                                                        <span id="trendDateForDate">-</span>
                                                    </p>
                                                </div>

                                                <div class="hr"><p id="trendDateForHr">-</p></div>

                                                <div class="temp">
                                                    <p>
                                                        <span id="trendDateForTemp">-</span>
                                                    </p>
                                                </div>

                                                <div class="ews"><p id="trendDateForResp">-</p></div>
                                                <div class="spo"><p id="trendDateForSpo2">-</p></div>
                                                <div class="error"><p id="trendDateForError">-</p></div>
                                            </div>
                                        </div>

                                        <!-- graph_wrap -->
                                        {{#customIf graphType "===" "multi"}}
                                        <div class="graph_wrap">
                                            <div style="width: 100%; height: 380px;" id="trendChart"></div>
                                        </div>
                                        {{else}}
                                        <div class="graph_wrap">
                                            <div style="width: 100%; height: 50px;" id="eventtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="hrtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="resptrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="temptrendChart"></div>
                                        </div>
                                        {{/customIf}}

                                    </div>

`;
export const indexForDashboardClone = `
    <style>
        .tooltip_text {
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
        
        .chartScrollParent::-webkit-scrollbar{
            height: 10px;
        }
        
        .chartScrollParent::-webkit-scrollbar-thumb{
            width: 17%;
            border-radius: 10px;
            background: #ccc;
        }
    </style>    


                                    <div class="tabular_table graphical">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body">
                                            <div class="table_content">
                                                <div class="date_time">
                                                    <p>
                                                        <span id="trendDateForDate">-</span>
                                                    </p>
                                                </div>

                                                <div class="hr"><p id="trendDateForHr">-</p></div>

                                                <div class="temp">
                                                    <p>
                                                        <span id="trendDateForTemp">-</span>
                                                    </p>
                                                </div>

                                                <div class="ews"><p id="trendDateForResp">-</p></div>
                                                <div class="spo"><p id="trendDateForSpo2">-</p></div>
                                                <div class="error"><p id="trendDateForError">-</p></div>
                                            </div>
                                        </div>

                                        <!-- graph_wrap -->
                                        {{#customIf graphType "===" "multi"}}
                                        <div class="graph_wrap" style=" width: 1600px;">
                                            <div style="width: 100%; height: 300px;" id="trendChart"></div>
                                        </div>
                                        {{else}}
                                        <div class="graph_wrap" style=" width: 1600px;">
                                            <div style="width: 100%; height: 50px;" id="eventtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="hrtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="resptrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="temptrendChart"></div>
                                        </div>
                                        {{/customIf}}

                                    </div>

`;
export const indexForDashboardCloneKhospital = `
    <style>
        .tooltip_text {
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
        
        .chartScrollParent::-webkit-scrollbar{
            height: 10px;
        }
        
        .chartScrollParent::-webkit-scrollbar-thumb{
            width: 17%;
            border-radius: 10px;
            background: #ccc;
        }
    </style>    


                                    <div class="tabular_table graphical">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body">
                                            <div class="table_content">
                                                <div class="date_time">
                                                    <p>
                                                        <span id="trendDateForDate">-</span>
                                                    </p>
                                                </div>

                                                <div class="hr"><p id="trendDateForHr">-</p></div>

                                                <div class="temp">
                                                    <p>
                                                        <span id="trendDateForTemp">-</span>
                                                    </p>
                                                </div>

                                                <div class="ews"><p id="trendDateForResp">-</p></div>
                                                <div class="spo"><p id="trendDateForSpo2">-</p></div>
                                                <div class="error"><p id="trendDateForError">-</p></div>
                                            </div>
                                        </div>

                                        <!-- graph_wrap -->
                                        {{#customIf graphType "===" "multi"}}
                                        <div class="graph_wrap" style=" width: 100%;">
                                            <div style="width: 100%; height: 300px;" id="trendChart"></div>
                                        </div>
                                        {{else}}
                                        <div class="graph_wrap" style=" width: 100%;">
                                            <div style="width: 100%; height: 50px;" id="eventtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="hrtrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="resptrendChart"></div>
                                            <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="temptrendChart"></div>
                                        </div>
                                        {{/customIf}}

                                    </div>

`;

export const indexForDashboard = `
<style>
        .tooltip_text {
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
        
        .chartScrollParent::-webkit-scrollbar{
            height: 10px;
        }
        
        .chartScrollParent::-webkit-scrollbar-thumb{
            width: 17%;
            border-radius: 10px;
            background: #ccc;
        }
    </style>   
    
<!--                        <div class="ecg">-->
<!--                            <div class="ecg_graph">-->
<!--                                <p>ECG</p>-->

<!--                                <div>-->
<!--                                    <img src="/assets/images/theme/console/img/graph/ECG.png" alt="ecg">-->
<!--                                </div>-->
<!--                            </div>-->

<!--                            <div class="bell">-->
<!--                                <div class="bell_name">-->
<!--                                    <p>HR. bpm</p>-->
<!--                                </div>-->

<!--                                <div class="bell_num">-->
<!--                                    <div>-->
<!--                                        <p>120</p>-->
<!--                                        <p>50</p>-->
<!--                                    </div>-->

<!--                                    <p>108</p>-->
<!--                                </div>-->
<!--                            </div>-->
<!--                        </div>-->

                        <div class="monitoring_tabular_table graphical">
                            <div class="table_title">
                                <p class="date_time">date/time</p>
                                <p class="hr">HR (bpm)</p>
                                <p class="temp">Temp (°C)</p>
                                <p class="ews">RESP</p>
                                <p class="spo">SpO2 (%)</p>
                                <p class="error">Error</p>
                            </div>
                            
                            <div class="table_body" style="height: 32px">
                                <div class="table_content">
                                    <div class="date_time">
                                        <p>
                                            <span id="trendDateForDate">-</span>
                                        </p>
                                    </div>

                                    <div class="hr"><p id="trendDateForHr">-</p></div>

                                    <div class="temp">
                                        <p>
                                            <span id="trendDateForTemp">-</span>
                                        </p>
                                    </div>

                                    <div class="ews"><p id="trendDateForResp">-</p></div>
                                    <div class="spo"><p id="trendDateForSpo2">-</p></div>
                                    <div class="error"><p id="trendDateForError">-</p></div>
                                </div>
                            </div>

                            <!-- graph_wrap -->
                            {{#customIf graphType "===" "multi"}}
                            <div class="graph_wrap">
                                <div style="width: 100%; height: 380px;" id="trendChart"></div>
                            </div>
                            {{else}}
                            <div class="graph_wrap">
                                <div style="width: 100%; height: 50px;" id="eventtrendChart"></div>
                                <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="hrtrendChart"></div>
                                <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="resptrendChart"></div>
                                <div style="width: 100%; height: {{chartSizeInfo.height.total}}px;" id="temptrendChart"></div>
                            </div>
                            {{/customIf}}

                        </div>

`;