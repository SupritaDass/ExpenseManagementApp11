import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';

@Component({
  selector: 'app-expense-request',
  imports: [CommonModule, FormsModule, Header],
  templateUrl: './expense-request.html',
  styleUrl: './expense-request.css',
})
export class ExpenseRequest {
    expense = {
    amount: '',
    date: '',
    category: '',
    description: '',
    receipt: ''
  };

  expenses: any[] = [];

  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        this.expense.receipt = reader.result as string;
      };

      reader.readAsDataURL(file);
    }
  }

  addExpense() {

    this.expenses.push({
      ...this.expense,
      status: 'Pending'
    });

    this.expense = {
      amount: '',
      date: '',
      category: '',
      description: '',
      receipt: ''
    };
  }
}
