import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from '../header/header';

@Component({
  selector: 'app-manager-approvals',
  imports: [CommonModule, Header],
  templateUrl: './manager-approvals.html',
  styleUrl: './manager-approvals.css',
})
export class ManagerApprovals {

   activeTab = 'pending';

  expenses = [
    {
      employee: 'Suprita Das',
      amount: 1200,
      category: 'Travel',
      date: '2026-06-20',
      description: 'Client Meeting',
      status: 'pending'
    },
    {
      employee: 'Rahul Sharma',
      amount: 800,
      category: 'Food',
      date: '2026-06-21',
      description: 'Team Lunch',
      status: 'pending'
    },
    {
      employee: 'Priya Singh',
      amount: 2500,
      category: 'Accommodation',
      date: '2026-06-22',
      description: 'Hotel Stay',
      status: 'pending'
    }
  ];

  approve(expense: any) {
    expense.status = 'approved';
  }

  reject(expense: any) {
    expense.status = 'rejected';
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
}
