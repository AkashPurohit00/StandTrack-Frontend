// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { BlockerHistory } from './features/employee/blocker-history/blocker-history';
import { EmployeeStandUpHistory } from './features/manager/employee-stand-up-history/employee-stand-up-history';
import { EmployeeHistory } from './features/manager/employee-history/employee-history';

export const routes: Routes = [

    // access to everyone  
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
    },
    

    // admin routes
    {
        path: 'admin/dashboard',
        loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: 'admin/departments',
        loadComponent: () => import('./features/admin/department-management/department-management').then(m => m.DepartmentManagement),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: 'admin/users',
        loadComponent: () => import('./features/admin/user-management/user-management').then(m => m.UserManagement),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: 'admin/blockers',
        loadComponent: () => import('./features/admin/all-blockers/all-blockers').then(m => m.AllBlockers),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register').then(m => m.Register),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Admin'] }
    },

    // manager routes
    {
        path: 'manager/dashboard',
        loadComponent: () => import('./features/manager/manager-dashboard/manager-dashboard').then(m => m.ManagerDashboard),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Manager'] }
    },
    {
        path: 'manager/team-standups',
        loadComponent: () => import('./features/manager/team-standups/team-standups').then(m => m.TeamStandups),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Manager'] }
    },
    {
        path: 'manager/team-blockers',
        loadComponent: () => import('./features/manager/team-blockers/team-blockers').then(m => m.TeamBlockers),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Manager'] }
    },
    {
        path: 'manager/employee-history',
        loadComponent: () => import('./features/manager/employee-history/employee-history').then(m => m.EmployeeHistory),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Manager'] }
    },
    {
        path:'manager/employee-Standup-history/:id',
        loadComponent:()=>import ('./features/manager/employee-stand-up-history/employee-stand-up-history').then(m=>m.EmployeeStandUpHistory),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Manager'] }
    },

    // employee routes
    {
        path: 'employee/dashboard',
        loadComponent: () => import('./features/employee/employee-dashboard/employee-dashboard').then(m => m.EmployeeDashboard),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Employee'] }
    },
    {
        path: 'employee/submit-standup',
        loadComponent: () => import('./features/employee/submit-standup/submit-standup').then(m => m.SubmitStandup),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Employee'] }
    },
    {
        path: 'employee/my-history',
        loadComponent: () => import('./features/employee/my-history/my-history').then(m => m.MyHistory),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Employee','Manager'] }
    },
    {
        path:'employee/Blocker-History',
        loadComponent:()=>import("./features/employee/blocker-history/blocker-history").then(m=>m.BlockerHistory),
        canActivate: [authGuard, roleGuard],
        data:{roles:['Employee']}
    },

    //fallback routes
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];