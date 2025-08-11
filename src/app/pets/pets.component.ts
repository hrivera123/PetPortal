import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import emailjs from 'emailjs-com';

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
  selector: 'app-pets',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './pets.component.html',
  styleUrls: ['./pets.component.scss']
})
export class PetsComponent implements OnInit {
  pets: Pet[] = [];
  isLoading = false;
  error: string = '';
  private apiBaseUrl = 'http://localhost:3001';

  selectedPet: string | null = null;
  formVisible = false;
  emailStatus = '';

  formData = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getPets();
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

  // Optional: Method to manually show chatbase if needed
  openChatSupport(): void {
    if ((window as any).chatbase) {
      (window as any).chatbase('show');
    }
  }

  getPets(): void {
    this.isLoading = true;
    this.error = '';
    
    this.http.get<Pet[]>('http://localhost:3001/api/pets')
      .subscribe({
        next: (data) => {
          // Only show pets that haven't been adopted
          this.pets = data.filter(pet => !pet.adopted);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to fetch pets:', err);
          this.error = 'Failed to fetch pets. Using default data.';
          this.isLoading = false;
          // Fallback to static data if server is not available
          this.useStaticPets();
        }
      });
  }

  private useStaticPets(): void {
    this.pets = [
      {
        name: 'Mochi',
        breed: 'Chow Chow',
        age: '4 months',
        description: 'Loves belly rubs and cozy blankets.',
        image: 'assets/mochi.jpg',
      },
      {
        name: 'Biscuit',
        breed: 'Cocker Spaniel',
        age: '3.5 years',
        description: 'Wagging tail explorer with a love for squeaky toys.',
        image: 'assets/buiscuit.jpg',
      },
      {
        name: 'Pumpkin',
        breed: 'Golden Retriever',
        age: '4 years',
        description: 'Gentle and affectionate, loves everyone she meets.',
        image: 'assets/pumpkin.jpg',
      },
      {
        name: 'Luna',
        breed: 'Australian Shepherd',
        age: '2 years',
        description: 'Smart Aussie with endless energy and a love for fetch.',
        image: 'assets/luna.jpg',
      },
      {
        name: 'Max',
        breed: 'Golden Retriever',
        age: '5 years',
        description: 'Golden heart and golden fur — a perfect family dog.',
        image: 'assets/max.jpg',
      },
      {
        name: 'Rocky',
        breed: 'German Shepherd',
        age: '4.5 years',
        description: 'Loyal protector who loves fetch and obedience games.',
        image: 'assets/rocky.jpg',
      },
      {
        name: 'Daisy',
        breed: 'Beagle',
        age: '3 years',
        description: 'Curious sniffer with a nose for fun.',
        image: 'assets/daisy.jpg',
      },
      {
        name: 'Ziggy',
        breed: 'English Bulldog',
        age: '6 years',
        description: 'Low-key couch potato who loves snacks and naps.',
        image: 'assets/ziggy.jpg',
      },
      {
        name: 'Cleo',
        breed: 'Siamese Cat',
        age: '2.5 years',
        description: 'Regal beauty who enjoys sunbathing and gentle pets.',
        image: 'assets/cleo.jpg',
      },
      {
        name: 'Milo',
        breed: 'Tabby Cat',
        age: '1 year',
        description: 'Playful tabby with a curious streak and big purrs.',
        image: 'assets/milo.jpg',
      },
      {
        name: 'Whiskers',
        breed: 'Maine Coon',
        age: '4 years',
        description: 'Big softie who loves to nap on your lap.',
        image: 'assets/whiskers.jpg',
      },
      {
        name: 'Neko',
        breed: 'Russian Blue',
        age: '3 years',
        description: 'Shy at first but melts into cuddles once she trusts you.',
        image: 'assets/neko.jpg',
      }
    ];
  }

  inquire(petName: string): void {
    this.selectedPet = petName;
    this.formVisible = true;
    this.emailStatus = '';
    this.formData = {
      name: '',
      email: '',
      message: ''
    };
  }

  closeForm(): void {
    this.formVisible = false;
  }

  submitInquiry(): void {
    const templateParams = {
      from_name: this.formData.name,
      from_email: this.formData.email,
      message: this.formData.message,
      pet_name: this.selectedPet
    };

   emailjs.send("service_idl03ic","template_cwzmcbl", templateParams,'q7R0ovuswMk4hQLFO')
      .then(() => {
        this.emailStatus = '✅ Inquiry sent successfully!';
        this.closeForm(); // Close modal after success
      })
      .catch((error) => {
        this.emailStatus = '❌ Failed to send inquiry.';
        console.error('EmailJS error:', error);
      });
  }
}
