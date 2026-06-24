import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../../../core/services/employee';
import { Router } from '@angular/router';
import { StandUp } from '../../../shared/models/standup.model';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-my-history',
  imports: [NgFor, NgIf],
  templateUrl: './my-history.html',
  styleUrl: './my-history.css',
})
export class MyHistory implements OnInit {

  private employeeService = inject(Employee);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  standups: StandUp[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.loadStandupHistory();
  }

  loadStandupHistory(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.employeeService.getStandupHistory().subscribe({
      next: (data: StandUp[]) => {
        this.standups = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load standup history';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  
  formatDate(date:string): string {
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