import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { EmployeeFilterPipe } from '../../../pipes/employee-filter-pipe';
import { BadgeComponent } from '../badge/badge';
import { Employee } from '../../models/employee';

// @Component({
//   selector: 'app-employee-list',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink, EmployeeFilterPipe, BadgeComponent, ConfirmDialog],
//   templateUrl: './employee-list.html',
//   styleUrl: './employee-list.css',
// })
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, EmployeeFilterPipe, BadgeComponent, ConfirmDialog],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css'],
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  searchText = '';
  selectedDept = '';
  loading = true;
  error = '';

  showConfirm = false;
  pendingDeleteId: number | null = null;
  confirmMessage = '';

  departments = ['IT', 'HR', 'Finance', 'Marketing', 'Design', 'Sales', 'Operations'];

  deptColors: Record<string, 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'> = {
    'IT': 'primary',
    'HR': 'success',
    'Finance': 'warning',
    'Marketing': 'info',
    'Design': 'secondary',
    'Sales': 'danger',
    'Operations': 'primary',
  };

  constructor(private employeeService: EmployeeService, private router: Router) { }

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.loading = true;
    this.error = '';
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load employees. Please check the server is running.';
        this.loading = false;
      }
    });
  }

  getDeptColor(dept: string): 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' {
    return this.deptColors[dept] || 'primary';
  }

  requestDelete(id: number, name: string) {
    this.pendingDeleteId = id;
    this.confirmMessage = `Are you sure you want to delete ${name}? This action cannot be undone.`;
    this.showConfirm = true;
  }

  onConfirmDelete() {
    if (this.pendingDeleteId !== null) {
      this.employeeService.deleteEmployee(this.pendingDeleteId).subscribe(() => {
        this.employees = this.employees.filter(e => e.id !== this.pendingDeleteId);
        this.showConfirm = false;
        this.pendingDeleteId = null;
      });
    }
  }

  onCancelDelete() {
    this.showConfirm = false;
    this.pendingDeleteId = null;
  }

  viewEmployee(id: number) {
    this.router.navigate(['/employees', id]);
  }

  editEmployee(id: number) {
    this.router.navigate(['/employees', id, 'edit']);
  }
}
