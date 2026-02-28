"use strict";
export const header =`
<div class="display-flex header-detail-monitoring">
    <div class="default-system-color Bold font-size-22 header-detail-title">
        <h2 class="fw-700">모니터링</h2>
    </div> 
    <div class="display-flex sort-type">       
        <p class="default-disable-color font-size-12 text-vertical-middle  p" >환자 정렬방식</p>                    
        <div class="select-box sort-type-select default-background">
            <input type="hidden" class="check" name="" id="">
            <button type="button" class="label font-size-14  default-select-color font-weight-500" id="">실시간 위험도 순서로 정렬</button>
            <ul class="option-list ward_option default-background font-size-14 default-select-color " id="contentsForSelectWardOption" style="">
                <li class="option-item default-background default-select-color" data-code="1">실시간 위험도 순서로 정렬</li>
                <li class="option-item default-background default-select-color" data-code="2">병실별로 정렬</li>                     
            </ul>
        </div>                
    </div>
    <div class="display-flex view-type">
        <p class="default-disable-color font-size-12 text-vertical-middle p">View Mode</p>     
        <div class="display-flex view-type-button">
            <span class="img-btn card-view-btn" ></span>
            <span class="img-btn list-view-btn" ></span>
        </div>            
    </div>
    <div class="display-flex monitor-status " style="padding-top: 8px;">
        <p class="p default-disable-color font-size-12 text-vertical-middle">모니터링 현황</p>        
        <div class="bar-chart " style="margin-left: 16px;">
            <div class="bar-chart-value bar-chart-background monitor-data" style="width:87%;"></div>
        </div>
        <p class="p  default-data-color font-size-12 bar-chart-text " >87%</p>
        <p class="p  font-size-12 default-disable-color status" style="margin-left: 23px;"><span class="default-data-color display-contents">34</span> / <span class="display-contents">39</span> bed</p>        
    </div>
    <div class="display-flex patient-search">
        <div class="default-background common-search-input">
            <img class="search-icon" src="/assets/images/theme/{{THEME}}/icon/search.png">
            <input type="text" class="font-size-14 font-weight-500 search-input-enter " placeholder="환자명 혹은 환자코드를 입력해 주세요">
        </div>
        <div class="display-flex bar-chart-background header-info-color patient-add-btn"><img class="img" src="/assets/images/theme/{{THEME}}/icon/sign-up.png"><p class="font-size-14 font-weight-500 p">신규환자 등록</p></div>          
    </div>     
</div>
`;

export const index = `
<section class="monitoring-cont card">
    <article>
         <div class="toggle-list selected emergency">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                    Current alarm
                    <span class="span">(<b class="alarm-count">13</b>)</span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type emergency-alarm">
                        <span class="dot"></span>
                        *** Red alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type urgency-alarm">
                        <span class="dot"></span>
                        ** Orange alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type less-urgency-alarm">
                        <span class="dot"></span>
                        * Yellow alarm :
                        <span class="count-number">2</span>
                    </p>      
                </div>
            </div> 
             <div class="option-list" id="">
                <div class="patient-card-list" id="emergencyListView">
                       
                </div>
                <div class="patient-card-list" id="orangeListView">
                           
                </div>
                <div class="patient-card-list" id="yellowListView">
                           
                </div>           
            </div>
                 
        </div>
        <div class="toggle-list selected vitalize monitoring">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                    Monitoring
                    <span class="span">(<b class="alarm-count">13</b>)</span>
                </p>
            </div>    
            <div class="patient-card-list option-list" id="monitoringListView">
                             
            </div>           
        </div>      
        <div class="toggle-list selected vitalize">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">
                    <span><b>1302</b> 호실</span>
                    <span class="span">(<b class="alarm-count">13</b>)</span>
                    <span class="room-number">
                        <b>6</b> 인실
                    </span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type emergency-alarm">
                        <span class="dot"></span>
                        *** Red alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type urgency-alarm">
                        <span class="dot"></span>
                        ** Orange alarm :
                        <span class="count-number">2</span>
                    </p>     
                    <p class="alarm-type less-urgency-alarm">
                        <span class="dot"></span>
                        * Yellow alarm :
                        <span class="count-number">2</span>
                    </p>      
                </div>
            </div>  
            <div class="patient-card-list option-list" id="monitoringListView2">
                
               
            </div>        
        </div>
        <div class="toggle-list selected vitalize emergency">
            <div class="toggle-button">
                <p class="alarm-title">
                    <img class="img" src="/assets/images/theme/thync/icon/bed.svg" alt="">
                    <span><b>1303</b> 호실</span>
                    <span class="span">(<b class="alarm-count">13</b>)</span>
                    <span class="room-number">
                        <b>6</b> 인실
                    </span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type ">
                        <span class="dot"></span>
                        *** Red alarm :
                        <span class="count-number">0</span>
                    </p>     
                    <p class="alarm-type ">
                        <span class="dot"></span>
                        ** Orange alarm : 
                        <span class="count-number">0</span>
                    </p>     
                    <p class="alarm-type ">
                        <span class="dot"></span>
                        * Yellow alarm :
                        <span class="count-number">0</span>
                    </p>      
                </div>
            </div>          
        </div>
    </article>
 </section>
`;

