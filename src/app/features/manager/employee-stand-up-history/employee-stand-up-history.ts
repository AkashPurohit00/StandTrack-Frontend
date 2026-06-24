import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Manager } from '../../../core/services/manager';
import { StandUp } from '../../../shared/models/standup.model';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-employee-stand-up-history',
  imports: [NgIf, NgFor],
  templateUrl: './employee-stand-up-history.html',
  styleUrl: './employee-stand-up-history.css',
})
export class EmployeeStandUpHistory implements OnInit {

  private managerService = inject(Manager);
  private router = inject(Router);
  private route = inject(ActivatedRoute);  
  private cdr = inject(ChangeDetectorRef);

  standups: StandUp[] = [];
  employeeName: string = '';
  employeeId: number = 0;
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployeeHistory(this.employeeId);
  }

  loadEmployeeHistory(employeeId: number): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.managerService.getEmployeeStandUpHistory(employeeId).subscribe({
      next: (data: StandUp[]) => {
        this.standups = data;
        if (data.length > 0) {
          this.employeeName = data[0].userName || 'Employee';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load employee history';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/manager/employees']);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}