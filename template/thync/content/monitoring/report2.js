"use strict";
export const index = `
    <style>
    .preview-page-divider {
        display: block;
        height: 20px;
        width: 100%;
        /*border: 1px solid #cccccc;*/
        /*background: #e5e5e5;*/
        border: 0px solid #cccccc;
        background: white;
    }
    .report-cont .strip-cont .report-title {
        margin: 16px 0 48px 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .strip-cont {
        width: 100%;
        margin-top: 0px;
    }
    .report-monitoring-cont .report-cont {
        position: relative;
        width: 1170px;
        height: auto;
        background: var(--white);
        padding: 0 60px;
    }
    .report-cont .report-header {
        width: 1050px;
    }
    .report-cont .report-header .top {
        height: 50px;
    }
    .report-cont .strip-cont .report-title {
        margin: 0px;
        padding: 15px 0 0 24px;
        font-size: 48px;
        color: var(--text-typed);
    }
    .previewRhythmCOMMENT {
        height: 1550px;
    }
    .previewReportRhythmCOMMENT {
        height: 125px;
    }
    .previewReportRhythmCOMMENT2 {
        height: 1310px;
    }
    .report-footer {
        width: 1050px;
        height: 50px;
    }
    .report-footer {
        position: relative;
        left: 0px;
        margin-top: 0px; 
    }
    .strip-cont .cont .strip-body {
        height: 168px;
    }
    
    .report-cont .report-summary .hookup-info-cont .cont-wrap {
        height: 128px;
    }
    .strip-cont .cont + .cont {
        margin-top: 0px;
    }
    .report-cont .report-summary .hookup-info-cont {
        width: 692px;
    }
    .report-cont .report-summary .patient-info-cont {
        width: 334px;
    }
    .report-cont .report-summary .hookup-info-cont .cont {
        width: 334px;
    }
    
    .table-cont .each-wave-cont .wave-cont {
        width: 890px;
    }    
    .report-monitoring-cont .table-background-position {
        margin-bottom: 145px;
    }
    .report-cont .report-summary {
        width: 1050px;
    }
    .report-monitoring-cont .table-background-position {
        width: 1050px;
    }
    .strip-cont .cont .strip-header {
        width: 1050px;
    }
    
    .report-image {
        background-repeat: no-repeat;
        background-size: auto;
        background-position: center;
        width: 1050px;
        height: 1557px;
    }
    .report-image.src-01 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_01.jpg'); 
    }
    .report-image.src-02 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_02.jpg'); 
    }
    .report-image.src-03 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_03.jpg'); 
    }
    .report-image.src-04 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_04.jpg'); 
    }
    .report-image.src-05 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_05.jpg'); 
    }
    .report-image.src-06 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_06.jpg'); 
    }
    .report-image.src-07 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_07.jpg'); 
    }
    .report-image.src-08 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_08.jpg'); 
    }
    .report-image.src-09 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_09.jpg'); 
    }
    .report-image.src-10 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_10.jpg'); 
    }
    .report-image.src-11 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_11.jpg'); 
    }
    .report-image.src-12 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_12.jpg'); 
    }
    .report-image.src-13 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_13.jpg'); 
    }
    .report-image.src-14 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_14.jpg'); 
    }
    .report-image.src-15 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_15.jpg'); 
    }
    .report-image.src-16 {
        background-image: url('/assets/images/theme/{{THEME}}/test-report/report-240722hs002410142-20_16.jpg'); 
    }
    </style>
    <section class="report-monitoring-cont">
        <div class="report-toolBar">
            <div class="select-report-cont">
                <label class="checkbox-box" for="chk-alarm-all">
                    <input type="checkbox" id="chk-alarm-all">
                    <i></i>
                    <span class="ml-12 font-size-12">{{LANGUAGE.BASE.WORD.SELECT_ALL}}</span>
                </label>
                <div class="select-report-handling-cont display-flex">
                    <p class="txt">{{LANGUAGE.MONITORING_REPORT.WORD.ALL_SELECTED_STRIP}}</p>
                    <button type="button" class="btn-remove-report" style="cursor: default">{{LANGUAGE.MONITORING_REPORT.WORD.DELETE_FROM_REPORT}}</button>
                </div>
            </div>
            <div class="sort-type-cont display-flex">
                <p class="txt font-size-12">{{LANGUAGE.MONITORING_REPORT.WORD.PRINT_REPORT}}</p>
                <div id="download-type-select-box" class="select-box sort-type-select default-background ml-16" style="width:160px;">
                    <input type="hidden" class="check" name="" id="report-save-type" value="NONE">
                    <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</button>
                    <ul class="option-list default-background font-size-14 default-select-color">
                        <li class="option-item default-background default-select-color" data-type="NONE" data-mode="download">{{LANGUAGE.MONITORING_REPORT.WORD.FORMAT}}</li>
                        <li class="option-item default-background default-select-color" data-type="PDF" data-mode="download">PDF</li>
                        <li class="option-item default-background default-select-color" data-type="JPG" data-mode="download">JPG</li>
                        <li class="option-item default-background default-select-color" data-type="JPG_PER_PAGE" data-mode="download">JPG_PER_PAGE</li>
                        <li class="option-item default-background default-select-color" data-type="PRINT" data-mode="download">PRINT</li>
                        <li class="option-item default-background default-select-color" data-type="XML" data-mode="download">XML</li>
                    </ul>
                </div>  
                <button class="btn btn-save ml-8 font-size-14" type="button" style="cursor: default" disabled>{{LANGUAGE.MONITORING_REPORT.BUTTON.SAVE}}</button>
            </div>
            <div class="display-flex" style="align-items: center; justify-content: center; margin-left: -170px;">
                <p class="txt font-size-12">{{LANGUAGE.BASE.WORD.SEARCH_PAST_RECORDINGS}}</p>
                <div id="measurement-history-select-box" class="select-box default-background" style="width: 260px;">
                    <button type="button" class="label font-size-14 default-select-color font-weight-500" data-code="{{choiceMeasurement.measurementCode}}">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{choiceMeasurement.parsingEndDateTime}}</button>
                    <ul class="option-list default-background font-size-14 default-select-color" style="top: -3px; width: 160px; display: none;">
                        {{#each historyMeasurements}}
                        <li class="option-item default-background default-select-color" data-code="{{this.measurementCode}}" data-mode="measurement-history">{{LANGUAGE.BASE.WORD.RECORDING_DATE}} : {{this.parsingEndDateTime}}</li>
                        {{/each}}
                    </ul> 
                </div>
<!--                <h4 class="alarm-control-title font-size-12">알람 선택</h4>-->
<!--                <div class="slider-cont">-->
<!--                    <label class="slider-box" for="chk-alarm-red-all">-->
<!--                        <input type="checkbox" id="chk-alarm-red-all" checked>-->
<!--                        <span class="slider"></span>-->
<!--                    </label>-->
<!--                </div>-->
            </div>
        </div>
        <div class="report-container">
            <div class="report-cont" id="reportParentDiv">
                <div id="reportPreviewContents">
                    <div class="report-image-container">
                        <div class="report-image src-01" style="height: 1560px;"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-02"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-03"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-04"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-05"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-06"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-07"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-08"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-09"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-10"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-11"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-12"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-13"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-14"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-15"></div>
                    </div>
                    <div class="report-image-container">
                        <div class="report-image src-16"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    
    
        
`;