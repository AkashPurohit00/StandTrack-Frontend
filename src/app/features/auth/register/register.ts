import { CommonModule } from '@angular/common';
import { Component, inject, OnInit,ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { Admin } from '../../../core/services/admin';
import { Department } from '../../../shared/models/department.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private adminService = inject(Admin);
  private cdr = inject(ChangeDetectorRef);
  public router = inject(Router);

  userform!: FormGroup;
  depts: Department[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  roles = [
    { value: 2, label: 'Manager' },
    { value: 3, label: 'Employee' }
  ];

  get f() {
    return this.userform.controls;
  }

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();
  }

  initForm(): void {
    this.userform = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      departmentId: ['', [Validators.required]],
      role: ['', [Validators.required]]
    });
  }

  loadDepartments(): void {
    this.adminService.getDepartments().subscribe({
      next: (data: Department[]) => {
        this.depts = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Failed to load departments';
        console.error(error);
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    this.userform.markAllAsTouched();

    if (this.userform.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    const formData = this.userform.value;
    const registerData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      departmentId: Number(formData.departmentId),
      role: Number(formData.role)
    };

    this.authService.register(registerData).subscribe({
      next: () => {
        this.loading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/admin/users']);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to create user';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  clearMessage(): void {
    this.errorMessage = '';
    this.cdr.detectChanges();
  }
}