export const patientCard =`
{{#each patientList}}    
    {{#if patientInfo}}
        <div class="patient-card {{alarmType}}">                    
            <div class="card-header-view display-flex " >                
                <p class="alarm-text">{{alarmTypeText}}</p>
                <p class="alarm-count-text">
                    <span class="bell-icon"></span>+ 
                    <span class="num">20</span>
                </p>
            </div>
            <div class="card-patient-info "> 
                <div class="display-flex hospital-info">
                    <p class="fw-700 font-size-16 card-ward-info"><span>0000</span></p>               
                    <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>         
                    <p class="font-size-12 card-mrn-info" >0000000000</p>      
                    <p class="card-ews-info"><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16">00</span></p>                   
                </div>  
                <div class="display-flex patient-device-info">
                   <div class="patient-name">
                        <span>김이박 (M,99)</span>
                   </div>                                              
                   <div class="display-flex  patient-device-status">
                       <p class="img offline-mc"  alt="battery icon">             
                       <p class="img online-mp"  alt="battery icon">                
                       <p class="img low-battery-mt"  alt="battery icon">  
                   </div>                       
                </div>             
                <div class="display-flex vital-info">
                    <div class=" vital-info-left" > 
                        <div class="card-alarm-contents "> 
                            <p class="p ">
                                 <span class="span ">HR</span>    
                                 <span class="fw-700 float-end">-</span>   
                            </p>                            
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">RESP</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                               <span class="span ">SpO2</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>                        
                    </div>
                    <div class="vital-info-right" >                        
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">PVC</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                                <span class="span" style="">Temp </span>
                                <span class="fw-700 float-end"><span>37.0</span>°C</span>    
                            </p>
                           
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                                <span class="span nbp-cont" style="">NBP</span>
                                <span  class="fw-700 float-end">
                                    <b class="fw-700 text-right">167</b>/
                                    <b class="fw-700 text-right">54</b>(
                                    <b class="fw-700 text-right">99</b>)
                                </span>  
                            </p>
                        </div>
                    </div>     
                </div>
            </div>
        </div>
    {{else}}
         <div class="patient-card empty">                    
            <div class="card-header-view display-flex " >                
                <p class="alarm-text">empty</p>
            </div>
            <div class="no-patient-info"> 
                <div class="display-flex hospital-info">
                    <p class="fw-700 font-size-16 card-ward-info"><span>0000</span></p>               
                    <p class="card-bed-info"><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>           
                    <p class="card-ews-info"><span class="font-size-12" style="text-align: right;padding-right: 10px;">지정되지 않음</span></p>                   
                </div>                                
                <div class="display-flex" style="width: 100%;height: 128px;align-items: center;margin: auto;">
                    <button class="patient-add-btn">+ 신규환자 등록</button>  
                </div>
            </div>
        </div>
    {{/if}}
{{/each}}
`;


