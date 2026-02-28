
export const index = `
    <style>
    body {
        overflow: hidden;
    }
    .alarm-monitoring-layout {
        width: 100%;
        height: 100%;
        position: relative;
    }
    .alarm-monitoring-layout full-screen .square {
        font-size: 30px;
        font-weight: 500;
        line-height: 0.9;
        cursor: pointer;
    }
    .alarm-monitoring-layout .main .container {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
    }
    .alarm-monitoring-layout .main .container.alarm-exist .alarm-data {
        display: flex;
    }
    .alarm-monitoring-layout .main .container.alarm-none .alarm-data {
        display: none;
    }    
    .alarm-monitoring-layout .main .container.alarm-exist .alarm-no-data {
        display: none;
    }
    .alarm-monitoring-layout .main .container .alarm-no-data {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 515px;
        background-color: #000000;
    }
    .alarm-no-data .info {
        font-size: 100px;
        font-weight: 300;
        color: #ffffff;
    }  
    .alarm-monitoring-layout .main .container .alarm-data {
        height: 515px;
        width: 100%;
        display: flex;
        cursor: pointer;
    }
    .alarm-data .left {
        height: 100%;
        width: calc(100% - 1500px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background-color: #000000;
    }
    .alarm-data span{
        font-family: Roboto;
    }        
    .alarm-data .left .icon {
        display: block;
        width: 75px;
        height: 100px;
        mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: #ffffff;
        margin-bottom: 4px;
    }
    .alarm-data .left .count {
        color: #ffffff;
        font-size: 160px;
        font-weight: 500;
    }
    
    .alarm-data .right {
        box-sizing: border-box;
        height: 100%;
        width: 1500px;
        display: flex;
        flex-direction: column;
        background-color: #ff0003;
        padding: 20px;
    }
    .alarm-data .right .top {
        background-color: #000000;
        display: flex;
        flex-direction: row;
        width: 100%;
        height: 295px;    
        color: #ffffff;
        font-size: 160px;   
        font-weight: 500; 
        justify-content: center;
        align-items: center;
    }
    .alarm-data .right .top span {
        height: 150px;
        line-height: 1;
    }
    .alarm-data .right .top .room {
        margin-right: 60px;
        max-width: 364px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .alarm-data .right .top .bed {
        max-width: 90px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin: 0 30px 0 30px;
    }
    .alarm-data .right .top .name {
        font-size: 140px;
        font-weight: 400;
        line-height: 1.1;
        max-width: 500px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .alarm-data .right .top .name-bracket {
        font-size: 140px;
        font-weight: 400;
        line-height: 1.1;
    }
    .alarm-data .right .bottom {
        display: flex;
        flex-direction: row;
        width: 100%;
        height: 200px;
        font-size: 100px;
        font-weight: 400;
        line-height: 1.2;
        color: #ffffff;
        justify-content: center;
        align-items: center;
    }
    .alarm-data .right .bottom .name {
        font-family: Inter;
    }
    .alarm-data .right .bottom.red .name::before {
        content: '*** ';
        font-family: Inter;
    }
    .alarm-data .right .bottom.yellow .name::before {
        content: '** ';
        font-family: Inter;
    }
    </style>
    <div id="wrap" class="alarm-monitoring-layout layout-1">
        <main class="main">
            <div class="container alarm-none">
                <div class="alarm-no-data">
                    <span class="info">No Alarm</span>
                </div>
<!--                <div class="alarm-data">-->
<!--                    <div class="left">-->
<!--                        <span class="icon"></span>-->
<!--                        <span class="count">100</span>-->
<!--                    </div>-->
<!--                    <div class="right">-->
<!--                        <div class="top">-->
<!--                            <span class="room">1306</span>-->
<!--                            Bed-->
<!--                            <span class="bed">4</span>-->
<!--                            <span class="name">(김환자)</span>-->
<!--                        </div>-->
<!--                        <div class="bottom red">-->
<!--                            <span class="name">Extreme Bradycardia</span>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </div>-->
            </div> 
        </main>
        <hidden class="alarm-hidden-layer" style="display: none"></hidden>
        <full-screen class="full-screen" style="position: absolute; left: 10px; top: 10px;">
            <span class="square">□</span>
        </full-screen>
    </div>
<!--    {{{loading}}}-->
`;
export const dataTable = `
                <div id="emergency-div{{measurement.measurementCode}}" class="alarm-data" data-measurement-code="{{measurement.measurementCode}}">
                    <div class="left">
                        <span class="icon"></span>
                        <span class="count mt-24">-</span>
                    </div>
                    <div class="right">
                        <div class="top">
                            <span class="room">{{measurement.sickRoom}}</span>
                            <span>Bed</span>
                            <span class="bed">{{measurement.sickBed}}</span>
                            <span class="name-bracket">(</span><span class="name">{{measurement.name}}</span><span class="name-bracket">)</span>
                        </div>
                        <div class="bottom red">
                            <span class="name">{{measurement.emergency.arrhythmiaType}}</span>
                        </div>
                    </div>
                </div>
`;
export const dataTableForHidden =`
    {{#each datas}}   
        {{#each sickBedList}}    
            {{#if measurement}}
            <div id="div{{measurement.measurementCode}}">
                <div class="thync-measurement-info" data-status="{{measurement.measurementStatus}}" {{runSubscribe measurement.measurementCode 'simple'}}>
                    <div data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}">
                        <div class="emergency-text">
                            <span class="alarm-text"></span>
                        </div>      
                    </div>
                </div>
            </div>
            {{/if}}
        {{/each}}
    {{/each}}
`;
export const dataTableForHiddenOne =`
            <div id="div{{measurement.measurementCode}}">
                <div class="thync-measurement-info" data-status="{{measurement.measurementStatus}}" {{runSubscribe measurement.measurementCode 'simple'}}>
                    <div data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" data-responding-status="{{measurement.respondingStatus}}">
                        <div class="emergency-text">
                            <span class="alarm-text"></span>
                        </div>      
                    </div>
                </div>
            </div>
`;