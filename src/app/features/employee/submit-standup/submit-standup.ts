import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../../core/services/employee';
import { Router } from '@angular/router';
import { CreateStandUpRequest, StandUp } from '../../../shared/models/standup.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-submit-standup',
  imports: [NgIf,ReactiveFormsModule],
  templateUrl: './submit-standup.html',
  styleUrl: './submit-standup.css',
})
export class SubmitStandup implements OnInit {
  ngOnInit(): void {
    this.initForm();
    this.checkTodaySubmission();
  }

  private fb = inject(FormBuilder);
  private employeeService = inject(Employee);
  private cdr = inject(ChangeDetectorRef);
  public router = inject(Router);

  standupForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  submittedToday: boolean = false;

  initForm(): void {
    this.standupForm = this.fb.group({
      didYesterday: ['', [Validators.required, Validators.minLength(3)]],
      doingToday: ['', [Validators.required, Validators.minLength(3)]],
      blocker: [''],
    });
  }

  checkTodaySubmission(): void {
    this.employeeService.getDashBoard().subscribe({
      next: (data) => {
        this.submittedToday = data.hasSubmittedToday;
        if (this.submittedToday) {
          this.errorMessage = 'You have already submitted standup for today';
        }
        this.cdr.detectChanges();
      },
      error: () => {},
    });
  }

  get f() {
    return this.standupForm.controls;
  }

  onSubmit(): void {
    if (this.standupForm.invalid) {
      Object.keys(this.f).forEach((key) => {
        this.f[key].markAsTouched();
      });
      this.cdr.detectChanges();
      return;
    }

    if (this.submittedToday) {
      this.errorMessage = 'You have already submitted your standup for today';
      this.cdr.detectChanges();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges();

    const formData = this.standupForm.value;

    const standupData: CreateStandUpRequest = {
      didYesterday: formData.didYesterday,
      doingToday: formData.doingToday,
      blocker: formData.blocker || ' ',
    };

    this.employeeService.submitStandup(standupData).subscribe({
      next: (response) => {
        this.successMessage = 'StandUp submitted successfully';
        this.loading = false;

        this.standupForm.reset();
        Object.keys(this.f).forEach((key) => {
          this.f[key].markAsUntouched();
        });

        if (formData.blocker) {
          this.successMessage += ' Blocker raised successfully';
        }

        this.cdr.detectChanges();

        setTimeout(() => {
          this.router.navigate(['/employee/dashboard']);
        }, 2000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to submit standup';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges();
  }
}