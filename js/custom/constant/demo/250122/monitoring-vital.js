
const html = await import(`/js/custom/constant/demo/250122/template/monitoring-vital.js${ver_string}`);
let _i = null;
const pre = async function() {
    return new Promise(function(resolve, reject) {
        let loadingEnd = async function() {
            _i = setInterval(function() {
                _run();
            }, 10);
            resolve(true);
        }
        let options = {
            files: [
                `/js/custom/constant/demo/250122/css/monitoring-vital.css`
            ],
            errorAfterType: "stop",
            callback: loadingEnd
        }
        let fileLoading = new preFileLoading();
        fileLoading.setInit(options);
        fileLoading.run();
    });
}

const _changePred = async function() {
    const {CONST: MONITORING_CONST} = await import(`/js/custom/constant/monitoring.js${ver_string}`);
    $(`#value-pred`).text(`${Number.getRandomInt(10, 5)}%`);
    console.log(`_changePred:::::::${new Date().toString("yyyy-MM-dd HH:mm:ss")}.${new Date().getMilliseconds().toString().padStart(3, '0')}`)
}

const _run = async function() {
    // 디자인 붙이기
    if ($(`.pvc-cont .vital-detail`).length > 0) {
        etc.setHtmlParsing($(`.pvc-cont .vital-detail`), html.index);
        clearInterval(_i);
        if (GBL.CONSTANTS.has(`GLOBAL.demo-250122.INTERVAL`) === false) {
            GBL.CONSTANTS.set(`GLOBAL.demo-250122.INTERVAL`, setInterval(function() {
                _changePred();
            }, 15000), true);
        }
    }
}

pre();