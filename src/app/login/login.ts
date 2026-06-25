import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   email: string = '';
  password: string = '';
  message: string = '';


  constructor(private router: Router) {}

  login() {
    if (this.email === 'suprita@gmail.com') {
      this.message = 'Welcome Suprita! Login Successful 🎉';
       this.router.navigate(['/expenserequest']);
    }
    else if(this.email==='manager@gmail.com'){
      this.message = 'Welcome Manager! Login Successful 🎉';
       this.router.navigate(['/managerapprovals']);
    }
      else if(this.email==='finance@gmail.com'){
      this.message = 'Welcome finance! Login Successful 🎉';
       this.router.navigate(['/financeapproval']);
    }
    
    
    
    else {
      this.message = 'Access Denied! Only suprita@gmail.com is allowed.';
    }

  
  }
}
