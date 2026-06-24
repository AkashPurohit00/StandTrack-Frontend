import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Manager } from '../../../core/services/manager';
import { Blocker } from '../../../shared/models/blocker.model';

@Component({
  selector: 'app-team-blockers',
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './team-blockers.html',
  styleUrl: './team-blockers.css',
})
export class TeamBlockers implements OnInit {

  private managerService = inject(Manager);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  blockers: Blocker[] = [];
  filteredBlockers: Blocker[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  ngOnInit(): void {
    this.loadBlockers();
  }

 loadBlockers(): void {
  this.loading = true;
  this.managerService.getTeamBlockers().subscribe({
    next: (data: Blocker[]) => {
      this.blockers = data;
      this.applyFilter();
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: (error) => { 
      this.errorMessage = error.error?.message || 'Failed to load blockers';
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

  applyFilter(): void {
    if (!this.searchTerm.trim()) {
      this.filteredBlockers = this.blockers;
      return;
    }
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredBlockers = this.blockers.filter(b =>
      b.userName?.toLowerCase().includes(term) ||
      b.blockerText.toLowerCase().includes(term)
    );
  }

  onSearch(): void {
    this.applyFilter();
  }

  private statusMap: Record<string, number> = {
    'Open': 1,
    'InProgress': 2,
    'Resolved': 3
  };

  updateStatus(blocker: Blocker, newStatus: string): void {
  const statusNumber = this.statusMap[newStatus]; 
  if (statusNumber === undefined) return;

  this.managerService.updateBlockerStatus(blocker.id, statusNumber).subscribe({
    next: () => {
      blocker.status = newStatus as 'Open' | 'InProgress' | 'Resolved';
      this.successMessage = 'Status updated successfully';
      this.cdr.detectChanges();
      setTimeout(() => { this.successMessage = ''; this.cdr.detectChanges(); }, 3000);
    },
    error: (error) => {
      this.errorMessage = error.error?.message || 'Failed to update status';
      this.cdr.detectChanges();
      setTimeout(() => { this.errorMessage = ''; this.cdr.detectChanges(); }, 3000);
    }
  });
}

  getCountByStatus(status: string): number {
    return this.blockers.filter(b => b.status === status).length;
  }

  goBack(): void {
    this.router.navigate(['/manager/dashboard']);
  }

  clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges();
  }
}