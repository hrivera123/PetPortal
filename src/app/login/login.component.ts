import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // ✅ Import Router

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  loginStatus = '';

  goToManagePetsComponent() {
    this.router.navigate(['/app/manage-pets']);
  }

  constructor(private router: Router) {} // ✅ Inject Router

  submitLogin(): void {
    if (!this.email || !this.password) {
      this.loginStatus = '⚠️ Please fill out all fields.';
      return;
    }
    

    // 🔐 Dummy login check
    if (this.email === 'hnj.adoption.center@gmail.com' && this.password === 'Mona1234') {
    this.loginStatus = '✅ Login successful!';
    this.router.navigate(['/app/manage-pets']); // ✅ Redirect
  } else {
    this.loginStatus = '❌ Invalid email or password.';
  }
}
}
