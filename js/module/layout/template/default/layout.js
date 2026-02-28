"use strict";
export const html = `
    <div class="pet_container"> 
        <!-- header -->
        <header>
            {{{header}}}
        </header>
        <!-- //header -->
        
        <!-- container -->
        <div class="main_container">
            <!-- nav -->
            <nav>
                {{{leftMenu}}}
            </nav>
            <!-- //nav -->
            <!-- inner_container -->
            <div class="inner_container" id="parent-contents">
                <div class="badge_warp" id="page-header"></div>
                <div class="content" id="main-contents"></div>
            </div>
            <!-- // inner_container -->
        </div>
        <!-- // container -->
    </div>
    <!-- // parent container -->         
`;