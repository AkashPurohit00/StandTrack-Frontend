import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Admin } from '../../../core/services/admin';
import { Auth } from '../../../core/services/auth';
import { AdminDashBoard } from '../../../shared/models/dashboard.model';
import { Department } from '../../../shared/models/department.model';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  private AdminService = inject(Admin);
  private AuthService = inject(Auth);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef); // ← add this

  totalDept = 0;
  totalEmp = 0;
  totalManagers = 0;
  totalOpenBlockers = 0;
  departmentsStats: any[] = [];
  loading = false;
  adminName = '';

  goTo(route: string): void {
    this.router.navigate([route]);
  }

  loadDepartmentStats(): void {
    this.AdminService.getDepartments().subscribe({
      next: (departments: Department[]) => {
        this.AdminService.getUsers().subscribe({
          next: (users: User[]) => {
            this.departmentsStats = departments.map(dept => {
              const count = users.filter(user => user.departmentId == dept.id).length;
              return { name: dept.departmentName, count: count };
            });
            this.cdr.detectChanges(); // ← add this
          }
        });
      }
    });
  }

  loadDashboard(): void {
    this.loading = true;
    this.AdminService.getDashBoard().subscribe({
      next: (data: AdminDashBoard) => {
        console.log('Dashboard data:', data);
        this.totalDept = data.totalDepartments;
        this.totalEmp = data.totalEmployees;
        this.totalManagers = data.totalManagers;
        this.totalOpenBlockers = data.totalActiveBlockers;
        this.loading = false;
        this.cdr.detectChanges(); // ← add this
        this.loadDepartmentStats();
      },
      error: (error) => {
        console.error('Error loading dashboard', error);
        this.loading = false;
        this.cdr.detectChanges(); // ← add this
      }
    });
  }

  ngOnInit(): void {
    this.adminName = this.AuthService.getUserNmae() || 'Admin';
    this.loadDashboard();
  }
}