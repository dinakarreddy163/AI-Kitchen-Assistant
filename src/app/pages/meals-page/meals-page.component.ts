import { Component, inject } from '@angular/core';
import { MealPlannerComponent } from '../../components/meal-planner/meal-planner.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-meals-page',
  standalone: true,
  imports: [MealPlannerComponent],
  template: `
    <div class="space-y-6">
      <section class="card-gradient rounded-lg border border-slate-200/70 p-6 dark:border-slate-800">
        <p class="text-xs font-bold uppercase text-orange-500">Meal planning</p>
        <h2 class="mt-2 text-3xl font-extrabold">Weekly breakfast, lunch, and dinner plans</h2>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Ask the live AI chat for diet, budget, or macro goals and this page updates with generated meal cards.</p>
      </section>
      <app-meal-planner [meals]="state.meals()" />
    </div>
  `
})
export class MealsPageComponent {
  readonly state = inject(KitchenStateService);
}

