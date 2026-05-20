import { Component, inject } from '@angular/core';
import { WorkflowVisualizationComponent } from '../../components/workflow-visualization/workflow-visualization.component';
import { KitchenStateService } from '../../services/kitchen-state.service';

@Component({
  selector: 'app-workflow-page',
  standalone: true,
  imports: [WorkflowVisualizationComponent],
  template: `
    <div class="space-y-6">
      <section class="card-gradient rounded-lg border border-slate-200/70 p-6 dark:border-slate-800">
        <p class="text-xs font-bold uppercase text-orange-500">Agent workflow</p>
        <h2 class="mt-2 text-3xl font-extrabold">From user prompt to optimized order</h2>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">This page explains the AI commerce pipeline: reasoning, grocery search, cart optimization, and order creation.</p>
      </section>
      <app-workflow-visualization [steps]="state.ai.workflow()" />
    </div>
  `
})
export class WorkflowPageComponent {
  readonly state = inject(KitchenStateService);
}

