import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Manager } from '../../../core/services/manager';
import { Router } from '@angular/router';
import { User } from '../../../shared/models/user.model';
import { StandUp } from '../../../shared/models/standup.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-employee-history',
  imports: [NgIf, NgFor],
  templateUrl: './employee-history.html',
  styleUrl: './employee-history.css',
})
export class EmployeeHistory implements OnInit {

  private managerService = inject(Manager);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  employees: User[] = [];
  standups: StandUp[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.managerService.getEmployees().subscribe({
      next: (data: User[]) => {
        this.employees = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load employees';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });

    this.managerService.getTeamStandUps().subscribe({
      next: (data: StandUp[]) => {
        this.standups = data;
        this.cdr.detectChanges();
      },
      error: () => {}
    });
  }

  getEmployeeStatus(employeeId: number): string {
    const submitted = this.standups.some(s => s.userId === employeeId);
    return submitted ? 'Submitted' : 'Pending';
  }

  getStatusColor(employeeId: number): string {
    const submitted = this.standups.some(s => s.userId === employeeId);
    return submitted ? 'text-emerald-400' : 'text-yellow-400';
  }

  viewEmployeeHistory(employeeId: number): void {
    this.router.navigate(['manager/employee-Standup-history', employeeId]);
}

  goBack(): void {
    this.router.navigate(['/manager/dashboard']);
  }
}