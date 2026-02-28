export const subMenu = `
            <div class="container">
                <div class="title">
                    <div>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/header/clinic.svg" alt="사람모양 아이콘">
                        </div>
                        <h2>관리</h2>
                    </div>
                    <p>병동 및 환자를 관리하고, 장치를 등록합니다.</p>
                </div>
    
                <div class="management_list" id="subMenu">
                    <div class="list off" data-info='{"datas": ["ward"]}' onclick="etc.move('/ward/index');" style="cursor: pointer">
                        <p>병동관리</p>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/right_arrow.svg" alt="오른쪽 화살표">
                        </div>
                    </div>
    
                    <div class="list off" data-info='{"datas": ["device"]}' onclick="etc.move('/device/index');" style="cursor: pointer">
                        <p>장치관리</p>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/right_arrow.svg" alt="오른쪽 화살표">
                        </div>
                    </div>
    
                    <div class="list off" data-info='{"datas": ["measurement"]}' onclick="etc.move('/measurement/index');" style="cursor: pointer">
                        <p>측정관리</p>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/right_arrow.svg" alt="오른쪽 화살표">
                        </div>
                    </div>
    
                    <div class="list off" data-info='{"datas": ["history"]}' onclick="etc.move('/history/index');" style="cursor: pointer">
                        <p>측정이력관리</p>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/right_arrow.svg" alt="오른쪽 화살표">
                        </div>
                    </div>
    
                    <div class="list off" data-info='{"datas": ["gateway"]}' onclick="etc.move('/gateway/index');" style="cursor: pointer; display: none" id="contentsBySubMenuGateway">
                        <p>장비관리</p>
                        <div>
                            <img src="/assets/images/theme/{{THEME}}/img/right_arrow.svg" alt="오른쪽 화살표">
                        </div>
                    </div>
                </div>
            </div>
`;