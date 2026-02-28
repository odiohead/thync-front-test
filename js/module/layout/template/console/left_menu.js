"use strict";
export const html = `
        
        <ul class="main_depth gnb" id="side-menu" style="width: 60px;">
            <li class="gnb_list off" data-info='{"datas": ["monitoring", "monitoringView","arteriotony","monitoring_room"]}' data-location="/monitoring/index">
                <a class="link" style="cursor: pointer">
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/monitoring.svg" alt="모니터 아이콘">-->
                    <span>모니터링</span>
                </a>
            </li>
            <li class="gnb_list off" data-info='{"datas": ["ward", "device", "measurement", "gateway", "history"]}' data-location="/ward/index">
                <a class="link" style="cursor: pointer">
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/clinic.svg" alt="사람모양 아이콘">-->
                    <span>관리</span>
                </a>
            </li>
<!--            <li class="list off" data-info='{"datas": ["fullMonitoring"]}' id="buttonForDashboard">-->
<!--                <a class="link" style="cursor: pointer">-->
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">-->
<!--                    <span>대시보드</span>-->
<!--                </a>-->
<!--            </li>-->

<!--            <li class="list off" data-info='{"datas": ["fullMonitoring"]}' id="buttonForDashboard1">-->
<!--                <a class="link" style="cursor: pointer">-->
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">-->
<!--                    <span>대시보드1</span>-->
<!--                </a>-->
<!--            </li>-->
<!--            <li class="list off" data-info='{"datas": ["fullMonitoring"]}' id="buttonForDashboard2">-->
<!--                <a class="link" style="cursor: pointer">-->
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">-->
<!--                    <span>대시보드2</span>-->
<!--                </a>-->
<!--            </li>  -->
<!--            <li class="list off" data-info='{"datas": ["fullMonitoring"]}' id="buttonForDashboard3">-->
<!--                <a class="link" style="cursor: pointer">-->
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">-->
<!--                    <span>대시보드</span>-->
<!--                </a>-->
<!--            </li>      -->
            <li class="gnb_list off" data-info='{"datas": ["dashboard"]}' data-location="/dashboard/index">
                <a class="link" style="cursor: pointer">
<!--                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">-->
                    <span>대시보드</span>
                </a>
            </li>   
            {{#if ACCOUNT.isZaid}}
            <li class="gnb_list off" data-info='{"datas": ["fullMonitoringRoom"]}' id="buttonForDashboardRoom" data-callback="DASHBOARD_ROOM_OPEN">
                <a class="link" target="_blank" style="cursor: pointer">
                    <span>병실</span>
                </a>
            </li>  
            {{/if}}
<!--            <li class="gnb_list off" data-info='{"datas": ["fullMonitoring"]}' id="buttonForDashboard4">-->
<!--                <a class="link" style="cursor: pointer">-->
<!--&lt;!&ndash;                    <img src="/assets/images/theme/{{THEME}}/img/header/dashboard.svg" alt="대시보드 아이콘">&ndash;&gt;-->
<!--                    <span>대시보드</span>-->
<!--                </a>-->
<!--            </li>            -->
            {{#if FUNCTION_ENVIRONMENT.useMessage }}
            <li class="gnb_list off" data-info='{"datas": ["message"]}' data-location="/message/index">
                <a class="link" style="cursor: pointer">
                    <span>메세지</span>
                </a>
            </li>
            {{/if}}
        </ul>
`;