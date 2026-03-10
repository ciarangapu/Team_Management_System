/**
 * Dashboard Analytics
 */
'use strict';

(function () {
    let cardColor, headingColor, axisColor, shadeColor, borderColor;

    cardColor = config.colors.white;
    headingColor = config.colors.headingColor;
    axisColor = config.colors.axisColor;
    borderColor = config.colors.borderColor;
    // Custom pastel colors for the charts
    const pastelColors = ["#64C7CC", "#A0D995", "#FFB677", "#D4A5FF"]; // Light cool colors
    const pastelSuccess = "#63ED7A"; // Light green for success
    const pastelDanger = "#FC544B"; // Light red for danger
    // Projects Statistics Chart
    // Function to calculate percentage
    function calculatePercentage(data) {
        const total = data.reduce((a, b) => a + b, 0);
        return data.map((value) => ((value / total) * 100).toFixed(2) + "%");
    }

    var projectOptions = {
        series: project_data, // Dynamic project data
        colors: bg_colors, // Dynamic colors
        labels: labels, // Dynamic labels
        chart: {
            type: "donut",
            height: 200, // Compact height
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "85%", // Smaller donut thickness
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: "Total",
                            fontSize: "16px",
                            fontWeight: 500,
                            formatter: function () {
                                return project_data.reduce((a, b) => a + b, 0); // Dynamic total sum
                            },
                        },
                    },
                },
            },
        },
        dataLabels: {
            enabled: false, // Disable external labels for cleaner design
        },
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 180,
                    },
                    legend: {
                        position: "bottom",
                        fontSize: "12px",
                    },
                },
            },
        ],
        legend: {
            position: "right",
            fontSize: "14px",
            markers: {
                radius: 12,
            },
        },
        tooltip: {
            y: {
                formatter: function (val, { seriesIndex }) {
                    const percentage =
                        calculatePercentage(project_data)[seriesIndex];
                    return `${val} (${percentage})`; // Show value and percentage in tooltip
                },
            },
        },
    };

    var projectChart = new ApexCharts(
        document.querySelector("#projectStatisticsChart"),
        projectOptions
    );
    projectChart.render();

    // Tasks Statistics Chart
    var taskOptions = {
        series: task_data, // Dynamic task data
        colors: bg_colors, // Dynamic colors
        labels: labels, // Dynamic labels
        chart: {
            type: "donut",
            height: 200,
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "85%", // Smaller donut thickness
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: "Total",
                            fontSize: "16px",
                            fontWeight: 500,
                            formatter: function () {
                                return task_data.reduce((a, b) => a + b, 0); // Dynamic total sum
                            },
                        },
                    },
                },
            },
        },
        dataLabels: {
            enabled: false,
        },
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 180,
                    },
                },
            },
        ],
        tooltip: {
            y: {
                formatter: function (val, { seriesIndex }) {
                    const percentage =
                        calculatePercentage(task_data)[seriesIndex];
                    return `${val} (${percentage})`; // Show value and percentage in tooltip
                },
            },
        },
    };

    var taskChart = new ApexCharts(
        document.querySelector("#taskStatisticsChart"),
        taskOptions
    );
    taskChart.render();

    // Todos Statistics Chart
    var todoOptions = {
        series: todo_data, // Dynamic todo data
        colors: [pastelSuccess, pastelDanger], // Light success and danger colors
        labels: [done, pending], // Dynamic labels for done/pending
        chart: {
            type: "donut",
            height: 200,
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "85%", // Smaller donut thickness
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: "Total",
                            fontSize: "16px",
                            fontWeight: 500,
                            formatter: function () {
                                return todo_data.reduce((a, b) => a + b, 0); // Dynamic total sum
                            },
                        },
                    },
                },
            },
        },
        dataLabels: {
            enabled: false,
        },
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 180,
                    },
                },
            },
        ],
        tooltip: {
            y: {
                formatter: function (val, { seriesIndex }) {
                    const percentage =
                        calculatePercentage(todo_data)[seriesIndex];
                    return `${val} (${percentage})`; // Show value and percentage in tooltip
                },
            },
        },
    };

    var todoChart = new ApexCharts(
        document.querySelector("#todoStatisticsChart"),
        todoOptions
    );
    todoChart.render();
})();

window.icons = {
    refresh: 'bx-refresh',
    toggleOn: 'bx-toggle-right',
    toggleOff: 'bx-toggle-left'
}

function loadingTemplate(message) {
    return '<i class="bx bx-loader-alt bx-spin bx-flip-vertical" ></i>'
}


function queryParamsUpcomingBirthdays(p) {
    return {
        "upcoming_days": $('#upcoming_days_bd').val(),
        "user_id": $('#birthday_user_filter').val(),
        page: p.offset / p.limit + 1,
        limit: p.limit,
        sort: p.sort,
        order: p.order,
        offset: p.offset,
        search: p.search
    };
}

