/**
 * TypeScript type definitions for Expense Tracker
 */

export interface Expense {
  id: number;
  item: string;
  amount: number;
  category: string;
  date: string;
  created_at?: string;
}

export interface ExpenseInput {
  item: string;
  amount: number;
  category: string;
  date: string;
}

export interface ExpensesResponse {
  expenses: Expense[];
  count: number;
  total: number;
}

export interface CategoryStats {
  category: string;
  count: number;
  total: number;
  average: number;
}

export type Category = 'Food' | 'Transport' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];
