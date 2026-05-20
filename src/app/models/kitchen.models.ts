export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: number;
  role: ChatRole;
  content: string;
  createdAt: Date;
}

export interface Meal {
  id: number;
  day: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner';
  title: string;
  description: string;
  calories: number;
  protein: number;
  budget: number;
  tags: string[];
}

export interface GroceryItem {
  id: number;
  name: string;
  category: string;
  quantity: string;
  price: number;
  image: string;
  reason: string;
  unit?: string;
  availableQuantity?: number;
  suggestedQuantity?: number;
}

export interface ReorderRule {
  id: number;
  item: string;
  quantity: string;
  frequency: string;
  enabled: boolean;
  nextOrderDate: string;
}

export interface WorkflowStep {
  id: number;
  label: string;
  status: 'done' | 'active' | 'queued';
  detail: string;
}

export interface AnalyticsMetric {
  label: string;
  value: string;
  delta: string;
  tone: 'cyan' | 'emerald' | 'rose' | 'amber';
}

export interface AiResponse {
  reply: string;
  meals: Meal[];
  groceries: GroceryItem[];
  reorders: ReorderRule[];
}

export interface KitchenData {
  workflow: WorkflowStep[];
  meals: Meal[];
  proteinMeals: Meal[];
  groceries: GroceryItem[];
  highProteinGroceries: GroceryItem[];
  reorders: ReorderRule[];
  analytics: AnalyticsMetric[];
}

export interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}
