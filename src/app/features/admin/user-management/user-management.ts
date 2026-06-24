import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Admin } from '../../../core/services/admin';
import { User } from '../../../shared/models/user.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-user-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagement implements OnInit {

  private adminService = inject(Admin);
  private cdr = inject(ChangeDetectorRef);

  users: User[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.adminService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users.filter(u => u.role !== 'Admin');
        console.log(users);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load users';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getFilteredUsers(): User[] {
    if (!this.searchTerm.trim()) return this.users;
    const term = this.searchTerm.toLowerCase().trim();
    return this.users.filter(u =>
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.role.toLowerCase().includes(term) ||
      u.departmentName?.toLowerCase().includes(term)
    );
  }

  promoteUser(userId: number): void {
    if (!confirm('Promote this user to Manager?')) return;
    this.loading = true;
    this.adminService.promoteToManager(userId).subscribe({
      next: () => {
        this.successMessage = 'User promoted to Manager successfully';
        this.loading = false;
        this.cdr.detectChanges();
        this.loadUsers();
        setTimeout(() => { this.successMessage = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to promote user';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  demoteUser(userId: number): void {
    if (!confirm('Demote this user to Employee?')) return;
    this.loading = true;
    this.adminService.demoteToEmployee(userId).subscribe({
      next: () => {
        this.successMessage = 'User demoted to Employee successfully';
        this.loading = false;
        this.cdr.detectChanges();
        this.loadUsers();
        setTimeout(() => { this.successMessage = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to demote user';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteUser(userId: number, userName: string): void {
    if (!confirm(`Delete "${userName}"?`)) return;
    this.loading = true;
    this.adminService.deleteUser(userId).subscribe({
      next: () => {
        this.successMessage = `"${userName}" deleted successfully`;
        this.loading = false;
        this.cdr.detectChanges();
        this.loadUsers();
        setTimeout(() => { this.successMessage = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to delete user';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  clearMessage(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges();
  }
}