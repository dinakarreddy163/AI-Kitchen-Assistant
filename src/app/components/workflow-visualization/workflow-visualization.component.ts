import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Check, Circle, LucideAngularModule, Loader2 } from 'lucide-angular';
import { WorkflowStep } from '../../models/kitchen.models';

@Component({
  selector: 'app-workflow-visualization',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="glass rounded-lg p-5">
      <div class="mb-5">
        <h2 class="text-xl font-bold">AI Agent Workflow</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">Swiggy MCP-inspired commerce flow from prompt to order.</p>
      </div>
      <div class="grid gap-3 lg:grid-cols-5">
        @for (step of steps; track step.id; let last = $last) {
          <div class="relative rounded-lg border p-4"
            [ngClass]="{
              'border-emerald-400/40 bg-emerald-400/10': step.status === 'done',
              'border-orange-400/50 bg-orange-50 dark:bg-orange-500/10': step.status === 'active',
              'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/70': step.status === 'queued'
            }"
          >
            <div class="mb-4 flex items-center justify-between">
              <span class="grid h-9 w-9 place-items-center rounded-lg"
                [ngClass]="{
                  'bg-emerald-500 text-white': step.status === 'done',
                  'bg-orange-500 text-white': step.status === 'active',
                  'bg-slate-200 text-slate-500 dark:bg-slate-800': step.status === 'queued'
                }"
              >
                @if (step.status === 'done') {
                  <lucide-icon name="check" class="h-4 w-4" />
                } @else if (step.status === 'active') {
                  <lucide-icon name="loader-2" class="h-4 w-4 animate-spin" />
                } @else {
                  <lucide-icon name="circle" class="h-4 w-4" />
                }
              </span>
              <span class="text-xs font-bold uppercase text-slate-400">0{{ step.id }}</span>
            </div>
            <h3 class="font-bold">{{ step.label }}</h3>
            <p class="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{{ step.detail }}</p>
          </div>
        }
      </div>
    </section>
  `
})
export class WorkflowVisualizationComponent {
  @Input({ required: true }) steps: WorkflowStep[] = [];
}

