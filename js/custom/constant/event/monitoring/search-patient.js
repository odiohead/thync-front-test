"use strict";
/**
 * @file 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @version 0.0.1
 * @description 모니터링 > index에서 사용되는 이벤트관련 정의 파일
 * @author zaid
 */

const {API: MEASUREMENT_API} = await import(`/js/custom/constant/data-init/api/measurement.js${ver_string}`);
const {CONST: MEASUREMENT_CONST} = await import(`/js/custom/constant/measurement.js${ver_string}`);

export const EVENT = {
    'SEARCH_PATIENT': async function() {
        const dataTableForPatient = `
            <div class='wrap_inner'>
               {{#each searchParamsList.measurementInfoSimpleList}}
                <p data-measurement-code = '{{measurementCode}}' class = 'btn_search_list'>
                    <span>{{maskingName name 'O'}}</span>
                    (<span>{{age}}</span>.<span>{{gender}}</span>).
                    <span>{{patientCode}}</span>.
                    <span>{{ward}}</span>.
                    <span>{{sickRoom}}</span>호실.
                    <span>{{sickBed}}</span>병상
                </p>
               {{/each}}
            </div>
        `;
        // 회원 등록 클릭
        CUSTOM.EVENT.HTML.push(".patient-add-btn");
        $(".patient-add-btn").css(`cursor`, `pointer`);
        $(".patient-add-btn").off("click").click(function (e) {
            etc.stopBubbling(e);
            etc.move(`/patient/register`);
        });
        // 회원 검색
        CUSTOM.EVENT.HTML.push("#search-patient");
        $("#search-patient").off("submit").on("submit", async function(e) {
            etc.stopBubbling(e);
            const searchTxt = $(`#search-keyword`).val();
            const passingParams = {
                requester: GBL.ACCOUNT.INFO.userCode,
                organizationCode: GBL.ACCOUNT.INFO.organizationCode,
                search: searchTxt,
                measurementStatusList: [MEASUREMENT_CONST.STATUS.CODE.WAITING, MEASUREMENT_CONST.STATUS.CODE.RECODING_START],
            }
            const searchList =  custom.request.api(MEASUREMENT_API.SELECT_MEASUREMENT_INFO_LIST, passingParams);
            if (searchList.result) {
                if (searchList.measurementInfoSimpleList !== null){
                    $(".search_patient").html(``);
                    const passingParamsAdd ={
                        searchParamsList : searchList
                    };
                    etc.setHtmlParsing($(`.search_patient`), dataTableForPatient, passingParamsAdd);
                    $(".search_patient").show();
                    CUSTOM.EVENT.HTML.push(`.btn_search_list`);
                    $(`.btn_search_list`).off(`click`).click(function(e) {
                        etc.stopBubbling(e);
                        etc.move(`/monitoring/vital?measurementCode=${$(this).attr(`data-measurement-code`)}`);
                        $(`.search_patient`).hide();
                    });
                }
                else {
                    let passingParameter = {
                        time: 3000,
                        text: `해당되는 환자가 없습니다`,
                        loader: false,
                        bg: "bgRed",
                        position: `top-center`
                    }
                    Seers.Loader.moduleLoad("toast-message", "index", passingParameter);
                    $(`.search_patient`).hide();
                }
            }
        });

        // 검색 초기화 버튼
        etc.formSubmitForInit({
            'parent': `.common-search-input`,
            'input': `.search-input-enter`
        }, function() {
            $(`.pop.search_patient .wrap_inner`).html(``);
            $(`.pop.search_patient`).hide();
        });
    }
}