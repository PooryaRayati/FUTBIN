

// const ctx = document.getElementById('myRadarChart').getContext('2d');
// new Chart(ctx, {
//     type: 'radar',
//     data: {
//         labels: ['Speed', 'Overal', 'Dribble', 'Shoot', 'Pass', 'Tackle', 'Deffense'],
//         datasets: [{
//             data: [86, 87, 76, 79, 90, 80, 68],
//             backgroundColor: 'rgba(0, 132, 255, 0.45)', // رنگ زرد تصویر
//             borderColor: '#3b5fff',
//         }]
//     }
// });


var options = {
    series: [76, 67, 61, 90], // مقادیر به درصد (به ترتیب از لایه بیرونی به داخلی)
    chart: {
        height: 150,
        type: 'radialBar',
    },
    plotOptions: {
        radialBar: {
            offsetY: 0,
            startAngle: 0,    // زاویه شروع نمودار
            endAngle: 270,   // زاویه پایان (برای ایجاد حالت ناقص یا سفارشی)
            hollow: {
                margin: 5,
                size: '30%',   // اندازه فضای خالی مرکز نمودار
                background: 'transparent',
                image: undefined,
            },
            dataLabels: {
                name: {
                    show: false, // نام اصلی نمودار در مرکز نشان داده نشود
                },
                value: {
                    show: false, // مقدار عددی در مرکز نشان داده نشود
                }
            },
            barLabels: {
                enabled: true,
                useSeriesColors: true,
                offsetX: -10,
                offsetY: 0,
                formatter: function (seriesName, opts) {
                    // ترکیب نام و مقدار برای نمایش در کنار خطوط
                    return seriesName + ":  " + opts.w.globals.series[opts.seriesIndex]
                },
            },
        }
    },
    // رنگ‌های هر لایه (مطابق با تصویر شما)
    colors: ['#16d1b8', '#ff0095', '#5e9e39', '#0077b5'],
    labels: ['Overal', 'Speed', 'Dribble', 'Shoot'],
    responsive: [{
        breakpoint: 480,
        options: {
            chart: {
                height: 330
            }
        }
    }]
};

// رندر کردن نمودار
var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();