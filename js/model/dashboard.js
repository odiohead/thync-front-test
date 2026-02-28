"use strict";

export const successProcess = function(response, obj, passingParameter = null) {
    if(response != null) {
        let modalId = "customAlert";
        let button = {
            ok: {
                isUse: true,
                callback: [
                    {
                        name: modal.globalClose,
                        params: [modalId]
                    }
                ]
            },
            cancel: {isUse: false},
            del: {isUse: false}
        }
        let msg = `정상적으로 추가됐습니다`;
        if(obj.processType === "modify") {
            msg = `정상적으로 수정됐습니다`;
        }
        else if(obj.processType === "delete") {
            msg = `정상적으로 삭제됐습니다`;
        }
        for(let i = 0; i < passingParameter.callback.length; i++) {
            let temp = {
                name: passingParameter.callback[i].name,
                params: [...passingParameter.callback[i].params]
            }
            button.ok.callback.push(temp);
        }
        let initParameter = {
            msg: msg,
            id: modalId,
            isBackgroundClickForClose: false,
            button: button
        }
        Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        if(passingParameter.hasOwnProperty("id") === true) {
            modal.globalClose(passingParameter.id);
        }
    }
}