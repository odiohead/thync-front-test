`use strict`;

const promise = async() => {
    const {CONST: ALARM_INSERT_CONST} = await import(`/js/custom/constant/alarm-insert.js${ver_string}`);
    const {EVENT: SELECT_BOX_EVENT} = await import(`/js/custom/constant/event/select-box.js${ver_string}`);
    const {EVENT: ALARM_INSERT_EVENT} = await import(`/js/custom/constant/event/monitoring/alarm-insert.js${ver_string}`);
    const htmlForAlarmInsert = await import(`/template/${GBL.DESIGN.THEME}/content/monitoring/alarm-insert.js${ver_string}`);
    const {CONST: LANGUAGE} = await import(`/js/language/${GBL.CONSTANTS.get(`APP.LOCALE`)}/controller/monitoring/alarm-insert.js${ver_string}${String.generateRandom(6)}`);
    GBL.CONSTANTS.set(`LANGUAGE`, {'ALARM_INSERT': LANGUAGE}, true);
    const _language = GBL.CONSTANTS.get(`LANGUAGE`);

    const paramsSetting = function(){
        let formData = etc.formParser("dataForm");

        let checkTemp = (formData.checkTemperature !== null) ? Number(formData.checkTemperature) : null;
        let checkSp02 = (formData.checkSp02 !== null) ? Number(formData.checkSp02) : null;
        let checkNbp = (formData.checkNbp !== null) ? Number(formData.checkNbp) : null;
        let deviceKind = [];

        deviceKind.push(checkTemp, checkSp02, checkNbp)
        let filtered  = deviceKind.filter(function(item) {
            return item !== null && item !== undefined && item !== '';
        });

        if(filtered.length === 0) {
            filtered.push(0);
        }
        return {
            requester: GBL.ACCOUNT.INFO.userCode,
            measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            deviceKind: filtered,
            count: formData.sortCount,
            startDateTime: formData.checkStartDate,
            endDateTime:formData.checkEndDate,
            order: "DESC"
        };
    }

    const toggleInputField = (_this, items) => {
        $(_this).toggleClass("d-none");
        $(items).toggleClass("selected");
        $(items).find('.manual-input .p').toggleClass('d-none');
        $(items).find('.manual-input > .input-cont').toggleClass('d-none');
        if($(items).hasClass('nbp-cont')){
            $(items).find('.manual-input .txt').toggleClass('d-none');
            $(items).find('.select-box').toggleClass('d-none');
            $(items).find('.sort-vital > .b').toggleClass('d-none');
        }
    }

    const setLayout = function(){
        $(`${GBL.DESIGN.PAGE_DIV_NAME}`).html(``);
        etc.setHtmlParsing($(`${GBL.DESIGN.PAGE_DIV_NAME}`), htmlForAlarmInsert.index, {});
    }

    const setAddEvent = function(content = null) {
        ALARM_INSERT_EVENT.inputBtnOfText();

        // 조회기간 선택 checkbox click 시 활성/비활성화
        CUSTOM.EVENT.HTML.push(".select-period-cont .checkbox-box");
        $('.select-period-cont .checkbox-box').on('click', function(){
            $(`#startDateAlarmInsert`).val($(`#checkStartDate`).val().slice(0,10));
            $(`#endDateAlarmInsert`).val($(`#checkEndDate`).val().slice(0,10));
            if($(this).find("#chk-period").is(":checked")) {
                $(`#checkPeriod`).val(true);
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).removeClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', false);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', false);
            }
            else {
                $(`#checkStartDate`).val(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
                $(`#checkEndDate`).val(new Date().toString(`yyyy-MM-dd`)+" 23:59:59");
                $(`#checkPeriod`).val(false);
                $(this).parents(`.select-period-cont`).find(`.search-date-cont`).addClass('disabled');
                $(this).parents(`.select-period-cont`).find(`.calendar_btn`).attr('disabled', true);
                $(this).parents(`.select-period-cont`).find(`.searchDateInput`).attr('disabled', true);
            }
        });

        // 체온 수동입력 체크박스 체크
        CUSTOM.EVENT.HTML.push(`.checkbox-box[for="chk-temp"]`)
        $(`.checkbox-box[for="chk-temp"]`).on('propertychange change keyup paste input', function(){
            if($(this).find("#chk-temp").is(":checked")) {
                $(`#checkTemperature`).val(1);
            }else {
                $(`#checkTemperature`).val(null);
            }
        });
        // Sp02 수동입력 체크박스 체크
        CUSTOM.EVENT.HTML.push(`.checkbox-box[for="chk-sp02"]`)
        $(`.checkbox-box[for="chk-sp02"]`).on('click', function(){
            if($(this).find("#chk-sp02").is(":checked")) {
                $(`#checkSp02`).val(2);
            }else {
                $(`#checkSp02`).val(null);
            }
        });
        // 혈압 수동입력 체크박스 체크
        CUSTOM.EVENT.HTML.push(`.checkbox-box[for="chk-nbp"]`)
        $(`.checkbox-box[for="chk-nbp"]`).on('click', function(){
            if($(this).find("#chk-nbp").is(":checked")) {
                $(`#checkNbp`).val(3);
            }else {
                $(`#checkNbp`).val(null);
            }
        });

        /**
         * 완료 버튼 클릭
         */
        CUSTOM.EVENT.HTML.push(".btn-complete");
        $(".btn-complete").off("click").on('click', function(e) {
            etc.stopBubbling(e);
            let indexKey = $(this).parents(".list-detail").data("index");
            let indexType = $(this).parents(".list-detail").data("biosignaltype");
            let items = $(`.list-detail[data-index=${indexKey}][data-biosignaltype=${indexType}]`);

            $(this).siblings(".btn-delete").attr("disabled", false);
            $(this).siblings(".btn-edit").toggleClass("d-none");
            toggleInputField(this, items);

            let defaultTemp = items.data("temp"),
                defaultSpo2 = items.data("spo2"),
                defaultSystolic = items.data("systolic"),
                defaultDiastolic= items.data("diastolic"),
                defaultPulse= items.data("pulse"),
                defaultBloodPressureType = items.data("bloodtype"),
                defaultBloodPressureTypeName;

            if($(`#checkBloodPressureType`).val()===1){
                defaultBloodPressureTypeName = "NBP"
            } else {
                defaultBloodPressureTypeName = "ABP"
            }

            let changeTemp = Number(items.find(`.input-temp`).val()),
                changeSpo2 = Number(items.find(`.input-spo2`).val()),
                changeSystolic = Number(items.find(`.input-systolic`).val()),
                changeDiastolic = Number(items.find(`.input-diastolic`).val()),
                changePulse = Number(items.find(`.input-pulse`).val()),
                changeBloodPressureType = Number(items.find(`.npb-type`).val());

            if(indexKey !== "") {
                if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`) != null) {
                    if(items.hasClass("temp-cont")){
                        if(changeTemp>0){
                            console.log(defaultTemp, changeTemp)
                            if(defaultTemp !== changeTemp){
                                ALARM_INSERT_EVENT.setEdit("temperature", items, indexKey);
                            }
                        }
                        else{
                            items.find(`.input-temp`).val(defaultTemp);
                        }
                    }
                    if(items.hasClass("spo2-cont")){
                        if(changeSpo2>0){
                            if(defaultSpo2 !== changeSpo2){
                                ALARM_INSERT_EVENT.setEdit("sp02", items, indexKey);
                            }
                        }
                        else{
                            items.find(`.input-spo2`).val(defaultSpo2);
                        }
                    }
                    if(items.hasClass("nbp-cont")){
                        if(changeSystolic>0 && changeDiastolic>0 && changePulse>0){
                            if(defaultSystolic !== changeSystolic || defaultDiastolic !== changeDiastolic || defaultPulse !== changePulse || defaultBloodPressureType !== changeBloodPressureType){
                                ALARM_INSERT_EVENT.setEdit("nbp", items, indexKey);
                            }
                        }
                        else{
                            items.find(`.input-systolic`).val(defaultSystolic);
                            items.find(`.input-diastolic`).val(defaultDiastolic);
                            items.find(`.input-pulse`).val(defaultPulse);
                            items.find(`.npb-type`).val(defaultBloodPressureType);
                            items.find(`.label`).text(defaultBloodPressureTypeName);
                            items.find(`.sort-vital > .b`).text(defaultBloodPressureTypeName);
                        }
                    }
                    SelectAlarmInsertList();
                }else{
                    console.log("다시 시도해주세요.");
                }
            }else{
                alert("새로고침 후 다시 시도해주세요.");
            }
        });

        /**
         * 수정 버튼 클릭
         */
        CUSTOM.EVENT.HTML.push(".btn-edit");
        $('.btn-edit').off("click").on('click', function(e) {
            etc.stopBubbling(e);
            let _this = $(this);
            let indexKey = _this.parents(".list-detail").data("index");
            let indexType = _this.parents(".list-detail").data("biosignaltype");
            let selectIndexKey = $(".list-detail.selected").data("index");
            let selectType = $(".list-detail.selected").data("biosignaltype");
            let items = $(`.list-detail[data-index=${indexKey}][data-biosignaltype=${indexType}]`);         // 새로 선택한
            let item = $(`.list-detail[data-index=${selectIndexKey}][data-biosignaltype=${selectType}]`);   // 이미 선택한
            let passingParams = {
                requester: paramsSetting().requester,
                measurementCode: GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
                bioSignalTypeList: paramsSetting().deviceKind,
                startDateTime: paramsSetting().startDateTime,
                endDateTime: paramsSetting().endDateTime,
                order:"DESC",
                pageNumber: 1,
                count: paramsSetting().count,
            }

            let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_MERGE_DATA_PAGE, passingParams);

            let res = response.bioSignalMergeList.find((element) => {
                return element.indexId === indexKey && element.bioSignalType === indexType;
            });

            let resSelect = response.bioSignalMergeList.find((element) => {
                return element.indexId === selectIndexKey && element.bioSignalType === selectType;
            });

            let modalId = "customAlert2";
            const editList = function(param){
                let selectValue = [];
                if(resSelect.bioSignalType === 1){
                    selectValue.push(resSelect.temp);
                }
                else if(resSelect.bioSignalType === 2){
                    selectValue.push(resSelect.spo2);
                }
                else{
                    selectValue.push(resSelect.systolic, resSelect.diastolic, resSelect.pulse);
                }
                toggleInputField(_this, param.items);
                toggleInputField(param.item.find(".btn-edit"), param.item);
                $(param.item).find(".btn-complete").addClass("d-none");
                _this.siblings(".btn-delete").attr("disabled", true);
                _this.siblings(".btn-complete").toggleClass("d-none");

                if(resSelect.bioSignalType === 3){
                    $(param.item).find(".b-systolic").text(selectValue[0]);
                    $(param.item).find(".input-systolic").val(selectValue[0]);
                    $(param.item).find(".b-diastolic").text(selectValue[1]);
                    $(param.item).find(".input-diastolic").val(selectValue[1]);
                    $(param.item).find(".b-pulse").text(selectValue[2]);
                    $(param.item).find(".input-pulse").val(selectValue[2]);
                }
                else{
                    $(param.item).find(".manual-input .p .b").text(selectValue[0])
                    $(param.item).find(".manual-input .input-cont .input").val(selectValue[0])
                }
                modal.globalClose(param.modalId);
            }
            const cancelModal = function(param){
                modal.globalClose(param);
            }

            let initParameter = {
                msg: `<p class="customAlertText">${_language.ALARM_INSERT.MESSAGE.ASK_STOP}</p>`,
                id: modalId,
                isBackgroundClickForClose: true,
                button: {
                    ok: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForOk ">
                            <p class="p"></p>
                            <span class="span ">${_language.ALARM_INSERT.MESSAGE.YES}</span></button>`,
                        isUse: true,
                        callback: [
                            {
                                name: editList,
                                params: [{modalId, item, items}],
                            }
                        ]
                    },
                    cancel: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel customAlertButtonForCancelFull"> <img class="img" src="/assets/images/theme/thync/icon/close-white.png"> 
                         <span class="span">${_language.ALARM_INSERT.MESSAGE.NO}</span></button>`,
                        isUse: true,
                        callback: [
                            {
                                name: cancelModal,
                                params: [modalId],
                            }
                        ]
                    },
                    del: {
                        isUse: false
                    }
                }
            }

            if ($(".btn-edit").hasClass("d-none")) {
                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
            }
            else {
                toggleInputField(this, items);
                _this.siblings(".btn-delete").attr("disabled", true);
                _this.siblings(".btn-complete").toggleClass("d-none");
            }

            if(items.hasClass("nbp-cont")) {
                let lastSystolic = res.systolic,
                    lastDiastolic = res.diastolic,
                    lastPulse = res.pulse,
                    lastBloodPressureType = items.find(`.npb-type`).val();
                $("#checkSystolic").val(lastSystolic);
                $("#checkDiastolic").val(lastDiastolic);
                $("#checkPulse").val(lastPulse);
                $("#checkBloodPressureType").val(lastBloodPressureType);

                let selectBoxCallback = function(selectedItem =  null) {
                    let nbpBloodPressureType = GBL.CONSTANTS.get(`VITAL.nbpVitalInfo`);
                    nbpBloodPressureType.bloodPressureType = selectedItem.attr(`data-code`);
                    $(items).find('.npb-type').val(nbpBloodPressureType.bloodPressureType);
                    let bloodPressureType;
                    if(nbpBloodPressureType.bloodPressureType === "1"){
                        bloodPressureType = "NBP"
                    }
                    else {
                        bloodPressureType = "ABP"
                    }
                    GBL.CONSTANTS.set(`VITAL.nbpVitalInfo`, nbpBloodPressureType, true);
                    $(items).find('.sort-vital .b').html(bloodPressureType);
                }
                // 셀렉트박스 이벤트 공통
                SELECT_BOX_EVENT.ON_CLICK(`.list-detail.nbp-cont .sort-nbp-type`, `.sort-nbp-type .option-list`, `.sort-nbp-type .option-item`, `.label`, `selected`, selectBoxCallback);
            }

            if(items.hasClass("spo2-cont")) {
                let lastSpo2 = res.spo2;
                $("#checkSpo2Value").val(lastSpo2);
            }

            if(items.hasClass("temp-cont")) {
                let lastTemp = res.temp;
                $("#checkTempValue").val(lastTemp);
            }

            let inputs = $(items).find(".input");
            let setValues = $(items).find('.manual-input .p .b');
            inputs.on("change keyup input", function(){
                inputs.each(function(idx, input){
                    if(input.value > 0){
                        setValues[idx].innerHTML = inputs[idx].value;
                    }
                })
            })
        });

        /**
         * 삭제 버튼 클릭
         */
        CUSTOM.EVENT.HTML.push(".btn-delete");
        $('.btn-delete').off("click").on('click', function(e){
            etc.stopBubbling(e);
            let indexKey = $(this).parents(".list-detail").data("index");
            let modalId = "customAlertDeleteAlarmInsert";

            let deleteList = () => {
                if(indexKey !== "") { // 혈압 정보 수정
                    if(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)!= null) {
                        if($(this).parents(".list-detail").hasClass("temp-cont")){
                            ALARM_INSERT_EVENT.setDelete("temperature", indexKey);
                        }
                        if($(this).parents(".list-detail").hasClass("spo2-cont")){
                            ALARM_INSERT_EVENT.setDelete("sp02", indexKey);
                        }
                        if($(this).parents(".list-detail").hasClass("nbp-cont")){
                            ALARM_INSERT_EVENT.setDelete("nbp", indexKey);
                        }
                        SelectAlarmInsertList();
                        modal.globalClose(modalId);
                    }else{
                        console.log("환자 정보가 없음.");
                    }
                }else{ //혈압 정보 신규 등록
                    alert("새로고침 후 다시 시도해주세요.");
                }
            }
            let initParameter = {
                msg: `<p class="customAlertText">${_language.ALARM_INSERT.MESSAGE.ASK_DELETE}</p>`,
                id: modalId,
                isBackgroundClickForClose: true,
                button: {
                    ok: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForOk customAlertButtonForOkFull" style="width: 130px;"><img class="img" src="/assets/images/theme/thync/icon/delete.png"><span class="span">${_language.ALARM_INSERT.MESSAGE.YES_DELETE}</span></button>`,
                        isUse: true,
                        callback: [
                            {
                                name: deleteList,
                                params: [null]
                            }
                        ]
                    },
                    cancel: {
                        buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"><img class="img" src="/assets/images/theme/thync/icon/close-white.png"><span class="span">${_language.ALARM_INSERT.MESSAGE.NO}</span></button>`,
                        isUse: true
                    },
                    del: {
                        isUse: false
                    }
                }
            }
            Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
        });


        /**
         * 달력 custom
         */
        let parsingDateTime = new Date().toString(`yyyy-MM-dd`); //현재 표시할 값 설정
        let parsingMinDate = GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime.slice(0,10);
        let nowDate = new Date();
        const _dateSelected = function(choice) {
            $(`#startDateAlarmInsert`).val(choice.substr(0, 10));
            $(`#checkStartDate`).val(choice.substr(0, 10) + " 00:00:00");
        }
        const _dateSelectedEnd = function(choice){
            $(`#endDateAlarmInsert`).val(choice.substr(0, 10));
            $(`#checkEndDate`).val(choice.substr(0, 10) + " 23:59:59");
        }
        let pickerOptions = {
            controlType: 'select',
            dateFormat: 'yy-mm-dd', // 일 표시 형식
            yearRange: `2021:${nowDate.getFullYear()}`,
            dayNamesMin: _language.BASE.WORD.CALENDAR.ARRAY_DAYS,
            monthNamesShort: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            monthNames: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            yearSuffix: _language.BASE.WORD.CALENDAR.YEAR,
            minDate: parsingMinDate,
            maxDate: parsingDateTime,
            showButtonPanel: false,
            onSelect: _dateSelected,
        }
        let endPickerOptions = {
            controlType: 'select',
            dateFormat: 'yy-mm-dd', // 일 표시 형식
            yearRange: `2021:${nowDate.getFullYear()}`,
            dayNamesMin: _language.BASE.WORD.CALENDAR.ARRAY_DAYS,
            monthNamesShort: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            monthNames: _language.BASE.WORD.CALENDAR.ARRAY_MONTHS,
            yearSuffix: _language.BASE.WORD.CALENDAR.YEAR,
            minDate: parsingMinDate,
            maxDate: parsingDateTime,
            showButtonPanel: false,
            onSelect: _dateSelectedEnd,
        }
        $(`#startDateAlarmInsert`).datetimepicker(pickerOptions);
        $(`#endDateAlarmInsert`).datetimepicker(endPickerOptions);
        $('#startDateAlarmInsertButton').on('click', function() {
            $('#startDateAlarmInsert').timepicker('show');
        });
        $('#endDateAlarmInsertButton').on('click', function() {
            $('#endDateAlarmInsert').timepicker('show');
        });

        /**
         * 조회 버튼 클릭
         */
        CUSTOM.EVENT.HTML.push(".btn-date-inquiry");
        $('.btn-date-inquiry').off("click").on('click', function(e){
            e.preventDefault();
            const date1 = new Date($("#checkStartDate").val());
            const date2 = new Date($("#checkEndDate").val());
            if(date1 > date2){
                let modalId = "customAlert";
                let initParameter = {
                    msg: `<p class="customAlertText">${_language.ALARM_INSERT.MESSAGE.INPUT_DATE_AGAIN}</p>`,
                    id: modalId,
                    isBackgroundClickForClose: true,
                    button: {
                        ok: {
                            buttonObj: `<button type="button" class="custom-button custom-button-info customAlertButtonForOk"> 
                            <span class="span">${_language.ALARM_INSERT.MESSAGE.YES}</span></button>`,
                            isUse: true
                        },
                        cancel: {
                            buttonObj: `<button type="button" class="custom-button customAlertButtonForCancel"> 
                            <span class="span">${_language.ALARM_INSERT.MESSAGE.CANCEL}</span></button>`,
                            isUse: true
                        },
                        del: {
                            isUse: false
                        }
                    }
                }
                Seers.Loader.moduleLoad(`custom-alert`, `index`, initParameter);
                return;
            }
            SelectAlarmInsertList();
        })

        let pagingSelectBoxCallback = function(selectedItem =  null) {
            let selectDataCode = selectedItem.attr(`data-code`);
            $(`#sortCount`).val(selectDataCode);
            $(`#alarmInsert_dataPerPage`).val(selectDataCode);
            $(`#alarmInsert_pageCount`).val(selectDataCode);
            SelectAlarmInsertList();
        }

        // 셀렉트박스 이벤트 공통
        SELECT_BOX_EVENT.ON_CLICK(`.select-box.sort-type-select`, `.option-list`, `.option-item`, `.label`, `selected`, pagingSelectBoxCallback);
    }
    const SelectAlarmInsertList = function(data = ALARM_INSERT_CONST.DATA.INFO.bioSignalMergeList){
        // 호출 데이타 조회
        let passingAddParams = {
            html: htmlForAlarmInsert.bioSignalMergeList,
            not_found_html: htmlForAlarmInsert.not_found,
            divDataContentName: data.contentName,
            constant: null,
            baseParameter: data,
            endCallback: setAddEvent,
            pagingCallback: SelectAlarmInsertList
        };

        let delayTime = 0;
        if(data !== null) {
            if(data.callback.delay != "") {
                delayTime = data.callback.delay;
            }
        }

        let pageNumber = 1;
        if($('#alarmInsert_currentPage').length > 0) {
            pageNumber = Number($('#alarmInsert_currentPage').val());
        }

        let startDateTimeParams = paramsSetting().startDateTime;
        let endDateTimeParams = paramsSetting().endDateTime;
        let requesterParams = paramsSetting().requester;
        let countParams  = paramsSetting().count;
        let deviceKind  = paramsSetting().deviceKind;

        let passingParams = {
            requester: requesterParams,
            measurementCode : GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`),
            bioSignalTypeList: deviceKind,
            dataTypeList: ["2"],
            startDateTime : startDateTimeParams,
            endDateTime : endDateTimeParams,
            order : "DESC",
            pageNumber : pageNumber,
            count : Number(countParams),
        }

        let response = custom.request.api(GBL.API.URL.BIO_SIGNAL.SELECT_MERGE_DATA_PAGE, passingParams);

        // 페이징 처리 파라미터 셋팅 및 호출
        let pagingParameter = {
            prefix: "alarmInsert",
            divName: ".pagination",
            totalData: response.totalCount,
            baseParameter: passingAddParams.baseParameter,
            callback: passingAddParams.pagingCallback,
            callbackRun: false,
            dataPerPage: Number(countParams)
        }

        if($(`#${pagingParameter.prefix}_currentPage`).length > 0) {
            pagingParameter.currentPage = Number($(`#${pagingParameter.prefix}_currentPage`).val());
            pagingParameter.dataPerPage = Number(countParams);
            pagingParameter.pageCount = Number(countParams);
        }

        $(`#alarmInsertList`).html("");

        setTimeout(async function() {
            if(response.bioSignalMergeList === null) {
                etc.setHtmlParsing($(`#alarmInsertList`), passingAddParams.not_found_html);
            }
            else {
                const {CONST: USER_CONST} = await import(`/js/custom/constant/admin/user.js${ver_string}`);
                GBL.CONSTANTS.set(`CONSTANTS`, USER_CONST.LEVEL, true);

                etc.setHtmlParsing($(`#alarmInsertList`), passingAddParams.html, response);
                Seers.Loader.moduleLoad("paging", "index", pagingParameter);
                passingAddParams.endCallback(passingAddParams.divDataContentName);
            }
        }, delayTime);
    }

    const _afterForHeader = function() {
        // 바이탈 모니터 버튼 클릭시 바이탈 화면으로 이동
        CUSTOM.EVENT.HTML.push(".btn-go-back");
        $('.btn-go-back').off("click").on('click', function(e){
            e.preventDefault();
            etc.move(`/monitoring/vital?measurementCode=${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`);
        });

        // nbp select-box data
        let nbpVitalInfo = {
            'bloodPressureType': 1, // 1=NBP/2=NIBP/3=NABP
        }
        if (GBL.CONSTANTS.has(`VITAL.nbpVitalInfo`) === false) {
            GBL.CONSTANTS.set(`VITAL.nbpVitalInfo`, nbpVitalInfo, true);
        }
        $(`#checkStartDate`).val(GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.${GBL.CONSTANTS.get(`GLOBAL.MEASUREMENT.SELECTED.CODE`)}`).startDateTime);
        $(`#checkEndDate`).val(new Date().toString(`yyyy-MM-dd`)+" 23:59:59");
    }

    const index = function(params = null) {
        setLayout();
        _afterForHeader();
        SelectAlarmInsertList();
        custom.etc.removeLoading();
    }

    return {
        index: index,
    };
};

export { promise }