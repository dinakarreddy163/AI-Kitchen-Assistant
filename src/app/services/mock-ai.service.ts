import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, delay, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AiResponse,
  AnalyticsMetric,
  GeminiResponse,
  GroceryItem,
  KitchenData,
  Meal,
  ReorderRule,
  WorkflowStep
} from '../models/kitchen.models';

@Injectable({ providedIn: 'root' })
export class MockAiService {
  private readonly http = inject(HttpClient);
  private readonly fallbackData = createFallbackKitchenData();
  private readonly data = signal<KitchenData>(this.fallbackData);

  readonly workflow = signal<WorkflowStep[]>(this.fallbackData.workflow);

  loadKitchenData(): Observable<KitchenData> {
    return this.http.get<KitchenData>('assets/data/kitchen-data.json').pipe(
      tap((data) => {
        this.data.set(data);
        this.workflow.set(data.workflow);
      }),
      catchError(() => {
        this.data.set(this.fallbackData);
        this.workflow.set(this.fallbackData.workflow);
        return of(this.fallbackData);
      })
    );
  }

  getInitialMeals(): Meal[] {
    return this.data().meals;
  }

  getGroceries(): GroceryItem[] {
    return [];
  }

  getReorders(): ReorderRule[] {
    return this.data().reorders;
  }

  getAnalytics(): AnalyticsMetric[] {
    return this.data().analytics;
  }

  generatePlan(prompt: string): Observable<AiResponse> {
    this.workflow.set([
      { id: 1, label: 'User Prompt', status: 'done', detail: prompt },
      { id: 2, label: 'AI Understanding', status: 'done', detail: 'Meal type, members, and quantity needs detected' },
      { id: 3, label: 'Kitchen Stock Check', status: 'done', detail: 'Compared required quantity with available quantity' },
      { id: 4, label: 'Cart Suggestions', status: 'active', detail: 'Only missing items are recommended for cart' },
      { id: 5, label: 'Ready Cart', status: 'queued', detail: 'User can review and add suggested quantities' }
    ]);

    const response = this.buildCartResponse(prompt);

    if (!environment.geminiApiKey) {
      return of(response).pipe(delay(450));
    }

    return this.askGemini(prompt, response).pipe(
      map((reply) => ({ ...response, reply })),
      catchError(() => of(response))
    );
  }

  private askGemini(prompt: string, response: AiResponse): Observable<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${environment.geminiApiKey}`;
    const context = { groceries: response.groceries };

    return this.http.post<GeminiResponse>(url, {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `You are AI Kitchen Assistant. Prepare a grocery cart from the user's request and mention quantity gaps. Keep the answer short. User prompt: "${prompt}". Use this cart as ground truth: ${JSON.stringify(context)}`
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 180
      }
    }).pipe(
      map((gemini) => gemini.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || response.reply)
    );
  }

  private buildCartResponse(prompt: string): AiResponse {
    const lower = prompt.toLowerCase();
    const dinnerMode = lower.includes('dinner') || lower.includes('lite') || lower.includes('light');
    const proteinMode = lower.includes('protein');

    const groceries = dinnerMode
      ? this.lightDinnerCart
      : proteinMode
        ? this.highProteinCart
        : this.lightDinnerCart;

    const reply = dinnerMode
      ? 'I prepared a light dinner cart for 2 members. Tomatoes are available only 2, but dinner needs 4, so I suggest adding 2 more.'
      : proteinMode
        ? 'I prepared a high-protein cart. I checked available stock and added only the missing quantities.'
        : 'I prepared a simple dinner cart and checked available quantity before suggesting what to add.';

    return {
      reply,
      meals: this.data().meals,
      groceries,
      reorders: this.data().reorders
    };
  }

  private readonly lightDinnerCart: GroceryItem[] = [
    {
      id: 101,
      name: 'Tomatoes',
      category: 'Vegetables',
      quantity: 'Need 4 pcs',
      unit: 'pcs',
      availableQuantity: 2,
      suggestedQuantity: 4,
      price: 36,
      image: 'https://images.unsplash.com/photo-1546470427-e5ac89b2b28e?auto=format&fit=crop&w=500&q=80',
      reason: 'You have 2 tomatoes. Add 2 more for a light dinner curry for 2 members.'
    },
    {
      id: 102,
      name: 'Onions',
      category: 'Vegetables',
      quantity: 'Need 2 pcs',
      unit: 'pcs',
      availableQuantity: 1,
      suggestedQuantity: 2,
      price: 28,
      image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=500&q=80',
      reason: 'You have 1 onion. Add 1 more for base masala.'
    },
    {
      id: 103,
      name: 'Paneer',
      category: 'Protein',
      quantity: 'Need 200g',
      unit: 'g',
      availableQuantity: 0,
      suggestedQuantity: 200,
      price: 110,
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80',
      reason: 'Light protein option for dinner without making the meal heavy.'
    },
    {
      id: 104,
      name: 'Chapati Atta',
      category: 'Staples',
      quantity: 'Need 250g',
      unit: 'g',
      availableQuantity: 500,
      suggestedQuantity: 250,
      price: 0,
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=500&q=80',
      reason: 'Enough atta is already available. No need to add more.'
    },
    {
      id: 105,
      name: 'Curd',
      category: 'Dairy',
      quantity: 'Need 200g',
      unit: 'g',
      availableQuantity: 100,
      suggestedQuantity: 200,
      price: 35,
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80',
      reason: 'Add 100g more for a cooling side dish.'
    }
  ];

  private readonly highProteinCart: GroceryItem[] = [
    {
      id: 201,
      name: 'Eggs',
      category: 'Protein',
      quantity: 'Need 12 pcs',
      unit: 'pcs',
      availableQuantity: 4,
      suggestedQuantity: 12,
      price: 118,
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80',
      reason: 'You have 4 eggs. Add 8 more for high-protein meals.'
    },
    {
      id: 202,
      name: 'Paneer',
      category: 'Protein',
      quantity: 'Need 400g',
      unit: 'g',
      availableQuantity: 100,
      suggestedQuantity: 400,
      price: 210,
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80',
      reason: 'You have 100g paneer. Add 300g more.'
    }
  ];
}

function createFallbackKitchenData(): KitchenData {
  return {
    workflow: [
      { id: 1, label: 'User Prompt', status: 'done', detail: 'Waiting for cooking request' },
      { id: 2, label: 'AI Understanding', status: 'queued', detail: 'Meal type and members' },
      { id: 3, label: 'Kitchen Stock Check', status: 'queued', detail: 'Available vs needed quantity' },
      { id: 4, label: 'Cart Suggestions', status: 'queued', detail: 'Suggest missing items' },
      { id: 5, label: 'Ready Cart', status: 'queued', detail: 'Cart is ready to review' }
    ],
    meals: [],
    proteinMeals: [],
    groceries: [],
    highProteinGroceries: [],
    reorders: [],
    analytics: []
  };
}
