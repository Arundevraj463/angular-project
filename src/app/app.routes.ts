import { Routes } from '@angular/router';
import { EmployeesComponent } from './pages/employees/employees.component';
import { PlaceholderComponent } from './pages/placeholder/placeholder.component';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: 'employees', component: EmployeesComponent },
  { path: 'dashboard', component: PlaceholderComponent, data: { title: 'Dashboard' } },
  { path: 'projects', component: PlaceholderComponent, data: { title: 'Projects' } },
  { path: 'calendar', component: PlaceholderComponent, data: { title: 'Calendar' } },
  { path: 'vacations', component: PlaceholderComponent, data: { title: 'Vacations' } },
  { path: 'messenger', component: PlaceholderComponent, data: { title: 'Messenger' } },
  { path: 'info-portal', component: PlaceholderComponent, data: { title: 'Info Portal' } },
  { path: 'support', component: PlaceholderComponent, data: { title: 'Support' } },
  { path: 'logout', component: PlaceholderComponent, data: { title: 'Logout' } },
];
