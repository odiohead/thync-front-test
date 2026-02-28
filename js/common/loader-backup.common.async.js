"use strict";

window.addEventListener('popstate', function () {
    Seers.Loader.controllerLoad();
});


Seers.Loader = {
    _controllerLoad: async function(controller, action, id, parameters = null) {
        // 페이지 새로고침의 경우 세팅이 안되니, 쿠키 확인 후 세팅
        GBL.ACCOUNT.REFRESH_SET();
        async function controllerLoad(controller, action) {
            let controllerObj = await import(`/js/controller/${controller}.js${ver_string}`);
            let obj = await controllerObj.promise();

            $('body').scrollTop();
            if(typeof obj[action] == "undefined") {
                GBL.DESIGN.LAYOUT.CLEAR();
                controllerLoad("error", "viewForNonAction");
            }
            else {
                url.setWindowHistoryStateUrl();
                GBL.CONTROLLER[controller] = obj;
                GBL.SITE_MENU.CHOICE_CONTROLLER = controller;
                GBL.DESIGN.SELECT_MENU(controller);

                // 인증이 필요한 action 인지 확인
                if(GBL.ACCOUNT.IS_RUN_ACTION(controller, action, obj.ignoreAuthAction) === true) {
                    process.pre();
                    if(typeof GBL.CONTROLLER.IS_PRE_LOADING[controller] == "undefined") {
                        if(obj.hasOwnProperty("pre") === true) {
                            GBL.CONTROLLER.IS_PRE_LOADING[controller] = await obj.pre();
                        }
                        else {
                            obj.pre = function() {
                                return new Promise(function (resolve, reject) {
                                    resolve(true);
                                })
                            }
                            GBL.CONTROLLER.IS_PRE_LOADING[controller] = await obj.pre();
                        }
                    }
                    if(obj.hasOwnProperty("preAction") === true) {
                        await obj.preAction();
                    }
                    else {
                        obj.preAction = function() {
                            return new Promise(function (resolve, reject) {
                                resolve(true);
                            })
                        }
                    }

                    let passingParameters = parameters;
                    if(passingParameters === null) {
                        passingParameters = history.state;
                    }
                    if(id !== null) {
                        obj[action](id, passingParameters);
                    }
                    else {
                        obj[action](passingParameters);
                    }
                    process.post();
                    // 실제 의도와 좀 다르게 움직여서 일단 사용 안함
                    // etc.hrefToSeersLink();

                    let log = `
                            =============== controllerLoad log ===============
                            state:::::::::::::, ${JSON.stringify(passingParameters)}
                            document.location.pathname:::::::::::::, ${document.location.pathname}
                            =================================================
                        `;
                    console.log(log);
                    console.log(`CONTROLLER ${controller} is LOAD OK`);
                    return true;

                }
                else {
                    // 인증이 필요함 에로 표시
                }
            }
            // try {
            //     let controllerObj = await import(`/js/controller/${controller}.js${ver_string}`);
            //     let obj = await controllerObj.promise();
            //
            //     $('body').scrollTop();
            //     if(typeof obj[action] == "undefined") {
            //         GBL.DESIGN.LAYOUT.CLEAR();
            //         controllerLoad("error", "viewForNonAction");
            //     }
            //     else {
            //         url.setWindowHistoryStateUrl();
            //         GBL.CONTROLLER[controller] = obj;
            //         GBL.SITE_MENU.CHOICE_CONTROLLER = controller;
            //         GBL.DESIGN.SELECT_MENU(controller);
            //
            //         // 인증이 필요한 action 인지 확인
            //         if(GBL.ACCOUNT.IS_RUN_ACTION(controller, action, obj.ignoreAuthAction) === true) {
            //             process.pre();
            //
            //             if(typeof GBL.CONTROLLER.IS_PRE_LOADING[controller] == "undefined") {
            //                 if(obj.hasOwnProperty("pre") === true) {
            //                     GBL.CONTROLLER.IS_PRE_LOADING[controller] = await obj.pre();
            //                 }
            //                 else {
            //                     obj.pre = function() {
            //                         return new Promise(function (resolve, reject) {
            //                             resolve(true);
            //                         })
            //                     }
            //                     GBL.CONTROLLER.IS_PRE_LOADING[controller] = await obj.pre();
            //                 }
            //             }
            //             let passingParameters = parameters;
            //             if(passingParameters === null) {
            //                 passingParameters = history.state;
            //             }
            //             if(id !== null) {
            //                 obj[action](id, passingParameters);
            //             }
            //             else {
            //                 obj[action](passingParameters);
            //             }
            //             process.post();
            //             // 실제 의도와 좀 다르게 움직여서 일단 사용 안함
            //             // etc.hrefToSeersLink();
            //
            //             let log = `
            //                 =============== controllerLoad log ===============
            //                 state:::::::::::::, ${JSON.stringify(passingParameters)}
            //                 document.location.pathname:::::::::::::, ${document.location.pathname}
            //                 =================================================
            //             `;
            //             console.log(log);
            //             console.log(`CONTROLLER ${controller} is LOAD OK`);
            //             return true;
            //
            //         }
            //         else {
            //             // 인증이 필요함 에로 표시
            //         }
            //     }
            // }
            // catch (error) {
            //     if(error.message.indexOf("module:") !== -1) {
            //         location.href = `/error.html?type=loading&src=${error.message.split("module:")[1]}`;
            //         return;
            //     }
            //     GBL.DESIGN.LAYOUT.CLEAR();
            //     // 에러가 발생햇는데, 기본 로딩중에 에러가 있다면 무한루프가 돌아서 최조일때만 되게 처리
            //     if(sessionStorage.getItem("error") === null) {
            //         // console.log("error.message:::::", error.message);
            //         // console.log("error.name:::::", error.name);
            //         // console.log("error.stack:::::", error.stack);
            //         // console.log("error.toString:::::", error.toString);
            //         sessionStorage.setItem("error", error.stack);
            //         process.error();
            //     }
            // }
        }

        // 컨트롤러 실행 전 실행 되는 함수는 반드시 실행되고, 컨트롤러가 실행되게 처리한다.
        process.preForOutOfControllerScope().then(
            async function () {
                // 레이아웃이 필요한 경우 레이아웃 모듈을 먼저 로딩한다.
                // example 브랜치에 있어야 할 것 같은데, 일단은 master에 추가해서 좀 지켜보자.
                let useLayoutLoading = false;
                if(GBL.DESIGN.LAYOUT.IS_USE(controller) === true) {
                    useLayoutLoading = true;
                }
                if(useLayoutLoading === true) {
                    // if(typeof GBL.MODULE.IS_LOADING['layout'] === "undefined") { // 이 값을 사용하지 않은 이유는 로그아웃 등으로 인한 레이아웃 제거등으로 인한 판단을 좀더 편하게 하기 위해
                    if(GBL.DESIGN.LAYOUT.EXIST === false) {
                        // sync 처리가 필요할 경우는 await 처리
                        GBL.MODULE.IS_LOADING['layout'] = await Seers.Loader.moduleLoad("layout", "index");
                    }
                    else {
                        // 이벤트 등록등 필요한 부분이 있을 경우가 있어 실행한다.
                        GBL.MODULE['layout'].setPostProcess();
                    }
                }
                else {
                    GBL.DESIGN.LAYOUT.CLEAR();
                }
                controllerLoad(controller, action).then(process.postForOutOfControllerScope())
            }
        );
    },

    directControllerLoad: function(controller, action) {
        Seers.Loader._controllerLoad(controller, action);
    },

    controllerLoad: function () {
        let state = history.state;
        let controller = GBL.DESIGN.DEFAULT_CONTROLLER;
        let action = `index`;
        let id = null;
        let parameters = null;
        if (document.location.pathname !== `/`) {
            let path = document.location.pathname;
            let search = document.location.search;
            let tempPath = path.split(`/`);
            controller = tempPath[1];
            if (typeof tempPath[2] != `undefined` && String.isNullOrWhitespace(tempPath[2]) === false ) {
                action = tempPath[2];
            }
            if (typeof tempPath[3] != `undefined`) {
                if(tempPath[3] !== ``) {
                    id = tempPath[3];
                }
            }
            if (search !== ``) {
                parameters = String.getUrlParam(search);
            }
        }
        Seers.Loader._controllerLoad(controller, action, id, parameters);
    },

    moduleLoad: async function (module = "alert", action = "index", parameter = null) {
        // 페이지 새로고침의 경우 세팅이 안되니, 쿠키 확인 후 세팅
        GBL.ACCOUNT.REFRESH_SET();

        async function moduleLoad(module, action, parameter) {

            let moduleObj = await import(`/js/module/${module}/controller.js${ver_string}`);
            let obj = await moduleObj.promise();

            if (typeof obj[action] == "undefined") {
                Seers.Loader.directControllerLoad("error", "viewForNonModuleAction");
            } else {

                if (typeof GBL.MODULE.IS_PRE_LOADING[module] == "undefined") {
                    console.log("module.obj.hasOwnProperty(\"pre\") === true::::::::::::", obj.hasOwnProperty("pre"));
                    if (obj.hasOwnProperty("pre") === true) {
                        GBL.MODULE.IS_PRE_LOADING[module] = await obj.pre();
                    } else {
                        obj.pre = function () {
                            return new Promise(function (resolve, reject) {
                                resolve(true);
                            })
                        }
                        GBL.MODULE.IS_PRE_LOADING[module] = await obj.pre();
                    }
                }

                GBL.MODULE[module] = obj;
                obj[action](parameter);
                // 실제 의도와 좀 다르게 움직여서 일단 사용 안함
                // etc.hrefToSeersLink();

                console.log(`MODULE ${module} is LOAD OK`);
                return true;
            }
            // try {
            //     let moduleObj = await import(`/js/module/${module}/controller.js${ver_string}`);
            //     let obj = await moduleObj.promise();
            //
            //     if (typeof obj[action] == "undefined") {
            //         Seers.Loader.directControllerLoad("error", "viewForNonModuleAction");
            //     } else {
            //
            //         if (typeof GBL.MODULE.IS_PRE_LOADING[module] == "undefined") {
            //             console.log("module.obj.hasOwnProperty(\"pre\") === true::::::::::::", obj.hasOwnProperty("pre"));
            //             if (obj.hasOwnProperty("pre") === true) {
            //                 GBL.MODULE.IS_PRE_LOADING[module] = await obj.pre();
            //             } else {
            //                 obj.pre = function () {
            //                     return new Promise(function (resolve, reject) {
            //                         resolve(true);
            //                     })
            //                 }
            //                 GBL.MODULE.IS_PRE_LOADING[module] = await obj.pre();
            //             }
            //         }
            //
            //         GBL.MODULE[module] = obj;
            //         obj[action](parameter);
            //         // 실제 의도와 좀 다르게 움직여서 일단 사용 안함
            //         // etc.hrefToSeersLink();
            //
            //         console.log(`MODULE ${module} is LOAD OK`);
            //         return true;
            //     }
            // } catch (error) {
            //     if(error.message.indexOf("module:") !== -1) {
            //         location.href = `/error.html?type=loading&src=${error.message.split("module:")[1]}`;
            //         return;
            //     }
            //     GBL.DESIGN.LAYOUT.CLEAR();
            //     // 에러가 발생햇는데, 기본 로딩중에 에러가 있다면 무한루프가 돌아서 최조일때만 되게 처리
            //     if(sessionStorage.getItem("error") === null) {
            //         console.log("error.message:::::", error.message);
            //         console.log("error.name:::::", error.name);
            //         console.log("error.stack:::::", error.stack);
            //         console.log("error.toString:::::", error.toString);
            //         sessionStorage.setItem("error", error.stack);
            //         process.error();
            //     }
            // }
        }

        return moduleLoad(module, action, parameter).then(response => {return response;});
    },


    goMove: function(title = "seers", ctl = "login", action = null, id = null, parameter = null, fullUrl = null) {
        let link = "";
        link += "/" + ctl;
        if(action != null) {
            link += "/" + action;
        }
        if(id != null) {
            link += "/" + id;
        }
        if(fullUrl !== null) {
            link = fullUrl;
        }
        history.pushState(parameter, title, link);
        // history.pushState(parameter, title, "?controller=" + ctl + "&action=" + action);
        Seers.Loader.controllerLoad();
    }
}