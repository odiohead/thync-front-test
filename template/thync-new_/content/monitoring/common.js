"use strict";
export const dataTableForHeader = `
        <style>
            /* 심전도 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mc{
                background: url("/assets/images/theme/thync/mc-offline-unknown.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.online-mc{
                background: url("/assets/images/theme/thync/mc-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mc{
                background: url("/assets/images/theme/thync/mc-online-low.svg") no-repeat;
            }
            /* 산소포화도 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mp{
                background: url("/assets/images/theme/thync/mp-offline-unknown.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.online-mp{
                background: url("/assets/images/theme/thync/mp-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mp{
                background: url("/assets/images/theme/thync/mp-online-low.svg") no-repeat;
            }
            /* 체온 패치 이미지 */
            .patient-device-info .patient-device-status .img.offline-mt{
                background: url("/assets/images/theme/thync/mt-offline-unknown.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.online-mt{
                background: url("/assets/images/theme/thync/mt-online-full.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img.low-battery-mt{
                background: url("/assets/images/theme/thync/mt-online-low.svg") no-repeat;
            }
            .patient-device-info .patient-device-status .img{
                width: 40px;
                height: 24px;
                margin-left: 8px;
            }
            .patient-device-info .patient-device-status .img:first-child{
                margin-left:0px;
            }
        </style>
        <div class="display-flex patient-information font-size-12" style="height: 100%">
            <div class="div display-flex patient-room">
                <p style="width: 38px; white-space: nowrap; overflow: hidden"><span class="fw-700 font-size-16">{{measurement.sickRoom}}</span></p>
                <p>Bed <span class="fw-700 font-size-16">{{measurement.sickBed}}</span></p>
            </div>
            <div class="div display-flex patient-info">
                <p><span class="fw-700 font-size-16">{{maskingName measurement.name 'O'}}</span></p>
                <p>(<span>{{genderParsing measurement.gender false}}</span>,<span>{{ageParsing measurement.birthday measurement.age}}</span>)</p>
            </div>
            <div class="div patient-mrn" style="width: 130px;">
                <p class="display-flex">MRN <span class="font-size-14">{{measurement.patientCode}}</span></p>
            </div>
            <div class="div display-flex btn-cont font-size-16 fw-500">
                <button class="btn" type="button">Pacer</button>
                <button class="btn ml-8" type="button">DNR</button>
            </div>
        </div>
        <div class="display-flex thync-measurement-info" data-unique-id="{{measurement.measurementCode}}">
            <div class="display-flex patient-device-status" style="border-bottom: 0px solid #000000; border-bottom: 0px solid #000000; width: 160px; gap: 0px;">
                <p class="mc200m img {{measurement.deviceClass.ECG}}">             
                <p class="mp100 img {{measurement.deviceClass.SPO2}}">                
                <p class="mt100 img {{measurement.deviceClass.TEMP}}">  
            </div>  
            <div class="display-flex current-vital-info ml-8 font-size-14">
                <p class="hr-status">
                    HR : <span id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
                </p>
                <p class="resp-status">
                    Resp : <span id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
                </p>
                <p class="sp02-status">
                    SpO2 : <span id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
                </p>
                <p class="temp-status">
                    Temp : <span id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
                </p>
                <p class="nbp-status" style="width:118px;">
                    NBP : <span><b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/<b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b> (<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                </p>
                <p class="pvc-status">
                    PVC : <span id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
                </p>
            </div>
        </div>
`;
