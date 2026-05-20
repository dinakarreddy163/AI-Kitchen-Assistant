import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BarChart3, IndianRupee, LucideAngularModule, Target, TrendingUp } from 'lucide-angular';
import { AnalyticsMetric } from '../../models/kitchen.models';

@Component({
  selector: 'app-analytics-cards',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      @for (metric of metrics; track metric.label; let index = $index) {
        <article class="glass rounded-lg p-5">
          <div class="mb-5 flex items-center justify-between">
            <span class="grid h-10 w-10 place-items-center rounded-lg" [ngClass]="toneClass(metric.tone)">
              @switch (index) {
                @case (0) { <lucide-icon name="indian-rupee" class="h-5 w-5" /> }
                @case (1) { <lucide-icon name="trending-up" class="h-5 w-5" /> }
                @case (2) { <lucide-icon name="target" class="h-5 w-5" /> }
                @default { <lucide-icon name="bar-chart-3" class="h-5 w-5" /> }
              }
            </span>
            <span class="text-xs font-bold text-emerald-500">{{ metric.delta }}</span>
          </div>
          <p class="text-sm text-slate-500 dark:text-slate-400">{{ metric.label }}</p>
          <p class="mt-2 text-2xl font-extrabold">{{ metric.value }}</p>
        </article>
      }
    </section>
  `
})
export class AnalyticsCardsComponent {
  @Input({ required: true }) metrics: AnalyticsMetric[] = [];

  toneClass(tone: AnalyticsMetric['tone']): string {
    const tones = {
      cyan: 'bg-orange-500/15 text-orange-500',
      orange: 'bg-orange-500/15 text-orange-500',
      emerald: 'bg-emerald-500/15 text-emerald-500',
      rose: 'bg-orange-500/15 text-orange-500',
      amber: 'bg-amber-500/15 text-amber-500'
    };
    return tones[tone];
  }
}

