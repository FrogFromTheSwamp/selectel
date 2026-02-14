import { Routes } from '@angular/router';
import { Home } from './home';
import { List } from './list';

export const routes: Routes = [
    {
        path: '',
        title: 'Home',
        component: Home,
    },
    {
        path: 'list',
        title: 'List',
        component: List,
    },
    
];