export const patientCard222 =`
{{#each patientList}} 
    {{#if patientInfo}}
        <div class="patient-card">                    
            <table class="content-info-table ">
                <colgroup>
                    <col style="width: 70px;"> 
                    <col style="width: 58px;">
                    <col style="width: 86px;">  
                    <col style="width: 74px;">
                </colgroup>
                <tbody class="fw-400 default-select-color tbody ">
                    <tr style="height: 32px;">    
                        <td colspan="4" class="td {{alarmType}}" style="border-radius: 4px 4px 0px 0px;">  
                            <div class="default-alarm-color card-header-view display-flex">
                                <p class="alarm-text">{{alarmTypeText}}</p>
                                <p class="alarm-count-text">
                                    <span class="bell-icon"></span>+ 
                                    <span class="num">20</span>
                                </p>
                            </div>                               
                        </td>                           
                    </tr>
                    <tr style="height: 32px;">    
                        <td class="td border-right border-bottom">
                            <p class="fw-700 font-size-16">0000</p>
                        </td>
                        <td class="td border-right border-bottom"> 
                            <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                         <td class="td border-right border-bottom">
                            <p class="font-size-12" >0000000000</p>
                        </td>
                         <td class="td border-bottom">
                            <p><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                    </tr>
                    <tr style="height: 40px;">    
                        <td class="td border-right border-bottom" colspan="2">
                            <p>김이박 (M,99)</p>
                        </td>
                        <td class="td border-bottom" colspan="2">
                           <div class="display-flex  patient-device-status">
                               <p class="img offline-mc"  alt="battery icon">             
                               <p class="img online-mp"  alt="battery icon">                
                               <p class="img low-battery-mt"  alt="battery icon">  
                           </div>
                        </td>                                  
                    </tr>
                    <tr style="height: 88px;" class="device-value" >    
                        <td class="font-size-12 td" colspan="2" style="border-right: none;border-radius: 0px 0px 0px 4px;" >
                            <div class=" " style="padding: 16px 16px;" > 
                                <div class="card-alarm-contents "> 
                                    <p class="p ">
                                         <span class="span ">HR</span>    
                                         <span class="fw-700 float-end">-</span>   
                                    </p>                            
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                       <span class="span ">RESP</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>   
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p ">
                                       <span class="span ">SpO2</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>   
                                </div>                        
                            </div>                      
                        </td> 
                        <td class="font-size-12 td" colspan="2"  style="border-radius: 0px 0px 4px 0px;">
                            <div class="" style="padding: 20px 16px;">                        
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                       <span class="span ">PVC</span>   
                                       <span class="fw-700 float-end">-</span>   
                                    </p>
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p warning">
                                        <span class="span" style="">Temp </span>
                                        <span class="fw-700 float-end"><span>37.0</span>°C</span>    
                                    </p>
                                   
                                </div>
                                <div class="card-alarm-contents">
                                    <p class="p ">
                                        <span class="span nbp-cont" style="">NBP</span>
                                        <span  class="fw-700 float-end">
                                            <b class="fw-700 text-right">167</b>/
                                            <b class="fw-700 text-right">54</b>(
                                            <b class="fw-700 text-right">99</b>)
                                        </span>  
                                    </p>
                                </div>
                            </div>                      
                        </td>                                                                 
                    </tr>
                </tbody>
            </table> 
        </div>
    {{else}}
         <div class="patient-card empty">                    
            <table class="content-info-table ">
                <colgroup>
                    <col style="width: 70px;"> 
                    <col style="width: 58px;">
                    <col style="width: 86px;">  
                    <col style="width: 74px;">
                </colgroup>
                <tbody class="fw-400 disabled-color tbody ">
                    <tr style="height: 32px;">    
                        <td colspan="4" class="td empty" style="border-radius: 4px 4px 0px 0px;">  
                            <div class="card-header-view display-flex">
                                <p class="alarm-text">Empty</p>
                                <p class="alarm-count-text">
                                    
                                </p>
                            </div>                               
                        </td>                           
                    </tr>
                    <tr style="height: 32px;">    
                        <td class="td border-right border-bottom">
                            <p class="fw-700 font-size-16">0000</p>
                        </td>
                        <td class="td border-right border-bottom"> 
                            <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                        </td>
                        <td colspan="2" class="td border-right border-bottom">
                            <p class="font-size-12 text-end pr-12" >지정되지 않음</p>
                        </td>                      
                    </tr>
                    <tr style="height: 122px;">    
                        <td class="td  " colspan="4">
                           <button class="patient-add-btn">+ 신규환자 등록</button>
                        </td>                                                    
                    </tr>             
                </tbody>
            </table> 
        </div>
    {{/if}} 

{{/each}}
`;

