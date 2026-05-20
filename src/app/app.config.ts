import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import {
  BarChart3,
  BellRing,
  Bot,
  BrainCircuit,
  CalendarClock,
  CalendarDays,
  Check,
  Circle,
  CreditCard,
  Flame,
  Home,
  IndianRupee,
  Loader2,
  LucideAngularModule,
  MessageCircle,
  Moon,
  Network,
  PanelLeft,
  Plus,
  Repeat,
  Send,
  ShoppingBasket,
  ShoppingCart,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  User,
  Utensils,
  X
} from 'lucide-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(
      LucideAngularModule.pick({
        BarChart3,
        BellRing,
        Bot,
        BrainCircuit,
        CalendarClock,
        CalendarDays,
        Check,
        Circle,
        CreditCard,
        Flame,
        Home,
        IndianRupee,
        Loader2,
        MessageCircle,
        Moon,
        Network,
        PanelLeft,
        Plus,
        Repeat,
        Send,
        ShoppingBasket,
        ShoppingCart,
        Sparkles,
        Sun,
        Target,
        TrendingUp,
        User,
        Utensils,
        X
      })
    )
  ]
};
