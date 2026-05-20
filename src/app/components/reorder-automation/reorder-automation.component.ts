import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CalendarClock, LucideAngularModule } from 'lucide-angular';
import { ReorderRule } from '../../models/kitchen.models';

@Component({
  selector: 'app-reorder-automation',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="glass rounded-lg p-5">
      <div class="mb-5 flex items-center gap-3">
        <span class="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/15 text-emerald-500">
          <lucide-icon name="calendar-clock" class="h-5 w-5" />
        </span>
        <div>
          <h2 class="text-xl font-bold">Auto Reordering</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">Recurring grocery automations with next scheduled dates.</p>
        </div>
      </div>
      <div class="space-y-3">
        @for (rule of rules; track rule.id) {
          <div class="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/70">
            <div>
              <p class="font-bold">{{ rule.item }} <span class="text-sm font-medium text-slate-500">· {{ rule.quantity }}</span></p>
              <p class="text-sm text-slate-500">{{ rule.frequency }} · {{ rule.nextOrderDate }}</p>
            </div>
            <button
              class="relative h-7 w-12 rounded-full transition"
              [class.bg-emerald-400]="rule.enabled"
              [class.bg-slate-300]="!rule.enabled"
              [attr.aria-label]="'Toggle ' + rule.item + ' reorder'"
            >
              <span class="absolute top-1 h-5 w-5 rounded-full bg-white shadow transition" [class.left-6]="rule.enabled" [class.left-1]="!rule.enabled"></span>
            </button>
          </div>
        }
      </div>
    </section>
  `
})
export class ReorderAutomationComponent {
  @Input({ required: true }) rules: ReorderRule[] = [];
}