export const noPatientCard =`
<div class="patient-card">                    
    <table class="content-info-table ">
        <colgroup>
            <col style="width: 70px;"> 
            <col style="width: 58px;">
            <col style="width: 86px;">
            <col style="width: 74px;">
        </colgroup>
        <tbody class="fw-400 default-select-color tbody">
            <tr style="height: 32px;">    
                <td colspan="4" class="td {{alarmType}}" style="border-radius: 4px 4px 0px 0px;">  
                    <div class="default-alarm-color card-header-view display-flex">
                        <p class="alarm-text">{{alarmTypeText}}</p>
                        <p><span class="bell-icon" style="background: white;"></span>
                        + <span class="num">20</span></p>
                    </div>                               
                </td>                           
            </tr>
            <tr style="height: 32px;">    
                <td class="td border-right border-bottom">
                    <p class="fw-700 font-size-16">0000</p>
                </td>
                <td class="td border-right border-bottom"> 
                    <p><span class="font-size-12">Bed</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                </td>
                 <td class="td border-right border-bottom">
                    <p class="font-size-12" >0000000000</p>
                </td>
                 <td class="td border-bottom">
                    <p><span class="font-size-12">EWS</span><span class="ml-4 fw-700 font-size-16">00</span></p>
                </td>
            </tr>
            <tr style="height: 40px;">    
                <td class="td border-right border-bottom" colspan="2">
                    <p>김이박 (M,99)</p>
                </td>
                <td class="td border-bottom" colspan="2">
                   <div class="display-flex  patient-device-status">
                       <p class="img offline-mc"  alt="battery icon">             
                       <p class="img online-mp"  alt="battery icon">                
                       <p class="img low-battery-mt"  alt="battery icon">  
                   </div>
                </td>                                  
            </tr>
            <tr style="height: 88px;">    
                <td class="font-size-12 td" colspan="2" style="border-right: none;border-radius: 0px 0px 0px 4px;" >
                    <div class=" left-content" style="padding: 16px 16px;"> 
                        <div class="card-alarm-contents "> 
                            <p class="p ">
                                 <span class="span ">HR</span>    
                                 <span class="fw-700 float-end">-</span>   
                            </p>
                            
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">RESP</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                               <span class="span ">SpO2</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>   
                        </div>                        
                    </div>                      
                </td> 
                <td class="font-size-12 td" colspan="2"  style="border-radius: 0px 0px 4px 0px;">
                    <div class="padding-20-16 right-content" style="padding: 20px 16px;">                        
                        <div class="card-alarm-contents">
                            <p class="p warning">
                               <span class="span ">PVC</span>   
                               <span class="fw-700 float-end">-</span>   
                            </p>
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p warning">
                                <span class="span" style="">Temp </span>
                                <span class="fw-700 float-end"><span>37.0</span>°C</span>    
                            </p>
                           
                        </div>
                        <div class="card-alarm-contents">
                            <p class="p ">
                                <span class="span nbp-cont" style="">NBP</span>
                                <span  class="fw-700 float-end">
                                    <b class="fw-700 text-right">167</b>/
                                    <b class="fw-700 text-right">54</b>(
                                    <b class="fw-700 text-right">99</b>)
                                </span>  
                            </p>
                        </div>
                    </div>                      
                </td>                                                                  
            </tr>
        </tbody>
    </table> 
</div>
`;
export const list_index = `
    <section class="monitoring-cont">
        <div class="toggle-list selected emergency">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/alarm_on.svg" alt="alarm icon">
                    Current alarm
                    <span class="span ml-8">(<b class="alarm-count">13</b>)</span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type emergency-alarm">
                        <span class="dot mr-8"></span>
                        *** Red alarm :
                        <span class="count-number ml-4">2</span>
                    </p>     
                    <p class="alarm-type urgency-alarm">
                        <span class="dot mr-8"></span>
                        ** Orange alarm :
                        <span class="count-number ml-4">2</span>
                    </p>     
                    <p class="alarm-type less-urgency-alarm">
                        <span class="dot mr-8"></span>
                        * Yellow alarm :
                        <span class="count-number ml-4">2</span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12">
                <li class="list emergency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">Asystole</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">황보종철 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span warning">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span warning">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list urgency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">HR High</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span warning">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                      
                    </div>                    
                </li>
                <li class="list less-urgency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">Low BATT</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span warning">Temp <b class="fw-700 ml-4 text-end">35.5</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">01</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-low.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-low.svg" alt="battery icon"></span>                      
                    </div>                    
                </li>
                <li class="list less-urgency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">R-on-T PVCs</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">1</b></span>
                         <span class="span warning">RESP <b class="fw-700 ml-4 text-end">46</b></span>
                         <span class="span warning">SpO2 <b class="fw-700 ml-4 text-end">77</b> %</span>
                         <span class="span disabled">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">01</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                      
                    </div>                    
                </li>
            </ul>
        </div>
        <div class="toggle-list selected vitalize monitoring">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/logo-white.png" alt="thync logo white" />
                    Monitoring
                    <span class="span ml-8">(<b class="alarm-count">13</b>)</span>
                </p>
            </div>
            <ul class="option-list font-size-12">
                <li class="list vitalize">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">monitoring...</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700  font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span warning">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span warning">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list default">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">stand by</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list no-device">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">웨어러블 장치 없음</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span disabled">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                         <span class="span disabled">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">000</b>/<b class="fw-700 ml-4 text-end">000 </b>(<b class="fw-700 ml-4 text-end">000</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">00</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
            </ul>
        </div>
        <div class="toggle-list selected urgency">
            <div class="toggle-button font-size-22">
                <p class="alarm-title">
                    <img class="img mr-24" src="/assets/images/theme/thync/icon/bed.svg" alt="">
                    <span><b>1302</b> 호실</span>
                    <span class="span ml-8">(<b class="alarm-count">5</b>)</span>
                    <span class="room-number font-size-16">
                        <b>6</b> 인실
                    </span>
                </p>
                <div class="alarm-count-cont">
                    <p class="alarm-type disabled">
                        <span class="dot mr-8"></span>
                        *** Red alarm :
                        <span class="count-number ml-4">0</span>
                    </p>     
                    <p class="alarm-type urgency-alarm">
                        <span class="dot mr-8"></span>
                        ** Orange alarm :
                        <span class="count-number ml-4">1</span>
                    </p>     
                    <p class="alarm-type less-urgency-alarm">
                        <span class="dot mr-8"></span>
                        * Yellow alarm :
                        <span class="count-number ml-4">1</span>
                    </p>      
                </div>
            </div>
            <ul class="option-list font-size-12">
                <li class="list vitalize">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">monitoring...</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list urgency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">Pulse Low</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list less-urgency-alarm">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">Multiform PVCs</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list default">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">stand by</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-online-full.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-online-full.svg" alt="battery icon"></span>                    
                    </div>                    
                </li>
                <li class="list no-device">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">웨어러블 장치 없음</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span warning">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span">PVC <b class="fw-700 ml-4 text-end">0</b></span>
                         <span class="span warning">RESP <b class="fw-700 ml-4 text-end">48</b></span>
                         <span class="span">SpO2 <b class="fw-700 ml-4 text-end">55</b> %</span>
                         <span class="span">Temp <b class="fw-700 ml-4 text-end">37.0</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">167</b>/<b class="fw-700 ml-4 text-end">54</b>(<b class="fw-700 ml-4 text-end">99</b>)</span>
                         <span class="span warning">EWS <b class="fw-700 ml-4 text-end">08</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                    
                    </div>                       
                </li>
                <li class="list disabled">
                    <div class="top-cont">
                        <div class="name-cont font-size-14">
                            <span class="fw-700">Empty</span>
                        </div>
                        <div class="alarm-number-cont fw-500 font-size-14">
                            <span class="icon"></span>
                            + <span class="num">20</span>
                        </div>
                    </div>
                    <div class="patient-info-cont default-select-color">
                        <span class="span fw-700 font-size-16">1309</span>
                        <span class="span">Bed&nbsp;<b class="fw-700 font-size-16">01</b></span>
                        <span class="span info-name fw-700 font-size-16">조규현 <b class="ml-4 fw-400 font-size-12">(M, 70)</b></span>
                        <span class="span">20737050</span>
                    </div>
                    <div class="alarm-cont default-select-color">
                         <span class="span disabled">HR <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">PVC <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">RESP <b class="fw-700 ml-4 text-end">-</b></span>
                         <span class="span disabled">SpO2 <b class="fw-700 ml-4 text-end">-</b> %</span>
                         <span class="span disabled">Temp <b class="fw-700 ml-4 text-end">-</b> °C</span>
                         <span class="span nbp-cont">NBP <b class="fw-700 ml-4 text-end">000</b>/<b class="fw-700 ml-4 text-end">000 </b>(<b class="fw-700 ml-4 text-end">000</b>)</span>
                         <span class="span">EWS <b class="fw-700 ml-4 text-end">00</b></span>
                    </div>
                    <div class="battery-cont px-12">
                        <span><img src="/assets/images/theme/thync/mc-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mp-offline-unknown.svg" alt="battery icon"></span>                    
                        <span><img src="/assets/images/theme/thync/mt-offline-unknown.svg" alt="battery icon"></span>                    
                    </div>                       
                </li>
            </ul>
        </div>
    </section>
`;