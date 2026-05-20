import { Component, OnInit, inject } from '@angular/core';
import { LucideAngularModule, MessageCircle, ShoppingBasket } from 'lucide-angular';
import { ChatInterfaceComponent } from './components/chat-interface/chat-interface.component';
import { GroceryListComponent } from './components/grocery-list/grocery-list.component';
import { KitchenStateService } from './services/kitchen-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatInterfaceComponent, GroceryListComponent, LucideAngularModule],
  template: `
    <main class="min-h-screen bg-[#f7f7f7] text-slate-950">
      <header class="border-b border-slate-200 bg-white">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-orange-500 text-white">
              <lucide-icon name="shopping-basket" class="h-5 w-5" />
            </span>
            <div>
              <h1 class="text-xl font-extrabold">AI Kitchen Assistant</h1>
              <p class="text-sm text-slate-500">Chat, prepare cart, check quantity</p>
            </div>
          </div>
          <span class="hidden items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600 sm:flex">
            <lucide-icon name="message-circle" class="h-4 w-4" />
            Live cart AI
          </span>
        </div>
      </header>

      <section class="mx-auto grid max-w-6xl gap-5 px-4 py-5 lg:grid-cols-[420px_1fr]">
        <app-chat-interface [messages]="state.messages()" (promptSubmitted)="state.submitPrompt($event)" />

        <div class="space-y-4">
          <section class="rounded-lg border border-slate-200 bg-white p-5">
            <p class="text-xs font-bold uppercase text-orange-500">Try this</p>
            <h2 class="mt-1 text-2xl font-extrabold">Prepare a light dinner cart for 2 members</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">The AI will list required items and compare them with available kitchen quantity. If you have 2 tomatoes but need 4, it suggests adding 2 more.</p>
            <button class="mt-4 rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600" type="button" (click)="state.submitPrompt('Prepare a light dinner cart for 2 members')">
              Generate dinner cart
            </button>
          </section>

          <app-grocery-list [groceries]="state.groceries()" />
        </div>
      </section>
    </main>
  `
})
export class AppComponent implements OnInit {
  readonly state = inject(KitchenStateService);

  ngOnInit(): void {
    this.state.load();
  }
}
