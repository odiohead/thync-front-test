export const CONST = {
    DESIGN_CLASS: {
        'LAYOUT_30': `layout-30`, // 3x10
        'LAYOUT_24': `layout-24`, // 3x8
        'LAYOUT_20': `layout-20`, // 2x10
        'LAYOUT_18': `layout-18`, // 3x6
        'LAYOUT_16': `layout-16`, // 2x8
        'LAYOUT_12': `layout-12`, // 2x6
        'LAYOUT_8': `layout-8`, // 2x4
        'LAYOUT_6': `layout-6`, // 2x3
        'LAYOUT_4': `layout-4`, // 2x2
        'LAYOUT_2': `layout-2`, // 2x1
    },
    DESIGN_DEFAULT_CLASS: `LAYOUT_30`,
    CHART_SIZE: {
        'layout-6': {
            'original': {
                'width': 847,
                'height': 120
            },
            'small': {
                'width': 719,
                'height': 105
            }
        },
        'layout-12': {
            'original': {
                'width': 847,
                'height': 67
            },
            'small': {
                'width': 719,
                'height': 64
            }
        },
        'layout-16': {
            'original': {
                'width': 736,
                'height': 80
            },
            'small': {
                'width': 472,
                'height': 79
            }
        },
        'layout-18': {
            'original': {
                'width': 528,
                'height': 67
            },
            'small': {
                'width': 512,
                'height': 64
            }
        },
        'layout-20': {
            'original': {
                'width': 736,
                'height': 63
            },
            'small': {
                'width': 471,
                'height': 63
            }
        },
        'layout-24': {
            'original': {
                'width': 511,
                'height': 79
            },
            'small': {
                'width': 344,
                'height': 79
            }
        },
        'layout-30': {
            'original': {
                'width': 511,
                'height': 63
            },
            'small': {
                'width': 344,
                'height': 62
            }
        }
    },
    // CHART_INFO: {
    //     'layout-2': {
    //         'list': {
    //             'term': 10,  //가로 시간
    //             'volt': 2.5   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-4': {
    //         'list': {
    //             'term': 8,  //가로 시간
    //             'volt': 4   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-6': {
    //         'list': {
    //             'term': 8,  //가로 시간
    //             'volt': 2.8   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-8': {
    //         'list': {
    //             'term': 10,  //가로 시간, 6
    //             'volt': 2.5   //세로 volt, 3
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-12': {
    //         'list': {
    //             'term': 10,  //가로 시간
    //             'volt': 3   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-16': {
    //         'list': {
    //             'term': 9,  //가로 시간
    //             'volt': 2.5   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-18': {
    //         'list': {
    //             'term': 8,  //가로 시간
    //             'volt': 2.5   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-20': {
    //         'list': {
    //             'term': 11,  //가로 시간
    //             'volt': 2.5   //세로 volt
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-24': {
    //         'list': {
    //             'term': 7,  //가로 시간, 5
    //             'volt': 2.5   //세로 volt, 2.5
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     },
    //     'layout-30': {
    //         'list': {
    //             'term': 8,  //가로 시간, 3.5
    //             'volt': 2.5   //세로 volt, 1.8
    //         },
    //         'view': {
    //             'term': 10,
    //             'volt': 4
    //         }
    //     }
    // },
    GET_DASHBOARD_CHART_TERM: function(choiceDashboardClassName) {
        return choiceDashboardClassName === CONST.DESIGN_CLASS.LAYOUT_2 ? 10 : 4
    },
    GET_DASHBOARD_CHART_INFO: function(choiceDashboardClassName, mode = 'list', type = 'term') {
        return GBL.CONSTANTS.get(`GLOBAL.FUNCTION_ENVIRONMENT`).MEASUREMENT.REAM_TIME_CHART_INFO.DASHBOARD[choiceDashboardClassName][type];
    },
    GET_DASHBOARD_DEFAULT_CODE_BY_DESIGN_CLASS: function(selector = `.layout-check.img-radio.monitor-layout-name`) {
        let defaultClassCode = null;
        $(selector).each(function(index, item) {
            if ($(item).attr(`data-type`) === CONST.DESIGN_CLASS[CONST.DESIGN_DEFAULT_CLASS]) {
                defaultClassCode = $(item).attr(`data-code`);
                return false;
            }
        })
        return defaultClassCode
    }
}