import { Injectable, computed, inject, signal } from '@angular/core';
import { ChatMessage, GroceryItem, Meal, ReorderRule, AnalyticsMetric } from '../models/kitchen.models';
import { MockAiService } from './mock-ai.service';

@Injectable({ providedIn: 'root' })
export class KitchenStateService {
  readonly ai = inject(MockAiService);

  readonly meals = signal<Meal[]>(this.ai.getInitialMeals());
  readonly groceries = signal<GroceryItem[]>(this.ai.getGroceries());
  readonly reorders = signal<ReorderRule[]>(this.ai.getReorders());
  readonly analytics = signal<AnalyticsMetric[]>(this.ai.getAnalytics());
  readonly chatOpen = signal(false);
  readonly messages = signal<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Tell me what you want to cook. Example: "Prepare a light dinner cart for 2 members." I will create the cart and check if you already have enough quantity.',
      createdAt: new Date()
    }
  ]);

  readonly cartTotal = computed(() => this.groceries().reduce((sum, item) => sum + item.price, 0));

  load(): void {
    this.ai.loadKitchenData().subscribe((data) => {
      this.meals.set(data.meals);
      this.groceries.set([]);
      this.reorders.set(data.reorders);
      this.analytics.set(data.analytics);
    });
  }

  submitPrompt(prompt: string): void {
    this.chatOpen.set(true);
    this.messages.update((messages) => [
      ...messages,
      { id: Date.now(), role: 'user', content: prompt, createdAt: new Date() }
    ]);

    this.ai.generatePlan(prompt).subscribe((response) => {
      this.meals.set(response.meals);
      this.groceries.set(response.groceries);
      this.reorders.set(response.reorders);
      this.messages.update((messages) => [
        ...messages,
        { id: Date.now() + 1, role: 'assistant', content: response.reply, createdAt: new Date() }
      ]);
    });
  }
}
