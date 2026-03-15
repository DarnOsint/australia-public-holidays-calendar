(function () {
    "use strict";

    // ===== Holiday Data =====
    // National holidays that apply to all states
    const nationalHolidays = {
        2025: [
            { date: "2025-01-01", name: "New Year's Day" },
            { date: "2025-01-26", name: "Australia Day" },
            { date: "2025-04-18", name: "Good Friday" },
            { date: "2025-04-19", name: "Easter Saturday" },
            { date: "2025-04-21", name: "Easter Monday" },
            { date: "2025-04-25", name: "ANZAC Day" },
            { date: "2025-12-25", name: "Christmas Day" },
            { date: "2025-12-26", name: "Boxing Day" },
        ],
        2026: [
            { date: "2026-01-01", name: "New Year's Day" },
            { date: "2026-01-26", name: "Australia Day" },
            { date: "2026-04-03", name: "Good Friday" },
            { date: "2026-04-04", name: "Easter Saturday" },
            { date: "2026-04-06", name: "Easter Monday" },
            { date: "2026-04-25", name: "ANZAC Day" },
            { date: "2026-12-25", name: "Christmas Day" },
            { date: "2026-12-26", name: "Boxing Day" },
        ],
    };

    // State-specific holidays (including Queen's Birthday which varies by state)
    const stateHolidays = {
        2025: {
            ACT: [
                { date: "2025-03-10", name: "Canberra Day" },
                { date: "2025-05-26", name: "Reconciliation Day" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-09-29", name: "Family & Community Day" },
            ],
            NSW: [
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-08-04", name: "Bank Holiday" },
            ],
            VIC: [
                { date: "2025-03-10", name: "Labour Day" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-11-04", name: "Melbourne Cup" },
            ],
            QLD: [
                { date: "2025-05-05", name: "Labour Day" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-08-13", name: "Royal Queensland Show (Ekka)" },
            ],
            SA: [
                { date: "2025-03-10", name: "Adelaide Cup" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-12-24", name: "Christmas Eve (from 7pm)" },
                { date: "2025-12-31", name: "New Year's Eve (from 7pm)" },
                { date: "2025-10-06", name: "Labour Day" },
                { date: "2025-12-26", name: "Proclamation Day" },
            ],
            WA: [
                { date: "2025-03-03", name: "Labour Day" },
                { date: "2025-06-02", name: "Western Australia Day" },
                { date: "2025-09-29", name: "Queen's Birthday" },
            ],
            TAS: [
                { date: "2025-02-10", name: "Royal Hobart Regatta" },
                { date: "2025-03-10", name: "Eight Hours Day" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-11-03", name: "Recreation Day" },
            ],
            NT: [
                { date: "2025-05-05", name: "May Day" },
                { date: "2025-06-09", name: "Queen's Birthday" },
                { date: "2025-07-18", name: "Show Day" },
                { date: "2025-08-04", name: "Picnic Day" },
            ],
        },
        2026: {
            ACT: [
                { date: "2026-03-09", name: "Canberra Day" },
                { date: "2026-05-25", name: "Reconciliation Day" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-09-28", name: "Family & Community Day" },
            ],
            NSW: [
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-08-03", name: "Bank Holiday" },
            ],
            VIC: [
                { date: "2026-03-09", name: "Labour Day" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-11-03", name: "Melbourne Cup" },
            ],
            QLD: [
                { date: "2026-05-04", name: "Labour Day" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-08-12", name: "Royal Queensland Show (Ekka)" },
            ],
            SA: [
                { date: "2026-03-09", name: "Adelaide Cup" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-12-24", name: "Christmas Eve (from 7pm)" },
                { date: "2026-12-31", name: "New Year's Eve (from 7pm)" },
                { date: "2026-10-05", name: "Labour Day" },
                { date: "2026-12-26", name: "Proclamation Day" },
            ],
            WA: [
                { date: "2026-03-02", name: "Labour Day" },
                { date: "2026-06-01", name: "Western Australia Day" },
                { date: "2026-09-28", name: "Queen's Birthday" },
            ],
            TAS: [
                { date: "2026-02-09", name: "Royal Hobart Regatta" },
                { date: "2026-03-09", name: "Eight Hours Day" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-11-02", name: "Recreation Day" },
            ],
            NT: [
                { date: "2026-05-04", name: "May Day" },
                { date: "2026-06-08", name: "Queen's Birthday" },
                { date: "2026-07-17", name: "Show Day" },
                { date: "2026-08-03", name: "Picnic Day" },
            ],
        },
    };

    // ===== DOM Elements =====
    const stateSelect = document.getElementById("state-select");
    const yearSelect = document.getElementById("year-select");
    const holidaysList = document.getElementById("holidays-list");
    const headingDetail = document.getElementById("holidays-heading-detail");
    const nextHolidayInfo = document.getElementById("next-holiday-info");
    const countdownTimer = document.getElementById("countdown-timer");

    let countdownInterval = null;

    // ===== Helpers =====
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    function parseDate(dateStr) {
        const [y, m, d] = dateStr.split("-").map(Number);
        return new Date(y, m - 1, d);
    }

    function formatDateLong(date) {
        return DAYS[date.getDay()] + ", " + date.getDate() + " " + MONTHS[date.getMonth()] + " " + date.getFullYear();
    }

    /**
     * Determine if a holiday creates a long weekend.
     * A long weekend occurs when a public holiday falls on a Monday, Friday,
     * or when it falls on Thursday (potential Fri bridge) or Tuesday (potential Mon bridge),
     * or when adjacent to a weekend (Sat/Sun holidays that create extended time off with substitutes).
     */
    function isLongWeekend(date) {
        var day = date.getDay();
        // Monday or Friday => guaranteed 3-day weekend
        // Thursday or Tuesday => common bridge-day long weekend
        return day === 1 || day === 5 || day === 4 || day === 2;
    }

    // ===== Build & Render =====
    function getHolidays(state, year) {
        var national = (nationalHolidays[year] || []).map(function (h) {
            return { date: h.date, name: h.name, type: "national" };
        });

        var stateList = [];
        if (state === "ALL") {
            // Gather all state holidays, tag with state code
            var statesForYear = stateHolidays[year] || {};
            Object.keys(statesForYear).forEach(function (code) {
                statesForYear[code].forEach(function (h) {
                    stateList.push({ date: h.date, name: h.name, type: "state", stateCode: code });
                });
            });
        } else {
            var specific = (stateHolidays[year] && stateHolidays[year][state]) || [];
            stateList = specific.map(function (h) {
                return { date: h.date, name: h.name, type: "state", stateCode: state };
            });
        }

        var combined = national.concat(stateList);
        combined.sort(function (a, b) {
            return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
        });
        return combined;
    }

    function render() {
        var state = stateSelect.value;
        var year = parseInt(yearSelect.value, 10);
        var holidays = getHolidays(state, year);
        var now = new Date();

        headingDetail.textContent = "— " + (state === "ALL" ? "All States" : state) + " " + year;

        // Build cards
        var html = "";
        holidays.forEach(function (h) {
            var d = parseDate(h.date);
            var isPast = d < new Date(now.getFullYear(), now.getMonth(), now.getDate());
            var longWeekend = isLongWeekend(d);

            html += '<div class="holiday-card' + (isPast ? " past" : "") + '">';
            html += '<div class="date-badge">';
            html += '<span class="month">' + MONTHS[d.getMonth()] + "</span>";
            html += '<span class="day">' + d.getDate() + "</span>";
            html += "</div>";
            html += '<div class="holiday-details">';
            html += '<div class="name">' + h.name + (h.stateCode && state === "ALL" ? " (" + h.stateCode + ")" : "") + "</div>";
            html += '<div class="day-of-week">' + DAYS[d.getDay()] + "</div>";
            html += "</div>";
            html += '<div class="tags">';
            html += '<span class="tag ' + h.type + '">' + (h.type === "national" ? "National" : "State") + "</span>";
            if (longWeekend) {
                html += '<span class="tag long-weekend">Long Weekend</span>';
            }
            html += "</div>";
            html += "</div>";
        });

        holidaysList.innerHTML = html;

        // Find next upcoming holiday (across both years, all states relevant)
        updateCountdown(state);
    }

    function updateCountdown(state) {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }

        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var nextHoliday = null;

        // Search in 2025 and 2026
        [2025, 2026].forEach(function (yr) {
            if (nextHoliday) return;
            var holidays = getHolidays(state, yr);
            for (var i = 0; i < holidays.length; i++) {
                var d = parseDate(holidays[i].date);
                if (d >= today) {
                    nextHoliday = holidays[i];
                    return;
                }
            }
        });

        if (!nextHoliday) {
            nextHolidayInfo.innerHTML = '<div class="holiday-name">No upcoming holidays</div>';
            countdownTimer.innerHTML = "";
            return;
        }

        var targetDate = parseDate(nextHoliday.date);
        nextHolidayInfo.innerHTML =
            '<div class="holiday-name">' + nextHoliday.name + "</div>" +
            '<div class="holiday-date">' + formatDateLong(targetDate) + "</div>";

        function tick() {
            var now2 = new Date();
            var diff = targetDate.getTime() - now2.getTime();
            if (diff < 0) diff = 0;

            var days = Math.floor(diff / 86400000);
            diff %= 86400000;
            var hours = Math.floor(diff / 3600000);
            diff %= 3600000;
            var mins = Math.floor(diff / 60000);
            diff %= 60000;
            var secs = Math.floor(diff / 1000);

            countdownTimer.innerHTML =
                '<div class="unit"><span class="number">' + days + '</span><span class="label">Days</span></div>' +
                '<div class="unit"><span class="number">' + hours + '</span><span class="label">Hours</span></div>' +
                '<div class="unit"><span class="number">' + mins + '</span><span class="label">Mins</span></div>' +
                '<div class="unit"><span class="number">' + secs + '</span><span class="label">Secs</span></div>';
        }

        tick();
        countdownInterval = setInterval(tick, 1000);
    }

    // ===== Event Listeners =====
    stateSelect.addEventListener("change", render);
    yearSelect.addEventListener("change", render);

    // ===== Init =====
    render();
})();
