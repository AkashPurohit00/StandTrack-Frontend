import { Component, inject, OnInit } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  host: { ngSkipHydration: 'true' }
})
export class Login implements OnInit {

  private authService = inject(Auth);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loginForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  showPassword: boolean = false;

  get f() {
    return this.loginForm.controls;
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  private redirectBasedOnRole(): void {
    const role = this.authService.getUserRole();
    switch (role) {
      case 'Admin':
        this.router.navigate(['admin/dashboard']);
        break;
      case 'Manager':
        this.router.navigate(['manager/dashboard']);
        break;
      case 'Employee':
        this.router.navigate(['employee/dashboard']);
        break;
    }
  }

  

  onSubmit(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const credentials = {
      email: this.f['email'].value,
      password: this.f['password'].value
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.authService.StoreSession(response);
        this.loading = false;
        this.redirectBasedOnRole();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
    });
  }
}