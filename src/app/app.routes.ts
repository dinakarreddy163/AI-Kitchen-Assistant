import { Routes } from '@angular/router';
import { AnalyticsPageComponent } from './pages/analytics-page/analytics-page.component';
import { AutomationPageComponent } from './pages/automation-page/automation-page.component';
import { GroceriesPageComponent } from './pages/groceries-page/groceries-page.component';
import { KitchenDashboardPageComponent } from './pages/kitchen-dashboard-page/kitchen-dashboard-page.component';
import { MealsPageComponent } from './pages/meals-page/meals-page.component';
import { WorkflowPageComponent } from './pages/workflow-page/workflow-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: KitchenDashboardPageComponent },
  { path: 'meals', component: MealsPageComponent },
  { path: 'groceries', component: GroceriesPageComponent },
  { path: 'automation', component: AutomationPageComponent },
  { path: 'workflow', component: WorkflowPageComponent },
  { path: 'analytics', component: AnalyticsPageComponent },
  { path: '**', redirectTo: 'dashboard' }
];