$('#upcoming_days_birthday_filter').on('click', function (e) {
    e.preventDefault();
    $('#birthdays_table').bootstrapTable('refresh');


})

$('#birthday_user_filter').on('change', function (e) {
    e.preventDefault();
    $('#birthdays_table').bootstrapTable('refresh');


})

function queryParamsUpcomingWa(p) {
    return {
        "upcoming_days": $('#upcoming_days_wa').val(),
        "user_id": $('#wa_user_filter').val(),
        page: p.offset / p.limit + 1,
        limit: p.limit,
        sort: p.sort,
        order: p.order,
        offset: p.offset,
        search: p.search
    };
}

$('#upcoming_days_wa_filter').on('click', function (e) {
    e.preventDefault();
    $('#wa_table').bootstrapTable('refresh');


})

$('#wa_user_filter').on('change', function (e) {
    e.preventDefault();
    $('#wa_table').bootstrapTable('refresh');

})

function queryParamsMol(p) {
    return {
        "upcoming_days": $('#upcoming_days_mol').val(),
        "user_id": $('#mol_user_filter').val(),
        page: p.offset / p.limit + 1,
        limit: p.limit,
        sort: p.sort,
        order: p.order,
        offset: p.offset,
        search: p.search
    };
}

$('#upcoming_days_mol_filter').on('click', function (e) {
    e.preventDefault();
    $('#mol_table').bootstrapTable('refresh');

})

$('#mol_user_filter').on('change', function (e) {
    e.preventDefault();
    $('#mol_table').bootstrapTable('refresh');

})

