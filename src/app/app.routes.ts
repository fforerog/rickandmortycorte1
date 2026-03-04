import { Routes } from '@angular/router';
import path from 'path';

export const routes: Routes = [
     {
        path: '',
        loadComponent: () => import('./feature/pages/characters-list/characters-list').then(m => m.CharactersList)
     },
     {
        path: 'character/:id',
        loadComponent: () => import('./feature/pages/characters-detail/characters-detail').then(m => m.CharactersDetail)
            
        },

     ];
