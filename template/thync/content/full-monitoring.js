
export const layout = `
    <style>
    body {
        overflow: hidden;
    }
    .layout-30 .header-dashboard-detail,
    .layout-24 .header-dashboard-detail,
    .layout-20 .header-dashboard-detail,
    .layout-18 .header-dashboard-detail,      
    .layout-16 .header-dashboard-detail,
    .layout-12 .header-dashboard-detail,
    .layout-8 .header-dashboard-detail,
    .layout-6 .header-dashboard-detail,
    .layout-4 .header-dashboard-detail,
    .layout-2 .header-dashboard-detail {
        height: 40px;
    }
    .layout-30 .header-dashboard-detail .logo .img, 
    .layout-24 .header-dashboard-detail .logo .img,
    .layout-20 .header-dashboard-detail .logo .img,
    .layout-18 .header-dashboard-detail .logo .img,
    .layout-16 .header-dashboard-detail .logo .img,
    .layout-12 .header-dashboard-detail .logo .img,
    .layout-8 .header-dashboard-detail .logo .img,
    .layout-6 .header-dashboard-detail .logo .img,
    .layout-4 .header-dashboard-detail .logo .img,
    .layout-2 .header-dashboard-detail .logo .img {
        width: 56px;
    }
    .layout-30 .header-dashboard-detail .left .title, 
    .layout-24 .header-dashboard-detail .left .title,
    .layout-20 .header-dashboard-detail .left .title,
    .layout-18 .header-dashboard-detail .left .title,
    .layout-16 .header-dashboard-detail .left .title,
    .layout-12 .header-dashboard-detail .left .title,
    .layout-8 .header-dashboard-detail .left .title,
    .layout-6 .header-dashboard-detail .left .title,
    .layout-4 .header-dashboard-detail .left .title,
    .layout-2 .header-dashboard-detail .left .title {
        margin-left: 32px;
    }
    .chartScrollParent::-webkit-scrollbar{
        height: 8px;
    }
    .chartScrollParent::-webkit-scrollbar-thumb{
        border-radius: 10px;
        background: var(--scroll-bar);
    }
    .thync-dashboard-main-cont.focus-on .dashboard-main-cont {
        height: calc(100vh - 40px - 381px);
    }
    .thync-dashboard-main-cont .dashboard-main-cont {
        height: calc(100vh - 40px);
    }
    .focus-cont {
        height: 381px;
    }
    .layout-30 .focus-on .layout-cont .btn-standby-cont .device-type .img {
        width: 10px;
        height: 10px;
        background: var(--select);
    }
    .layout-30 .focus-on .layout-cont .btn-standby-cont .device-type {
        width: 14px;
        height: 14px;
        background: var(--white);
        border-radius: 2px;
    }
    .layout-30 .focus-on .devices-cont {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
    }
    .focus-on .btn-standby-cont .btn-standby .icon:before{
        content: '';
        display: block;
        width: 10px;
        height: 10px;
        mask-image: url('/assets/images/theme/thync/icon/pause.svg');
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url('/assets/images/theme/thync/icon/pause.svg');
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--default);
    }
    .layout-30 .focus-on .btn-standby-cont{ 
        grid-area: 2/5/3/6; 
        gap:4px;
        height: 31px; 
    }
    .focus-on .btn-standby.selected .icon:before{
        mask-image: url('/assets/images/theme/thync/icon/play.svg');
        -webkit-mask-image: url('/assets/images/theme/thync/icon/play.svg');
    }
    .focus-on .vital-cont.emergency-alarm .patient-detail-monitoring {
        background: var(--danger);
    }
    .focus-on .vital-cont.less-urgency-alarm .patient-detail-monitoring {
        background: var(--alarm);
    }
    
    
    .focus-on .vital-cont .alarm-title .img {
        display: inline-block;
        width: 16px;
        height: 16px;
        background-image: url(/assets/images/theme/thync/logo-white.png);
        background-size: cover;
        margin-right: 10px;
    }
    .focus-on .vital-cont .time-status {
        display: none;
        align-items: center;
    }
    .focus-on .vital-cont .alarm-title .alarm-text {
        display: flex;
        align-items: center;
        font-size: 0;
        font-size: var(--font-size-big);
    }
    .focus-on .vital-cont .less-urgency-alarm .alarm-title .alarm-text {
        color: var(--select);
    }
    /*.focus-on .vital-cont .alarm-title .alarm-text:after {*/
    /*    content: 'Monitoring';*/
    /*    font-size: var(--font-size-big);*/
    /*}*/
    
    .focus-on .vital-cont .thync-measurement-info.emergency-alarm .time-status .icon {
        background: var(--danger);
    }
    /*.focus-on .vital-cont .thync-measurement-info.less-urgency-alarm .time-status .icon {*/
    /*    background: var(--alarm);*/
    /*}*/
    .focus-on .vital-cont .thync-measurement-info .time-status .icon {
        display: inline-block;
        width: 9px;
        height: 14px;
        mask-image: url(/assets/images/theme/thync/icon/alarm_off.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_off.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--select);
    }
    .focus-on .vital-cont .thync-measurement-info .time-status .btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 21px;
        height: 23px;
        background: var(--white);
        border-radius: 4px;
        color: var(--select);
        font-weight: var(--font-weight-medium);
        font-size: var(--font-size-middle);
        margin-left: 16px;
    }
    .focus-on .vital-cont.alarm-on .thync-measurement-info.alarm .time-status {
        display: flex;
    }
    .focus-on .vital-cont.alarm-on .thync-measurement-info.emergency-alarm .alarm-title .img, .focus-on .vital-cont.alarm-on .thync-measurement-info.less-urgency-alarm .alarm-title .img {
        display: none;
    }
    .focus-on .vital-cont.alarm-on .thync-measurement-info.emergency-alarm .focus-monitoring {
        background: var(--danger);
    }
    .focus-on .vital-cont.alarm-on .thync-measurement-info.less-urgency-alarm .focus-monitoring {
        background: var(--alarm);
    }
    .focus-on .vital-cont.alarm-on .thync-measurement-info.less-urgency-alarm .arrhythmia-time-status-div {
        color: var(--select);
    }
    
    
    
    
    
    
    
    
    
    
    .mc200m.low-battery-mc, .mp100.low-battery-mp, .mt100.low-battery-mt, .skylabs.low-battery-sl, .charm.low-battery-sl  {
        background: var(--alarm) !important;
    }
    .mc200m.low-battery-mc .img, .mp100.low-battery-mp .img, .mt100.low-battery-mt .img, .skylabs.low-battery-sl, .charm.low-battery-sl .img {
        background: white !important;
    }
    .mc200m.lead-off-mc, .mp100.lead-off-mp, .mt100.lead-off-mt, .skylabs.lead-off-sl, .mc200m.disconnect-mc, .mp100.disconnect-mp, .mt100.disconnect-mt, .skylabs.disconnect-sl, .charm.disconnect-sl  {
        background: var(--danger) !important;
    }
    .mc200m.lead-off-mc .img, .mp100.lead-off-mp .img, .mt100.lead-off-mt .img, .skylabs.lead-off-sl .img, .mc200m.disconnect-mc .img, .mp100.disconnect-mp .img, .mt100.disconnect-mt .img, .skylabs.disconnect-sl .img, .charm.disconnect-sl .img {
        background: white !important;
    }    
    .mc200m.offline-mc, .mp100.offline-mp, .mt100.offline-mt, .skylabs.offline-sl, .charm.offline-sl  {
        background: var(--gray-400) !important;
        {{#if FUNCTION_ENVIRONMENT.MEASUREMENT.DEVICE_SHOW_USE}}
        display: none;
        {{/if}}        
    }
    .mc200m.offline-mc .img, .mp100.offline-mp .img, .mt100.offline-mt .img, .skylabs.offline-sl .img, .charm.offline-sl .img {
        background: #89a !important;
    }
    .mc200m.online-mc, .mp100.online-mp, .mt100.online-mt, .skylabs.online-sl, .charm.online-sl  {
        background: var(--white) !important;
    }
    .mc200m.online-mc .img, .mp100.online-mp .img, .mt100.online-mt .img, .skylabs.online-sl .img, .charm.online-sl .img {
        background: var(--select) !important;
    }
    
    
    .devices-cont .device-mc.disconnect-mc .img {
        -webkit-mask-image: url(/assets/images/theme/thync/icon/disconnect-cardio.png);
        mask-image: url(/assets/images/theme/thync/icon/disconnect-cardio.png);
    }
    .devices-cont .device-mp.disconnect-mp .img {
        -webkit-mask-image: url(/assets/images/theme/thync/icon/disconnect-spo2.png);
        mask-image: url(/assets/images/theme/thync/icon/disconnect-spo2.png);
    }
    .devices-cont .device-mt.disconnect-mt .img {
        -webkit-mask-image: url(/assets/images/theme/thync/icon/disconnect-temp.png);
        mask-image: url(/assets/images/theme/thync/icon/disconnect-temp.png);
    }
    .devices-cont .device-sl.disconnect-sl .img {
        -webkit-mask-image: url(/assets/images/theme/thync/icon/disconnect-skylabs.png);
        mask-image: url(/assets/images/theme/thync/icon/disconnect-skylabs.png);
    }
    
    .patient-detail-monitoring.alarm .time-status { 
        display:flex; 
    }
    .patient-detail-monitoring .time-status .icon {
        display:inline-block;
        width: 9px;
        height: 12px;
        mask-image: url('/assets/images/theme/thync/icon/alarm_off.svg');
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url('/assets/images/theme/thync/icon/alarm_off.svg');
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--select);
    }
    .patient-detail-monitoring .alarm-title .alarm-text:after {
        content: '{{measurementRespondingStatusParsing SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE}}';
        font-size: var(--font-size-small);
    }
    .btn-standby-cont .btn-standby.selected .txt:before{
        content: '{{measurementRespondingStatusParsing SOCKET_MEASUREMENT_CONST.RESPONSE.TITLE SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.NONE}}';
        margin-left: -5px;
    }
    .warning {
        {{#if FUNCTION_ENVIRONMENT.OUT_OF_RANGE.IS_CUSTOM}}
        background: {{FUNCTION_ENVIRONMENT.OUT_OF_RANGE.COLOR}};
        {{else}}
        background: var(--primary-hover);
        {{/if}}
    }
    .warning.min {
        background: var(--primary-hover);
    }
    .warning.max {
        background: var(--danger);
    }
    .leadOff {
        background: var(--primary-hover);
    }
    .thync-dashboard-main-cont.focus-on .dashboard-main-cont {
        height: calc(100vh - 384px - 40px);
    }
    
    
    
    
    
    /* 검토/ 기록실에서 사용 */
    .strip-move-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 32px;
        background: var(--select);
        border: 1px solid var(--select);
        border-radius: 4px;
        color: var(--white);
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-medium);
        line-height: 1;
        opacity: 0.3;
    }
    .strip-move-button {
        transition-duration: 0.4s;
    }
    .strip-move-button:hover {
        opacity: 1;
    }
    
    .layout-cont.selected .focus-this {
        background: rgba(255, 255, 255, 0.4);
    }
    .layout-cont.selected .focus-this:hover{ 
        background: rgba(255, 255, 255, 0.2); 
    }
    .thync-measurement-monitor-for-focus .ews-cont .img, .thync-measurement-monitor-for-focus .ca-cont .img {
        display: block;
        width: 16px;
        height: 16px;
        mask-image: url(/assets/images/theme/thync/icon/triangle-arrow.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/triangle-arrow.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--white);
        transform: rotateX(180deg);
    }
    .focus-div .npb-real-time-cont .ews-cont .font-family-bebas, .focus-div .npb-real-time-cont .ca-cont .font-family-bebas {
        line-height: 10px;
        height: 10px;
    }
    
    
    
    .patient-detail-monitoring .contents-by-pause .img {
        display: inline-block;
        width: 9px;
        height: 12px;
        mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: contain;
        background: var(--white);
        margin-right: 10px;
        margin-top: 3px;
        cursor: pointer;
    }
    .layout-12 .focus-off .patient-detail-monitoring .contents-by-pause, .layout-18 .focus-off .patient-detail-monitoring .contents-by-pause {
        font-size: var(--font-size-big);
    }
    .layout-12 .focus-off .patient-detail-monitoring .img, .layout-18 .focus-off .patient-detail-monitoring .img {
        margin-top: 5px;
        width: 11.25px;
        height: 15px;
    }   
    
    .focus-on .vital-cont .alarm-title .img {
        display: inline-block;
        width: 11.25px;
        height: 15px;
        mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/alarm_on.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--white);
        margin-right: 10px;
        margin-top: 3px;
    }
    
    .contents-by-sound .btn-sound {
        width: 24px;
        height: 24px;
        border-radius: 4px;
        background: #FFFFFF;
        position: relative;
    }
    .contents-by-sound .btn-sound .img {
        display: inline-block;
        width: 16px;
        height: 14px;
        mask-image: url(/assets/images/theme/thync/icon/volume_off.svg);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: cover;
        -webkit-mask-image: url(/assets/images/theme/thync/icon/volume_off.svg);
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: cover;
        background: var(--select);
    }
    .contents-by-sound .volume-bar {
        right: -65px;
        padding: 10px 16px;
        border-radius: 4px;
        background: #eee;
        box-shadow: 3px 3px 6px rgba(0, 0, 0, 0.3);
        justify-content: space-between;
        align-items: center;
        display: none;
        position: absolute;
        width: 170px !important;
        top: 24px !important;
        left: -70px !important;
    }
    .contents-by-sound .volume-bar > p {
        color: var(--select);
        font-size: 12px;
        font-weight: bold;
    }
    
    
        
    .radio-box-lead input[type="radio"]:checked { 
        background-color:var(--primary); 
        border-color:var(--primary); 
    }
    .radio-box-lead input[type="radio"] { 
        display:inline-block; 
        -webkit-appearance:none; 
        -moz-appearance:none; 
        appearance:none; 
        padding:0; 
        margin:0; 
        outline:0; 
        border:1px solid var(--disabled); 
        width:13px; 
        height:13px; 
        transition:0.2s all; 
        border-radius:50%; 
        cursor:pointer; 
        background:var(--white);
    }
    .parent-radio-box-lead .option-radio-box-lead {
        background-color: var(--white);
        color: #0f0;
    }
    .parent-radio-box-lead .option-radio-box-lead.selected {
        background-color: var(--primary);
        color: var(--white);
    }
    
    {{#if FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
    .layout-12 .ews-cont, .layout-12 .ca-cont {
        padding: 0 10px 0 8px;
    }
    .layout-12 .focus-on .ews-cont, .layout-12 .focus-on .ca-cont {
        padding: 0 2px 0 2px;
    }
    .layout-12 .focus-on .real-time-cont .ews-cont, .layout-12 .focus-on .real-time-cont .ca-cont {
        padding: 6px 0 12px;
    }
    
    .layout-12 .focus-on .ca-cont {
         border-right: 1px solid var(--select);
    }
    
    .layout-16 .focus-on .ews-ca-cont {
         grid-area: 1/5/2/6;
         margin-left: -8px;
         width: 70px;
    }
    .layout-16 .focus-on .resp-cont, .layout-20 .focus-on .resp-cont {
         width: 46px; 
         margin-left: 14px;
    }
    .layout-16 .focus-on .pvc-cont, .layout-20 .focus-on .pvc-cont {
         width: 40px; 
    }
    .layout-16 .focus-on .ews-cont .text-cont, .layout-16 .focus-on .ca-cont .text-cont, .layout-20 .focus-on .ews-cont .text-cont, .layout-20 .focus-on .ca-cont .text-cont { 
        margin-left: 1px !important; 
    }
    
    .layout-20 .layout-cont {
        width: calc(100vw / 2);
        height: calc(100% / 10);
        grid-template-rows: repeat(2, 30.8%) 38.4%;
        grid-template-columns: 13.3% 10% 12.5% 12.8% 15.4% 18.8% 5.5% 11.7%;
        position: relative;
    }
    .layout-24 .layout-cont {
        width: calc(100vw / 3);
        height: calc(100% / 8);
        grid-template-rows: 24.6% 36.9% 38.5%;
        grid-template-columns: 20% 8.9% 7.4% 8.5% 7.2% 8% 14.4% 8.3% 17.3%;
    }
    .layout-30 .layout-cont {
        width: calc(100vw / 3);
        height: calc(100% / 10);
        grid-template-rows: repeat(2, 30.8%) 38.4%;
        grid-template-columns: 20% 8.9% 7.4% 8.5% 7.2% 8% 14.4% 8.3% 17.3%;
    }
    .layout-20 .focus-on .ews-ca-cont {
         grid-area: 1/5/2/6;
         margin-left: -8px;
         width: 70px;
    }
    .layout-18 .focus-on .layout-cont {
        height: calc(100% / 6);
        grid-template-rows: repeat(2, 29.4%) 41.2%;
        grid-template-columns: 20% 9% 7% 8.5% 7.5% 8% 14.4% 8% 17.6%;
        position: relative;
    }
    .layout-18 .focus-on .hr-cont {
        padding: 4px 3px 5px 4px;
    }
    .layout-24 .hr-cont, .layout-24 .pvc-cont, .layout-24 .resp-sp02-temp-cont {
        padding: 6px 4px 8px 4px;
    }
    .layout-18 .focus-off .pvc-cont {
        align-items: center;
        justify-content: center;
        padding: 0;
        width: 36px;
    }
    .layout-18 .focus-off .ews-ca-cont {
         margin-left: -19px;
         width: 74px;
    }
    {{/if}}
    
    
    
    /* 레이아웃 2 글자 크기 조정 */
    .layout-2 .layout-cont {
        grid-template-rows: 27.9% 39.5% 32.6%;
        grid-template-columns: 11.7% 15.3% 15.3% 18.2% 27.8% 11.7%;
    }
    .layout-2 .patient-detail-bed .txt {
        font-size: 48px;
        line-height: 48px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .layout-2 .thync-dashboard-main-cont .patient-detail-name > .txt {
        font-size: 80px;
    }
    .layout-2 .thync-dashboard-main-cont.focus-on .patient-detail-name > .txt {
        font-size: 50px;
    }
    .layout-2 .thync-dashboard-main-cont.focus-on .thync-measurement-monitor-for-focus .patient-detail-name > .txt {
        font-size: 25px;
    }
    .layout-2 .hr-cont .txt-cont .text {
        font-size: 100px;
    }
    .layout-2 .focus-on .hr-cont .txt-cont .text {
        font-size: 80px;
    }
    .layout-2 .pvc-cont .text {
        font-size: 100px;
    }
    .layout-2 .focus-on .pvc-cont .text {
        font-size: 80px;
    }
    .layout-2 .ews-cont .text, .layout-2 .ca-cont .text {
        font-size: 100px;
    }
    .layout-2 .focus-on .ews-cont .text, .layout-2 .focus-on .ca-cont .text {
        font-size: 80px;
    }
    .layout-2 .resp-sp02-temp-cont .txt-cont .text {
        font-size: 100px;
    }
    .layout-2 .focus-on .resp-sp02-temp-cont .txt-cont .text {
        font-size: 80px;
    }
    .layout-2 .nbp-cont .text {
        font-size: 100px;
        line-height: 30px;
    }
    .layout-2 .focus-on .nbp-cont .text {
        font-size: 80px;
        line-height: 0.61;
    }
    .layout-2 .nbp-cont .text .span {
        font-size: 80px;
        line-height: 85px;
    }
    .layout-2 .focus-on .nbp-cont .text .span {
        font-size: 64px;
        line-height: 1;
    }
    
    /* 추가 - 레이아웃별 병상 크게 */
    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.BIG_BED.USE}}
        .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed {
        flex-direction: column;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed {
        flex-direction: column;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type {
        text-overflow: clip;
        white-space: nowrap;
        overflow: hidden;    
        width: 110px;
        text-align: center;
        margin: 0px !important;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p:first-of-type, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p:first-of-type, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p:first-of-type {
        display:flex; 
        align-items: baseline; 
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p span:nth-of-type(2), .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p span:nth-of-type(2), .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed p span:nth-of-type(2) {
        margin: 0 0 0px 5px !important; 
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type {
        font-size:45px; 
        line-height:45px; 
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p:first-of-type { 
        line-height: 28px; 
        height: 28px;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:first-of-type {
        font-size: 10px;
        line-height: 10px; 
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:nth-of-type(2) {
        font-size: 28px; 
        line-height: 28px;
    }   
    .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type {
        font-size:45px; 
        line-height:40px;  
    }
    .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p:first-of-type { 
        line-height: 28px; 
        height: 28px;
    }
    .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:first-of-type {
        font-size: 10px;
        line-height: 10px; 
    }
    .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:nth-of-type(2) {
        font-size: 28px; 
        line-height: 28px;
    }   
    .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > span:first-of-type {
        font-size:37px; 
        line-height:37px;     
        width: 110px;
        text-align: center;
    }
    .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p:first-of-type { 
        line-height: 28px; 
        height: 28px;
    }
    .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:first-of-type {
        font-size: 10px;
        line-height: 10px; 
    }
    .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-bed > p span:nth-of-type(2) {
        font-size: 28px; 
        line-height: 20px;
    }
    {{/if}}
    
    /* 추가 - 레이아웃별 이름 크게 */
    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.BIG_NAME.USE}}  
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name {
        flex-direction: column;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name .measurement-name, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name .measurement-name, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name .measurement-name {
        flex-direction: column;
    }
    .layout-4 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name > .txt, .layout-6 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name > .txt, .layout-8 .thync-dashboard-main-cont:not(.focus-on) .thync-measurement-monitor .patient-detail-name > .txt {
        text-overflow: clip;
        white-space: nowrap;
        overflow: hidden;
    }
    .layout-4 .focus-off .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 140px;
        font-size: 52px;
        line-height: 52px;
        margin-bottom: -2px;
    }
    .layout-4 .focus-on .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 115px;
        font-size: 42px;
        line-height: 42px;
        margin-bottom: -3px;
    }
    .layout-6 .focus-off .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 140px;
        font-size: 48px;
        line-height: 48px;
        margin-bottom: -5px;
    }
    .layout-6 .focus-on .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 115px;
        font-size: 33px;
        line-height: 33px;
        margin-bottom: -4px;
    }
    .layout-8 .focus-off .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 145px;
        font-size: 37px;
        line-height: 37px;
        margin-bottom: -4px;
    }
    .layout-8 .focus-on .thync-measurement-monitor .patient-detail-name > .txt {
        max-width: 122px;
        font-size: 33px;
        line-height: 33px;
        margin-bottom: -4px;
    }
    {{/if}}
    
    /* 추가 - 영영 구분 */
    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.SEPARATE.USE}}
    .thync-dashboard-main-cont .layout-cont {
        border-right: 1px solid {{FUNCTION_ENVIRONMENT.DASHBOARD.SEPARATE.RGB.LINE}};
        border-bottom: 1px solid {{FUNCTION_ENVIRONMENT.DASHBOARD.SEPARATE.RGB.LINE}};
    }
    .header-dashboard-detail {
        border-bottom: 1px solid {{FUNCTION_ENVIRONMENT.DASHBOARD.SEPARATE.RGB.LINE}};
    }
    {{/if}}
    
    /* 추가 - 생체 신호 이탈시 글자색 변경 */
    {{#if FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.USE}}
    .hr-status.warning-hr.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    .resp-status.warning-resp.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    .sp02-status.warning-spo2.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    .temp-status.warning-temp.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    .nbp-status.warning-nbp.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    .ews-status.warning-ews.warning {
        color: {{FUNCTION_ENVIRONMENT.DASHBOARD.VITAL_SIGNS_TEXT.WARNING_CHANGE.ALL.RGB}};
    }
    {{/if}}
    </style>
    <div id="wrap" class="dashboard-layout-wrap layout-30 layout-24 layout-20" data-mode="big">
        <header class="header-dashboard-detail">
            <div class="left display-flex">
                <h1 class="logo display-flex">
<!--                    <img src="/assets/images/theme/thync/logo.svg" alt="thync 로고" class="img">-->
                    <img src="{{LOGO_URL}} " alt="thync 로고" class="img" onerror="this.src='/assets/images/theme/thync/logo_thync_big.png'">
                </h1>
                <p class="title">Central monitor</p>
                <ul class="numbering-list">-</ul>
            </div>
            <div class="right">
                <p class="time-view">{{showNowTime ".time-view" '{"margin-right": "40px"}' }}</p>
                <div class="contents-by-sound" style="position: relative">
                    <button type="button" class="btn-sound" data-info="OFF" style="margin-right: 10px;">
                        <span class="img"></span>
                    </button>
                    <div class="volume-bar" style="z-index: 9999">
                        <input type="range" value="0" max="100" class="volume-progress">                   
                        <p id="sound-text-local">0</p>
                    </div>
                </div>
                <p class="txt">{{LANGUAGE.FULL_MONITORING.VIEW.SPARE_BEDS}} : <span id='spare-bed'>-</span> Bed</p>
                <p class="txt"><span id='monitoring-bed'>-</span> Bed {{LANGUAGE.FULL_MONITORING.VIEW.MONITORED}}</p>
            </div>             
        </header>
        <main class="thync-dashboard-main-cont focus-off">
            <div id="monitoringListView" class="dashboard-main-cont" style="flex-direction: row">
                {{{loading}}}
            </div>
            <div id='contentsByDetail' class="focus-cont display-flex" style="display: none"></div>  
            <input type="hidden" id="dashboard-detail-choice-menu" value=""> 
        </main>
    </div>
`;
export const dataTable = `
            {{#each choiceDashboard.parsingSickBedDatas}}
                {{#customIf measurement '!==' null}}
                <div class="layout-cont thync-measurement-monitor measurementIng {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}standby{{/customIf}}" id="div{{measurement.measurementCode}}" data-create-timestamp="{{measurement.startSystemTime}}">
                    <div class="thync-measurement-info patient-detail-monitoring" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" {{runSubscribe measurement.measurementCode 'default'}}>
                        <div class="time-status display-flex">
                            <p class="p arrhythmia-time-status-div" style="display: none">Last alarm : <span class="arrhythmia-time-status" style="margin-right: 5px;">-</span></p>
                            <button class="btn button-emergency" type="button">
                                <span class="icon"></span>
                                <span class="txt"><b class="b">경보</b>해제</span>
                            </button>
                        </div>
                        <p class="alarm-title display-flex emergency-text contents-by-alarm" style="display: none">
                            <span class="img"></span>
                            <span class="alarm-text">Alarm message</span>
                        </p>
                        <p class="display-flex contents-by-pause">
                            <span class="img"></span>
                            <span class="contents-by-memo">Monitoring</span>
                        </p>
                    </div>
                    {{#if ../FUNCTION_ENVIRONMENT.DASHBOARD.BIG_BED.USE}}
                    <div class="patient-detail-bed">
                        <span class="txt mr-4">{{measurement.sickRoom}}</span>
                        <p>
                            <span class="txt">bed</span>
                            <span class="txt">{{measurement.sickBed}}</span>
                        </p>
                    </div>
                    {{else}}
                    <p class="patient-detail-bed">
                    <span class="txt mr-4">{{measurement.sickRoom}}</span>
                    bed
                    <span class="txt" style="margin-left:2px;">{{measurement.sickBed}}</span>
                    </p>
                    {{/if}}
                    <p class="patient-detail-name">
<!--                        <span class="txt measurement-name" style="width: 100px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">{{maskingName measurement.name '*'}}</span> -->
                        <span class="txt measurement-name">{{maskingName measurement.name ../FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</span> 
                        <span class="span ml-4">
                            (<b class="txt measurement-gender">{{genderParsing measurement.gender false}}</b>,<b class="txt measurement-age">{{ageParsing measurement.birthday measurement.age}}</b>)
                        </span>
                    </p>
                    <div class="wave-cont" style="position: relative">
                        <div id="chart-ecg" data-interval-term="50" data-time-seconds="{{../CHART_TERM}}" data-volt="{{../CHART_VOLT}}" data-stroke="#74DF00" data-stroke-width="{{../FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.dashboard.list}}" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="url(/assets/images/theme/console/h_10strip_cell_25.png)" data-background-image-size="25px 25px" style="height: 100%"></div>
                        {{#if ../FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                        <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                        <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                        <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                        <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}">II</div>
                        <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 4px; left: 5px; cursor: pointer; z-index: 99999">
<!--                            <label class="radio-box-lead focus1" style="padding: 3px;">-->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                <span>I</span> -->
<!--                            </label>-->
<!--                            <label class="radio-box-lead focus2" style="padding: 3px; margin-left: 5px;"> -->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                                <span>II</span>-->
<!--                            </label>-->
<!--                            <label class="radio-box-lead focus3" style="padding: 3px; margin-left: 5px;"> -->
<!--                                <input type="radio" class="option-radio-box-lead" name="input-lead-{{measurement.measurementCode}}" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                <span>III</span>-->
<!--                            </label>-->
                            <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                            <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                            <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                        </div>
                        {{/if}}
                    </div>
                    <div class="hr-cont hr-status warning-hr {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">HR <span class="span">(bpm)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>
                                    <span class="min font-family-bebas" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
                                {{else}}
                                <span class="text" id="value-hr">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">bpm</span>
                        </p>
                    </div>
                    <div class="pvc-cont pvc-status">
                        <p class="tit font-size-10">PVC 
                            <span class="span gray-txt">(/min)</span>
                        </p>
                        <p class="text-cont">
                            {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                            <span class="text" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
                            {{else}}
                            <span class="text" id="value-pvc">-</span>
                            {{/customIf}}
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="resp-cont resp-sp02-temp-cont resp-status warning-resp {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">RESP <span class="span gray-txt">(/min)</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>
                                    <span class="min" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
                                {{else}}
                                <span class="text" id="value-resp">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">/min</span>
                        </p>
                    </div>
                    <div class="sp02-cont resp-sp02-temp-cont sp02-status warning-spo2 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">SpO2 <span class="span gray-txt">( % )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max"></span>
                                    <span class="min" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
                                {{else}}
                                <span class="text" id="value-spo2">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">%</span>
                        </p>
                    </div>
                    <div class="temp-cont resp-sp02-temp-cont temp-status warning-temp {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10">Temp <span class="span gray-txt">( °C )</span></p>
                        <p class="txt-cont">
                            <span class="text-cont">
                                <span class="min-max">
                                    <span class="max" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>
                                    <span class="min" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>
                                </span>
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <span class="text" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
                                {{else}}
                                <span class="text" id="value-temp">-</span>
                                {{/customIf}}
                            </span>
                            <span class="gray-txt fw-500 font-size-10">°C</span>
                        </p>
                    </div>
                    <div class="nbp-cont nbp-status warning-nbp {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10"><span id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span> <span class="gray-txt fw-500 font-size-10">mmHg</span></p>
                        <p class="txt-cont">
                            <span class="text">
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/
                                <b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
                                <span class="span">(<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
                                {{else}}
                                <b id="value-nbpSystolic">-</b>/
                                <b id="value-nbpDiastolic">-</b>
                                <span class="span">(<b id="value-nbpPulse">-</b>)</span>
                                {{/customIf}}
                            </span>
                        </p>
                    </div>
                    {{#if ../FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                        {{#useCa ../choiceDashboard.monitorLayout.monitorLayoutName}}
                        <div class="ews-ca-cont" style="display: flex; justify-content: space-between">
                            <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}" style="height: 100%; width: 50%; border-right: 1px solid var(--select);">
                                <p class="tit font-size-10 text-center">EWS</p>
                                <div class="text-cont" style="margin-left: 5px;">
                                    {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                    <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                    {{else}}
                                    <p class="text" id="value-ews">-</p>
                                    {{/customIf}}
                                </div>
                            </div>  
                            <div class="ca-cont ca-status warning-ca {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowCa}}warning{{/if}}{{/customIf}}" style="height: 100%; width: 50%; ">
                                <p class="tit font-size-10 text-center">CA</p>
                                <div class="text-cont" style="margin-left: 5px;">
                                    {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                    <p class="text" id="value-ca">{{measurement.measurementAlarmSetting.nowValue.ca}}</p>
                                    {{else}}
                                    <p class="text" id="value-ca">-</p>
                                    {{/customIf}}
                                </div>
                            </div>    
                        </div>
                        {{else}}
                        <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}">
                            <p class="tit font-size-10 text-center">EWS</p>
                            <div class="text-cont">
                                {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                {{else}}
                                <p class="text" id="value-ews">-</p>
                                {{/customIf}}
                            </div>
                        </div>
                        {{/useCa}}
                    {{else}}
                    <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}">
                        <p class="tit font-size-10 text-center">EWS</p>
                        <div class="text-cont">
                            {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                            <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                            {{else}}
                            <p class="text" id="value-ews">-</p>
                            {{/customIf}}
                        </div>
                    </div>
                    {{/if}}
                    <div class="btn-standby-cont">
                        <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">
                            <span class="icon"></span>
                            <span class="devices-cont">
                                <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>
                                <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>
                                {{#if (useEtcBloodPressure)}}
                                    {{#customIf ../FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl skylabs {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                    {{#customIf ../FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                    <b class="device-type device-sl charm {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                    {{/customIf}}
                                {{else}}
                                <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>
                                {{/if}}
                            </span>
                            <span class="txt"></span>
                        </button>
                    </div>
                    <div class="focus-this">
                        <!--<img src="/assets/images/theme/thync/logo-thync-blue.png" alt="thync 로고">--><p class="ml-8">Focus Monitor</p>
                    </div>    
                </div>
                {{/customIf}}
                {{#customIf measurement '===' null}}
                    {{#customIf sickRoomCode '!==' undefined}}
                <div class="layout-cont empty thync-measurement-monitor measurementNoData" id="div_{{wardCode}}_{{sickRoomCode}}_{{sickBedCode}}" data-ward-code="{{wardCode}}" data-ward="{{ward}}" data-sick-room-code="{{sickRoomCode}}" data-sick-room="{{sickRoom}}" data-sick-bed-code="{{sickBedCode}}" data-sick-bed="{{sickBed}}">
                    <p class="patient-detail-monitoring">Empty</p>
                    {{#if ../FUNCTION_ENVIRONMENT.DASHBOARD.BIG_BED.USE}}
                    <div class="patient-detail-bed">
                        <span class="txt mr-4">{{sickRoom}}</span>
                        <p>
                            <span class="txt">bed</span>
                            <span class="txt">{{sickBed}}</span>
                        </p>
                    </div>
                    {{else}}
                    <p class="patient-detail-bed">
                        <span class="txt mr-4">{{sickRoom}}</span>
                        bed
                        <span class="txt" style="margin-left:2px;">{{sickBed}}</span>
                    </p>
                    {{/if}}
                    <p class="patient-detail-name">Empty</p>
                    <div class="wave-cont">
                        <img src="/assets/images/theme/thync/logo-thync-lightgray.png" alt="thync 로고" class="img">
                    </div>
                </div>
                    {{else}}
                <div class="layout-cont none"></div>   
                    {{/customIf}}
                {{/customIf}}
            {{/each}}
`;
// class 로 처리를 해서, 사용하지 않는다.
// export const dataTableForSmall = `
//             {{#each datas.sickBedDatas}}
//                 {{#if measurementCode }}
//                 <div class="layout-cont thync-measurement-monitor measurementIng {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}standby{{/customIf}} {{#if selected}}selected{{/if}}" id="div{{measurement.measurementCode}}">
//                     <div class="thync-measurement-info patient-detail-monitoring" data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" {{runSubscribe measurement.measurementCode 'default'}}>
//                         <div class="time-status display-flex">
// <!--                            <p class="p">Last alarm : <span>22.10.12. 14:43:25</span></p>-->
//                             <button class="btn" type="button"><span class="icon"></span><span class="txt"><b class="b">경보</b>해제</span></button>
//                         </div>
//                         <p class="alarm-title display-flex">
//                             <span class="img"></span>
//                             <span class="alarm-text">Alarm message</span>
//                         </p>
//                     </div>
//                     <p class="patient-detail-bed">
//                         <span class="txt mr-4">{{measurement.sickRoom}}</span>
//                         bed
//                         <span class="txt" style="margin-left:2px;">{{measurement.sickBed}}</span>
//                     </p>
//                     <p class="patient-detail-name">
//                         <span class="txt">{{maskingName measurement.name '*'}}</span>
//                         <span class="span ml-4">
//                             (<b class="txt">{{genderParsing measurement.gender false}}</b>,<b class="txt">{{ageParsing measurement.birthday measurement.age}}</b>)
//                         </span>
//                     </p>
//                     <div class="wave-cont" id="chart-ecg" data-time-seconds="4" data-stroke-width="1.2"></div>
//                     <div class="hr-cont hr-status warning-hr {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}{{/customIf}}">
//                         <p class="tit font-size-10">HR <span class="span">(bpm)</span></p>
//                         <p class="txt-cont">
//                             <span class="text-cont">
//                                 <span class="min-max">
//                                     <span class="max font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>
//                                     <span class="min font-family-bebas" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>
//                                 </span>
//                                 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                                 <span class="text" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>
//                                 {{else}}
//                                 <span class="text" id="value-hr">-</span>
//                                 {{/customIf}}
//                             </span>
//                             <span class="gray-txt fw-500 font-size-10">bpm</span>
//                         </p>
//                     </div>
//                     <div class="pvc-cont pvc-status">
//                         <p class="tit font-size-10">PVC
//                             <span class="span gray-txt">(/min)</span>
//                         </p>
//                         <p class="text-cont">
//                             {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                             <span class="text" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>
//                             {{else}}
//                             <span class="text" id="value-pvc">-</span>
//                             {{/customIf}}
//                             <span class="gray-txt fw-500 font-size-10">/min</span>
//                         </p>
//                     </div>
//                     <div class="resp-cont resp-sp02-temp-cont resp-status warning-resp {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}{{/customIf}}">
//                         <p class="tit font-size-10">RESP <span class="span gray-txt">(/min)</span></p>
//                         <p class="txt-cont">
//                             <span class="text-cont">
//                                 <span class="min-max">
//                                     <span class="max" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>
//                                     <span class="min" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>
//                                 </span>
//                                 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                                 <span class="text" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>
//                                 {{else}}
//                                 <span class="text" id="value-resp">-</span>
//                                 {{/customIf}}
//                             </span>
//                             <span class="gray-txt fw-500 font-size-10">/min</span>
//                         </p>
//                     </div>
//                     <div class="sp02-cont resp-sp02-temp-cont sp02-status warning-spo2 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}{{/customIf}}">
//                         <p class="tit font-size-10">SpO2 <span class="span gray-txt">( % )</span></p>
//                         <p class="txt-cont">
//                             <span class="text-cont">
//                                 <span class="min-max">
//                                     <span class="max"></span>
//                                     <span class="min" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</span>
//                                 </span>
//                                 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                                 <span class="text" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>
//                                 {{else}}
//                                 <span class="text" id="value-spo2">-</span>
//                                 {{/customIf}}
//                             </span>
//                             <span class="gray-txt fw-500 font-size-10">%</span>
//                         </p>
//                     </div>
//                     <div class="temp-cont resp-sp02-temp-cont temp-status warning-temp {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}{{/customIf}}">
//                         <p class="tit font-size-10">Temp <span class="span gray-txt">( °C )</span></p>
//                         <p class="txt-cont">
//                             <span class="text-cont">
//                                 <span class="min-max">
//                                     <span class="max" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>
//                                     <span class="min" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>
//                                 </span>
//                                 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                                 <span class="text" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>
//                                 {{else}}
//                                 <span class="text" id="value-temp">-</span>
//                                 {{/customIf}}
//                             </span>
//                             <span class="gray-txt fw-500 font-size-10">°C</span>
//                         </p>
//                     </div>
//                     <div class="nbp-cont nbp-status">
//                         <p class="tit font-size-10"><span id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</span> <span class="gray-txt fw-500 font-size-10">mmHg</span></p>
//                         <p class="txt-cont">
//                             <span class="text">
//                                 {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                                 <b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/
//                                 <b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>
//                                 <span class="span">(<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>
//                                 {{else}}
//                                 <b id="value-nbpSystolic">-</b>/
//                                 <b id="value-nbpDiastolic">-</b>
//                                 <span class="span">(<b id="value-nbpPulse">-</b>)</span>
//                                 {{/customIf}}
//                             </span>
//                         </p>
//                     </div>
//                     <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}">
//                         <p class="tit font-size-10 text-center">EWS</p>
//                         <div class="text-cont">
//                             {{#customIf measurement.respondingStatus '!==' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
//                             <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
//                             {{else}}
//                             <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
//                             {{/customIf}}
//                         </div>
//                     </div>
//                     <div class="btn-standby-cont">
//                         <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">
//                             <span class="icon"></span>
//                             <span class="devices-cont">
//                                 <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>
//                                 <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>
//                                 <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>
//                             </span>
//                             <span class="txt"></span>
//                         </button>
//                     </div>
//                     <div class="focus-this">
//                         <img src="/assets/images/theme/thync/logo-thync-blue.png" alt="thync 로고"><p class="ml-8">Focus Monitor</p>
//                     </div>
//                 </div>
//
//
// <!--                <div class="layout-cont thync-measurement-monitor measurementIng {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}standby{{/customIf}}" id="div{{measurement.measurementCode}}">-->
// <!--                    <div class="thync-measurement-info patient-detail-monitoring"  data-unique-id="{{measurement.measurementCode}}" data-api-route="{{measurement.apiRoute}}" data-name="{{measurement.name}}" data-patient-code="{{measurement.patientCode}}" data-ward="{{measurement.ward}}" data-sick-room="{{measurement.sickRoom}}" data-sick-bed="{{measurement.sickBed}}" data-measurement-status="{{measurement.measurementStatus}}" data-emergency-red="" data-emergency-redProcess="" data-emerency-redType="" data-emergency-yellow-hr="" data-emergency-yellow-resp="" data-emergency-yellow-ews="" data-emergency-yellow-temp="" data-emergency-yellow-spo2="" data-emergency-blue-hr="" data-emergency-blue-resp="" data-emergency-blue-ews="" data-emergency-blue-temp="" data-emergency-blue-spo2="" data-use-device="{{measurement.useDeviceList}}" {{runSubscribe measurement.measurementCode 'default'}}>-->
// <!--                        <div class="time-status display-flex ">-->
// <!--                            <p class="p">Last alarm : <span>22.10.12. 14:43:25</span></p>-->
// <!--                            <button class="btn button-emergency" type="button">-->
// <!--                                <span class="icon"></span>-->
// <!--                                <span class="txt"><b class="b">경보</b>해제</span>-->
// <!--                            </button>-->
// <!--                        </div>-->
// <!--                        <p class="alarm-title display-flex emergency-text">-->
// <!--                            <span class="img"></span>-->
// <!--                            <span class="alarm-text">Alarm message</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <p class="patient-detail-bed">-->
// <!--                        <span class="txt mr-4">{{measurement.sickRoom}}</span>-->
// <!--                        bed-->
// <!--                        <span class="txt" style="margin-left:2px;">{{measurement.sickBed}}</span>-->
// <!--                    </p>-->
// <!--                    <p class="patient-detail-name">-->
// <!--                        <span class="txt">{{maskingName measurement.name '*'}}</span> -->
// <!--                        <span class="span ml-4">-->
// <!--                            (<b class="txt">{{genderParsing measurement.gender false}}</b>,<b class="txt">{{ageParsing measurement.birthday measurement.age}}</b>)-->
// <!--                        </span>-->
// <!--                    </p>-->
// <!--                    <div class="wave-cont" id="chart-ecg" data-time-seconds="4" data-stroke-width="1.5"></div>-->
// <!--                    <div class="hr-cont hr-status warning-hr {{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}">-->
// <!--                        <p class="tit font-size-10">HR <span class="span">(bpm)</span></p>-->
// <!--                        <p class="txt-cont">-->
// <!--                            <span class="text-cont">-->
// <!--                                <span class="min-max">-->
// <!--                                    <span class="max font-family-bebas" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>-->
// <!--                                    <span class="min font-family-bebas" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>-->
// <!--                                </span>-->
// <!--                                <span class="text" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</span>-->
// <!--                            </span>-->
// <!--                            <span class="gray-txt fw-500 font-size-10">bpm</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="pvc-cont pvc-status">-->
// <!--                        <p class="tit font-size-10">PVC -->
// <!--                            <span class="span gray-txt">(/min)</span>-->
// <!--                        </p>-->
// <!--                        <p class="text-cont">-->
// <!--                            <span class="text" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</span>-->
// <!--                            <span class="gray-txt fw-500 font-size-10">/min</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="resp-cont resp-sp02-temp-cont resp-status warning-resp {{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}">-->
// <!--                        <p class="tit font-size-10">RESP <span class="span gray-txt">(/min)</span></p>-->
// <!--                        <p class="txt-cont">-->
// <!--                            <span class="text-cont">-->
// <!--                                <span class="min-max">-->
// <!--                                    <span class="max" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>-->
// <!--                                    <span class="min" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>-->
// <!--                                </span>-->
// <!--                                <span class="text" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</span>-->
// <!--                            </span>-->
// <!--                            <span class="gray-txt fw-500 font-size-10">/min</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="sp02-cont resp-sp02-temp-cont sp02-status warning-spo2 {{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}">-->
// <!--                        <p class="tit font-size-10">SpO2 <span class="span gray-txt">( % )</span></p>-->
// <!--                        <p class="txt-cont">-->
// <!--                            <span class="text-cont">-->
// <!--                                <span class="min-max">-->
// <!--                                    <span class="max"></span>-->
// <!--                                    <span class="min" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}</span>-->
// <!--                                </span>-->
// <!--                                <span class="text" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</span>-->
// <!--                            </span>-->
// <!--                            <span class="gray-txt fw-500 font-size-10">%</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="temp-cont resp-sp02-temp-cont temp-status warning-temp {{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}">-->
// <!--                        <p class="tit font-size-10">Temp <span class="span gray-txt">( °C )</span></p>-->
// <!--                        <p class="txt-cont">-->
// <!--                            <span class="text-cont">-->
// <!--                                <span class="min-max">-->
// <!--                                    <span class="max" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>-->
// <!--                                    <span class="min" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>-->
// <!--                                </span>-->
// <!--                                <span class="text" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</span>-->
// <!--                            </span>-->
// <!--                            <span class="gray-txt fw-500 font-size-10">°C</span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="nbp-cont nbp-status">-->
// <!--                        <p class="tit font-size-10">NBP <span class="gray-txt fw-500 font-size-10">mmHg</span></p>-->
// <!--                        <p class="txt-cont">-->
// <!--                            <span class="text">-->
// <!--                                <b id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</b>/-->
// <!--                                <b id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</b>-->
// <!--                                <span class="span">(<b id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</b>)</span>-->
// <!--                            </span>-->
// <!--                        </p>-->
// <!--                    </div>-->
// <!--                    <div class="ews-cont ews-status warning-ews {{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}">-->
// <!--                        <p class="tit font-size-10 text-center">EWS</p>-->
// <!--                        <div class="text-cont">-->
// <!--                            <p class="text" id="value-ews">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>-->
// <!--                        </div>-->
// <!--                    </div>-->
// <!--                    <div class="btn-standby-cont">-->
// <!--                        <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' ../SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">-->
// <!--                            <span class="icon"></span>-->
// <!--                            <span class="devices-cont">-->
// <!--                                <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>-->
// <!--                                <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>-->
// <!--                                <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>-->
// <!--                            </span>-->
// <!--                            <span class="txt"></span>-->
// <!--                        </button>-->
// <!--                    </div>-->
// <!--                </div>-->
//                 {{else}}
//                 <div class="layout-cont empty thync-measurement-monitor measurementNoData" id="div_{{wardCode}}_{{sickRoomCode}}_{{sickBedCode}}" data-ward-code="{{wardCode}}" data-ward="{{ward}}" data-sick-room-code="{{sickRoomCode}}" data-sick-room="{{sickRoom}}" data-sick-bed-code="{{sickBedCode}}" data-sick-bed="{{sickBed}}">
//                     <p class="patient-detail-monitoring">Empty</p>
//                     <p class="patient-detail-bed">
//                         <span class="txt mr-4">{{sickRoom}}</span>
//                         bed
//                         <span class="txt" style="margin-left:2px;">{{sickBed}}</span>
//                     </p>
//                     <p class="patient-detail-name">Empty</p>
//                     <div class="wave-cont">
//                         <img src="/assets/images/theme/thync/logo-thync-lightgray.png" alt="thync 로고" class="img">
//                     </div>
//                 </div>
//                 {{/if}}
//             {{/each}}
// `;
export const dataTableForDashboard = `
            {{#each datas}}
                <li class='li dashboard-item {{#customIf displayCode '===' ../choiceDashboard}}selected{{/customIf}}' data-display-code='{{displayCode}}'>{{math @index '+' 1}}</li>
            {{/each}}
`;
export const dataTableForDetailLayout = `
                <style>
                    .focus-cont .tabs-cont .btn {
                        padding: 0 0 0 16px;
                    }
                </style>
                <nav class="tabs-cont" style="z-index: 200">
                    <ul class="tabs">
                        <li class="btn tab-list btn-vital selected" data-tab="vital">{{LANGUAGE.FULL_MONITORING.BUTTON.VITAL}}</li>
                        <li class="btn tab-list btn-examine" data-tab="review">{{LANGUAGE.FULL_MONITORING.BUTTON.REVIEW}}</li>
                        <li class="btn tab-list btn-recording" data-tab="recording" {{#customIf APP_LOCALE '===' 'en-US'}}style="line-height:13px;"{{/customIf}}>{{LANGUAGE.FULL_MONITORING.BUTTON.RECORD}}</li>
                    </ul>
                    <button class="buttonForChangeOriginal btn btn-tab-close">{{LANGUAGE.FULL_MONITORING.BUTTON.CLOSE}}</button>
                </nav> 
                <div class="focus-div" style="background: var(--dashboard-dark-bg); z-index: 200;">
                    <div id='vital' class="thync-measurement-monitor-for-focus vital-cont focus-tab-cont" data-content="vital" style="display: none"></div>
                    <div id='review' class="examine-cont focus-tab-cont" data-content="review" style="display: none"></div>
                    <div id='recording' class="recording-cont focus-tab-cont" data-content="recording" style="display: none"></div>
                </div>
`;
export const dataTableForDetailVital = `
<style>
.trend-move-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: var(--select);
    border: 1px solid var(--select);
    border-radius: 4px;
    color: var(--white);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-medium);
    padding-bottom: 3px;
    opacity: 0.3;
}
.trend-move-button:hover {
    opacity: 1;
}
/*.patient-detail-monitoring { */
/*    border-bottom: 0px;*/
/*}*/
</style>
                        <div class="display-flex thync-measurement-info"  data-unique-id="{{measurement.measurementCode}}" style="position: relative">
                            <div class="left" style="width: 1000px; position: relative">
                                <div class="vital-top">
                                    <p class="vital-detail-cont patient-detail-bed">
                                        <span class="txt mr-8 measurement-sick-room">{{measurement.sickRoom}}</span>
                                        bed <span class="txt measurement-sick-bed" style="margin-left:2px;">{{measurement.sickBed}}</span>
                                    </p>
                                    <p class="vital-detail-cont patient-detail-name">
                                        <span class="txt measurement-name">{{maskingName measurement.name FUNCTION_ENVIRONMENT.ANONYMIZATION.MASKING}}</span> 
                                        <span class="span ml-4">
                                            (<b class="txt measurement-gender">{{genderParsing measurement.gender false}}</b>,<b class="txt measurement-age">{{ageParsing measurement.birthday measurement.age}}</b>)
                                        </span>
                                    </p>
                                    <div class="display-flex focus-monitoring" style="width: calc(100% - 320px);">
                                        <div class="time-status display-flex ">
                                            <button class="btn button-emergency" type="button">
                                                <span class="icon"></span>
                                                <span class="txt" style="display: none"><b class="b">경보</b>해제</span>
                                            </button>
                                        </div>
                                        <p class="vital-detail-cont patient-detail-monitoring alarm-title emergency-text">
<!--                                            <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync 로고">-->
<!--                                            <span class="img"></span>-->
                                            <span class="span contents-by-alarm" style="display: none">
                                                <span class="alarm-text">Monitoring</span>
                                                <span class="span-alarm arrhythmia-time-status-div">
                                                    Last alarm :
                                                    <b class="arrhythmia-time-status">--.--.--. --:--:--</b>
                                                </span>
                                            </span>
                                            <span class="span contents-by-pause" style="display: inline-block">
                                                <span class="img"></span>
                                                <span class="contents-by-memo">Monitoring</span>
                                            </span>
                                        </p>
                                    </div>
<!--                                    <p class="vital-detail-cont patient-detail-monitoring">-->
<!--                                        <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync 로고">-->
<!--                                        <span class="span">-->
<!--                                            Monitoring-->
<!--                                            <span class="span-alarm">-->
<!--                                                Last alarm :-->
<!--                                                <b>22.10.12. 14:43:25</b>-->
<!--                                            </span>-->
<!--                                        </span>-->
<!--                                    </p>-->
                                </div>
                                <!-- data-time-seconds="7" data-volt="1.7" -->
                                <div class="real-time-cont hr-wave" id="chart-ecg" data-interval-term="50" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.DASHBOARD.detail.ecg.term}}" data-volt="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.DASHBOARD.detail.ecg.volt}}" data-stroke="#74DF00" data-stroke-width="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.dashboard.detail}}" data-opacity="1" data-stroke-background-line="#CCCCCC" data-stroke-width-background-line="1" data-opacity-background-line="0.5" data-stroke-unit-line="#DBD9D9" data-stroke-width-unit-line="1" data-opacity-unit-line="1" data-stroke-pace-beat-line="#FFFFFF" data-stroke-width-pace-beat-line="1" data-opacity-pace-beat-line="1" data-background-image-use="false" data-background-image-src="url(/assets/images/theme/console/h_10strip_cell_25.png)" data-background-image-size="25px 25px"></div>
                                {{#if FUNCTION_ENVIRONMENT.MULTI_CHANNEL}}
                                <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                                <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 50px; left: 25px; cursor: pointer; color: #0f0;"></div>
                                <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 50px; left: 25px; cursor: pointer">
<!--                                    <label class="radio-box-lead detail-focus1" style="padding: 3px;">-->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                        <span>I</span> -->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead detail-focus2" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II">-->
<!--                                        <span>II</span>-->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead detail-focus3" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                        <span>III</span>-->
<!--                                    </label>-->
                                    <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" data-is-focus="true" style="width: 40px; text-align: center;">I</p>
                                    <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" data-is-focus="true" style="width: 40px; text-align: center; ">II</p>
                                    <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" data-is-focus="true" style="width: 40px; text-align: center;">III</p>
                                </div>
<!--                                <div id="contents-arrhythmia-warning" style="position: absolute; width: 110px; top: 50px; left: calc(50% - 50px); cursor: pointer; display: flex">-->
<!--                                    <div id="contents-arrhythmia-warning-red" style="display: flex; width: 50px; background-color: var(&#45;&#45;danger); opacity: 0.6; color: #232222; align-items: center; justify-content: center; ">I</div>-->
<!--                                    <div id="contents-arrhythmia-warning-red" style="display: flex; margin-left: 10px; width: 50px; background-color: var(&#45;&#45;alarm); opacity: 0.6; color: #232222; align-items: center; justify-content: center; ">III</div>-->
<!--                                </div>-->
                                {{/if}}
                                
                                <div class="real-time-cont resp-wave" id="chart-resp" data-time-seconds="10" data-stroke-width="2"></div>
                                <div class="real-time-cont sp02-wave" id="chart-spo2_ppg" data-interval-term="50" data-time-seconds="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.DASHBOARD.detail.ecg.term}}" data-stroke="#5882FA" data-stroke-width="{{FUNCTION_ENVIRONMENT.MEASUREMENT.REAM_TIME_CHART_INFO.STROKE_WIDTH.real.dashboard.detail}}" data-opacity="1"></div>
                                <div class="real-time-cont display-flex npb-real-time-cont">
                                    {{#if FUNCTION_ENVIRONMENT.CARDIAC_ARREST}}
                                    <div class="npb-value nbp-status warning-nbp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}{{/customIf}}" style="width: 244px; padding: 8px 12px 12px 14px">
                                        <p class="title" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</p>
                                        <div class="each-value-cont" style="width:130px;">
                                            <p class="sub-tit">SYS / DIA mmHg</p>
                                            <p class="txt">
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <span id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</span>
                                                <b class="b">/</b>
                                                <span id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</span>
                                                {{else}}
                                                <span id="value-nbpSystolic">-</span>
                                                <b class="b">/</b>
                                                <span id="value-nbpDiastolic">-</span>
                                                {{/customIf}}
                                            </p>
                                        </div>
                                        <div class="each-value-cont" style="width:64px;">
                                            {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                            <p class="sub-tit" style="letter-spacing: -1.1px;">Pulse mmHg</p>
                                            {{else}}
                                            <p class="sub-tit" style="letter-spacing: -1px;">MAP mmHg</p>
                                            {{/customIf}}                                        
                                            <p class="txt">
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <span id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</span>
                                                {{else}}
                                                <span id="value-nbpPulse">-</span>
                                                {{/customIf}}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="npb-wave" id="trend-nbp" style="width: 600px;"></div>
                                    <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}" style="width: 52px;">
                                        <div class="display-flex">
                                            <span class="font-family-bebas" id="change-ews" style="font-size: 32px; margin-top: 4px; margin-right: 0px; margin-left: 4px; width: 16px;">-</span>
                                            <p class="font-size-12 fw-700" style="margin-top: -3px;">EWS</p>
                                        </div>
                                        {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                        <p class="font-family-bebas" id="value-ews" style="margin-bottom: 7px;">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                        {{else}}
                                        <p class="font-family-bebas" id="value-ews" style="margin-bottom: 7px;">-</p>
                                        {{/customIf}}
                                    </div>
                                    <div class="ca-cont ca-status warning-ca {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowCa}}warning{{/if}}{{/customIf}}" style="width: 52px; border-left: 0px;">
                                        <div class="display-flex">
                                            <span class="font-family-bebas" id="change-ca" style="font-size: 32px; margin-top: 4px; margin-right: 0px; margin-left: 4px; width: 16px;">-</span>
                                            <p class="font-size-12 fw-700" style="margin-top: -3px;">CA</p>
                                        </div>
                                        {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                        <p class="font-family-bebas" id="value-ca" style="margin-bottom: 7px;">{{measurement.measurementAlarmSetting.nowValue.ca}}</p>
                                        {{else}}
                                        <p class="font-family-bebas" id="value-ca" style="margin-bottom: 7px;">-</p>
                                        {{/customIf}}
                                    </div>                                    
                                    <div class="pvc-cont pvc-status" style="width: 52px;">
                                        <p class="tit font-size-12 fw-700">PVC</p>
                                        {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                        <p class="font-family-bebas" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</p>
                                        {{else}}
                                        <p class="font-family-bebas" id="value-pvc">-</p>
                                        {{/customIf}}
                                    </div>
                                    {{else}}
                                    <div class="npb-value nbp-status warning-nbp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowNbp}}warning{{/if}}{{/customIf}}" style="width: 276px; padding: 8px 22px 12px 14px">
                                        <p class="title" id="value-nbpBloodPressureType">{{measurement.measurementAlarmSetting.nowValue.nbpBloodPressureTypeForParsing}}</p>
                                        <div class="each-value-cont" style="width:130px;">
                                            <p class="sub-tit">SYS / DIA mmHg</p>
                                            <p class="txt">
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <span id="value-nbpSystolic">{{measurement.measurementAlarmSetting.nowValue.nbpSystolic}}</span>
                                                <b class="b">/</b>
                                                <span id="value-nbpDiastolic">{{measurement.measurementAlarmSetting.nowValue.nbpDiastolic}}</span>
                                                {{else}}
                                                <span id="value-nbpSystolic">-</span>
                                                <b class="b">/</b>
                                                <span id="value-nbpDiastolic">-</span>
                                                {{/customIf}}
                                            </p>
                                        </div>
                                        <div class="each-value-cont" style="width:64px;">
                                            {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                            <p class="sub-tit" style="letter-spacing: -1.1px;">Pulse mmHg</p>
                                            {{else}}
                                            <p class="sub-tit" style="letter-spacing: -1px;">MAP mmHg</p>
                                            {{/customIf}}
                                            <p class="txt">
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <span id="value-nbpPulse">{{measurement.measurementAlarmSetting.nowValue.nbpPulse}}</span>
                                                {{else}}
                                                <span id="value-nbpPulse">-</span>
                                                {{/customIf}}
                                            </p>
                                        </div>
                                    </div>
                                    <div style="width: 600px; height: 100%; position: relative">
                                        <div class="npb-wave" id="trend-nbp" style="width: 100%;"></div>
                                        {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                        <div style="display: flex; justify-content: space-between; position: absolute; top: 2px; right: 0px; padding: 0 10px 0 10px;">
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="prev">◀</button>
                                            </div>
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="next">▶</button>
                                            </div>
                                        </div> 
                                        {{/customIf}}
                                    </div>
                                    <div class="ews-cont ews-status warning-ews {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowEws}}warning{{/if}}{{/customIf}}">
                                        <div class="display-flex">
                                            <span class="font-family-bebas" id="change-ews" style="font-size: 32px; margin-top: 2px; margin-right: 0px; margin-left: 4px; width: 16px;">-</span>
                                            <p class="font-size-12 fw-700" style="margin-top: -3px;">EWS</p>
                                        </div>
                                        {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                        <p class="font-family-bebas" id="value-ews" style="margin-bottom: 7px;">{{measurement.measurementAlarmSetting.nowValue.ews}}</p>
                                        {{else}}
                                        <p class="font-family-bebas" id="value-ews" style="margin-bottom: 7px;">-</p>
                                        {{/customIf}}
                                    </div>
                                    <div class="pvc-cont pvc-status">
                                        <p class="tit font-size-12 fw-700">PVC</p>
                                        {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                        <p class="font-family-bebas" id="value-pvc">{{measurement.measurementAlarmSetting.nowValue.pvc}}</p>
                                        {{else}}
                                        <p class="font-family-bebas" id="value-pvc">-</p>
                                        {{/customIf}}
                                    </div>                                    
                                    {{/if}}
                                </div>
                            </div>
                            <div class="right">
                                <div class="middle">
                                    <div class="btn-standby-cont">
                                        <button class="btn btn-standby button-responding-status {{#customIf measurement.respondingStatus '===' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}selected{{/customIf}}" data-responding-status="{{measurement.respondingStatus}}">
                                            <span class="icon mr-16"></span>
                                            <span class="devices-cont">
                                                <b class="device-type device-mc mc200m {{measurement.deviceClass.ECG}}"><b class="img"></b></b>
                                                <b class="device-type device-mp mp100 {{measurement.deviceClass.SPO2}}"><b class="img"></b></b>
                                                {{#if (useEtcBloodPressure)}}                       
                                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.RING_BLOOD_PRESSURE.IS_USE '===' true}}
                                                    <b class="device-type device-sl skylabs {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                                    {{/customIf}}
                                                    {{#customIf FUNCTION_ENVIRONMENT.MEASUREMENT.CHARM_BLOOD_PRESSURE.IS_USE '===' true}}
                                                    <b class="device-type device-sl charm {{measurement.deviceClass.RING_BLOOD_PRESSURE}}"><b class="img"></b></b>
                                                    {{/customIf}}
                                                {{else}}
                                                <b class="device-type device-mt mt100 {{measurement.deviceClass.TEMP}}"><b class="img"></b></b>
                                                {{/if}}
                                            </span>
                                            <span class="txt"></span>
                                        </button>
                                    </div>
                                    
    <!--                                <div class="btn-standby-cont">-->
    <!--                                    <button class="btn btn-standby">-->
    <!--                                        <span class="icon mr-16"></span>-->
    <!--                                        <span class="devices-cont">-->
    <!--                                            <b class="device-type device-mc"><b class="img"></b></b>-->
    <!--                                            <b class="device-type device-mp"><b class="img"></b></b>-->
    <!--                                            <b class="device-type device-mt"><b class="img"></b></b>-->
    <!--                                        </span>-->
    <!--                                        <span class="txt"></span>-->
    <!--                                    </button>-->
    <!--                                </div>-->
                                    <div class="vital-value-div fw-700">
                                        <div class="vital-value-cont vital-hr hr-status warning-hr {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowHr}}warning{{/if}}{{/customIf}}">
                                            <div class="top">
                                                <p class="gray-txt">bpm</p>
                                                <p class="title alarm-tit">HR</p>
                                                <div class="st-top-cont" data-colum="st">
                                                    <p>ST</p> <p class="ml-4" id="value-st">{{measurement.measurementAlarmSetting.nowValue.st}}</p> <span>mv</span>
                                                </div>
                                            </div>
                                            <div class="btm mt-4">
                                                <p class="range-cont">
                                                    <span class="span" id="max-hr">{{measurement.measurementAlarmSetting.heartRateMax}}</span>
                                                    <span class="span" id="min-hr">{{measurement.measurementAlarmSetting.heartRateMin}}</span>
                                                </p>
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <p class="value" id="value-hr">{{measurement.measurementAlarmSetting.nowValue.hr}}</p>
                                                {{else}}
                                                <p class="value" id="value-hr">-</p>
                                                {{/customIf}}
                                            </div>
                                        </div>
                                        <div class="vital-value-cont vital-resp resp-status warning-resp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowResp}}warning{{/if}}{{/customIf}}">
                                            <div class="top">
                                                <p class="gray-txt font-size-12">min</p>
                                                <p class="title">RESP</p>
                                            </div>
                                            <div class="btm mt-4">
                                                <p class="range-cont">
                                                    <span class="span" id="max-resp">{{measurement.measurementAlarmSetting.respMax}}</span>
                                                    <span class="span" id="min-resp">{{measurement.measurementAlarmSetting.respMin}}</span>
                                                </p>
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <p class="value" id="value-resp">{{measurement.measurementAlarmSetting.nowValue.resp}}</p>
                                                {{else}}
                                                <p class="value" id="value-resp">-</p>
                                                {{/customIf}}
                                            </div>
                                        </div>
                                        <div class="vital-value-cont vital-sp02 sp02-status warning-spo2 {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowSpo2}}warning{{/if}}{{/customIf}}">
                                            <div class="top">
                                                <p class="gray-txt font-size-12">%</p>
                                                <p class="title">Sp02</p>
                                            </div>
                                            <div class="btm mt-4">
                                                <p class="range-cont">
                                                    <span class="span"></span>
                                                    <span class="span" id="min-spo2">{{measurement.measurementAlarmSetting.spo2Min}}<span>
                                                </p>
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <p class="value" id="value-spo2">{{measurement.measurementAlarmSetting.nowValue.spo2}}</p>
                                                {{else}}
                                                <p class="value" id="value-spo2">-</p>
                                                {{/customIf}}
                                            </div>
                                        </div>
                                        <div class="vital-value-cont vital-temp temp-status warning-temp {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}{{#if measurement.emergencyInfo.yellowTemp}}warning{{/if}}{{/customIf}}">
                                            <div class="top">
                                                <p class="gray-txt font-size-12">°C</p>
                                                <p class="title">Temp</p>
                                            </div>
                                            <div class="btm mt-4">
                                                <p class="range-cont">
                                                    <span class="span" id="max-temp">{{measurement.measurementAlarmSetting.tempMax}}</span>
                                                    <span class="span" id="min-temp">{{measurement.measurementAlarmSetting.tempMin}}</span>
                                                </p>
                                                {{#customIf measurement.respondingStatus '!==' SOCKET_MEASUREMENT_CONST.RESPONSE.CODE.STAND_BY}}
                                                <p class="value" id="value-temp">{{measurement.measurementAlarmSetting.nowValue.temp}}</p>
                                                {{else}}
                                                <p class="value" id="value-temp">-</p>
                                                {{/customIf}}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="wave-wrap" style="width: 600px;">
                                    <div class="top" id="trend-legend"></div>
                                    <div style="position: relative">
                                        <div class="wave-cont hr-wave hr-status" id="trend-ecg"></div>
                                        {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                        <div style="display: flex; justify-content: space-between; position: absolute; top: 2px; right: 0px; padding: 0 10px 0 10px;">
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="prev">◀</button>
                                            </div>
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="next">▶</button>
                                            </div>
                                        </div>
                                        {{/customIf}}
                                    </div> 
                                    <div style="position: relative">
                                        <div class="wave-cont resp-wave resp-status" id="trend-resp"></div>  
                                        {{#customIf TREND_VIEW_MODE '!==' 'all'}}   
                                        <div style="display: flex; justify-content: space-between; position: absolute; top: 2px; right: 0px; padding: 0 10px 0 10px;">
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="prev">◀</button>
                                            </div>
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="next">▶</button>
                                            </div>
                                        </div>
                                        {{/customIf}}
                                    </div> 
                                    <div style="position: relative">
                                        <div class="wave-cont sp02-wave sp02-status" id="trend-spo2"></div>   
                                        {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                        <div style="display: flex; justify-content: space-between; position: absolute; top: 2px; right: 0px; padding: 0 10px 0 10px;">
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="prev">◀</button>
                                            </div>
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="next">▶</button>
                                            </div>
                                        </div>       
                                        {{/customIf}}
                                    </div> 
                                    <div style="position: relative">
                                        <div class="wave-cont temp-wave temp-status" id="trend-temp"></div> 
                                        {{#customIf TREND_VIEW_MODE '!==' 'all'}}
                                        <div style="display: flex; justify-content: space-between; position: absolute; top: 2px; right: 0px; padding: 0 10px 0 10px;">
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="prev">◀</button>
                                            </div>
                                            <div style="width: 42px; height: 21px; margin: 0 2px 0 2px;">
                                                <button type="button" class="button-for-control trend-move-button" data-event-value="next">▶</button>
                                            </div>
                                        </div>
                                        {{/customIf}}
                                    </div> 
                                </div>
                            </div>
                        </div>
                        
`;
export const dataTableForDetailReview = `
                        <style>
                            .chartScrollParent::-webkit-scrollbar{height: 15px;background: var(--disabled);}
                            .chartScrollParent::-webkit-scrollbar-thumb{background:var(--default);border-radius: 2px;background-clip: padding-box;border: 2px solid transparent;}
                            
                            .focus-div .strip-viewer-cont .alarm-caption-bar.none-alarm {
                                background: #89a;
                            }
                            .focus-div .strip-viewer-cont .alarm-caption-bar.none-alarm .alarm-title .alarm-text::before {
                                content: '';
                            }
                        </style>
                        <div class="graph-cont display-flex">
                            <div class="left-cont side-cont" style="position: relative;">
                                <button class="button-for-scroll btn-timeline btn-time-prev" type="button" data-value='-10'>
                                    <span class="icon-cont mr-4">
                                        <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                                        <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                                    </span> 
                                    Prev 
                                </button>
                                <div class="range-cont ecg-cont" style="height: 81px; justify-content: center;">
                                    <p class="txt-high">HR</p>       
                                </div>
                                <div class="range-cont resp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">RESP</p>     
                                </div>
                                <div class="range-cont sp02-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">SpO2</p>  
                                </div>
                                <div class="range-cont temp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">Temp</p>     
                                </div>
                                <div class="range-cont nbp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">NBP</p>    
                                </div>
                                <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="prev"><-</button>
                                <div class="button-for-scroll" data-value="-10" style="background-image:url(/assets/images/theme/thync/icon/scrollbar-left-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px; cursor: pointer"></div>
                            </div>
                            <div class="graph-area" style="width: 100%; overflow-x: hidden;">
                                <div id="trendChart" style="width:100%; height:100%;">챠트 처리중..</div>
                            </div>
                            <div class="right-cont side-cont" style="position: relative;">
                                <button class="button-for-scroll btn-timeline btn-time-next" type="button" data-value="10">
                                    Next 
                                    <span class="icon-cont ml-4">
                                        <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                                        <img src="/assets/images/theme/thync/arrow-graph-prev.svg" alt="왼쪽 화살표 아이콘" />
                                    </span> 
                                </button>
                                <div class="range-cont ecg-cont" style="height: 81px; justify-content: center;">
                                    <p class="txt-high">HR</p>    
                                </div>
                                <div class="range-cont resp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">RESP</p>       
                                </div>
                                <div class="range-cont sp02-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">SpO2</p>   
                                </div>
                                <div class="range-cont temp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">Temp</p>   
                                </div>
                                <div class="range-cont nbp-cont" style="height: 50px; justify-content: center;">
                                    <p class="txt-high">NBP</p>   
                                </div>
                                <button class="button-for-control btn-alarm-timeline" data-event-type="moveForArrhythmia" data-event-value="next"><-</button>
                                <div class='button-for-scroll' data-value='10' style="background-image:url(/assets/images/theme/thync/icon/scrollbar-right-arrow.png); background-repeat:no-repeat; background-position:center; background-color: #d8d8d8; height: 15px; cursor: pointer"></div>
                            </div>
                        </div>
                        <div class="strip-viewer-cont" style="padding: 10px;">
                            <div class="alarm-caption-bar none-alarm">
                                <p class="alarm-title display-flex fw-500">
<!--                                    <span class="img"></span>-->
                                    <span class="alarm-text">
<!--                                        <b>Alarm message</b> / -->
<!--                                        <b>mm-dd tt:mm:ss</b>-->
                                        <b id="contents-by-choice-arrhythmia-name">Monitoring</b>
                                    </span>                        
                                </p>
                                <div class="vital-value display-flex">
                                    <span class="span fw-500">Vital Record</span>
                                    <p class="p ml-8 font-size-14">
                                        <span class="span">
                                            HR :
                                            <b class="txt" id="contents-by-choice-arrhythmia-hr">-</b>
                                        </span>
                                        <span class="span">
                                            Resp:
                                            <b class="txt" id="contents-by-choice-arrhythmia-resp">-</b>
                                        </span>
                                        <span class="span">
                                            SpO2 :
                                            <b class="txt" id="contents-by-choice-arrhythmia-spo2">-</b>
                                        </span>
                                        <span class="span">
                                            Temp :
                                            <b class="txt" id="contents-by-choice-arrhythmia-temp">-</b>
                                        </span>
                                        <span class="span">
                                            NBP :
                                            <b class="txt" id="contents-by-choice-arrhythmia-nbp-systolic">-</b>/ <b class="txt" id="contents-by-choice-arrhythmia-nbp-diastolic">-</b> (<b class="txt" id="contents-by-choice-arrhythmia-nbp-pulse">-</b>)
                                        </span> 
                                        <span class="span">
                                            PVC :
                                            <b class="txt" id="contents-by-choice-arrhythmia-pvc">-</b>
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div class="strip-ten-cont" style="width: 1088px; height: 138px; margin-top: 10px; position: relative;">
                                <div id="stripFor100" style="width: 100%; height: 100%;"></div>
                                {{#if ACCOUNT.isZaid}}
                                <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                                <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 10px; left: 25px; cursor: pointer">II</div>
                                <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 20px; left: 25px; cursor: pointer">
<!--                                    <label class="radio-box-lead" style="padding: 3px;">-->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                        <span>I</span> -->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                                        <span>II</span>-->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                        <span>III</span>-->
<!--                                    </label>-->
                                    <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                                    <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                                    <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                                </div>
                                {{/if}}
                                <div style="position: absolute; right: 84px; top: 10px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="10">
                                        < 10 sec
                                    </button>
                                </div>
                                <div style="position: absolute; right: 10px; top: 10px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="10">
                                        10 sec >
                                    </button>
                                </div>
                            </div>
                            <div class="strip-mid-cont" style=" margin-top: 10px; position: relative;">
                                <div style="position: absolute; left: 85px; top: 5px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="middle">
                                        < 180 sec
                                    </button>
                                </div>
                                <div style="position: absolute; right: 8px; top: 97px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="middle">
                                        180 sec >
                                    </button>
                                </div>
                                <div id="stripForMiddle0" class="mid-strip" style="height: 42px;"></div>                    
                                <div id="stripForMiddle1" class="mid-strip mt-4" style="height: 42px;"></div>                   
                                <div id="stripForMiddle2" class="mid-strip mt-4" style="height: 42px;"></div>                      
                            </div>
                        </div>
`;
export const dataTableForDetailRecordingLayout = `
                        <style>
                            .none-alarm .alarm-caption .color-box {
                                background: var(--default);
                            }
                            .focus-div .strip-viewer-cont .alarm-caption-bar.none-alarm {
                                background: #89a;
                            }
                            .focus-div .strip-viewer-cont .alarm-caption-bar.none-alarm .alarm-title .alarm-text::before {
                                content: '';
                            }
                            .focus-div .alarm-list-cont .alarm-list.selected {
                                background: var(--text-typed);
                                color: var(--white);
                            }
                        </style>
                        <form id='searchForm'>
                        <input type="text" id="startDate" readonly="readonly" style="display: none">
                        <input type="text" id="endDate" readonly="readonly" style="display: none">
                        <input type="text" id="choiceEventDateTime" style="display: none" data-id="">
                        <input type='text' name='alarmCodeList' readonly="readonly" style="display: none" value="{{alarmCodeList}}">
                        </form>
                        <div style="width: 640px; border-right: 1px solid var(--select);">
                            <div class="display-flex" style="width: 100%; padding: 8px 8px 10px 32px; border-bottom: 1px solid var(--select);">
                                <span style="width: 60px;">
                                    <b style="font-size: var(--font-size-middle);
    color: var(--default);">Count</b>
                                </span>
                                {{#if ACCOUNT.isZaid}}
                                <span style="width: 123px; margin-left: 20px;">
                                    <b style="font-size: var(--font-size-middle);
    color: var(--default);">Alarm Time</b>
                                </span>
                                <span style="width: 55px; margin-left: 20px;">
                                    <b style="font-size: var(--font-size-middle);
    color: var(--default);">Lead</b>
                                </span>
                                {{else}}
                                <span style="width: 203px; margin-left: 20px;">
                                    <b style="font-size: var(--font-size-middle);
    color: var(--default);">Alarm Time</b>
                                </span>
                                {{/if}}
                                <span style="width: 235px;">
                                    <b style="font-size: var(--font-size-middle);
    color: var(--default);">Alarm Name</b>
                                </span>                                                                 
<!--                                <div class="display-flex sort-type">       -->
<!--                                    <p class="default-disable-color font-size-12 text-vertical-middle  p">병상선택</p>                    -->
<!--                                    <div class="select-box ward default-background" id="wardSelectBox">-->
<!--                                        <input type="hidden" class="check" name="">-->
<!--                                        <button type="button" class="label font-size-14  default-select-color font-weight-500 ">선택</button>-->
<!--                                        <ul class="option-list ward_option default-background font-size-14 default-select-color " style="display: none;"><li class="option-item default-background default-select-color" data-type="ward" data-ward-code="SEERS_GSR2">Thync병동</li><li class="option-item default-background default-select-color" data-type="ward" data-ward-code="SEERS_1JJA">신규병동1</li><li class="option-item default-background default-select-color" data-type="ward" data-ward-code="SEERS_Y62R">신규병동3</li><li class="option-item default-background default-select-color" data-type="ward" data-ward-code="SEERS_A0G9">신규병동4</li></ul> -->
<!--                                    </div>              -->
<!--                                </div>-->
                            </div>
                            <div class="alarm-list-cont" style="width: 100%; height: 307px; overflow-y: hidden;">
                                <ul class="recording-list" style="height: 240px;"></ul>
                                <ul class="pagination" id="recording-pagination" style="margin: 28px 0 28px 0"></ul>
                            </div>
                        </div>
                        <div class="strip-viewer-cont" style="padding: 10px;">
                            <div class="alarm-caption-bar none-alarm">
                                <p class="alarm-title display-flex fw-500">
<!--                                    <span class="img"></span>-->
                                    <span class="alarm-text">
<!--                                        <b>Alarm message</b> / -->
<!--                                        <b>mm-dd tt:mm:ss</b>-->
                                        <b id="contents-by-choice-arrhythmia-name">Monitoring</b>
                                    </span>                        
                                </p>
                                <div class="vital-value display-flex">
                                    <span class="span fw-500">Vital Record</span>
                                    <p class="p ml-8 font-size-14 arrhythmia-vital-record">
                                        <span class="span">
                                            HR :
                                            <b class="txt" id="contents-by-choice-arrhythmia-hr">-</b>
                                        </span>
                                        <span class="span">
                                            Resp:
                                            <b class="txt" id="contents-by-choice-arrhythmia-resp">-</b>
                                        </span>
                                        <span class="span">
                                            SpO2 :
                                            <b class="txt" id="contents-by-choice-arrhythmia-spo2">-</b>
                                        </span>
                                        <span class="span">
                                            Temp :
                                            <b class="txt" id="contents-by-choice-arrhythmia-temp">-</b>
                                        </span>
                                        <span class="span">
                                            NBP :
                                            <b class="txt" id="contents-by-choice-arrhythmia-nbp-systolic">-</b>/ <b class="txt" id="contents-by-choice-arrhythmia-nbp-diastolic">-</b> (<b class="txt" id="contents-by-choice-arrhythmia-nbp-pulse">-</b>)
                                        </span> 
                                        <span class="span">
                                            PVC :
                                            <b class="txt" id="contents-by-choice-arrhythmia-pvc">-</b>
                                        </span>
                                    </p>
                                    <p class="p ml-8 font-size-14 normal-vital-record" style="display: none">
                                        <span class="span">
                                            Value :
                                            <b class="txt" id="contents-by-choice-normal-value">-</b>
                                        </span>
                                        <span class="span">
                                            Min:
                                            <b class="txt" id="contents-by-choice-normal-min">-</b>
                                        </span>
                                        <span class="span">
                                            Max :
                                            <b class="txt" id="contents-by-choice-normal-max">-</b>
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div class="strip-ten-cont" style="width: 1088px; height: 138px; margin-top: 10px; position: relative;">
                                <div id="stripFor100" style="width: 100%; height: 100%;"></div>
                                {{#if ACCOUNT.isZaid}}
                                <input type="hidden" id="lead-{{measurement.measurementCode}}" value="2">
                                <input type="hidden" id="lead-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <input type="hidden" id="lead-parent-measurement-code-{{measurement.measurementCode}}" value="{{measurement.measurementCode}}">
                                <div class="contents-choice-lead" id="contents-choice-lead-{{measurement.measurementCode}}" style="position: absolute; width: 100px; top: 10px; left: 25px; cursor: pointer">II</div>
                                <div class="parent-radio-box-lead" style="display: none; background-color: #ffffff; border: 1px solid var(--primary); position: absolute; width: 120px; top: 20px; left: 25px; cursor: pointer">
<!--                                    <label class="radio-box-lead" style="padding: 3px;">-->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="1" data-unique-id="{{measurement.measurementCode}}" data-name="I">-->
<!--                                        <span>I</span> -->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" checked>-->
<!--                                        <span>II</span>-->
<!--                                    </label>-->
<!--                                    <label class="radio-box-lead" style="padding: 3px; margin-left: 5px;"> -->
<!--                                        <input type="radio" class="option-radio-box-lead" name="input-lead" value="3" data-unique-id="{{measurement.measurementCode}}" data-name="III">-->
<!--                                        <span>III</span>-->
<!--                                    </label>-->
                                    <p class="option-radio-box-lead" data-code="1" data-unique-id="{{measurement.measurementCode}}" data-name="I" style="width: 40px; text-align: center;">I</p>
                                    <p class="option-radio-box-lead selected" data-code="2" data-unique-id="{{measurement.measurementCode}}" data-name="II" style="width: 40px; text-align: center; ">II</p>
                                    <p class="option-radio-box-lead" data-code="3" data-unique-id="{{measurement.measurementCode}}" data-name="III" style="width: 40px; text-align: center;">III</p>
                                </div>
                                {{/if}}
                                <div style="position: absolute; right: 84px; top: 10px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="10">
                                        < 10 sec
                                    </button>
                                </div>
                                <div style="position: absolute; right: 10px; top: 10px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="10">
                                        10 sec >
                                    </button>
                                </div>
                            </div>
                            <div class="strip-mid-cont" style=" margin-top: 10px; position: relative;">
                                <div style="position: absolute; left: 85px; top: 5px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="prev" data-event-mode="middle">
                                        < 180 sec
                                    </button>
                                </div>
                                <div style="position: absolute; right: 8px; top: 97px; z-index: 100; width: 64px; height: 32px;">
                                    <button type="button" class="button-for-control strip-move-button" data-event-type="moveForEcgMove" data-event-value="next" data-event-mode="middle">
                                        180 sec >
                                    </button>
                                </div>
                                <div id="stripForMiddle0" class="mid-strip" style="height: 42px;"></div>                    
                                <div id="stripForMiddle1" class="mid-strip mt-4" style="height: 42px;"></div>                   
                                <div id="stripForMiddle2" class="mid-strip mt-4" style="height: 42px;"></div>                      
                            </div>
                        </div>
`;
export const dataTableForDetailRecording = `
                                {{#each datas}}
                                <li class="alarm-list {{alarmClass}}" data-event-date-time="{{eventDateTime}}" data-id="{{bioSignalEventId}}">
                                    <span class="numbering"><b>{{virtualNumber}}</b>/ <b>{{../totalCount}}</b></span>
                                    <span class="date" style="margin-left: 20px;">{{eventDateTime}}</span>
                                    {{#if ../ACCOUNT.isZaid}}
                                    <span class="lead" style="margin-left: 20px;">III</span>
                                    {{/if}}
                                    <span class="alarm-caption"{{#if ../ACCOUNT.isZaid}} style="margin-left: 30px"{{/if}}>
                                        <span class="color-box"></span>
                                        <div class="display-flex" style="width: 270px;">
                                            <span class="name">
                                            <span style="width: 260px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; justify-content: left">
                                            
    <!--                                        {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}-->
    <!--                                            <p>{{arrhythmiaType}}</p>-->
    <!--                                        {{else}}-->
    <!--                                            {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA}}-->
    <!--                                            <p>{{arrhythmiaType}}</p> -->
    <!--                                            {{else}}                   -->
    <!--                                            <p>{{parsingEventType}}</p>-->
    <!--                                            {{/customIf}}                                -->
    <!--                                        {{/customIf}}-->
                                            {{parsingForAlarmName}}
    </span>
                                        </div>
                                    </span>
                                </li>
                                {{/each}}
`;



