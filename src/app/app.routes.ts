import { Routes } from '@angular/router';
import { Template } from './template/template';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';

export const routes: Routes = [
    {
        component: Template,
        path: 'tasks',
    },
    {
        component: Login,
        path: 'login',
    },
    {
        component: Register,
        path: 'register',
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    },
];
