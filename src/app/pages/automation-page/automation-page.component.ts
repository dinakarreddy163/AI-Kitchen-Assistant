import { Component, inject } from '@angular/core';
import { ReorderAutomationComponent } from '../../components/reorder-automation/reorder-automation.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-automation-page',
  standalone: true,
  imports: [ReorderAutomationComponent],
  template: `
    <div class="space-y-6">
      <section class="card-gradient rounded-lg border border-slate-200/70 p-6 dark:border-slate-800">
        <p class="text-xs font-bold uppercase text-orange-500">Recurring commerce</p>
        <h2 class="mt-2 text-3xl font-extrabold">Auto reorder daily essentials</h2>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Use chat prompts like “Auto reorder milk every morning” to turn recurring grocery rules on and preview the next scheduled order.</p>
      </section>
      <app-reorder-automation [rules]="state.reorders()" />
    </div>
  `
})
export class AutomationPageComponent {
  readonly state = inject(KitchenStateService);
}

