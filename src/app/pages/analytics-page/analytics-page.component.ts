import { Component, inject } from '@angular/core';
import { AnalyticsCardsComponent } from '../../components/analytics-cards/analytics-cards.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [AnalyticsCardsComponent],
  template: `
    <div class="space-y-6">
      <section class="card-gradient rounded-lg border border-slate-200/70 p-6 dark:border-slate-800">
        <p class="text-xs font-bold uppercase text-orange-500">Nutrition and spend</p>
        <h2 class="mt-2 text-3xl font-extrabold">Grocery spend, protein, calories, and savings</h2>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Track the outcome of AI cart optimization and weekly meal planning.</p>
      </section>
      <app-analytics-cards [metrics]="state.analytics()" />
    </div>
  `
})
export class AnalyticsPageComponent {
  readonly state = inject(KitchenStateService);
}

