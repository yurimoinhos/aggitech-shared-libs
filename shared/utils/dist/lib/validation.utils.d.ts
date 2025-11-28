/**
 * Validate email format
 */
export declare function isValidEmail(email: string): boolean;
/**
 * Validate password strength
 */
export declare function validatePassword(password: string): {
    isValid: boolean;
    errors: string[];
};
/**
 * Validate CPF (Brazilian ID)
 */
export declare function isValidCPF(cpf: string): boolean;
/**
 * Validate CNPJ (Brazilian Company ID)
 */
export declare function isValidCNPJ(cnpj: string): boolean;
/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 */
export declare function isEmpty(value: unknown): boolean;
//# sourceMappingURL=validation.utils.d.ts.map