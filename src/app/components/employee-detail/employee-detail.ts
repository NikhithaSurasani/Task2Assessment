import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from '../badge/badge';
import { Employee } from '../../models/employee';


// @Component({
//   selector: 'app-employee-detail',
//   standalone: true,
//   imports: [CommonModule, RouterLink, BadgeComponent],
//   templateUrl: './employee-detail.html',
//   styleUrl: './employee-detail.css',
// })
@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, BadgeComponent],
  templateUrl: './employee-detail.html',
  styleUrls: ['./employee-detail.css'],
})
export class EmployeeDetailComponent implements OnInit {
  employee!: Employee;
  loading = true;
  error = '';

  deptColors: Record<string, 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'> = {
    'IT': 'primary', 'HR': 'success', 'Finance': 'warning',
    'Marketing': 'info', 'Design': 'secondary', 'Sales': 'danger', 'Operations': 'primary',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.employeeService.getEmployeeById(+id).subscribe({
        next: (data) => {
          this.employee = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Employee not found.';
          this.loading = false;
        }
      });
    }
  }

  getDeptColor(dept: string): 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' {
    return this.deptColors[dept] || 'primary';
  }

  goBack() {
    this.router.navigate(['/employees']);
  }
}
