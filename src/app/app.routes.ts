import { Routes } from '@angular/router';
import { Login } from './login/login';
import { ExpenseRequest } from './expense-request/expense-request';
import { ManagerApprovals } from './manager-approvals/manager-approvals';
import { FinanceApproval } from './finance-approval/finance-approval';
import { Reports } from './reports/reports';


export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'expenserequest',
    component: ExpenseRequest
  },
  {
    path: 'managerapprovals',
    component: ManagerApprovals
  },
  {
    path: 'financeapproval',
    component: FinanceApproval
  },
  {
    path: 'reports',
    component: Reports
  },
  {
    path: '**',
    redirectTo: ''
  }
];