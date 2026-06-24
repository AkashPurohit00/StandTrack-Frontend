import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Admin } from '../../../core/services/admin';
import { Employee } from '../../../core/services/employee';
import { Auth } from '../../../core/services/auth';
import { EmployeeDashboardDTO } from '../../../shared/models/dashboard.model';

@Component({
  selector: 'app-employee-dashboard',
  standalone:true,
  imports: [CommonModule,RouterModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css',
})
export class EmployeeDashboard implements OnInit {
  private employeeService = inject(Employee);
  private authService = inject(Auth);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  dashboardData: EmployeeDashboardDTO = {
    hasSubmittedToday: false,
    totalStandupsSubmitted: 0,
    openBlockers: 0,
    resolvedBlockers: 0
  };

  loading:boolean=false;
  errorMessage:string='';
  employeeName:string='';

  loadDashboard():void{
    this.loading=true;

  this.employeeService.getDashBoard().subscribe({
  next: (data: EmployeeDashboardDTO) => {
    this.dashboardData = data;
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
  goto(route:string):void{
    this.router.navigate([route]);
  }

  getGreeting():string{
    const hour = new Date().getHours();
      if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }
  ngOnInit(): void {
    this.employeeName = this.authService.getUserNmae() || 'Employee';
    this.loadDashboard();
  }
}