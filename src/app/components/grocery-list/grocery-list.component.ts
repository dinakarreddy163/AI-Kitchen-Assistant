import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CreditCard, LucideAngularModule, Plus, ShoppingCart } from 'lucide-angular';
import { GroceryItem } from '../../models/kitchen.models';

@Component({
  selector: 'app-grocery-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="glass rounded-lg p-5">
      <div class="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold">Prepared Cart</h2>
          <p class="text-sm text-slate-500">Groceries suggested by AI for your request.</p>
        </div>
        <div class="text-right">
          <p class="text-xs text-slate-500">{{ groceries.length }} items</p>
          <p class="text-2xl font-extrabold text-orange-500">₹{{ total }}</p>
        </div>
      </div>

      @if (groceries.length) {
        <div class="mb-4 rounded-lg border border-orange-100 bg-orange-50 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-bold text-slate-900">Order summary</p>
              <p class="text-xs text-slate-500">{{ groceries.length }} grocery items ready</p>
            </div>
            <div class="text-right">
              <p class="text-xs text-slate-500">Total</p>
              <p class="text-xl font-extrabold text-orange-600">₹{{ total }}</p>
            </div>
          </div>
          <button class="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800">
            <lucide-icon name="credit-card" class="h-4 w-4" />
            Checkout
          </button>
        </div>
      }

      @if (!groceries.length) {
        <div class="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <lucide-icon name="shopping-cart" class="mx-auto h-8 w-8 text-orange-500" />
          <h3 class="mt-3 font-bold">No cart yet</h3>
          <p class="mt-2 text-sm text-slate-500">Ask the AI chat: "Prepare a light dinner cart for 2 members."</p>
        </div>
      } @else {
        <div class="space-y-3">
          @for (item of groceries; track item.id) {
            <article class="rounded-lg border border-slate-200 bg-white p-3">
              <div class="flex gap-3">
                <img [src]="item.image" [alt]="item.name" class="h-20 w-20 rounded-lg object-cover" loading="lazy">
                <div class="min-w-0 flex-1">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <p class="font-bold">{{ item.name }}</p>
                      <p class="text-xs text-slate-500">{{ item.category }} · {{ item.quantity }}</p>
                    </div>
                    <p class="font-bold">{{ item.price ? '₹' + item.price : 'No need' }}</p>
                  </div>
                  <p class="mt-2 text-xs leading-5 text-slate-500">{{ item.reason }}</p>
                </div>
              </div>

              <button class="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600">
                <lucide-icon name="plus" class="h-4 w-4" />
                Add to cart
              </button>
            </article>
          }
        </div>
      }
    </section>
  `
})
export class GroceryListComponent {
  @Input({ required: true }) groceries: GroceryItem[] = [];

  get total(): number {
    return this.groceries.reduce((sum, item) => sum + item.price, 0);
  }
}
