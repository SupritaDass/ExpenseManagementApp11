import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
    selectedStatus = '';
  selectedCategory = '';

  expenses = [
    { employee:'Suprita', amount:1200, category:'Travel', status:'Paid', date:'2026-01-10'},
    { employee:'Rahul', amount:800, category:'Food', status:'Paid', date:'2026-01-12'},
    { employee:'Priya', amount:2500, category:'Accommodation', status:'Approved', date:'2026-01-15'},
    { employee:'Amit', amount:1000, category:'Travel', status:'Rejected', date:'2026-01-18'},
    { employee:'Karan', amount:600, category:'Food', status:'Paid', date:'2026-01-20'},
    { employee:'Neha', amount:3000, category:'Medical', status:'Pending', date:'2026-01-22'},
    { employee:'Rohit', amount:1700, category:'Travel', status:'Paid', date:'2026-01-24'},
    { employee:'Anjali', amount:2200, category:'Accommodation', status:'Approved', date:'2026-01-25'},
    { employee:'Vikram', amount:900, category:'Food', status:'Rejected', date:'2026-01-26'},
    { employee:'Pooja', amount:4500, category:'Travel', status:'Paid', date:'2026-01-28'}
  ];

  get filteredExpenses() {
    return this.expenses.filter(exp =>
      (!this.selectedStatus || exp.status === this.selectedStatus) &&
      (!this.selectedCategory || exp.category === this.selectedCategory)
    );
  }

  get totalExpenses() {
    return this.expenses.reduce((sum,x)=>sum+x.amount,0);
  }

  get totalPaid() {
    return this.expenses
      .filter(x=>x.status==='Paid')
      .reduce((sum,x)=>sum+x.amount,0);
  }

  get totalPending() {
    return this.expenses
      .filter(x=>x.status==='Pending')
      .reduce((sum,x)=>sum+x.amount,0);
  }

  get totalRejected() {
    return this.expenses
      .filter(x=>x.status==='Rejected')
      .reduce((sum,x)=>sum+x.amount,0);
  }
}
