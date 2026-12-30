import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { BasicRegistration } from './components/basic-registration/basic-registration';
import { Dashboard } from './components/dashboard/dashboard';
import { EmployeeCards } from './components/employee-cards/employee-cards';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeRegistration } from './components/employee-registration/employee-registration';
import { Reports } from './components/employee-cards/reports';
import { EmployeeView } from './components/employee-list/employee-view';
import { AuthService } from './services/auth.service';

const adminOnly: CanActivateFn = () => inject(AuthService).isAdmin() || inject(Router).parseUrl('/');

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'employees', component: EmployeeList },
  { path: 'cards', component: EmployeeCards, canActivate: [adminOnly] },
  { path: 'register', component: EmployeeRegistration, canActivate: [adminOnly] },
  { path: 'edit/:id', component: EmployeeRegistration, canActivate: [adminOnly] },
  { path: 'basic', component: BasicRegistration, canActivate: [adminOnly] },
  { path: 'reports', component: Reports, canActivate: [adminOnly] },
  { path: 'employee/:id', component: EmployeeView },
  { path: '**', redirectTo: '' },
];
