export const index = `
    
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


                                    <div class="tabular_table">
                                        <form id="searchForm"></form>
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 354px; font-size: 12px;"></div>

                                        <div class="table_page">
                                            <ul id="pagination" style="display: table; margin-left: auto; margin-right: auto;"></ul>
                                        </div>
                                    </div>

`;
export const indexForDashboardClone_ = `
<style>
.monitoring_patient .event .table_body {
    height: 255px;
    overflow-y: auto;
}

.monitoring_patient .tabular_table .table_page ul, .patient_focus .tabular_table .table_page ul{
    margin-top: 26px;
    text-align: center;
}
</style>
                                    <div class="tabular_table" style="width: 100%;">
                                        <form id="searchForm"></form>
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 280px; font-size: 12px;"></div>

                                        <div class="table_page">
                                            <ul id="pagination"></ul>
                                        </div>
                                    </div>

`;
export const indexForDashboardClone = `
<style>
.monitoring_patient .event .table_body {
    height: 255px;
    overflow-y: auto;
}

.monitoring_patient .tabular_table .table_page ul, .patient_focus .tabular_table .table_page ul{
    margin-top: 26px;
    text-align: center;
}
</style>
                                    <div class="tabular_table event" style="width: 100%;">
                                        <div class="table_title">
                                            <p class="date_time">date/time</p>
                                            <p class="hr">HR (bpm)</p>
                                            <p class="temp">Temp (°C)</p>
                                            <p class="ews">RESP</p>
                                            <p class="spo">SpO2 (%)</p>
                                            <p class="error">Error</p>
                                        </div>

                                        <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="color: #ccc; margin: 0px; height: 280px; font-size: 12px;"></div>

                                        <div class="table_page">
                                            <ul id="pagination"></ul>
                                        </div>
                                    </div>

`;

export const indexForDashboard = `


                        <div class="monitoring_tabular_table">
                            <div class="table_title">
                                <p class="date_time">date/time</p>
                                <p class="hr">HR (bpm)</p>
                                <p class="temp">Temp (°C)</p>
                                <p class="ews">RESP</p>
                                <p class="spo">SpO2 (%)</p>
                                <p class="error">Error</p>
                            </div>
                            
                            <div class="table_body data_body" data-info='{{dataInfo}}' data-content-name="{{dataContentName}}" style="height: 320px;"></div>
                            
                            <div class="table_page">
                                <ul id="pagination" style="display: table; margin-left: auto; margin-right: auto;"></ul>
                            </div>
                        </div>

`;


