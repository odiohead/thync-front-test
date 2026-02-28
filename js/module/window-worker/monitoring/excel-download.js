"use strict";
/**
 * @file 모니터링 > 검토 메뉴에서 사용되는 챠트 초기화 정보 정의 파일
 * @version 0.0.1
 * @description 트렌드 챠트 생성에 관련된 초기화 정보/ 유틸 함수 정의 하는 파일
 * @author zaid
 */

const {CONST: BIO_SIGNAL_CONST} = await import(`/js/custom/constant/monitoring/bio-signal.js${ver_string}`);

/**
 * @constant
 * @typedef {object} DATA_INIT
 * @property {object} design 공통으로 처리되는 디자인 정의
 * @property {object} controller 각 메뉴(controller)에 해당 되는 내용 정의
 * @description 모니터링 > 검토 메뉴에서 사용되는 트렌드 챠트 생성과 관련 정보 정의를 한다.
 */
const maskingName = function (strName, maskingString) {
    if (strName.length > 2) {
        let originName = strName.split('');
        originName.forEach(function(name, i) {
            if (i === 0 || i === originName.length - 1) return;
            originName[i] = maskingString;
        });
        let joinName = originName.join();
        return joinName.replace(/,/g, '');
    }
    else {
        let pattern = /.$/; // 정규식
        return strName.replace(pattern, maskingString);
    }
    return strName;
};
const genderParsing = function (gender, full = false) {
    if (gender !== null) {
        if (gender === 1 || gender === "1" || gender === "M") {
            return full === false ? "M" : "Male";
        }
        else if (gender === 2 || gender === "2" || gender === "F") {
            return full === false ? "F" : "Female"
        }
        else {
            return "-"
        }
    }
    return "-";
};
const ageParsing = function (birthday, age) {
    if(birthday !== null && birthday !== "") {
        return Date.elapsedTime("year", birthday);
    }
    return age;
};
Date.elapsedTimeForDurationSeconds = function(type = "year", duration = null) {
    if (duration === null) {
        return "-";
    }

    // 지난 최종 초..
    let elapsedSeconds = Math.round(duration);
    if (type === "year") {
        return Math.ceil(elapsedSeconds / (86400 * 365));
    }
    if (type === "month") {
        return Math.ceil(elapsedSeconds / (86400 * 30));
    }
    if (type === "day") {
        return Math.ceil(elapsedSeconds / (86400 * 1));
    }
    if (type === "hour") {
        return Math.ceil(elapsedSeconds / (60 * 60));
    }
    if (type === "minute") {
        return Math.ceil(elapsedSeconds / (60 * 1));
    }
    if (type === "seconds") {
        return elapsedSeconds;
    }
    if (type === "d_h_m_s") {
        if (elapsedSeconds > 60) {
            let d = Math.floor(elapsedSeconds / (3600*24));
            let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
            let m = Math.floor(elapsedSeconds % 3600 / 60);
            let s = Math.floor(elapsedSeconds % 60);
            return `${String.setFillString(d, 2)}D ${String.setFillString(h, 2)}h ${String.setFillString(m, 2)}m ${String.setFillString(s, 2)}s`;
        }
        else if (elapsedSeconds === 0) {
            return `00D 00h 00m 00s`;
        }
        else {
            return `00D 00h 00m ${String.setFillString(elapsedSeconds, 2)}s`;
        }
    }
    if (type === "d_h_m") {
        if (elapsedSeconds > 60) {
            let d = Math.floor(elapsedSeconds / (3600*24));
            let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
            let m = Math.floor(elapsedSeconds % 3600 / 60);
            return `${String.setFillString(d, 2)}D ${String.setFillString(h, 2)}h ${String.setFillString(m, 2)}m`;
        }
        else if (elapsedSeconds === 0) {
            return `00:00:00`;
        }
        else {
            return `00:00:${String.setFillString(elapsedSeconds, 2)}`;
        }
    }
    if (type === "h_m_s") {
        if (elapsedSeconds > 60) {
            let h = Math.floor(elapsedSeconds % (3600*24) / 3600);
            let m = Math.floor(elapsedSeconds % 3600 / 60);
            let s = Math.floor(elapsedSeconds % 60);
            return `${String.setFillString(h, 2)}:${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
        }
        else if (elapsedSeconds === 0) {
            return `00:00:00`;
        }
        else {
            return `00:00:${String.setFillString(elapsedSeconds, 2)}`;
        }
    }
    if (type === "m_s") {
        if (elapsedSeconds > 60) {
            let m = Math.floor(elapsedSeconds % 3600 / 60);
            let s = Math.floor(elapsedSeconds % 60);
            return `${String.setFillString(m, 2)}:${String.setFillString(s, 2)}`;
        }
        else {
            return `00:${String.setFillString(elapsedSeconds, 2)}`;
        }
    }
};
Date.elapsedSeconds = function(baseDate = null, targetDate = new Date()) {
    if (baseDate === null) {
        return 0;
    }
    return (targetDate.getTime() - baseDate.getTime()) / 1000;
};
Date.elapsedTime = function(type = "year", baseDateString = null, targetDateString = null) {
    if (baseDateString === null) {
        return "-";
    }
    let baseDate = new Date(baseDateString);
    let targetDate = new Date();
    if (targetDateString !== null) {
        targetDate = new Date(targetDateString);
    }
    // 지난 최종 초..
    let elapsedSeconds = Date.elapsedSeconds(baseDate, targetDate);
    return Date.elapsedTimeForDurationSeconds(type, elapsedSeconds);
}
Number.max = function(data, key) {
    return data.reduce(function (max, p) {
        return p[key] > 0 ? (p[key] > max ? p[key] : max) : max;
    }, data[0][key] === 0 ? -9999 : data[0][key]);
}
Number.min = function(data, key) {
    return data.reduce(function (min, p) {
        return p[key] > 0 ? (p[key] < min ? p[key] : min) : min;
    }, data[0][key] === 0 ? 9999 : data[0][key]);
}
export const PARSING = {
    'LIST': function(res) {
        const max = {
            hr: null,
            spo2: null
        };
        const min = {
            hr: null,
            spo2: null
        };
        if (res.response.result === true) {
            if(res.response.bioSignalsTrendDataList != null) {
                res.response.isFind = {
                    max: {
                        hr: false,
                        spo2: false,
                        temp: false
                    },
                    min: {
                        hr: false,
                        spo2: false,
                        temp: false
                    }
                };
                if(res.response.bioSignalsTrendDataList.length > 0) {
                    max.hr = Number.max(res.response.bioSignalsTrendDataList, `hr`);
                    min.hr = Number.min(res.response.bioSignalsTrendDataList, `hr`);
                    max.spo2 = Number.max(res.response.bioSignalsTrendDataList, `spo2`);
                    min.spo2 = Number.min(res.response.bioSignalsTrendDataList, `spo2`);
                    max.temp = Number.max(res.response.bioSignalsTrendDataList, `temp`);
                    min.temp = Number.min(res.response.bioSignalsTrendDataList, `temp`);
                    let startVirtualNumber = Number.getStartVirtualNumber(res.response.totalCount, res.response.passingParameter.count, res.response.passingParameter.pageNumber);
                    for(let i = 0; i < res.response.bioSignalsTrendDataList.length; i++) {
                        let choice = res.response.bioSignalsTrendDataList[i];
                        choice.isHrMax = false;
                        choice.isHrMin = false;
                        choice.isSpo2Max = false;
                        choice.isSpo2Min = false;
                        choice.isTempMax = false;
                        choice.isTempMin = false;
                        choice.virtualNumber = (startVirtualNumber - i).toString();
                        choice.ward = res.response.add.measurement.ward;
                        choice.sickRoom = res.response.add.measurement.sickRoom;
                        choice.sickBed = res.response.add.measurement.sickBed;
                        choice.name = res.response.add.measurement.name;
                        choice.patientCode = res.response.add.measurement.patientCode;
                        choice.gender = res.response.add.measurement.gender;
                        choice.birthday = res.response.add.measurement.birthday;
                        choice.age = res.response.add.measurement.age;
                        choice.parsingMaskingName = maskingName(choice.name, `*`);
                        choice.parsingGender = genderParsing(choice.gender);
                        choice.parsingAge = ageParsing(choice.birthday, choice.age).toString();
                        // if (choice.hr > 0 && max.hr > 0 && choice.hr === max.hr && res.response.isFind.max.hr === false) {
                        //     choice.isHrMax = true;
                        //     res.response.isFind.max.hr = i + 1;
                        // }
                        // if (choice.hr > 0 && min.hr > 0 && choice.hr === min.hr && res.response.isFind.min.hr === false) {
                        //     choice.isHrMin = true;
                        //     res.response.isFind.min.hr = i + 1;
                        // }
                        // if (choice.spo2 > 0 && min.spo2 > 0 && choice.spo2 === max.spo2 && res.response.isFind.max.spo2 === false) {
                        //     choice.isSpo2Max = true;
                        //     res.response.isFind.max.spo2 = i + 1;
                        // }
                        // if (choice.spo2 > 0 && min.spo2 > 0 && choice.spo2 === min.spo2 && res.response.isFind.min.spo2 === false) {
                        //     choice.isSpo2Min = true;
                        //     res.response.isFind.min.spo2 = i + 1;
                        // }
                        // if (choice.temp > 0 && min.temp > 0 && choice.temp === max.temp && res.response.isFind.max.temp === false) {
                        //     choice.isTempMax = true;
                        //     res.response.isFind.max.temp = i + 1;
                        // }
                        // if (choice.temp > 0 && min.temp > 0 && choice.temp === min.temp && res.response.isFind.min.temp === false) {
                        //     choice.isTempMin = true;
                        //     res.response.isFind.min.temp = i + 1;
                        // }
                        choice.hr = choice.hr.toString();
                        choice.spo2 = choice.spo2.toString();
                        choice.temp = choice.temp.toString();
                    }
                }
            }
        }
        return res;
    },
}