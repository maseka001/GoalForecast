import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PredictionsComponent } from './predictions/predictions.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
  {  path: '', component: HomeComponent }, // Default route for the home component
  {  path: 'predictions', component: PredictionsComponent}, //Route for the prediction component
  {  path: 'contact', component: ContactComponent }
];