export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export interface PaginationParams {
    page?: number;
    limit?: number;
}
export interface SortParams {
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}
export interface SearchParams {
    search?: string;
}
export interface QueryParams extends PaginationParams, SortParams, SearchParams {
    [key: string]: string | number | boolean | undefined;
}
export interface ApiResponse<T = void> {
    success: boolean;
    message?: string;
    data?: T;
    errors?: Record<string, string[]>;
}
export interface SelectOption<T = string> {
    label: string;
    value: T;
    disabled?: boolean;
    icon?: string;
}
//# sourceMappingURL=common.interface.d.ts.map