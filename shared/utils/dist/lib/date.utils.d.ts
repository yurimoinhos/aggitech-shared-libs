/**
 * Format date to locale string
 */
export declare function formatDate(date: Date | string, locale?: string): string;
/**
 * Format date and time to locale string
 */
export declare function formatDateTime(date: Date | string, locale?: string): string;
/**
 * Format date as relative time (e.g., "2 days ago")
 */
export declare function formatRelativeTime(date: Date | string, locale?: string): string;
/**
 * Get start of month
 */
export declare function startOfMonth(date?: Date): Date;
/**
 * Get end of month
 */
export declare function endOfMonth(date?: Date): Date;
/**
 * Get array of months for the year
 */
export declare function getMonthsOfYear(year?: number, locale?: string): string[];
/**
 * Check if date is today
 */
export declare function isToday(date: Date | string): boolean;
//# sourceMappingURL=date.utils.d.ts.map