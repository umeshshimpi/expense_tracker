/**
 * API client for expense tracker backend
 */
import { Expense, ExpenseInput, ExpensesResponse, CategoryStats } from './types';

const API_BASE_URL = '/api';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new ApiError(response.status, error.error || 'Request failed');
  }
  
  if (response.status === 204) {
    return null as T;
  }
  
  return response.json();
}

export const api = {
  /**
   * Get all expenses
   */
  async getExpenses(category?: string): Promise<ExpensesResponse> {
    const url = category
      ? `${API_BASE_URL}/expenses?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/expenses`;
    
    const response = await fetch(url);
    return handleResponse<ExpensesResponse>(response);
  },

  /**
   * Get a single expense by ID
   */
  async getExpense(id: number): Promise<Expense> {
    const response = await fetch(`${API_BASE_URL}/expenses/${id}`);
    return handleResponse<Expense>(response);
  },

  /**
   * Create a new expense
   */
  async createExpense(expense: ExpenseInput): Promise<Expense> {
    const response = await fetch(`${API_BASE_URL}/expenses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(expense),
    });
    return handleResponse<Expense>(response);
  },

  /**
   * Update an existing expense
   */
  async updateExpense(id: number, expense: Partial<ExpenseInput>): Promise<Expense> {
    const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(expense),
    });
    return handleResponse<Expense>(response);
  },

  /**
   * Delete an expense
   */
  async deleteExpense(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<void>(response);
  },

  /**
   * Get statistics by category
   */
  async getStats(): Promise<CategoryStats[]> {
    const response = await fetch(`${API_BASE_URL}/expenses/stats`);
    return handleResponse<CategoryStats[]>(response);
  },

  /**
   * Health check
   */
  async healthCheck(): Promise<{ status: string; message: string }> {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  },
};
