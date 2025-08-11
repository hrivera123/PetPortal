import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { PetsComponent } from './pets/pets.component';
import { ManagePetsComponent } from './manage-pets/manage-pets.component';

export const routes: Routes = [
{ path: '', component: HomeComponent }, 
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'app/manage-pets', component: ManagePetsComponent },
  { path: 'login', component: LoginComponent },        // Login page
  { path: 'pets', component: PetsComponent },          // Public pets search
  
];
