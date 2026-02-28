"use strict";

const SOCKET_D3 = {
    CHART: {
        setAllDataInit(method = "interval") { //all, socket, subscribe, interval
            for(let objKey in CUSTOM.CHART.CONFIG) {
                if(CUSTOM.CHART.CONFIG[objKey].use === true) {
                    for(let subObjKey in CUSTOM.CHART.CONFIG[objKey].data.receiveOrigin) {
                        if(method == "all" || method == "subscribe") {
                            // console.log("subObjKey:::::::::", subObjKey);
                            if(typeof CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE[subObjKey] != "undefined") {
                                CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE[subObjKey].unsubscribe();
                            }
                        }

                        if(method == "all" || method == "subscribe" || method == "interval") {
                            if (CUSTOM.CHART.CONFIG[objKey].interval.obj[subObjKey] != null) {
                                etc.intervalUseWorker.end(CUSTOM.CHART.CONFIG[objKey].interval.obj[subObjKey]);
                                CUSTOM.CHART.CONFIG[objKey].interval.obj[subObjKey] = null;
                                CUSTOM.CHART.CONFIG[objKey].interval.proceedTime[subObjKey] = 0;
                            }
                            SOCKET_D3.CHART.setDataInitForUnit(objKey, subObjKey);
                            CUSTOM.MODULE['socket'].RECEIVE.COUNT.ECG[subObjKey] = 0;
                            CUSTOM.MODULE['socket'].RECEIVE.COUNT.TEMPERATURE[subObjKey] = 0;
                        }
                    }
                    CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE = {};
                }
            }
            if(method == "all" || method == "socket") {
                for(let keyname in CUSTOM.MODULE['socket'].STOMP.CLIENT) {
                    CUSTOM.MODULE['socket'].STOMP.CLIENT[keyname].disconnect();
                }
                CUSTOM.MODULE['socket'].STOMP.CLIENT = null;
            }
        },
        setDataUnsubscribeForUnit: function(measurementCode) {
            if(typeof CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE[measurementCode] != "undefined") {
                CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE[measurementCode].unsubscribe();
                for(let objKey in CUSTOM.CHART.CONFIG) {
                    if(CUSTOM.CHART.CONFIG[objKey].use === true) {
                        if(CUSTOM.CHART.CONFIG[objKey].interval.obj[measurementCode] != null) {
                            etc.intervalUseWorker.end(CUSTOM.CHART.CONFIG[objKey].interval.obj[measurementCode]);
                            CUSTOM.CHART.CONFIG[objKey].interval.obj[measurementCode] = null;
                            CUSTOM.CHART.CONFIG[objKey].interval.proceedTime[measurementCode] = 0;
                        }
                        SOCKET_D3.CHART.setDataInitForUnit(objKey, measurementCode);
                        CUSTOM.MODULE['socket'].RECEIVE.COUNT.ECG[measurementCode] = 0;
                        CUSTOM.MODULE['socket'].RECEIVE.COUNT.TEMPERATURE[measurementCode] = 0;
                    }
                }
                delete CUSTOM.MODULE['socket'].STOMP.SUBSCRIBE[measurementCode];
            }
        },

        setDataInit: function(measurementCode) {
            for (let objKey in CUSTOM.CHART.CONFIG) {
                if(CUSTOM.CHART.CONFIG[objKey].use === true) {
                    if(typeof CUSTOM.CHART.CONFIG[objKey].data.receiveOrigin[measurementCode] == "undefined") {
                        SOCKET_D3.CHART.setDataInitForUnit(objKey, measurementCode);
                    }
                }
            }
            if(typeof CUSTOM.MODULE['socket'].RECEIVE.COUNT.ECG[measurementCode] == "undefined") {
                CUSTOM.MODULE['socket'].RECEIVE.COUNT.ECG[measurementCode] = 0;
            }
            if(typeof CUSTOM.MODULE['socket'].RECEIVE.COUNT.TEMPERATURE[measurementCode] == "undefined") {
                CUSTOM.MODULE['socket'].RECEIVE.COUNT.TEMPERATURE[measurementCode] = 0;
            }
        },

        setDataInitForUnit: function(objKey, measurementCode) {
            CUSTOM.CHART.CONFIG[objKey].data.receiveDevel[measurementCode] = [];
            CUSTOM.CHART.CONFIG[objKey].data.receiveOrigin[measurementCode] = [];
            CUSTOM.CHART.CONFIG[objKey].data.chart[measurementCode] = null;
            CUSTOM.CHART.CONFIG[objKey].data.chartBack[measurementCode] = null;
            CUSTOM.CHART.CONFIG[objKey].data.chartStack[measurementCode] = null;
            CUSTOM.CHART.CONFIG[objKey].data.reverseCount[measurementCode] = null;
            CUSTOM.CHART.CONFIG[objKey].interval.obj[measurementCode] = null;
            CUSTOM.CHART.CONFIG[objKey].interval.proceedTime[measurementCode] = 0;
            CUSTOM.CHART.CONFIG[objKey].interval.first[measurementCode] = true;
            CUSTOM.CHART.CONFIG[objKey].interval.newProcessTerm[measurementCode] = CUSTOM.CHART.CONFIG[objKey].interval.processTerm;
            CUSTOM.CHART.CONFIG[objKey].interval.socketReceiveDelay[measurementCode] = false;
        },

        setEcgChartDataInit: function(measurementCode) {
            if(CUSTOM.CHART.CONFIG.ECG.interval.obj[measurementCode] != null) {
                etc.intervalUseWorker.end(CUSTOM.CHART.CONFIG.ECG.interval.obj[measurementCode]);
                CUSTOM.CHART.CONFIG.ECG.interval.obj[measurementCode] = null;
                CUSTOM.CHART.CONFIG.ECG.interval.proceedTime[measurementCode] = 0;
            }
            SOCKET_D3.CHART.setDataInitForUnit("ECG", measurementCode);
            // 그래프 영역 날리고
            $(`#ECG_chart_${measurementCode}`).html("");
        },

        setReceiveChartData: function(type, streamPacket, base = false) {
            let streamPacketList = streamPacket.bioSignalData[CUSTOM.CHART.CONFIG[type]['receiveVariable']];
            if(streamPacketList.length > 0) {
                // 챠트 id 값이 있으면, 아래를 실행하고, 없으면, 값을 바로 출력
                let chartId = SOCKET_D3.CHART.getChartId(type, streamPacket.measurementCode);
                let valueId = SOCKET_D3.CHART.getChartId(type, streamPacket.measurementCode, "valueId");
                let virtualCurrectSecond = 0;
                if(type === "ECG") {
                    if(CUSTOM.CHART.CONFIG['ECG'].interval.first[streamPacket.measurementCode] === false) {
                        if(CUSTOM.CHART.CONFIG['ECG'].interval.socketReceiveDelay[streamPacket.measurementCode] === true) {
                            if(streamPacketList.length >= 384) {
                                streamPacketList.unshift({seconds: streamPacketList[0].seconds - 0.001, value: null, dateTime: null});
                            }
                        }
                    }
                }
                // 값 바로 출력
                else {
                    let lastValue = streamPacketList[(streamPacketList.length - 1)]['value'];
                    SOCKET_D3.CHART.setLastValueInHtml(type, valueId, lastValue, streamPacket.measurementCode);
                }

                if(chartId === null) {
                    return;
                }

                // 시간 가공이 필요없다. 넘어올때 가공되어 넘어온다.
                // virtualSeconds 사용 하지 않게 처리
                // let tempList = SOCKET_D3.CHART.setVirtualSecond(streamPacketList, virtualCurrectSecond);
                // let temp = {
                //     'start_second': streamPacketList[0]['seconds'] + virtualCurrectSecond,
                //     'end_second': streamPacketList[(streamPacketList.length - 1)]['seconds'] + virtualCurrectSecond,
                //     'list': tempList,
                //     'name': (streamPacketList[0]['seconds'] + virtualCurrectSecond) + "_" + (streamPacketList[(streamPacketList.length - 1)]['seconds'] + virtualCurrectSecond),
                //     'dateTime': streamPacket.dateTime
                // }
                let temp = {
                    'start_second': streamPacketList[0]['seconds'],
                    'end_second': streamPacketList[(streamPacketList.length - 1)]['seconds'],
                    'list': streamPacketList,
                    'name': (streamPacketList[0]['seconds']) + "_" + (streamPacketList[(streamPacketList.length - 1)]['seconds']),
                    'dateTime': streamPacket.dateTime
                }
                if(CUSTOM.CHART.IS_DEVEL === true) {
                    CUSTOM.CHART.CONFIG[type].data.receiveDevel[streamPacket.measurementCode].push(temp);
                }
                CUSTOM.CHART.CONFIG[type].data.receiveOrigin[streamPacket.measurementCode] = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[streamPacket.measurementCode].concat(streamPacketList);

                if(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode] == null && base === false) {
                    SOCKET_D3.CHART.setInitD3Chart(streamPacket.measurementCode, type);
                    CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode] = new Worker( `/js/module/window-worker/worker-interval.js` );
                    etc.intervalUseWorker.start(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode], true, function() {SOCKET_D3.CHART.getChartDataByIntervalD3(type, streamPacket)}, CUSTOM.CHART.CONFIG[type].interval.term);
                }
            }
        },

        isIgnore: function(code) {
            let tempIgnoreCodes = CUSTOM.CHART.CONFIG.IGNORE.codes.split(",");
            for(let i = 0;i < tempIgnoreCodes.length; i++) {
                if(tempIgnoreCodes[i] == code) {
                    return true;
                }
            }
            return false;
        },


        getLastValue: function(datas = array) {
            for(let i = datas.length - 1; i > 0; i--) {
                if(datas[i].value != null) {
                    return datas[i].value;
                    break;
                }
            }
        },
        setLastValueInHtml: function(type, valueId, lastValue, measurementCode) {
            if(lastValue > 0 || (type == "EWS" && lastValue > -1)) {
                if(type === "HEART" || type === "RESP") {
                    if(SOCKET_D3.DEVICE.isLeadOff(measurementCode) === true) {
                        return;
                    }
                }

                if(type == CUSTOM.DEVICE.TYPE.STR.TEMP) {
                    lastValue = lastValue.toFixed(1);
                }
                // console.log("valueId:::::::::::::", valueId);
                // console.log("lastValue:::::::::::::", lastValue);
                $(`#${valueId}`).text(lastValue);
                $(`.${valueId}`).text(lastValue);

                // 대시보드 팝업창에서 상세보기 팝업모달이 있을 경우
                $(`#${valueId}_ForDashboard`).text(lastValue);
                $(`.${valueId}_ForDashboard`).text(lastValue);

                // if(type == "EWS") {
                //     let divName = "#div" + streamPacket.measurementCode;
                //     let divHeaderName = "#div_header" + streamPacket.measurementCode;
                //
                //     if(lastValue >= CUSTOM.CHART.WARNNING.INFO[type]['score']) {
                //         $(divName).removeClass('error').addClass('error');
                //         $(divHeaderName).removeClass('data_header_error').addClass('data_header_error');
                //
                //     }
                //     else {
                //         $(divName).removeClass('error');
                //         $(divHeaderName).removeClass('data_header_error');
                //         $(divHeaderName).addClass('data_header');
                //     }
                // }
            }
        },

        getChartId: function(type, measurementCode, column = "chartId") {
            let tempPath = location.pathname.split("/");
            let pathname = `/${tempPath[1]}`;
            if(typeof tempPath[1] !== "undefined") {
                pathname += `/${tempPath[2]}`;
            }
            let chart_id = CUSTOM.CHART.CONFIG[type]['viewInfo']['detail'][column];
            if(GBL.SITE_MENU.URL.PATIENT_VIEW.indexOf(pathname) == -1) {
                chart_id = CUSTOM.CHART.CONFIG[type]['viewInfo']['list'][column];
            }
            if(chart_id != null) {
                chart_id = chart_id.replace("{measurementCode}", measurementCode);
            }
            return chart_id;
        },


        getBaseline(datas) {
            let tempValueArray = [];
            let dataLength = datas.length;
            for (let j = 0; j < dataLength; j++) {
                tempValueArray.push(datas[j].value);
            }
            return Array.average(tempValueArray);
        },

        setVirtualSecond: function(obj, currect = 0, correctTime = 0) {
            let ret = [];
            let backData = null;
            for(let i = 0; i < obj.length; i++) {
                obj[i].virtualSeconds = Math.floor((obj[i].seconds + currect) * 1000) / 1000;
                if(correctTime > 0) {
                    if(backData != null) {
                        if(obj[i].virtualSeconds - backData.virtualSeconds > correctTime) {
                            let tempData = Array.deepCopy(obj[i]);
                            tempData.virtualSeconds = backData.virtualSeconds + 1;
                            tempData.value = null;
                            ret.push(tempData);
                        }
                    }
                }
                ret.push(obj[i]);
                backData = Array.deepCopy(obj[i]);
            }
            return ret;
        },

        isValidEcgData: function(datas) {
            if(datas === null) {
                return null;
            }
            if(datas[0].seconds - datas[1].seconds >= 0) {
                return null;
            }
            return datas;
        },

        isValidTermEcgData: function(datas) {
            if(datas[datas.length - 1].seconds - datas[0].seconds >= CUSTOM.CHART.CONFIG['ECG'].interval.socketReceiveTerm) {
                return false;
            }
            return true;
        },

        isValidEwsData: function(datas, useEwsMsg = false) {
            if(datas === null) {
                return null;
            }
            let tempEws = {
                seconds: datas[0]['seconds'],
                value: datas[0]['value']
            }
            if(useEwsMsg === true) {
                if(datas[0].hasOwnProperty("ewsMsg") !== "undefined") {
                    tempEws['ewsMsg'] = JSON.parse(datas[0]['ewsMsg']);
                }
            }
            datas[0] = tempEws;
            return datas;
        },

        setInitD3Chart: function(measurementCode, type, chartType = "line", paramChartId = null) {
            let chartId = paramChartId;
            let chileChartId = `${type}-Strip-Chart-Clone-${measurementCode}`;
            let chartObjectName = "cloneChartObject";
            if(chartId === null) {
                chartId = SOCKET_D3.CHART.getChartId(type, measurementCode);
                chartObjectName = "chartObject";
                chileChartId = `${type}-Strip-Chart-${measurementCode}`;
            }
            if($(`#${chartId} >  svg`).length <= 0) {
                let d3Options = {
                    type: chartType,
                    divName: {
                        parent: chartId,
                        chart: chileChartId
                    },
                    size: {
                        width: $(`#${chartId}`).innerWidth(),
                        height: $(`#${chartId}`).innerHeight()
                    },
                    data: {
                        datas: null,
                        info: {
                            x: "seconds",
                            y: "value"
                        },
                        minMax: null
                    }
                };
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode] = {
                    d3: new customD3(d3Options),
                    lineGenerator: null,
                    path: null
                };
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].d3.initChart();

                // svg에 생성할 도형 추가
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].path = CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].d3.svgObj.org.append("path");

                // 도형이 line인데, line을 쉽게 구현하는 d3함수 이용(생성된 스케일을 이용함)
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].linearGenerator = d3.line();
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].linearGenerator.x(d => CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].d3.scale.x(d.seconds));
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].linearGenerator.y(d => CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].d3.scale.y(d.value));
                // null 데이타는 공백으로 처리하는 부분
                CUSTOM.CHART.CONFIG[type][chartObjectName][measurementCode].linearGenerator.defined(function (d) { return d.value !== null; });
            }
        },

        setD3ChartDataInsert(measurementCode, type, originDatas, startMinData, firstMinData) {
            let dataExist = false;
            let dataLength = originDatas.length;
            for(let j = 0; j < dataLength; j++) {
                // console.log("startMinData < originDatas[j].seconds && originDatas[j].seconds <= firstMinData + CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] + CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]::::::::::", `${startMinData} < ${originDatas[j].seconds} && ${originDatas[j].seconds} <= ${firstMinData} + ${CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode]} + ${CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]}`);
                if(startMinData < originDatas[j].seconds && originDatas[j].seconds <= firstMinData + CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] + CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]) {
                    dataExist = true;
                    // let tempObj = Array.deepCopy(chartDataObj[j]);
                    CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].push(originDatas[j]);
                }
                else if(originDatas[j].seconds > firstMinData + CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] + CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]) {
                    break;
                }
            }
            return dataExist;
        },

        getChartDataByIntervalD3: function(type, streamPacket) {

            /*
            - 핵심 개발 내용은 x축을 시간으로 정함
            - 데이타는 기본적으로 들어온 데이타를 그림
              - 들어온 데이타가 없을 경우 시간이 변하고 있기 때문에, 누락된것처럼 보임
              - 기본적으로 데이타를 이어서 그리기 때문에, 누락이 됐다고 판단할 수 있는 근거는 마지막 데이타의 시간값고, 된
                수신된 첫 값이 데이타의 간격 보다 클경우로 판단하여, 데이타의 간격에 해당되는 데이타를 수신된 정보 맨앞에 null 추가하여, 그래프를 끊어준다.
                  - 누락 효과
             */
            let valueId = null;
            let pageName = "list";
            let forOneTermCheck = false;
            let measurementCode = streamPacket.measurementCode;
            let tempChartReverseCount = CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode];
            let tempChartBackDatas = [];

            // 챠트 영역에 svg 가 없을 경우 챠트 생성
            let viewSecond = CUSTOM.CHART.CONFIG[type].data.listSecond;
            let firstMinData = 0;
            let startMinData = 0;
            let nowMinMax = null;

            // ECG에서만 사용
            let tempValueArray = [];
            let baseline = 11;
            ////////////////////////
            if(GBL.WINDOW_HISTORY_STATE.GET_NOW_ACTION() == "view") {
                pageName = "detail";
                viewSecond = CUSTOM.CHART.CONFIG[type].data.viewSecond;
            }

            let getDataMinMax = function(datas, column, useZeroIgnore = false) {
                let minMax = d3.extent(datas.map(function (item) {
                    if(useZeroIgnore === true) {
                        if(item[column] > 0) {
                            return item[column];
                        }
                    }
                    else {
                        return item[column];
                    }
                }));
                return minMax;
            }

            // 소켓에서 받은 데이타가 있는지 확인
            let checkChartDataExist = function(checkSecond) {
                let checkDataLength = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode].length;
                if(checkDataLength > 0) {
                    for (let i = 0; i < checkDataLength; i++) {
                        if (checkSecond < CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode][i].seconds) {
                            return true;
                        }
                    }
                }
                return false;
            }

            /*
            현재 챠트가 지연이 되고 있는지 확인
            - 챠트의 수신 주기보다, 현재 그리고 있는 구간의 첫데이타의 시간과 수신된 데이타 마지막의 차이가 크면 지연으로 판단.
             */
            let checkIntervalTime = function(checkSecond) {
                let checkDataLength = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode].length;
                if(checkDataLength > 0) {
                    let lastSecond = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode][checkDataLength - 1].seconds;
                    if(lastSecond - checkSecond > CUSTOM.CHART.CONFIG[type].interval.socketReceiveTerm) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
                return false;
            }

            // 다음 처리할 데이타 존재 여부, chartStack 은 현재 구간의 현재 까지의 챠트를 그릴때 필요한 데이타 누적(구간이 다시 시작될때 초기화된다)
            let chartDataExist = false; // false, true
            if(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode] == null) {
                if(CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode].length > 0) {
                    chartDataExist = true;
                }
            }
            else {
                if(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].length > 0 && CUSTOM.CHART.STACK.IS_USE === true) {
                    let chartStackDataLength = CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].length;
                    let checkFindDataMin = CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode][chartStackDataLength - 1].seconds;
                    chartDataExist = checkChartDataExist(checkFindDataMin);

                    // 처리하는 데이타 시간 범위 설정..
                    if(type == "ECG") {
                        // let checkProceedTime = Math.ceil(CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode]); //왜 정수로 반올림을 했을까?
                        // ecg는 소수점 단위로 반복이 되는데..
                        // 3.7499999999999947, 0.7000000000000001 이런 경우가 생김 그래서 소수점 4번째에서 반올림 되게
                        // proceedTime(현재 데이타를 처리 후 처리된 구간을 저장하는 변수)
                        let checkProceedTime = Math.round(CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] * 1000) / 1000;
                        // console.log("checkProceedTime:::::::::::::", checkProceedTime);
                        // 현재 챠트가 지연이 되고 있는지 확인
                        if(checkIntervalTime(checkFindDataMin) === true) {
                            if(CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode] != CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm) {
                                // console.log("CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode] != CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm::::::::::::::", `${CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]} != ${CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm}`);
                                if (checkProceedTime % Number.lcm(CUSTOM.CHART.CONFIG[type].interval.processTerm, CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm, 100) == 0) {
                                    CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode] = CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm;
                                    // console.log("process time change-fast:::::::::::::::", CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                                }
                            }
                        }
                        else {
                            if(CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode] != CUSTOM.CHART.CONFIG[type].interval.processTerm) {
                                if(checkProceedTime % Number.lcm(CUSTOM.CHART.CONFIG[type].interval.processTerm, CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm, 100) == 0) {
                                    CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode] = CUSTOM.CHART.CONFIG[type].interval.processTerm;
                                    // console.log("process time change-slow:::::::::::::::", CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode]);
                                }
                            }
                        }
                    }
                }
                // else {
                //     // let chartStackDatas = CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode];
                //     // let checkFindDataMin = chartStackDatas[0].seconds;
                //     nowMinMax = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getMinMax();
                //     let checkFindDataMin = nowMinMax.x[0];
                //     chartDataExist = checkChartDataExist(checkFindDataMin);
                // }
            }

            // 실시간 여부 확인, 실시간이 아닐경우 현재 처리는 무효되게 이후 처리를 안한다. 데이타가 들어올때까지 계속 제자리가 된가.
            if(CUSTOM.CHART.REAL_TIME.IS_USE === false) {
                if(chartDataExist === false) {
                    // console.log("CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]:::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]));
                    return;
                }
            }

            // 다음 데이타 없으면 지연 또는 누락
            if(chartDataExist === false) {
                if(type === "ECG") {
                    CUSTOM.CHART.CONFIG['ECG'].interval.socketReceiveDelay[measurementCode] = true;
                }
            }
            else {
                CUSTOM.CHART.CONFIG['ECG'].interval.socketReceiveDelay[measurementCode] = false;
            }


            // //인터벌시 찍는걸 두배 빠르게
            // if((CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode] == null && tempChartReverseCount == 1) === false && (tempChartReverseCount != checkRemindCount && tempChartReverseCount % (viewSecond * 1000 / CUSTOM.CHART.CONFIG[type].interval.term) == checkRemindCount) === true) {
            //     if(CUSTOM.CHART.CONFIG[type].interval.term == 0.05) {
            //         CUSTOM.CHART.CONFIG[type].interval.term = 0.1
            //     }
            //     else {
            //         CUSTOM.CHART.CONFIG[type].interval.term = 0.05
            //     }
            // }

            let checkRemindCount = 2;
            if(type == "ECG") {
                checkRemindCount = 1;
            }
            // if(CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode] == null && CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] == 0) {
            // 그래프가 최초 그려질때의 설정
            if(CUSTOM.CHART.CONFIG[type].interval.first[measurementCode] === true) {
                CUSTOM.CHART.CONFIG[type].interval.first[measurementCode] = false;
                // let domainMin = 0;
                // let dataLength = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode].length
                // for (let i = 0; i < CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].length; i++) {
                //     let chartDataObj = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode][i].list;
                //     domainMin = chartDataObj[0]['seconds'];
                //     break;
                // }
                // let _minMax = getDataMinMax(CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode], "value");
                let domainMin = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode][0]['seconds'];
                let domainMax = domainMin + viewSecond;
                let minMax = {
                    x: [domainMin, domainMax],
                    y: [CUSTOM.CHART.CONFIG[type].chartMinmax.minimum, CUSTOM.CHART.CONFIG[type].chartMinmax.maximum]
                    // y: [_minMax[0], _minMax[1]]

                };

                // ecg 챠트일 경우에는 현재 수신된 데이타의 평균을 baseline으로 설정한다.
                if(type == "ECG") {
                    // for (let i = 0; i < CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].length; i++) {
                    //     let chartDataObj = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode][i].list;
                    //     for (let j = 0; j < chartDataObj.length; j++) {
                    //         tempValueArray.push(chartDataObj[j].value);
                    //     }
                    // }
                    // baseline = Array.average(tempValueArray);
                    // baseline = SOCKET_D3.CHART.getBaseline(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]);
                    baseline = parseFloat(SOCKET_D3.CHART.getBaseline(CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode]).toFixed(4));
                    SOCKET_D3.DEVICE.changeLead(measurementCode, baseline);
                    minMax.y = [baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.min, baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.max]
                    if(CUSTOM.CHART.CONFIG.LOG.codes.indexOf(streamPacket.measurementCode) !== -1 && (location.hostname === "localhost" || GBL.ACCOUNT.INFO.isZaid === true)) {
                        // console.log("baseline:::::::::::::::::", baseline);
                        // $(`#org_average${measurementCode}`).text(baseline);
                        // $(`#org_min${measurementCode}`).text(minMax.y[0]);
                        // $(`#org_max${measurementCode}`).text(minMax.y[1]);
                    }
                }
                // console.log("baseline:::::::::::::", baseline);
                // console.log("minMax:::::::::::::", minMax);
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.reSetMinMax(minMax, ["x", "y"]);

                // 대시보드 팝업창 상세보기가 있는지 확인
                if(typeof CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode] !== "undefined") {
                    SOCKET_D3.CHART.cloneSetMinMax(CUSTOM.CHART.CONFIG[type].chartObject[measurementCode], CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode]);
                }
            }

            // 그래프가 구간 범위를 마지막까지 그렸을때의 설정
            else if(CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] > viewSecond) {
                // let start = CUSTOM.CHART.CONFIG[type].data.chart[measurementCode][0].seconds;
                // let end = CUSTOM.CHART.CONFIG[type].data.chart[measurementCode][CUSTOM.CHART.CONFIG[type].data.chart[measurementCode].length - 1].seconds
                // console.log("type - ", type);
                // console.log("tempChartReverseCount - ", tempChartReverseCount);
                // console.log("totalCount - ", tempChartReverseCount * CUSTOM.CHART.CONFIG[type].interval.term);
                // console.log("end - ", end);
                // console.log("result = ", end - start);
                forOneTermCheck = true;
                // CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] = 1; // 향후 사용되지 않을 항목.(x축을 시간으로 설정하여, 시간으로만 비교 예정)
                CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] = 0;
                tempChartBackDatas = Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]);
                // let deleteConfirmSecond = tempChartBackDatas[tempChartBackDatas.length - 1].seconds;
                // let domainMin = 0;
                // let domainMax = 0;
                for(let i = 0; i < tempChartBackDatas.length; i++) {
                    tempChartBackDatas[i].seconds = tempChartBackDatas[i].seconds + viewSecond;
                    if(type != "ECG") {
                        tempChartBackDatas[i].seconds = tempChartBackDatas[i].seconds + CUSTOM.CHART.CONFIG[type].interval.dataTerm;
                    }
                }
                // let _minMax = getDataMinMax(CUSTOM.CHART.CONFIG[type].chartObject[measurementCode], "value");
                let backMinMax = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getMinMax();
                let deleteConfirmSecond = backMinMax.x[1];
                if(pageName === "detail") {
                    deleteConfirmSecond = deleteConfirmSecond - CUSTOM.CHART.CONFIG[type].eventSaveSeconds;
                }
                // domainMin = tempChartBackDatas[0].seconds;
                // domainMax = domainMin + viewSecond;
                let domainMin = backMinMax.x[0] + viewSecond;
                let domainMax = backMinMax.x[1] + viewSecond;
                // ecg 챠트가 아닐 경우, 데이타들이 초단위로 오기때문에, 다음 구간에서는 전구간의 마지막 데이타에서 한단계 다음 값으로 설정이 필요하다.
                if(type != "ECG") {
                    domainMin = domainMin + CUSTOM.CHART.CONFIG[type].interval.dataTerm;
                    domainMax = domainMax + CUSTOM.CHART.CONFIG[type].interval.dataTerm;
                }
                let minMax = {
                    x: [domainMin, domainMax],
                    y: [CUSTOM.CHART.CONFIG[type].chartMinmax.minimum, CUSTOM.CHART.CONFIG[type].chartMinmax.maximum]
                    // y: [_minMax[0], _minMax[1]]
                };
                if(type == "ECG") {
                    // for (let i = 0; i < CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].length; i++) {
                    //     let chartDataObj = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode][i].list;
                    //     for (let j = 0; j < chartDataObj.length; j++) {
                    //         tempValueArray.push(chartDataObj[j].value);
                    //     }
                    // }
                    // baseline = Array.average(tempValueArray);
                    // baseline = SOCKET_D3.CHART.getBaseline(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]);
                    baseline = parseFloat(SOCKET_D3.CHART.getBaseline(CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode]).toFixed(4));
                    SOCKET_D3.DEVICE.changeLead(measurementCode, baseline);
                    minMax.y = [baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.min, baseline + CUSTOM.CHART.CONFIG[type].chartOption.sensitivity.default.max]
                    // console.log("baseline:::::::::::::", baseline);
                    // console.log("minMax:::::::::::::", minMax);
                    if(CUSTOM.CHART.CONFIG.LOG.codes.indexOf(streamPacket.measurementCode) !== -1 && (location.hostname === "localhost" || GBL.ACCOUNT.INFO.isZaid === true)) {
                        // console.log("baseline:::::::::::::::::", baseline);
                        // $(`#average${measurementCode}`).text(baseline);
                        // $(`#min${measurementCode}`).text(minMax.y[0]);
                        // $(`#max${measurementCode}`).text(minMax.y[1]);
                    }
                }
                if(backMinMax.y[0] > minMax.y[0] || backMinMax.y[1] < minMax.y[0]) {
                    CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.reSetMinMax(minMax, ["x", "y"]);
                }
                else {
                    CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.reSetMinMax(minMax);
                }

                // 대시보드 팝업창 상세보기가 있는지 확인
                if(typeof CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode] !== "undefined") {
                    SOCKET_D3.CHART.cloneSetMinMax(CUSTOM.CHART.CONFIG[type].chartObject[measurementCode], CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode]);
                }

                CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode] = tempChartBackDatas;

                CUSTOM.CHART.CONFIG[type].data.chart[measurementCode] = [];
                CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode] = [];

                // 지난 데이타는 모두 삭제
                if(CUSTOM.CHART.IS_DEVEL === true) {
                    let deleteKeys = [];
                    let tempDevelLength = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].length;
                    for (let i = 0; i < tempDevelLength; i++) {
                        let chartDataObj = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode][i].list;
                        let chartDataObjLength = chartDataObj.length;
                        let keyName = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode][i].name;
                        let deleteDataExist = false;
                        for(let j = 0; j < chartDataObjLength; j++) {
                            if(deleteConfirmSecond < chartDataObj[j].seconds) {
                                deleteDataExist = true;
                                break;
                            }
                        }
                        if(deleteDataExist === false) {
                            deleteKeys.push(keyName);
                        }
                    }
                    if(deleteKeys.length > 0) {
                        for (let i = 0; i < deleteKeys.length; i++) {
                            let index = CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].findIndex(obj => obj.name == deleteKeys[i]);
                            CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode].splice(index, 1);
                        }
                    }
                }

                let dataLength = CUSTOM.CHART.CONFIG[type].data.receiveOrigin[streamPacket.measurementCode].length;
                let deleteCount = 0;
                for(let i = 0; i < dataLength; i++) {
                    if(deleteConfirmSecond >= CUSTOM.CHART.CONFIG[type].data.receiveOrigin[streamPacket.measurementCode][i].seconds) {
                        deleteCount++;
                    }
                    else {
                        break;
                    }
                }
                if(deleteCount > 0) {
                    CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode].splice(0, deleteCount);
                }
            }

            if(CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode] != null) {
                nowMinMax = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getMinMax();
                if(tempChartBackDatas.length <= 0) {
                    tempChartBackDatas = Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]);
                }
                // let min = tempChartBackDatas[0].seconds;
                let min = nowMinMax.x[0];
                // console.log("tempChartBackDatas1::::::::", Array.deepCopy(tempChartBackDatas));

                let tempReverseCount = CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode];
                if(type != "ECG") {
                    tempReverseCount = tempReverseCount - 1;
                    min = min - CUSTOM.CHART.CONFIG[type].correct.seconds;
                }

                // 새로 그려질 부분은 기존 데이타를 삭제한다.
                let deletePoint = -1;
                let dataLength = tempChartBackDatas.length;
                for (let i = 0; i < dataLength; i++) {
                    if (tempChartBackDatas[i].seconds > min + CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] && deletePoint == -1) {
                        deletePoint = i;
                        break;
                    }
                }
                if (deletePoint > -1) {
                    let tempToPoint = deletePoint + CUSTOM.CHART.CONFIG[type].data.edgeEffectCount;
                    if(type != "ECG") {
                        tempToPoint = tempToPoint + CUSTOM.CHART.CONFIG[type].data.edgeEffectCount;
                    }
                    else {
                        // 데이타가 끊기고 다시 연결될때 현재 그려야 하는 부분 보다 데이타가 모자라 0번째가 무조건 크다.
                        // 그래서 안보이는 구간 처리를 해야하는데, null 없어져서 무조건 연결을 해서.
                        // 한개만 null 로 만들어 정상적으로 보이게 처리함
                        if(deletePoint == 0) {
                            tempToPoint = 1;
                        }
                    }
                    if(type != "ECG") {
                        for (let i = deletePoint; i < tempToPoint; i++) {
                            if (typeof tempChartBackDatas[i] != "undefined") {
                                tempChartBackDatas[i].value = null;
                            }
                        }
                    }

                        // ecg 같은 경우 패킷 손실(게이트웨이와 패치사이에 완전하게 diconnect 가 이루어지지는 않고, 잠시 끊겨 손실된 상태)된 경우에는 초당 개수가 맞지 않는다.
                        // 이럴경우 손실된 패킷(초당 2개, 시작/ 끝에 0을 채움)에 특정개수 2개만 채우기 때문
                    // 개수가 아닌 시간으로 처리한다.
                    else {
                        let tempMin = tempChartBackDatas[deletePoint].seconds + CUSTOM.CHART.CONFIG[type].interval.doubleProcessTerm;
                        for(let i = deletePoint; i < tempChartBackDatas.length; i++) {
                            if (typeof tempChartBackDatas[i] != "undefined") {
                                if(tempChartBackDatas[i].seconds < tempMin) {
                                    tempChartBackDatas[i].value = null;
                                }
                            }
                        }
                    }
                }
                else {
                    deletePoint = tempChartBackDatas.length;
                }
                if(type != "ECG") {
                    deletePoint = deletePoint + CUSTOM.CHART.CONFIG[type].data.edgeEffectCount;
                }
                // console.log("deletePoint:::::::::::", deletePoint);
                tempChartBackDatas.splice(0, deletePoint);
                // console.log("tempChartBackDatas2::::::::", Array.deepCopy(tempChartBackDatas));
            }

            // 데이타를 가져오기
            firstMinData = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getChartDataMin() - CUSTOM.CHART.CONFIG[type].correct.seconds;
            startMinData = firstMinData;
            if(type != "ECG") {
                firstMinData = firstMinData - CUSTOM.CHART.CONFIG[type].correct.seconds;
                startMinData = startMinData - CUSTOM.CHART.CONFIG[type].correct.seconds;
            }
            if(CUSTOM.CHART.STACK.IS_USE === false) {
                CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode] = [];
            }
            if(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode] != null) {
                if(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].length > 0) {
                    let size = CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].length;
                    startMinData = CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode][size - 1].seconds;
                }
            }
            else {
                CUSTOM.CHART.CONFIG[type].data.chart[measurementCode] = [];
                CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode] = [];
            }

            // console.log("firstMinData::::::::", firstMinData);
            // console.log("CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode]::::::::", CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode]);
            // console.log("(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] * CUSTOM.CHART.CONFIG[type].interval.processTerm)::::::::", (CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] * CUSTOM.CHART.CONFIG[type].interval.processTerm));
            // console.log("firstMinData + (CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] * CUSTOM.CHART.CONFIG[type].interval.processTerm)::::::::::::", firstMinData + (CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] * CUSTOM.CHART.CONFIG[type].interval.processTerm));

            // console.log("CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]));
            // console.log("startMinData::::::", startMinData);
            // console.log("firstMinData::::::", firstMinData);
            // 현재 구간의 데이타를 중간 저장 변수인 chartStack 에 쌓는다.
            // let dataExist = SOCKET_D3.CHART.setD3ChartDataInsert(measurementCode, type, CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode], startMinData, firstMinData);
            let dataExist = SOCKET_D3.CHART.setD3ChartDataInsert(measurementCode, type, CUSTOM.CHART.CONFIG[type].data.receiveOrigin[measurementCode], startMinData, firstMinData);
            // if(dataExist === false) {
            //     SOCKET_D3.CHART.setD3ChartDataInsert(measurementCode, type, [{list: CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]}], startMinData, firstMinData);
            // }

            CUSTOM.CHART.CONFIG[type].data.chart[measurementCode] = Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode]);
            if(tempChartBackDatas.length > 0) {
                CUSTOM.CHART.CONFIG[type].data.chart[measurementCode] = CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode].concat(tempChartBackDatas);
            }
            // console.log("CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]:::::::::::", CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]);
            if(tempChartReverseCount % 201 === 0) {
                // console.log("CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
            }

            // if(tempChartReverseCount % 20 === 0) {
            //     nowMinMax = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getMinMax();
            //     console.log("nowMinMax::::::::::::::", nowMinMax.x);
            //     console.log("tempChartBackDatas::::::::::::::", Array.deepCopy(tempChartBackDatas));
            //     console.log("CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]));
            //     console.log("CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]));
            //     console.log("CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
            // }
            nowMinMax = CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].d3.getMinMax();
            // if(type == "ECG") {
            //     console.log("nowMinMax::::::::::::::", nowMinMax.x);
            //     // console.log("tempChartBackDatas::::::::::::::", Array.deepCopy(tempChartBackDatas));
            //     console.log("CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chartBack[measurementCode]));
            //     console.log("CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.receiveDevel[measurementCode]));
            //     // console.log("CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]::::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
            // }

            if(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode].length > 0) {
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].path.data(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]);
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].path.attr("d", CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].linearGenerator(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].path.attr("fill", CUSTOM.CHART.CONFIG[type].chartOption.fill);
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].path.attr("stroke-width", CUSTOM.CHART.CONFIG[type].chartOption.stroke_width);
                CUSTOM.CHART.CONFIG[type].chartObject[measurementCode].path.attr("stroke", CUSTOM.CHART.CONFIG[type].chartOption.stroke_color);

                // 대시보드 팝업창 상세보기가 있는지 확인
                if(typeof CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode] !== "undefined") {
                    CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].path.data(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]);
                    CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].path.attr("d", CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].linearGenerator(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
                    CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].path.attr("fill", CUSTOM.CHART.CONFIG[type].chartOption.fill);
                    CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].path.attr("stroke-width", CUSTOM.CHART.CONFIG[type].chartOption.stroke_width);
                    CUSTOM.CHART.CONFIG[type].cloneChartObject[measurementCode].path.attr("stroke", CUSTOM.CHART.CONFIG[type].chartOption.stroke_color);
                }
            }
            CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode]++
            CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] = CUSTOM.CHART.CONFIG[type].interval.proceedTime[measurementCode] + CUSTOM.CHART.CONFIG[type].interval.newProcessTerm[measurementCode];

            // 각종 챠트에 해당되는 숫자 표시
            if(CUSTOM.CHART.CONFIG[type]['viewInfo'][pageName]['valueId'] != null) {
                valueId = CUSTOM.CHART.CONFIG[type]['viewInfo'][pageName]['valueId'].replace("{measurementCode}", streamPacket.measurementCode);
            }
            if(valueId != null) {
                let lastValue = SOCKET_D3.CHART.getLastValue(CUSTOM.CHART.CONFIG[type].data.chartStack[measurementCode]);
                // if(CUSTOM.CHART.CONFIG[type].getFunctionName == "getChartDatasForReverse2") {
                //     if(CUSTOM.CHART.CONFIG[type].data.chartBack[streamPacket.measurementCode].length > 0) {
                //         lastValue = custom.chart.getLastValue(CUSTOM.CHART.CONFIG[type].data.chartBack[streamPacket.measurementCode]);
                //     }
                // }
                if(lastValue > 0 || (type == "EWS" && lastValue > -1)) {
                    if(type === "HEART" || type === "RESP") {
                        if(SOCKET_D3.DEVICE.isLeadOff(measurementCode) === true) {
                            return;
                        }
                    }

                    if(type == CUSTOM.DEVICE.TYPE.STR.TEMP) {
                        lastValue = lastValue.toFixed(1);
                    }
                    // console.log("valueId:::::::::::::", valueId);
                    // console.log("lastValue:::::::::::::", lastValue);
                    $('#' + valueId).text(lastValue);
                    $('.' + valueId).text(lastValue);

                    if(type == "EWS") {
                        let divName = "#div" + streamPacket.measurementCode;
                        let divHeaderName = "#div_header" + streamPacket.measurementCode;

                        if(lastValue >= CUSTOM.CHART.WARNNING.INFO[type]['score']) {
                            $(divName).removeClass('error').addClass('error');
                            $(divHeaderName).removeClass('data_header_error').addClass('data_header_error');

                        }
                        else {
                            $(divName).removeClass('error');
                            $(divHeaderName).removeClass('data_header_error');
                            $(divHeaderName).addClass('data_header');
                        }
                    }
                }
            }

            // if(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] % 201 === 0 || CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] % 301 === 0) {
            //     CHART_RUN_TIME.end = Date.getNowStamp();
            //     if(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] % 301 === 0) {
            //         console.log("startTime:::::::::::", CHART_RUN_TIME.start);
            //         console.log("endTime:::::::::::", CHART_RUN_TIME.end);
            //         console.log("duration:::::::::::", CHART_RUN_TIME.end - CHART_RUN_TIME.start);
            //         etc.interval.end(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode]);
            //     }
            // }

            // if(forOneTermCheck === true) {
            //     CHART_RUN_TIME.end = Date.getNowStamp();
            //     if(forOneTermCheck === true) {
            //         console.log("startTime:::::::::::", CHART_RUN_TIME.start);
            //         console.log("endTime:::::::::::", CHART_RUN_TIME.end);
            //         console.log("duration:::::::::::", CHART_RUN_TIME.end - CHART_RUN_TIME.start);
            //         etc.intervalUseWorker.end(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode]);
            //         SOCKET_D3.CHART.setAllDataInit("subscribe");
            //     }
            // }

            // console.log("CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]::::::::::::", Array.deepCopy(CUSTOM.CHART.CONFIG[type].data.chart[measurementCode]));
            // console.log("CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode]:::::::::::", CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode]);
            // console.log("CUSTOM.CHART.CONFIG[type].interval.term:::::::::::::", CUSTOM.CHART.CONFIG[type].interval.term);
            // console.log("viewSecond * 1000:::::::::::::", viewSecond * 1000);
            // console.log("viewSecond * 1000 / CUSTOM.CHART.CONFIG[type].interval.term:::::::::::", viewSecond * 1000 / CUSTOM.CHART.CONFIG[type].interval.term);
            // if(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] > 100) {
            //     etc.intervalUseWorker.end(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode]);
            //     SOCKET_D3.CHART.setAllDataInit("subscribe");
            // }
            if(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] % 60 === 0) {
                // console.log("CUSTOM.CHART.CONFIG[type].data.receive2[measurementCode]::::::::::::::", CUSTOM.CHART.CONFIG[type].data.receive2[measurementCode].length);
            }
            // if(CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] == viewSecond * 1000 / CUSTOM.CHART.CONFIG[type].interval.term) {
            //     CUSTOM.CHART.CONFIG[type].data.reverseCount[measurementCode] = 1;
            //     etc.interval.end(CUSTOM.CHART.CONFIG[type].interval.obj[streamPacket.measurementCode]);
            // }
        },

        cloneSetMinMax: function(originalObject, targetObject) {
            let originalMinMax = originalObject.d3.getMinMax();
            let minMax = {
                x: [originalMinMax.x[0], originalMinMax.x[1]],
                y: [originalMinMax.y[0], originalMinMax.y[1]]
            };
            targetObject.d3.reSetMinMax(minMax, ["x", "y"]);
        }
    },

    DEVICE: {
        showConnect: function(type, measurementCode) {
            // console.log(`#${type}_Status1_${measurementCode}::::::::::::::::`);
            let obj = $(`#${type}_Status1_${measurementCode}`);
            if(obj.text() == CUSTOM.DEVICE.TYPE.STR[CUSTOM.DEVICE.STATUS.CODE.DEFAULT]) {
                obj.text(`- ${CUSTOM.DEVICE.TYPE.STR[CUSTOM.DEVICE.STATUS.CODE.BLE_CONNECTED]}`);
            }
        },
        info: function(measurementCode) {

            // console.log("$(`more_data_${measurementCode}`).is(\":visible\")::::::::::::::", $(`more_data_${measurementCode}`).is(":visible"));
            if($(`#more_data_${measurementCode}`).is(":visible") === true) {
                $(`#more_data_${measurementCode}`).hide();
            }
            else {
                $(`#more_data_${measurementCode}`).show();
            }
            let e = window.event;
            e.stopPropagation();
        },
        infoAllHide: function() {
            $('.more_data').each(function () {
                let obj = $(this);
                let id = obj.attr('id');
                $(`#${id}`).hide();
            });

        },

        // 아래 영역에 추가하고 싶은 함수 이어서 생성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
        changeLead: function(measurementCode= null, baseLine = 0) {
            console.debug("measurementCode, baseLine:::::::::::::::", measurementCode, baseLine);
            let type = "on";
            if(baseLine > 28 && baseLine < 32) {
                type = "off";
            }
            let obj = {
                background: $(`#div${measurementCode}`),
                chart: $(`#ECG_chart_${measurementCode}`),
                hr: $(`#HEART_value_${measurementCode}`),
                resp: $(`#RESP_value_${measurementCode}`)
            }
            if(type === "off") {
                obj.background.removeClass("leadOff").addClass("leadOff");
                obj.chart.hide();
                obj.hr.text("-");
                obj.resp.text("-");
            }
            if(type === "on") {
                obj.background.removeClass("leadOff");
                obj.chart.show();
            }
        },
        isLeadOff: function(measurementCode = null) {
            let obj = $(`#div${measurementCode}`);
            if(obj.hasClass("leadOff") === true) {
                return true;
            }
            return false;
        }

        // 아래에 생성
        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
    }
}