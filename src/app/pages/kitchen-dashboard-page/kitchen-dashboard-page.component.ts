import { Component, inject } from '@angular/core';
import { LucideAngularModule, Sparkles } from 'lucide-angular';
import { AnalyticsCardsComponent } from '../../components/analytics-cards/analytics-cards.component';
import { GroceryListComponent } from '../../components/grocery-list/grocery-list.component';
import { MealPlannerComponent } from '../../components/meal-planner/meal-planner.component';
import { ReorderAutomationComponent } from '../../components/reorder-automation/reorder-automation.component';
import { WorkflowVisualizationComponent } from '../../components/workflow-visualization/workflow-visualization.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-kitchen-dashboard-page',
  standalone: true,
  imports: [
    LucideAngularModule,
    AnalyticsCardsComponent,
    GroceryListComponent,
    MealPlannerComponent,
    ReorderAutomationComponent,
    WorkflowVisualizationComponent
  ],
  template: `
    <section class="space-y-6">
      <section class="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <div class="card-gradient rounded-lg border border-slate-200/70 p-6 dark:border-slate-800">
          <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-xs font-bold text-orange-500">
                <lucide-icon name="sparkles" class="h-4 w-4" />
                Swiggy Builders Club demo
              </div>
              <h2 class="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">Plan meals, build carts, and automate reorders with one AI commerce flow.</h2>
              <p class="mt-4 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Use the menu to explore each module. The live AI chat stays available from anywhere and updates the same shared meal, grocery, and automation state.</p>
            </div>
            <div class="grid min-w-44 grid-cols-2 gap-3 text-center">
              <div class="rounded-lg bg-white/70 p-4 dark:bg-slate-950/70">
                <p class="text-2xl font-extrabold">₹{{ state.cartTotal() }}</p>
                <p class="text-xs text-slate-500">Cart</p>
              </div>
              <div class="rounded-lg bg-white/70 p-4 dark:bg-slate-950/70">
                <p class="text-2xl font-extrabold">{{ state.meals().length }}</p>
                <p class="text-xs text-slate-500">Meals</p>
              </div>
            </div>
          </div>
        </div>
        <app-reorder-automation [rules]="state.reorders()" />
      </section>

      <app-analytics-cards [metrics]="state.analytics()" />
      <app-workflow-visualization [steps]="state.ai.workflow()" />
      <app-meal-planner [meals]="state.meals()" />
      <app-grocery-list [groceries]="state.groceries()" />
    </section>
  `
})
export class KitchenDashboardPageComponent {
  readonly state = inject(KitchenStateService);
}

