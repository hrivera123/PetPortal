import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Pet {
  _id?: string;
  name: string;
  breed: string;
  age: string;
  description: string;
  image: string;
  adopted?: boolean;
  createdAt?: Date;
}

@Component({
  selector: 'app-manage-pets',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-pets.component.html',
  styleUrls: ['./manage-pets.component.scss']
})

export class ManagePetsComponent implements OnInit {
  pets: Pet[] = [];
  isLoading = false;
  isUploading = false;
  error: string = '';
  uploadProgress = 0;
  private apiBaseUrl = 'http://localhost:3001';

  // File upload properties
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  newPet: Pet = {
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
    this.isLoading = true;
    this.error = '';
    
    this.http.get<Pet[]>('http://localhost:3001/api/pets')
      .subscribe({
        next: (data) => {
          this.pets = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to fetch pets:', err);
          this.error = 'Failed to fetch pets. Please make sure the server is running.';
          this.isLoading = false;
        }
      });
  }

  addPet(): void {
    if (!this.newPet.name || !this.newPet.breed || !this.newPet.age) {
      this.error = 'Please fill in all required fields (Name, Breed, Age)';
      return;
    }

    this.isLoading = true;
    this.isUploading = true;
    this.error = '';
    this.uploadProgress = 0;

    // Create FormData for file upload
    const formData = new FormData();
    formData.append('name', this.newPet.name);
    formData.append('breed', this.newPet.breed);
    formData.append('age', this.newPet.age);
    formData.append('description', this.newPet.description || '');
    
    // If a file is selected, append it; otherwise use the URL
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    } else if (this.newPet.image) {
      formData.append('image', this.newPet.image);
    }

    // Simulate upload progress for better UX
    const progressInterval = setInterval(() => {
      if (this.uploadProgress < 90) {
        this.uploadProgress += 10;
      }
    }, 100);

    this.http.post<Pet>('http://localhost:3001/api/pets', formData)
      .subscribe({
        next: () => {
          clearInterval(progressInterval);
          this.uploadProgress = 100;
          
          setTimeout(() => {
            this.getPets();
            this.resetForm();
            this.isLoading = false;
            this.isUploading = false;
            this.uploadProgress = 0;
          }, 500);
        },
        error: (err) => {
          clearInterval(progressInterval);
          console.error('Failed to add pet:', err);
          this.error = 'Failed to add pet. Please try again.';
          this.isLoading = false;
          this.isUploading = false;
          this.uploadProgress = 0;
        }
      });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Clear the URL input when a file is selected
      this.newPet.image = '';
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
      };
      reader.readAsDataURL(file);
      
      // Clear any previous errors
      this.error = '';
    }
  }

  onImageUrlChange(): void {
    // Clear file selection when URL is entered
    if (this.newPet.image && this.newPet.image.trim()) {
      this.selectedFile = null;
      this.imagePreview = this.newPet.image;
      
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    }
  }

  private resetForm(): void {
    this.newPet = { name: '', breed: '', age: '', description: '', image: '' };
    this.selectedFile = null;
    this.imagePreview = null;
    this.uploadProgress = 0;
    
    // Reset file input
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  getImageUrl(imageUrl: string): string {
    if (!imageUrl) {
      return 'assets/default-pet.svg'; // Fallback image
    }
    
    // If it's a relative path starting with /uploads/, prepend the API base URL
    if (imageUrl.startsWith('/uploads/')) {
      return this.apiBaseUrl + imageUrl;
    }
    
    // If it's already a full URL or an asset path, return as is
    return imageUrl;
  }

  handleImageError(event: any): void {
    // Set a fallback image when the original image fails to load
    event.target.src = 'assets/default-pet.svg';
  }

  deletePet(id: string): void {
    if (!id) {
      this.error = 'Invalid pet ID';
      return;
    }

    if (!confirm('Are you sure you want to delete this pet?')) return;

    this.isLoading = true;
    this.error = '';

    this.http.delete(`http://localhost:3001/api/pets/${id}`)
      .subscribe({
        next: () => {
          this.getPets();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to delete pet:', err);
          this.error = 'Failed to delete pet. Please try again.';
          this.isLoading = false;
        }
      });
  }
}

