import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';  // ✅ Needed for <router-outlet>
import { ChatbaseService } from './services/chatbase.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],  // ✅ Add this line
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentYear = new Date().getFullYear();

  constructor(private chatbaseService: ChatbaseService) {}

  ngOnInit(): void {
    // Initialize chatbase globally for the entire application
    this.chatbaseService.initializeChatbase();
  }
}
