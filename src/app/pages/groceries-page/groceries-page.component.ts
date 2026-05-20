import { Component, inject } from '@angular/core';
import { GroceryListComponent } from '../../components/grocery-list/grocery-list.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-groceries-page',
  standalone: true,
  imports: [GroceryListComponent],
  template: `
    <div class="grid gap-6 xl:grid-cols-[1fr_360px]">
      <app-grocery-list [groceries]="state.groceries()" />
      <section class="glass rounded-lg p-5">
        <h2 class="text-xl font-bold">Cart Intelligence</h2>
        <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">The assistant consolidates overlapping ingredients across meals, prioritizes reusable staples, and schedules perishables only when needed.</p>
        <div class="mt-5 space-y-3">
          <div class="rounded-lg bg-emerald-400/10 p-4 text-sm text-emerald-600 dark:text-emerald-300">Saved ₹320 by choosing family packs for oats and dal.</div>
          <div class="rounded-lg bg-orange-400/10 p-4 text-sm text-orange-600 dark:text-orange-300">Milk reorder matches daily breakfast and tea usage.</div>
          <div class="rounded-lg bg-orange-400/10 p-4 text-sm text-orange-600 dark:text-orange-300">Fresh greens are ordered mid-week to reduce spoilage.</div>
        </div>
      </section>
    </div>
  `
})
export class GroceriesPageComponent {
  readonly state = inject(KitchenStateService);
}