export const dataTable = `
<style>
.monitoring_patient .table_content .date_time {
    width: 195px;
    display: flex;
}
.monitoring_patient .table_content .hr {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .table_content .temp {
    /* width: fit-content; */
    /* height: fit-content; */
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
    padding: 0;
}
.monitoring_patient .tabular_table .table_content .ews {
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .tabular_table .table_content .spo {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .tabular_table .table_content .error {
    width: 600px;
    margin-left: 0px;
    margin-right: 0px;
}
</style>
                        {{#each bioSignalsTrendDataList}}
                        <div class="table_content" data-unique-id="{{bioSignalsTrendDataId}}" data-measurement-code="{{measurementCode}}" style="display: flex">
                            <div class="date_time">
                                <p>
                                    <span>{{dateTime}}</span>
                                </p>
                            </div>

                            <div class="hr"><p>{{hr}}</p></div>

                            <div class="temp">
                                <p>
                                    <span>{{temp}}</span>
                                </p>
                            </div>

                            <div class="ews"><p>{{resp}}</p></div>
                            <div class="spo"><p>{{spo2}}</p></div>
                            <div class="error"><p>{{error}}</p></div>
                        </div>
                        {{/each}}                                       
`;
export const dataTableForDashboardClone_ = `
<style>
.monitoring_patient .tabular_table .table_content{
    height: 24px;
    padding: 2px 16px 2px 16px;
    border-bottom: 1px solid #888;
    display: flex;
}

.monitoring_patient .table_content .date_time {
    width: 195px;
    display: flex;
}
.monitoring_patient .table_content .hr {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .table_content .temp {
    /* width: fit-content; */
    /* height: fit-content; */
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
    padding: 0;
}
.monitoring_patient .tabular_table .table_content .ews {
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .tabular_table .table_content .spo {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .tabular_table .table_content .error {
    width: 600px;
    margin-left: 0px;
    margin-right: 0px;
}
</style>
                        {{#each bioSignalsTrendDataList}}
                        <div class="table_content" data-unique-id="{{bioSignalsTrendDataId}}" data-measurement-code="{{measurementCode}}" style="display: flex">
                            <div class="date_time">
                                <p>
                                    <span>{{dateTime}}</span>
                                </p>
                            </div>

                            <div class="hr"><p>{{hr}}</p></div>

                            <div class="temp">
                                <p>
                                    <span>{{temp}}</span>
                                </p>
                            </div>

                            <div class="ews"><p>{{resp}}</p></div>
                            <div class="spo"><p>{{spo2}}</p></div>
                            <div class="error"><p>{{error}}</p></div>
                        </div>
                        {{/each}}                                       
`;
export const dataTableForDashboardClone = `
<style>
.monitoring_patient .event .table_body .table_wrap, .patient_focus .event .table_body .table_wrap {
    height: 28px;
    padding: 7px 16px 7px 16px;
    border-bottom: 1px solid #888;
    display: flex;
    cursor: pointer;
}

.monitoring_patient .event .table_body .table_wrap .date_time, .patient_focus .event .table_body .table_wrap .date_time {
    width: 195px;
    display: flex;
}
.monitoring_patient .event .table_body .table_wrap .hr, .patient_focus .event .table_body .table_wrap .hr {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .event .table_body .table_wrap .temp, .patient_focus .event .table_body .table_wrap .temp {
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .event .table_body .table_wrap .ews, .patient_focus .event .table_body .table_wrap .ews {
    width: 95px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .event .table_body .table_wrap .spo, .patient_focus .event .table_body .table_wrap .spo {
    width: 105px;
    margin-left: 0px;
    margin-right: 0px;
}
.monitoring_patient .event .table_body .table_wrap .error, .patient_focus .event .table_body .table_wrap .error {
    width: 600px;
    margin-left: 0px;
    margin-right: 0px;
}
</style>
                        {{#each bioSignalsTrendDataList}}
                        <div class="table_wrap" data-unique-id="{{bioSignalsTrendDataId}}" data-measurement-code="{{measurementCode}}" style="display: flex">
                            <div class="date_time">
                                <p>
                                    <span>{{dateTime}}</span>
                                </p>
                            </div>

                            <div class="hr"><p style="color: #ffffff">{{hr}}</p></div>

                            <div class="ews">
                                <p>
                                    <span>{{temp}}</span>
                                </p>
                            </div>

                            <div class="ews"><p>{{resp}}</p></div>
                            <div class="spo"><p>{{spo2}}</p></div>
                            <div class="error"><p>{{error}}</p></div>
                        </div>
                        {{/each}}                                       
`;


export const dataTableForDashboard = `
<style>
.pop.monitor .monitoring_tabular_table .table_body .date_time {
    margin-right: 0px;
    width: 260px;
    display: flex;
}
.pop.monitor .table_content .hr {
    width: 100px;
    margin-right: 0px;
}
.pop.monitor .table_content .temp {
    width: 100px;
    margin-right: 0px;
}
.pop.monitor .table_content .ews {
    width: 100px;
    margin-right: 0px;
}
.pop.monitor .table_content .spo {
    width: 100px;
    margin-right: 0px;
}
.pop.monitor .table_content .error {
    width: 20px;
    margin-right: 0px;
}
</style>
                        {{#each bioSignalsTrendDataList}}
                        <div class="table_content" data-unique-id="{{bioSignalsTrendDataId}}" data-measurement-code="{{measurementCode}}" style="display: flex">
                            <div class="date_time">
                                <p>
                                    <span>{{dateTime}}</span>
                                </p>
                            </div>

                            <div class="hr"><p>{{hr}}</p></div>

                            <div class="temp">
                                <p>
                                    <span>{{temp}}</span>
                                </p>
                            </div>

                            <div class="ews"><p>{{resp}}</p></div>
                            <div class="spo"><p>{{spo2}}</p></div>
                            <div class="error"><p>{{error}}</p></div>
                        </div>
                        {{/each}}                                       
`;