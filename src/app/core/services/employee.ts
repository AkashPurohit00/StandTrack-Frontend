import { inject, Injectable } from '@angular/core';
import { Api } from './api';
import { EmployeeDashboard } from '../../features/employee/employee-dashboard/employee-dashboard';
import { Observable } from 'rxjs';
import { CreateStandUpRequest, StandUp } from '../../shared/models/standup.model';
import { Blocker } from '../../shared/models/blocker.model';
import { EmployeeDashboardDTO } from '../../shared/models/dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class Employee {

  private apiService = inject(Api);

  //DashBoard Managment
  getDashBoard():Observable<EmployeeDashboardDTO>{
    return this.apiService.get<EmployeeDashboardDTO>(`Employee/DashBoard`);
  }

  //Standup Managment
  submitStandup(standupData:CreateStandUpRequest):Observable<StandUp>{
    return this.apiService.post<StandUp>(`Employee/Standup`,standupData);
  }

  getStandupHistory():Observable<StandUp[]>{
    return this.apiService.get<StandUp[]>('Employee/Standup-History');
  }

  //Blocker Managment
  getBlockerHistory():Observable<Blocker[]>{
    return this.apiService.get<Blocker[]>(`Employee/Blocker-History`);
  }
}
