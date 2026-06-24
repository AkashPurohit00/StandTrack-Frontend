import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Admin } from '../../../core/services/admin';
import { Department } from '../../../shared/models/department.model';
import { User } from '../../../shared/models/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './department-management.html',
  styleUrl: './department-management.css',
})
export class DepartmentManagement implements OnInit {

  private adminService = inject(Admin);
  private cdr = inject(ChangeDetectorRef); 

  departments: Department[] = [];
  users: User[] = [];
  departmentName: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.adminService.getDepartments().subscribe({
      next: (depts: Department[]) => {
        this.departments = depts;
        this.adminService.getUsers().subscribe({
          next: (users: User[]) => {
            this.users = users;
            this.loading = false;
            this.cdr.detectChanges(); 
          },
          error: () => {
            this.loading = false;
            this.cdr.detectChanges(); 
          }
        });
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  getEmployeeCount(deptId: number): number {
    return this.users.filter(u => u.departmentId == deptId).length;
  }

  getManagerName(deptId: number): string {
    const manager = this.users.find(u => u.departmentId == deptId && u.role == 'Manager');
    return manager ? manager.name : 'Not Assigned';
  }

  addDepartment(): void {
    if (!this.departmentName.trim()) {
      this.errorMessage = 'Please enter department name';
      this.cdr.detectChanges();
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.adminService.addDepartment(this.departmentName.trim()).subscribe({
      next: () => {
        this.successMessage = 'Department added successfully';
        this.departmentName = '';
        this.loading = false;
        this.cdr.detectChanges(); 
        this.loadData();

        setTimeout(() => {
          this.successMessage = '';
          this.cdr.detectChanges();
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to add department';
        this.loading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  deleteDepartment(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete "${name}" department?`)) {
      this.loading = true;

      this.adminService.deleteDepartment(id).subscribe({
        next: () => {
          this.successMessage = `${name} department deleted successfully`;
          this.loading = false;
          this.cdr.detectChanges(); 
          this.loadData();

          setTimeout(() => {
            this.successMessage = '';
            this.cdr.detectChanges(); 
          }, 3000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to delete department';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  clearMessage(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges(); 
  }
}