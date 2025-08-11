import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html', // ✅ matches actual filename
  styleUrls: ['./home.component.scss']  // ✅ if you’re using a style file
})

export class HomeComponent {
  constructor(private router: Router) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToPets() {
    this.router.navigate(['/pets']);
  }
}

