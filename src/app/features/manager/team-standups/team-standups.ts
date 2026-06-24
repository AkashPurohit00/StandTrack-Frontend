import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Manager } from '../../../core/services/manager';
import { Router } from '@angular/router';
import { StandUp } from '../../../shared/models/standup.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-team-standups',
  imports: [NgIf, NgFor],
  templateUrl: './team-standups.html',
  styleUrl: './team-standups.css',
})
export class TeamStandups implements OnInit {

  private managerService = inject(Manager);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  standups: StandUp[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  todayDate: string = '';

  ngOnInit(): void {
    this.todayDate = new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.managerService.getTeamStandUps().subscribe({
      next: (data: StandUp[]) => {
        this.standups = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load standups';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/manager/dashboard']);
  }

  viewEmployeeHistory(employeeId: number): void {
    this.router.navigate(['/manager/employee-history', employeeId]);
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}