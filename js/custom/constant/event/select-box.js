"use strict";
/**
 * @file 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @version 0.0.1
 * @description 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @author zaid
 */
export const EVENT = {
    /**
     * custom selectbox 액션 이벤츠 처리 함수
     * @description 클릭 처리후 라벨에 표시까지 처리, 선택된 아이템을 콜백함수로 전달
     *              이후 처리부분은 각 컨트롤러에서 처리
     * @returns {void}
     */
    ON_CLICK: function(selectBoxClass = `.select-box`, selectOptionListClass = `.option-list`, selectOptionItemClass = `.option-item`, labelClass = `.label`, selectedClass = `selected`, optionItemClickCallback = null, activateCheckFunc = function(selectedObj) {
        return true;
    } ) {
        const _allClose = function(choiceObject) {
            $(selectBoxClass).each(function(index, item) {
                if (choiceObject !== item) {
                    if ($(item).hasClass(selectedClass) === true) {
                        $(item).removeClass(selectedClass);
                        $(item).find(selectOptionListClass).css(`display`, `none`);
                    }
                }
            });
        }

        // $(selectOptionListClass).children(".option-item:first-child").addClass("selected");
        CUSTOM.EVENT.HTML.push(selectBoxClass);
        $(selectBoxClass).off("click").on('click', function(e){
            etc.stopBubbling(e);
            // 열려있는 다른 셀렉트 박스 모두 닫기
            _allClose(this);
            if ($(this).hasClass("disabled") === false) {
                if (activateCheckFunc($(this)) === true) {
                    $(this).toggleClass(selectedClass);
                    $(this).children(selectOptionListClass).css("top",-3);
                    $(this).children(selectOptionListClass).width($(this).width());
                    $(this).children(selectOptionListClass).toggle();

                    if ($(this).find(".option-item").length>0) {
                        for (let i = 0; i < $(this).find(selectOptionItemClass).length; i++) {
                            if ($(this).find(selectOptionItemClass).eq(i).text() === $(this).find(".label").text().trim()) {
                                $(this).find(selectOptionItemClass).eq(i).addClass("selected")
                            }
                        }
                    }
                }
            }
        });
        CUSTOM.EVENT.HTML.push(`${selectBoxClass} ${selectOptionItemClass}`);
        $(`${selectBoxClass} ${selectOptionItemClass}`).off("click").on('click', function(e) {
            etc.stopBubbling(e);
            if ($(this).hasClass("disabled") === false && $(this).hasClass("selected") === false) {
                $(`${selectBoxClass} ${selectOptionItemClass}`).removeClass("selected");
                $(this).parent().parent().removeClass(selectedClass);
                $(this).parent(selectOptionListClass).toggle();
                $(this).parent().parent().find(labelClass).text($(this).text());
                $(this).addClass("selected");
                if (optionItemClickCallback !== null) {
                    optionItemClickCallback($(this));
                }
            }
            else{
                $(this).parents($(selectBoxClass)).toggleClass(selectedClass)
                $(this).parent().toggle();
            }
        });

        /*if($(selectBoxClass).length>0){
            for(let item of $(selectBoxClass)){
                console.log(typeof item)
            // for(let i=0; i<$(selectBoxClass).length; i++){
                // Object.entries($(selectBoxClass)[i].find(".option-item").data()).forEach(function([key,value]){
                //     if($(selectOptionItemClass).data(key) === `${selectValue}`){
                //         console.log(key,"여기")
                //         for(let j =0; i <key.length; j++){
                //             if(key[j] === key[j].toUpperCase()){
                //                 let prevUpperCase = key.substring(0,j);
                //                 let nextUpperCase = key.substring(j+1);
                //                 newKey = "data-" + prevUpperCase + "-" + key.substring(j,j+1).toLowerCase() + nextUpperCase;
                //             }
                //         }
                //         $(selectOptionListClass).children(`.option-item[${newKey}=${selectValue}]`).addClass("selected")
                //     }
                // });
            }
        }*/
    },
    CUSTOM_ON_CLICK : function(selectBoxClass, selectOptionListClass, selectOptionItemClass, labelClass, selectedClass = `selected`, optionItemClickCallback = null) {
        CUSTOM.EVENT.HTML.push(selectBoxClass);
        $(selectBoxClass).off("click").on('click', function(e){
            etc.stopBubbling(e);
            $(this).toggleClass(selectedClass);
            $(this).children(selectOptionListClass).css("top",-1);
            $(this).children(selectOptionListClass).width($(this).width());
            $(this).children(selectOptionListClass).show();
        });
        CUSTOM.EVENT.HTML.push(selectOptionItemClass);
        $(selectOptionItemClass).off("click").on('click', function(e){
            etc.stopBubbling(e);
            console.log(this);
            $(this).parent().parent(selectBoxClass).removeClass(selectedClass);
            $(this).parent(selectOptionListClass).toggle();
            $(this).parent().parent(selectBoxClass).find(labelClass).text($(this).text());
            if (optionItemClickCallback !== null) {
                optionItemClickCallback($(this));
            }
        });
    }
}