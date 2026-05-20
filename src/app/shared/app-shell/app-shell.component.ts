import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  BarChart3,
  Bot,
  BrainCircuit,
  CalendarDays,
  Home,
  LucideAngularModule,
  Moon,
  Network,
  PanelLeft,
  Repeat,
  ShoppingBasket,
  Sparkles,
  Sun,
  Utensils
} from 'lucide-angular';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, LucideAngularModule],
  template: `
    <div class="min-h-screen overflow-hidden bg-[#f7f7f7] text-slate-950 transition-colors duration-300 dark:bg-[#111111] dark:text-slate-50">
      <aside
        class="fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-200 bg-white p-4 text-slate-900 shadow-sm transition-transform dark:border-neutral-800 dark:bg-[#181818] dark:text-slate-100 lg:translate-x-0"
        [ngClass]="menuOpen ? 'translate-x-0' : '-translate-x-full'"
      >
        <div class="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-neutral-800">
          <span class="grid h-11 w-11 place-items-center rounded-lg bg-orange-500 text-white">
            <lucide-icon name="brain-circuit" class="h-6 w-6" />
          </span>
          <div>
            <h1 class="text-lg font-extrabold text-slate-950 dark:text-white">AI Kitchen</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">Grocery assistant</p>
          </div>
        </div>

        <nav class="space-y-2">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="border-orange-500 bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300"
              [routerLinkActiveOptions]="{ exact: item.path === '/dashboard' }"
              class="flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              (click)="closeMenu.emit()"
            >
              <span class="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300">
                <lucide-icon [name]="item.icon" class="h-4 w-4" />
              </span>
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="mt-8 rounded-lg border border-orange-100 bg-orange-50 p-4 dark:border-orange-500/20 dark:bg-orange-500/10">
          <div class="mb-3 flex items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-300">
            <lucide-icon name="sparkles" class="h-4 w-4" />
            Live assistant
          </div>
          <p class="text-sm leading-6 text-slate-600 dark:text-slate-300">Ask for meals, cart items, or reorders from anywhere.</p>
          <button class="mt-4 w-full rounded-lg bg-orange-500 px-3 py-2 text-sm font-bold text-white transition hover:bg-orange-600" type="button" (click)="openChat.emit()">Open chat</button>
        </div>
      </aside>

      @if (menuOpen) {
        <button class="fixed inset-0 z-20 bg-slate-950/50 lg:hidden" type="button" aria-label="Close menu" (click)="closeMenu.emit()"></button>
      }

      <section class="lg:pl-72">
        <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-neutral-800 dark:bg-[#181818]/95">
          <div class="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div class="flex items-center gap-3">
              <button class="grid h-11 w-11 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" type="button" aria-label="Open menu" (click)="openMenu.emit()">
                <lucide-icon name="panel-left" class="h-5 w-5" />
              </button>
              <div>
                <p class="text-xs font-bold uppercase text-orange-500">Swiggy-style demo</p>
                <h2 class="text-lg font-extrabold sm:text-2xl">AI Kitchen Assistant</h2>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button class="hidden rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-orange-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-200 sm:flex sm:items-center sm:gap-2" type="button" (click)="openChat.emit()">
                <lucide-icon name="bot" class="h-4 w-4" />
                Live chat
              </button>
              <button
                type="button"
                class="grid h-11 w-11 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                (click)="toggleDark.emit()"
                aria-label="Toggle dark mode"
              >
                @if (darkMode) {
                  <lucide-icon name="sun" class="h-5 w-5" />
                } @else {
                  <lucide-icon name="moon" class="h-5 w-5" />
                }
              </button>
            </div>
          </div>
        </header>

        <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <router-outlet />
        </main>
      </section>
    </div>
  `
})
export class AppShellComponent {
  @Input() darkMode = true;
  @Input() menuOpen = false;
  @Output() toggleDark = new EventEmitter<void>();
  @Output() openMenu = new EventEmitter<void>();
  @Output() closeMenu = new EventEmitter<void>();
  @Output() openChat = new EventEmitter<void>();

  readonly navItems = [
    { label: 'Overview', path: '/dashboard', icon: 'home' },
    { label: 'Meal Planner', path: '/meals', icon: 'utensils' },
    { label: 'Grocery Cart', path: '/groceries', icon: 'shopping-basket' },
    { label: 'Auto Reorders', path: '/automation', icon: 'repeat' },
    { label: 'AI Workflow', path: '/workflow', icon: 'network' },
    { label: 'Analytics', path: '/analytics', icon: 'bar-chart-3' }
  ];
}

