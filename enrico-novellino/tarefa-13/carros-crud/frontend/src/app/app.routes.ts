import { Routes } from '@angular/router';
import { ListaCarrosComponent } from './lista-carros/lista-carros.component';
import { CadastroCarrosComponent } from './cadastro-carro/cadastro-carro.component';

export const routes: Routes = [
    { path: '', component: ListaCarrosComponent},
    { path: 'novo-carro', component: CadastroCarrosComponent},
    { path: 'editar-carro/:id', component: CadastroCarrosComponent},
];