export const dataTableForDetailRecordingLayoutOld = `
                        <style>
                            .recording-list-detail .btn-expand-wave.selected:after {
                                transition: ease-in-out 0.3s;
                                transform: rotate(180deg);
                            }                            
                            .recording-list-detail .wave > div > div::-webkit-scrollbar {
                                width: 3px;
                                height: 8px;
                            }
                            .recording-list-detail .wave > div > div::-webkit-scrollbar-thumb {
                                border-radius: 10px;
                                background: #ccc;
                            }
                            
                            .recording-list-detail .top {
                                display: flex;
                                align-items: center;
                                width: 100%;
                                height: 40px;
                                padding: 4px 24px 4px 24px;
                                border-bottom: 1px solid var(--select);
                                color: var(--select);
                                font-size: var(--font-size-middle);
                                font-weight: var(--font-weight-medium);
                            }
                            .recording-list-detail .wave {
                                display: none;
                                left: 0;
                                width: 100%;
                                height: 160px;
                                /*background: var(--gray-200);*/
                                border-bottom: 1px solid var(--select);
                            }
                            .recording-list-detail {
                                width: 100%;
                                height: auto;
                            }
                            
                            
                            
                            .recording-list-detail .btn-include-report {
                                display: flex;
                                align-items: center;
                                justify-content: flex-start;
                                width: 136px;
                                height: 32px;
                                /*margin-left: 48px;*/
                                padding: 0 8px;
                                border-radius: 4px;
                                color: var(--primary);
                                line-height: 1;
                            }
                            .recording-list-detail .btn-include-report .img:before {
                                display: block;
                                content: '';
                                width: 16px;
                                height: 16px;
                                mask-image: url(/assets/images/theme/thync/icon/report.svg);
                                mask-repeat: no-repeat;
                                mask-position: center;
                                mask-size: cover;
                                -webkit-mask-image: url(/assets/images/theme/thync/icon/report.svg);
                                -webkit-mask-repeat: no-repeat;
                                -webkit-mask-position: center;
                                -webkit-mask-size: cover;
                                background: var(--primary);
                            }
                            .recording-list-detail .toggle-button.btn-expand-wave {
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                width: 112px;
                                height: 32px;
                                /*margin-left: 9px;*/
                                padding: 4px 12px;
                                color: var(--primary);
                                line-height: 1;
                            }
                            .recording-list-detail .toggle-button {
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                position: relative;
                                width: 100%;
                                padding: 8px 32px 8px 68px;
                                border-radius: 4px;
                                color: var(--white);
                                font-weight: 500;
                            }
                            .recording-list-detail .btn-expand-wave:before {
                                display: block;
                                content: '파형 펼치기';
                            }
                            .recording-list-detail .btn-expand-wave:after {
                                display: block;
                                content: '';
                                width: 12px;
                                height: 6px;
                                mask-image: url(/assets/images/theme/thync/arrow.svg);
                                mask-repeat: no-repeat;
                                mask-position: center;
                                mask-size: cover;
                                -webkit-mask-image: url(/assets/images/theme/thync/arrow.svg);
                                -webkit-mask-repeat: no-repeat;
                                -webkit-mask-position: center;
                                -webkit-mask-size: cover;
                                background: var(--primary);
                                border-bottom: 1px solid #abc;
                            }
                        </style>
                        <input type="text" id="startDate" readonly="readonly" style="display: none">
                        <input type="text" id="endDate" readonly="readonly" style="display: none">
                        <div class="alarm-list-cont" style="width: 1762px">
                            <ul class='recording-list'></ul>
                            <ul class="pagination" id="recording-pagination" style="margin: 48px 0 55px"></ul>
                        </div>
`;
export const dataTableForDetailRecordingOld = `


                                {{#each bioSignalEventSimpleList}}
                                <li class="recording-list-detail " data-id="{{bioSignalEventId}}" style="width: 1762px">
                                    <div class="top toggle-list" style="width: 100%">
                                        <span class="numbering ml-12" style="width: 5%"><b>{{virtualNumber}}</b>/ <b>{{../totalCount}}</b></span>
                                        <span class="date" style="width: 10%">{{eventDateTime}}</span>
                                        <span class="alarm-caption-cont" style="width: 69%">
                                            <span class="alarm-caption">
                                                <span class="name">
                                                    {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p>
                                                    {{else}}
                                                        {{#customIf eventType "===" ../CONST.EVENT_TYPE.CODE.MANUAL_ARRHYTHMIA}}
                                                        <p>{{arrhythmiaType}}</p> 
                                                        {{else}}                   
                                                        <p>{{parsingEventType}}</p>
                                                        {{/customIf}}                                
                                                    {{/customIf}}
                                                </span>
                                            </span>
                                        </span>
                                        <span style="width: 8%">
                                            <button type="button" class="btn-include-report{{#customIf ../CONST.REPORT_TYPE.CODE.NONE "!==" report}} selected{{/customIf}}">
                                                <span class="img mr-8"></span>
                                                {{#customIf ../CONST.REPORT_TYPE.CODE.NONE "===" report}}
                                                <span class="txt">보고서에 포함</span>
                                                {{else}}
                                                <span class="txt include">보고서에 포함됨</span>
                                                {{/customIf}}
                                            </button>
                                        </span>
                                        <span style="width: 8%">
                                            <button type="button" class="btn-expand-wave toggle-button"></button>
                                        </span>
                                    </div>
                                    <div class="wave option-list">
            <!--                            <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1472px; height: 160px; "></div> 우측 부정맥 조건 있을때-->
                                        <div id="ecg-parent-{{bioSignalEventId}}" style="padding: 0px; margin: 0px; width: 1848px; height: 160px; "></div>
                                    </div>
                                </li>
                                
                                {{/each}}
`;