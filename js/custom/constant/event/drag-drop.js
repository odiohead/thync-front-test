"use strict";
/**
 * @file 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @version 0.0.1
 * @description 전체 메뉴에서 사용되는 셀렉트 박스 이벤트 정의 파일
 * @author teo
 */
export const EVENT = {
    /**
     * custom selectbox 액션 이벤츠 처리 함수
     * @description 클릭 처리후 라벨에 표시까지 처리, 선택된 아이템을 콜백함수로 전달
     *              이후 처리부분은 각 컨트롤러에서 처리
     * @returns {void}
     */
    SET_DRAG_EVENT: function(dragClass = `.drag-drop`, dropCallback = null ) {
        CUSTOM.EVENT.HTML.push(dragClass);
        let dragItem = null;
        $(dragClass).off("dragstart").on("dragstart", function(event) {
            console.log("============dragstart============");
            dragItem = $(this);
            // event.stopPropagation();
        });
        $(dragClass).off("dragover").on("dragover", function(event) {
           etc.stopBubbling(event,"action")//drop 이벤트를 받기 위해서는 필수로 처리해줘야함

           // console.log("============dragover============");
            // event.stopPropagation();
        });
        $(dragClass).off("drop").on("drop", function(event) {
            let dropItem = $(this);
            if(dropCallback !== null){
                dropCallback(dragItem , dropItem);
            }
        });

    }
}