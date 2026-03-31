import { Routes } from '@angular/router'
import { Add } from './add/add';
import { Edit } from './edit/edit';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'livros/add', component: Add },
  { path: 'livros/edit/:id', component: Edit },
];
