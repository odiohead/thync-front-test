"use strict";
export const html = `
    <div id="wrap" class="LOCALE_{{APP_LOCALE}}" style="width: 100%; z-index: 1">
        <header id="header" class="header">
            {{{header}}}
        </header>    
        <main id="wrap_content" class="content Thync">
            <div class="" id="main-contents"></div>
        </main>
    </div>   
`;