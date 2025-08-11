import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-pets',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-pets.component.html',
  styleUrls: ['./manage-pets.component.scss']
})
export class ManagePetsComponent implements OnInit {
  pets: any[] = [];

  newPet = {
    name: '',
    breed: '',
    age: '',
    description: '',
    image: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getPets();
  }

  getPets(): void {
    this.http.get<any[]>('http://localhost:5000/api/pets')
      .subscribe({
        next: (data) => this.pets = data,
        error: (err) => console.error('Failed to fetch pets:', err)
      });
  }

  addPet(): void {
    if (!this.newPet.name || !this.newPet.breed || !this.newPet.age) {
      alert('Please fill in required fields');
      return;
    }

    this.http.post('http://localhost:5000/api/pets', this.newPet)
      .subscribe({
        next: () => {
          this.getPets();
          this.newPet = { name: '', breed: '', age: '', description: '', image: '' };
        },
        error: (err) => console.error('Failed to add pet:', err)
      });
  }

  deletePet(id: string): void {
    if (!confirm('Are you sure you want to delete this pet?')) return;

    this.http.delete(`http://localhost:5000/api/pets/${id}`)
      .subscribe({
        next: () => this.getPets(),
        error: (err) => console.error('Failed to delete pet:', err)
      });
  }
}
