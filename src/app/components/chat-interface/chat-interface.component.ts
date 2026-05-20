import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Bot, LucideAngularModule, Send, Sparkles, User } from 'lucide-angular';
import { ChatMessage } from '../../models/kitchen.models';

@Component({
  selector: 'app-chat-interface',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  template: `
    <section class="glass flex h-full min-h-[560px] flex-col rounded-lg">
      <header class="flex items-center justify-between border-b border-slate-200/70 px-5 py-4">
        <div class="flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-lg bg-orange-500 text-white">
            <lucide-icon name="bot" class="h-5 w-5" />
          </span>
          <div>
            <h2 class="text-base font-bold">Live Cart AI</h2>
            <p class="text-xs text-slate-500">Ask what to cook, get a cart</p>
          </div>
        </div>
        <span class="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
          Online
        </span>
      </header>

      <div class="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-5">
        @for (message of messages; track message.id) {
          <div class="flex gap-3" [class.justify-end]="message.role === 'user'">
            @if (message.role === 'assistant') {
              <span class="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-50 text-orange-500">
                <lucide-icon name="sparkles" class="h-4 w-4" />
              </span>
            }
            <div
              class="max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6"
              [ngClass]="message.role === 'user' ? 'bg-orange-500 text-white' : 'bg-slate-50 text-slate-700'"
            >
              {{ message.content }}
            </div>
            @if (message.role === 'user') {
              <span class="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-200 text-slate-700">
                <lucide-icon name="user" class="h-4 w-4" />
              </span>
            }
          </div>
        }
      </div>

      <div class="border-t border-slate-200/70 p-4">
        <div class="mb-3 flex flex-wrap gap-2">
          @for (prompt of prompts; track prompt) {
            <button
              type="button"
              class="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-orange-400 hover:text-orange-600"
              (click)="draft.set(prompt)"
            >
              {{ prompt }}
            </button>
          }
        </div>
        <form class="flex gap-2" (ngSubmit)="submitPrompt()">
          <input
            name="prompt"
            [(ngModel)]="draftValue"
            (ngModelChange)="draft.set($event)"
            class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-400/15"
            placeholder="Example: Prepare light dinner cart for 2 members"
          />
          <button class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-orange-500 text-white transition hover:bg-orange-600" type="submit" aria-label="Send prompt">
            <lucide-icon name="send" class="h-5 w-5" />
          </button>
        </form>
      </div>
    </section>
  `
})
export class ChatInterfaceComponent {
  @Input({ required: true }) messages: ChatMessage[] = [];
  @Output() promptSubmitted = new EventEmitter<string>();

  draft = signal('');
  prompts = [
    'Prepare a light dinner cart for 2 members',
    'Make a simple dinner with what I have',
    'Create a high protein cart'
  ];

  get draftValue(): string {
    return this.draft();
  }

  set draftValue(value: string) {
    this.draft.set(value);
  }

  submitPrompt(): void {
    const prompt = this.draft().trim();
    if (!prompt) {
      return;
    }
    this.promptSubmitted.emit(prompt);
    this.draft.set('');
  }
}
