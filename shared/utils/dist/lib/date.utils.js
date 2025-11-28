"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = formatDate;
exports.formatDateTime = formatDateTime;
exports.formatRelativeTime = formatRelativeTime;
exports.startOfMonth = startOfMonth;
exports.endOfMonth = endOfMonth;
exports.getMonthsOfYear = getMonthsOfYear;
exports.isToday = isToday;
/**
 * Format date to locale string
 */
function formatDate(date, locale = "pt-BR") {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleDateString(locale);
}
/**
 * Format date and time to locale string
 */
function formatDateTime(date, locale = "pt-BR") {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleString(locale);
}
/**
 * Format date as relative time (e.g., "2 days ago")
 */
function formatRelativeTime(date, locale = "pt-BR") {
    const d = typeof date === "string" ? new Date(date) : date;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    if (diffInSeconds < 60) {
        return rtf.format(-diffInSeconds, "second");
    }
    else if (diffInSeconds < 3600) {
        return rtf.format(-Math.floor(diffInSeconds / 60), "minute");
    }
    else if (diffInSeconds < 86400) {
        return rtf.format(-Math.floor(diffInSeconds / 3600), "hour");
    }
    else if (diffInSeconds < 2592000) {
        return rtf.format(-Math.floor(diffInSeconds / 86400), "day");
    }
    else if (diffInSeconds < 31536000) {
        return rtf.format(-Math.floor(diffInSeconds / 2592000), "month");
    }
    else {
        return rtf.format(-Math.floor(diffInSeconds / 31536000), "year");
    }
}
/**
 * Get start of month
 */
function startOfMonth(date = new Date()) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}
/**
 * Get end of month
 */
function endOfMonth(date = new Date()) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}
/**
 * Get array of months for the year
 */
function getMonthsOfYear(year = new Date().getFullYear(), locale = "pt-BR") {
    return Array.from({ length: 12 }, (_, i) => {
        const date = new Date(year, i, 1);
        return date.toLocaleString(locale, { month: "short" });
    });
}
/**
 * Check if date is today
 */
function isToday(date) {
    const d = typeof date === "string" ? new Date(date) : date;
    const today = new Date();
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
}
//# sourceMappingURL=date.utils.js.map