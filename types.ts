
export type AppView = 'input' | 'results' | 'sarcastic';

export interface UserInputs {
  goal: number;
  days: number;
}

export interface ProductSuggestion {
  name: string;
  description: string;
  icon: string;
}

export interface CalculationResult {
  dailyCustomers: number;
  totalCustomers: number;
  ppc: number;
}
