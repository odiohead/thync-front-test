



// 모달 디자인
export const modalForPrintChart10 = `
<style>
.custom-modal-frame {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;    
    display: flex; 
    justify-content: center; 
    align-items: center; 
    height: 100vh;
    z-index: 10;    
}

#{{id}} {
    /*position: absolute;*/
    /*top: 50%;*/
    /*left: 50%;*/
    /*transform: translate(-50%, -50%);*/
    background: var(--white);
    border: 1px solid #BBBBBB;
    /*box-shadow: 6px 6px 6px rgba(0, 0, 0, 0.25);*/
    /*border-radius: 8px;*/
    width: 1090px;
    height: auto;
    padding: 20px;
    
    
    
}
#{{id}} .custom-layer-modal-header {
    position: relative;
    width: 100%;
    height: 47px;
    padding: 10px 0;
    color: var(--select);
    display: flex;
    border-bottom: 1px solid #004488;
    justify-content: space-between;
}

#{{id}} .custom-layer-modal-header .btn-save:disabled {
    background: var(--disabled);
    color: var(--default);
}
#{{id}} .custom-layer-modal-header .btn-save {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 72px;
    height: 32px;
    margin-left: 24px;
    background: var(--primary);
    border-radius: 4px;
    color: var(--white);
    line-height: 1;
    padding: 0 4px;
}

#{{id}} header .h4{
    font-size: 22px;
    font-weight: 500;
    line-height: 1;
}
#{{id}} div .current-time{
    font-weight: 500;
    line-height: 28px;
    margin-left: 32px;
}

#{{id}} .custom-layer-modal-section {
    position: relative;
    width: auto;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
}
#{{id}} .custom-layer-modal-section .chart-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}
#{{id}} .custom-layer-modal-section .chart-container .cont {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}
#{{id}} .custom-layer-modal-section .chart-container .cont .strip-header {
    width: 1050px;
}
#{{id}} .custom-layer-modal-section .chart-container .cont .strip-header .strip-bg {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: 1;
    height: 100%;
    padding: 4px 24px 4px 4px;
    color: var(--white);
    font-weight: var(--font-weight-medium);
}
#{{id}} .custom-layer-modal-section .chart-container .cont .strip-body {
    width: 100%;
    height: 168px;
    margin-top: 8px;
    border-radius: 4px;
    border: 1px solid #abc;
}
#{{id}} .custom-layer-modal-section .confirm-btn {
    margin-top: 20px;
    padding: 5px;
    width: auto;
    height: auto;
    background: #FFFFFF;
    border: 1px solid var(--select);
    border-radius: 4px;
    color: var(--select);
    font-weight: 500;
    -webkit-appearance: button;
    cursor: pointer;
}


</style>
<section class="custom-layer-modal" id="{{id}}">
    <header class="custom-layer-modal-header">
        <div style="display: flex">
            <h4 class="h4">파형인쇄</h4>
            <p class="current-time">{{nowDate}}</p> 
        </div>
        <div style="display: flex">
            <div id="modal-download-type-select-box" class="select-box sort-type-select default-background ml-16" style="width:160px;">
                <input type="hidden" class="check" name="" id="report-save-type" value="NONE">
                <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</button>
                <ul class="option-list default-background font-size-14 default-select-color">
                    <li class="option-item default-background default-select-color" data-type="NONE" data-mode="download">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</li>
                    {{#if sftpSetting}}
                    <li class="option-item default-background default-select-color" data-type="EMR" data-mode="download">EMR</li>
                    {{/if}}
                    
                    <li class="option-item default-background default-select-color" data-type="PDF" data-mode="download">PDF</li>
                    <li class="option-item default-background default-select-color" data-type="JPG" data-mode="download">JPG</li>
                    <li class="option-item default-background default-select-color" data-type="JPG_PER_PAGE" data-mode="download">JPG_PER_PAGE</li>
                    <li class="option-item default-background default-select-color" data-type="PRINT" data-mode="download">PRINT</li>
                    <li class="option-item default-background default-select-color" data-type="XML" data-mode="download">XML</li>
                </ul>
            </div>
            <button class="btn btn-save ml-8 font-size-14" type="button" style="cursor: default" disabled>{{LANGUAGE.MONITORING_REPORT.BUTTON.SAVE}}</button>
        </div>  
    </header>
    <article class="custom-layer-modal-section">
        <div class="chart-container"></div>
        <button class="confirm-btn">확인</button>
    </article>
</section>
`;

export const rhythmForChartUnitTitle = `
                        <div class="strip-header" style="margin-top: 15px;">
                            <div class="strip-bg header-info-background">
                                <div class="left">
                                    <span style="width: 32px; height: 32px; color: var(--white); font-weight: bold; font-size: 15px; margin-right: 25px;">{{measurement.sickRoom}} bed {{measurement.sickBed}}/ {{measurement.name}}({{genderParsing measurement.gender false}},{{ageParsing measurement.birthday measurement.age}})/ MRN {{measurement.patientCode}}{{#if event}}/ {{event.parsingForAlarmName}} {{event.eventDateTime}}{{/if}}</span>
                                </div>
                                <p>DURATION : {{parsingDuration}}</p>
                            </div>
                        </div>
`;

export const rhythmForChartUnit = `
                    <div class="cont">
                        {{{title}}}
                        {{{chart}}}
                    </div>
`;
export const rhythmForChartUnitOne = `
                        <div class="strip-body" id="{{rhythmStripChart}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;
export const rhythmForChartUnitTwo = `
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Onset</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart1}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Termination</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart2}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;
export const rhythmForChartUnitThree = `
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Onset</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart1}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Ongoing</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart2}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
                        <div style="width: 100%; clear: both;">
                            <div style="text-align: left; width: 100%; margin-top: 10px;">
                                <span style="font-size: 15px; font-weight: bold">Termination</span>
                            </div>
                        </div>
                        <div class="strip-body" id="{{rhythmStripChart3}}" data-stroke="#2D2D2D" data-stroke-width="1" data-opacity="1" data-stroke-background-line="#DD1111" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#2D2D2D" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-background-image-use="false" data-font-size="9" data-font-weight="500" data-font-family="sans-serif" data-font-color="#2D2D2D"></div>
`;