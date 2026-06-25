import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-finance-approval',
  imports: [CommonModule, Header],
  templateUrl: './finance-approval.html',
  styleUrl: './finance-approval.css',
})
export class FinanceApproval {
  constructor(private router: Router) {}

   activeTab = 'pending';

  expenses = [
    {
      employee: 'Suprita Das',
      amount: 1500,
      category: 'Travel',
      date: '2026-06-20',
      status: 'pending'
    },
    {
      employee: 'Rahul Sharma',
      amount: 900,
      category: 'Food',
      date: '2026-06-21',
      status: 'pending'
    }
  ];

  approve(expense: any) {
    expense.status = 'approved';
  }

  reject(expense: any) {
    expense.status = 'rejected';
  }

  markPaid(expense: any) {
    expense.status = 'paid';
  }

  get pendingExpenses() {
    return this.expenses.filter(x => x.status === 'pending');
  }

  get approvedExpenses() {
    return this.expenses.filter(x => x.status === 'approved');
  }

  get rejectedExpenses() {
    return this.expenses.filter(x => x.status === 'rejected');
  }

  get paidExpenses() {
    return this.expenses.filter(x => x.status === 'paid');
  }


  goToReports() {
  this.router.navigate(['/reports']);
}
}
