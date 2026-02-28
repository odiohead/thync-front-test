
export const closed = function(code = null, today = false) {
    let key = `${code}_popup`;
    if(today !== false) {
        CookieHelper.set(key, "popup", today);
    }
    $(`#${key}`).remove();
}


export const isVisible = function(key, value) {
    // 사용여부
    if(value.use === false) {
        return false;
    }

    // 노출기간
    if(value.now < value.begin || value.now > value.end) {
        return false;
    }

    // 노출되고 있는지 확인
    if ($(`#${value.code}_popup`).length > 0) {
        return false;
    }

    // 노출페이지
    if(value.viewPage != null) {
        let check = false;
        if (value.viewPage.length > 0) {
            for(let i = 0; i < value.viewPage.length; i++) {
                if(value.viewPage[i] == document.location.pathname) {
                    check = true;
                }
            }
        }
        else {
            check = true;
        }
        if(check === false) {
            return false;
        }
    }

    let id = `${value.code}_popup`;
    if(CookieHelper.get(id) != null && CookieHelper.get(id) != undefined) {
        return false;
    }
    return true;
}