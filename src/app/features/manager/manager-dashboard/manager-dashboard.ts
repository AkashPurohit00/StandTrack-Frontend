import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Manager } from '../../../core/services/manager';
import { Auth } from '../../../core/services/auth';
import { Router } from '@angular/router';
import { ManagerDashBoard } from '../../../shared/models/dashboard.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-manager-dashboard',
  imports: [NgIf],
  templateUrl: './manager-dashboard.html',
  styleUrl: './manager-dashboard.css',
})
export class ManagerDashboard implements OnInit {

  private managerService = inject(Manager);
  private authService = inject(Auth);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  dashboardData: ManagerDashBoard = {
    todaySubmissionCount: 0,
  pendingSubmissionCount: 0,
  openBlockerCount: 0,
  inProgressBlockersCount: 0,
  resolvedBlockersCount: 0
  };

  loading: boolean = false;
  errorMessage: string = '';
  managerName: string = '';
  todayDate: string = '';

  ngOnInit(): void {
    this.managerName = this.authService.getUserNmae() || 'Manager';
    this.todayDate = new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.managerService.getDashBoard().subscribe({
      next: (data: ManagerDashBoard) => {
        this.dashboardData = data;
         console.log(data);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load dashboard';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goto(route: string): void {
    this.router.navigate([route]);
  }

  getTotalEmployees(): number {
    return this.dashboardData.todaySubmissionCount + this.dashboardData.pendingSubmissionCount;
  }
}