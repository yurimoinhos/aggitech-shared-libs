"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatCurrency = formatCurrency;
exports.formatNumber = formatNumber;
exports.formatPercentage = formatPercentage;
exports.getInitials = getInitials;
exports.truncate = truncate;
exports.slugify = slugify;
/**
 * Format a number as currency (BRL)
 */
function formatCurrency(value, locale = "pt-BR", currency = "BRL") {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
    }).format(value);
}
/**
 * Format a number with thousands separator
 */
function formatNumber(value, locale = "pt-BR") {
    return new Intl.NumberFormat(locale).format(value);
}
/**
 * Format a number as percentage
 */
function formatPercentage(value, decimals = 1) {
    return `${value.toFixed(decimals)}%`;
}
/**
 * Get initials from a name
 */
function getInitials(name, maxLength = 2) {
    return name
        .split(" ")
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase()
        .slice(0, maxLength);
}
/**
 * Truncate a string with ellipsis
 */
function truncate(str, maxLength) {
    if (str.length <= maxLength)
        return str;
    return `${str.slice(0, maxLength - 3)}...`;
}
/**
 * Slugify a string
 */
function slugify(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}
//# sourceMappingURL=format.utils.js.map