export declare enum TransactionType {
    INCOME = "income",
    EXPENSE = "expense"
}
export interface Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    description: string;
    date: Date;
    categoryId?: string;
    category?: Category;
    userId: string;
    teamId?: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface Category {
    id: string;
    name: string;
    type: TransactionType;
    color?: string;
    icon?: string;
    userId?: string;
    isSystem: boolean;
    createdAt: Date;
}
export interface CreateTransactionDto {
    type: TransactionType;
    amount: number;
    description: string;
    date: string;
    categoryId?: string;
    teamId?: string;
    notes?: string;
}
export interface UpdateTransactionDto {
    type?: TransactionType;
    amount?: number;
    description?: string;
    date?: string;
    categoryId?: string;
    teamId?: string;
    notes?: string;
}
export interface CreateCategoryDto {
    name: string;
    type: TransactionType;
    color?: string;
    icon?: string;
}
export interface TransactionFilters {
    type?: TransactionType;
    categoryId?: string;
    startDate?: string;
    endDate?: string;
    teamId?: string;
}
export interface FinanceSummary {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
}
export interface FinanceStats {
    summary: FinanceSummary;
    byCategory: {
        categoryId: string;
        categoryName: string;
        total: number;
        percentage: number;
    }[];
    monthlyTrend: {
        month: string;
        income: number;
        expenses: number;
    }[];
}
//# sourceMappingURL=finance.interface.d.ts.map