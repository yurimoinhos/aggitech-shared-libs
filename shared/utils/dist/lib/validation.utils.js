"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidEmail = isValidEmail;
exports.validatePassword = validatePassword;
exports.isValidCPF = isValidCPF;
exports.isValidCNPJ = isValidCNPJ;
exports.isEmpty = isEmpty;
/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
/**
 * Validate password strength
 */
function validatePassword(password) {
    const errors = [];
    if (password.length < 6) {
        errors.push("A senha deve ter pelo menos 6 caracteres");
    }
    if (!/[A-Z]/.test(password)) {
        errors.push("A senha deve conter pelo menos uma letra maiuscula");
    }
    if (!/[a-z]/.test(password)) {
        errors.push("A senha deve conter pelo menos uma letra minuscula");
    }
    if (!/[0-9]/.test(password)) {
        errors.push("A senha deve conter pelo menos um numero");
    }
    return {
        isValid: errors.length === 0,
        errors,
    };
}
/**
 * Validate CPF (Brazilian ID)
 */
function isValidCPF(cpf) {
    const cleanCPF = cpf.replace(/\D/g, "");
    if (cleanCPF.length !== 11)
        return false;
    if (/^(\d)\1+$/.test(cleanCPF))
        return false;
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += Number.parseInt(cleanCPF.charAt(i)) * (10 - i);
    }
    let digit = 11 - (sum % 11);
    if (digit >= 10)
        digit = 0;
    if (digit !== Number.parseInt(cleanCPF.charAt(9)))
        return false;
    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += Number.parseInt(cleanCPF.charAt(i)) * (11 - i);
    }
    digit = 11 - (sum % 11);
    if (digit >= 10)
        digit = 0;
    if (digit !== Number.parseInt(cleanCPF.charAt(10)))
        return false;
    return true;
}
/**
 * Validate CNPJ (Brazilian Company ID)
 */
function isValidCNPJ(cnpj) {
    const cleanCNPJ = cnpj.replace(/\D/g, "");
    if (cleanCNPJ.length !== 14)
        return false;
    if (/^(\d)\1+$/.test(cleanCNPJ))
        return false;
    const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 12; i++) {
        sum += Number.parseInt(cleanCNPJ.charAt(i)) * weights1[i];
    }
    let digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (digit !== Number.parseInt(cleanCNPJ.charAt(12)))
        return false;
    sum = 0;
    for (let i = 0; i < 13; i++) {
        sum += Number.parseInt(cleanCNPJ.charAt(i)) * weights2[i];
    }
    digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (digit !== Number.parseInt(cleanCNPJ.charAt(13)))
        return false;
    return true;
}
/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 */
function isEmpty(value) {
    if (value === null || value === undefined)
        return true;
    if (typeof value === "string")
        return value.trim().length === 0;
    if (Array.isArray(value))
        return value.length === 0;
    if (typeof value === "object")
        return Object.keys(value).length === 0;
    return false;
}
//# sourceMappingURL=validation.utils.js.map