document.addEventListener("DOMContentLoaded", function () {
    let incomeExpenseChart = null;

    function getFilters() {
        var startDate = $("#filter_date_range_from").val();
        var endDate = $("#filter_date_range_to").val();

        if (startDate && endDate) {
            return {
                start_date: startDate,
                end_date: endDate,
            };
        }

        return {
            start_date: null,
            end_date: null,
        };
    }

    function parseCurrencyValue(currencyString) {
        return parseFloat(currencyString.replace(/[^0-9.-]+/g, ""));
    }

    function groupByDate(data, type) {
        const grouped = {};

        data.forEach((item) => {
            const date = type === "invoice" ? item.from_date : item.expense_date;
            const amount = parseCurrencyValue(item.amount);

            if (!grouped[date]) {
                grouped[date] = 0;
            }
            grouped[date] += amount;
        });

        return grouped;
    }

    function transformData(response) {
        const invoicesByDate = groupByDate(response.invoices, "invoice");
        const expensesByDate = groupByDate(response.expenses, "expense");

        const allDates = [
            ...new Set([
                ...Object.keys(invoicesByDate),
                ...Object.keys(expensesByDate),
            ]),
        ].sort();

        const categories = [];
        const incomeData = [];
        const expenseData = [];

        allDates.forEach((date) => {
            categories.push(date);
            incomeData.push(invoicesByDate[date] || 0);
            expenseData.push(expensesByDate[date] || 0);
        });

        return {
            categories,
            incomeData,
            expenseData,
        };
    }

    function updateIEChart() {
        $.ajax({
            type: "GET",
            url: "/master-panel/reports/income-vs-expense-report-data",
            dataType: "JSON",
            data: getFilters(),
            success: function (response) {
                const chartData = transformData(response);

                const options = {
                    series: [
                        {
                            name: "Income",
                            data: chartData.incomeData,
                        },
                        {
                            name: "Expenses",
                            data: chartData.expenseData,
                        },
                    ],
                    chart: {
                        height: 380,
                        type: "area",
                        stacked: false,
                        toolbar: {
                            show: false,
                        },
                        animations: {
                            enabled: true,
                            easing: 'easeinout',
                            speed: 1500,
                            animateGradually: {
                                enabled: true,
                                delay: 200
                            },
                            dynamicAnimation: {
                                enabled: true,
                                speed: 1000
                            }
                        },
                        dropShadow: {
                            enabled: true,
                            top: 0,
                            left: 0,
                            blur: 4,
                            opacity: 0.12
                        }
                    },
                    dataLabels: {
                        enabled: false,
                    },
                    stroke: {
                        curve: "smooth",
                        width: 3,
                        lineCap: 'round'
                    },
                    fill: {
                        type: "gradient",
                        gradient: {
                            shade: 'light',
                            type: 'vertical',
                            shadeIntensity: 0.4,
                            gradientToColors: ['#10b981', '#f87171'],
                            inverseColors: false,
                            opacityFrom: 0.7,
                            opacityTo: 0.1,
                            stops: [0, 90, 100]
                        },
                    },
                    colors: ["#22c55e", "#ef4444"],
                    markers: {
                        size: 5,
                        strokeWidth: 2,
                        strokeColors: '#fff',
                        hover: {
                            size: 8,
                            sizeOffset: 3
                        }
                    },
                    xaxis: {
                        categories: chartData.categories,
                        labels: {
                            rotate: -45,
                            style: {
                                colors: "#64748b",
                                fontSize: "12px",
                                fontWeight: 500
                            },
                        },
                        axisBorder: {
                            show: false,
                        },
                        axisTicks: {
                            show: false,
                        },
                        crosshairs: {
                            show: true,
                            width: 1,
                            position: 'back',
                            opacity: 0.9,
                            stroke: {
                                color: '#b6b6b6',
                                width: 1,
                                dashArray: 3,
                            },
                        }
                    },
                    yaxis: {
                        labels: {
                            formatter: function (val) {
                                return "$ " + Math.abs(val).toLocaleString();
                            },
                            style: {
                                colors: "#64748b",
                                fontSize: "12px",
                                fontWeight: 500
                            },
                        },
                    },
                    grid: {
                        borderColor: "#e2e8f0",
                        strokeDashArray: 4,
                        xaxis: {
                            lines: {
                                show: true,
                            },
                        },
                        yaxis: {
                            lines: {
                                show: true,
                            },
                        },
                        padding: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0
                        }
                    },
                    tooltip: {
                        shared: true,
                        intersect: false,
                        theme: 'light',
                        style: {
                            fontSize: '12px',
                            fontFamily: 'Inter, sans-serif'
                        },
                        custom: function({series, seriesIndex, dataPointIndex, w}) {
                            const income = series[0][dataPointIndex];
                            const expense = series[1][dataPointIndex];
                            const date = w.globals.categoryLabels[dataPointIndex];
                            const profit = income - expense;
                            
                            return `
                                <div style="padding: 12px; background: white; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                                    <div style="font-weight: 600; margin-bottom: 8px; color: #374151;">${date}</div>
                                    <div style="display: flex; align-items: center; margin-bottom: 4px;">
                                        <div style="width: 8px; height: 8px; background: #22c55e; border-radius: 50%; margin-right: 8px;"></div>
                                        <span style="color: #374151;">Income: <strong>$${income.toLocaleString()}</strong></span>
                                    </div>
                                    <div style="display: flex; align-items: center; margin-bottom: 8px;">
                                        <div style="width: 8px; height: 8px; background: #ef4444; border-radius: 50%; margin-right: 8px;"></div>
                                        <span style="color: #374151;">Expense: <strong>$${expense.toLocaleString()}</strong></span>
                                    </div>
                                </div>
                            `;
                        }
                    },
                    legend: {
                        position: "top",
                        horizontalAlign: "right",
                        fontSize: "14px",
                        fontWeight: 500,
                        markers: {
                            radius: 6,
                            offsetX: -2
                        },
                        itemMargin: {
                            horizontal: 15,
                            vertical: 0
                        }
                    },
                    responsive: [
                        {
                            breakpoint: 768,
                            options: {
                                chart: {
                                    height: 300
                                },
                                legend: {
                                    position: "bottom",
                                    horizontalAlign: "center"
                                }
                            }
                        }
                    ]
                };

                if (incomeExpenseChart) {
                    // Smooth update with animation
                    incomeExpenseChart.updateOptions(options, true, true, true);
                } else {
                    incomeExpenseChart = new ApexCharts(
                        document.querySelector("#income-expense-chart"),
                        options
                    );
                    incomeExpenseChart.render();
                }
            },
            error: function (xhr, status, error) {
                console.error("Chart Error:", error);
            },
        });
    }

    $("#filter_date_range_income_expense").on("apply.daterangepicker", function (ev, picker) {
        $("#filter_date_range_from").val(picker.startDate.format("YYYY-MM-DD"));
        $("#filter_date_range_to").val(picker.endDate.format("YYYY-MM-DD"));
        updateIEChart();
    });

    $("#filter_date_range_income_expense").on("cancel.daterangepicker", function (ev, picker) {
        $(this).val("");
        $("#filter_date_range_from").val("");
        $("#filter_date_range_to").val("");
        picker.setStartDate(moment());
        picker.setEndDate(moment());
        picker.updateElement();
        updateIEChart();
    });

    // Initial chart update
    updateIEChart();
});

$(document).ready(function () {
    if (typeof moment === 'undefined') {
        console.error("Moment.js is NOT loaded!");
        return;
    }

    $('#filter_date_range_income_expense').daterangepicker({
        width: '100%',
        "alwaysShowCalendars": true,
        startDate: moment().startOf('month'),
        endDate: moment().endOf('month'),
        locale: {
            format: 'YYYY-MM-DD',
            cancelLabel: 'Clear'
        },
        ranges: {
            'Today': [moment(), moment()],
            'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
            'Last 7 Days': [moment().subtract(6, 'days'), moment()],
            'Last 30 Days': [moment().subtract(29, 'days'), moment()],
            'This Month': [moment().startOf('month'), moment().endOf('month')],
            'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
        }
    });
});

