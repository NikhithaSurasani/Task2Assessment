import { Routes } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list';
import { EmployeeFormComponent } from './components/employee-form/employee-form';
import { EmployeeDetailComponent } from './components/employee-detail/employee-detail';

export const routes: Routes = [
    { path: '', redirectTo: '/employees', pathMatch: 'full' },
    { path: 'employees', component: EmployeeListComponent },
    { path: 'employees/new', component: EmployeeFormComponent },
    { path: 'employees/:id', component: EmployeeDetailComponent },
    { path: 'employees/:id/edit', component: EmployeeFormComponent },
];
