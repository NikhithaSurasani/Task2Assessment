import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeFormComponent implements OnInit {
  employeeForm!: FormGroup;
  isEdit = false;
  employeeId: number | null = null;
  submitting = false;

  departments = ['IT', 'HR', 'Finance', 'Marketing', 'Design', 'Sales', 'Operations'];

  positions: Record<string, string[]> = {
    'IT': ['Junior Developer', 'Senior Developer', 'Tech Lead', 'Backend Developer', 'Frontend Developer', 'Full Stack Developer'],
    'HR': ['HR Executive', 'HR Manager', 'Recruiter', 'HR Director'],
    'Finance': ['Financial Analyst', 'Accountant', 'Finance Manager', 'CFO'],
    'Marketing': ['Marketing Executive', 'Marketing Lead', 'Marketing Manager', 'Brand Manager'],
    'Design': ['UI/UX Designer', 'Graphic Designer', 'Product Designer', 'Creative Director'],
    'Sales': ['Sales Executive', 'Sales Manager', 'Business Development Manager', 'VP Sales'],
    'Operations': ['Operations Analyst', 'Operations Manager', 'COO'],
  };

  get availablePositions(): string[] {
    const dept = this.employeeForm?.get('department')?.value;
    return dept ? this.positions[dept] || [] : [];
  }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) { }

  ngOnInit() {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      position: [''],
      salary: [null, [Validators.required, Validators.min(10000)]],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.employeeId = +id;
      this.employeeService.getEmployeeById(+id).subscribe(emp => {
        this.employeeForm.patchValue(emp);
      });
    }
  }

  get f() { return this.employeeForm.controls; }

  isInvalid(field: string): boolean {
    const ctrl = this.employeeForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  submit() {
    this.employeeForm.markAllAsTouched();
    if (this.employeeForm.invalid) return;

    this.submitting = true;
    const value = this.employeeForm.value;

    if (this.isEdit && this.employeeId !== null) {
      const updated: Employee = { id: this.employeeId, ...value };
      this.employeeService.updateEmployee(updated).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/employees']);
        },
        error: () => { this.submitting = false; }
      });
    } else {
      this.employeeService.addEmployee(value).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/employees']);
        },
        error: () => { this.submitting = false; }
      });
    }
  }
}
