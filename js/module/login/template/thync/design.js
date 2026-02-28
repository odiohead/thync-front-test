"use strict";
export const index = `
<div id="login_module_wrap">
    <div id="login_module_wrap_content" class="login_module_main" style="min-height: calc(100vh - 17px);">
        <div class="login_module_wrap_inner" style="padding: 214px 0">

            <div class="login_module_logo" style="display: flex; justify-content: center; align-items: center; margin:0 0 24px 0; padding: 0px; width: 360px; height: 100px;">
                <!-- 관리자 설정에서 첨부한 파일을 사용하게 수정, 반드시 색상이 적용되지 않은 투명 이미지로 처리 -->
                <img src="/js/module/login/assets/images/thync/logo_new.svg" alt="로고" style="filter: brightness(0) saturate(100%) invert(15%) sepia(77%) saturate(3101%) hue-rotate(197deg) brightness(93%) contrast(101%); width: 280px; height: 70px;">
<!--                 <img src="/assets/images/logo/SEERS/logo_login.svg" alt="로고" style="width: 256px; height: 80px;">-->
            </div>
            <div class="div-cont">
                <h4 class="h4">Patient Monitoring System</h4>
                <p class="gray-text mt-4 d-none">
                    * 이 페이지는 접근과 동시에 IP주소가 자동저장됩니다.<br>
                    관계자 이외에 접근시도는 해킹시도로 의심, 추적되어 불이익을 당할수도 있습니다.
                </p>
            </div>
            <form id="dataForm" autocomplete="off" class="login_module_login">
                <div class="login_module_input_container">
                    <input id="id_input" name="id_input" type="text" placeholder="{{LANGUAGE.LOGIN.MESSAGE.PLACEHOLDER.ID}}" class="check" maxlength="25"/>
                    <div class="invalid-feedback login_module_invalid-feedback" style="margin-left: 0px; margin-top: -20px; font-size: 10px; width: 200px;"></div>
                </div>
                <div class="login_module_input_container">
                    <input id="password_input" name="password_input" type="password" placeholder="{{LANGUAGE.LOGIN.MESSAGE.PLACEHOLDER.PASSWORD}}" class="check" maxlength="25"/>
                    <div class="invalid-feedback login_module_invalid-feedback" style="margin-left: 0px; margin-top: -20px; font-size: 10px; width: 200px;"></div>
                </div>

                <div class="login_module_check2">
                    <div class="login_module_input_wrap">
                        <input type="checkbox" id="login_userId" class="login_module_green_custom">
                        <label for="login_userId"></label>
                        <label for="login_userId" style="font-size: 12px;">{{LANGUAGE.LOGIN.MESSAGE.SAVE_ID}}</label>
                    </div>
                    {{#if FUNCTION_ENVIRONMENT.useAutoLogin}}
                    <div class="login_module_input_wrap">
                        <input type="checkbox" id="login_auto" class="login_module_green_custom">
                        <label for="login_auto"></label>
                        <label for="login_auto" style="font-size: 12px;">자동 로그인</label>
                    </div>
                    {{else}}
                    <div class="login_module_input_wrap">
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    </div>
                    {{/if}}
                </div>
                <div class="login_module_input_container" style="display: none" id="contentsByAccountType">
                    <select name="accountType">
                        <option value="1">간호사</option>
                        <option value="2">의사</option>
                        <option value="3">선별진료소</option>
                    </select>
                </div>
                <button type="button" id="login_btn">{{LANGUAGE.LOGIN.BUTTON.LOGIN}}</button>
            </form>

        </div>
    </div>

    <!--푸터-->
    <footer id="login_module_footer" class="login_container">
        <div class="login_module_company_info">
            <p class="login_module_copyright">COPYRIGHT 2018 © Seers Technology. ALL RIGHTS RESERVED.</p>
        </div>
    </footer>

</div>
`;