export const searching = `
                            {{LANGUAGE.BASE.MESSAGE.LOADING_DATA}}
`;
export const searchingCenter = `
    <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%;">
        {{LANGUAGE.BASE.MESSAGE.LOADING_DATA}}
    </div>
`;
export const not_found = `
                            {{LANGUAGE.BASE.MESSAGE.NO_DATA}}
`;
export const notFoundCenter = `
    <div class="contents-by-no-data" style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%;">
        {{LANGUAGE.BASE.MESSAGE.NO_DATA}}
    </div>
`;
// export const not_found =`<li class="list-detail display-flex" style="justify-content:center;"><b class="b">조회된 내역이 없습니다.</b></li>`;
export const loading = `
            <style>
            .rotate-img {animation: rotate_image 2s linear infinite;transform-origin: 50% 50%;}

            @keyframes rotate_image{
                100% {
                    transform: rotate(360deg);
                }
            }
            </style>
            <div style="z-index: 99999999; position: fixed; top: 0; left: 0; width: 100%; height: 100vh;">
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 640px; height: 640px; box-sizing: border-box; padding: 0px; margin: 0px;">
                    <img src="/assets/images/progress-blue.png" class="rotate-img" style="width: 500px; margin-top: 100px;">    
                </div>                
            </div>  
`;