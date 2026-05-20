import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';
import { BellRing, LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-floating-ai-panel',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    @if (visible()) {
      <aside class="fixed bottom-5 right-5 z-20 w-[min(360px,calc(100vw-2rem))] animate-float rounded-lg border border-orange-300/30 bg-slate-950 p-4 text-white shadow-2xl shadow-orange-500/20">
        <div class="flex gap-3">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange-400 text-slate-950">
            <lucide-icon name="bell-ring" class="h-5 w-5" />
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-bold">Kitchen AI Alert</h3>
              <button class="grid h-7 w-7 place-items-center rounded-lg bg-white/10 hover:bg-white/15" type="button" aria-label="Dismiss alert" (click)="visible.set(false)">
                <lucide-icon name="x" class="h-4 w-4" />
              </button>
            </div>
            <p class="mt-2 text-sm leading-6 text-slate-300">You may run out of milk tomorrow. Reorder now?</p>
            <div class="mt-4 flex gap-2">
              <button class="rounded-lg bg-orange-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-orange-300" type="button" (click)="reorder.emit()">Reorder now</button>
              <button class="rounded-lg bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/15" type="button" (click)="visible.set(false)">Later</button>
            </div>
          </div>
        </div>
      </aside>
    }
  `
})
export class FloatingAiPanelComponent {
  @Output() reorder = new EventEmitter<void>();
  visible = signal(true);
}

