import { inject, Injectable } from '@angular/core';
import { Api } from './api';
import { ManagerDashBoard } from '../../shared/models/dashboard.model';
import { Observable } from 'rxjs';
import { StandUp } from '../../shared/models/standup.model';
import { User } from '../../shared/models/user.model';
import { Blocker } from '../../shared/models/blocker.model';


@Injectable({
  providedIn: 'root',
})
export class Manager {

private apiService=inject(Api);

//DashBoard Managment
getDashBoard():Observable<ManagerDashBoard>{
  return this.apiService.get<ManagerDashBoard>('Manager/Dashboard');
}

//Team StandUp Managment
getTeamStandUps():Observable<StandUp[]>{
  return this.apiService.get<StandUp[]>('Manager/Team-Standups')
}

getMissedStandUps():Observable<User[]>{
  return this.apiService.get<User[]>('Manager/Missed-Standups');
}

getEmployeeStandUpHistory(empId:number):Observable<StandUp[]>{
  return this.apiService.getById<StandUp[]>('Manager/Employee-Standups',empId);
}

getEmployees(): Observable<User[]> {
    return this.apiService.get<User[]>('Manager/Employees');
}

//Team Blockers
getTeamBlockers():Observable<Blocker[]>{
  return this.apiService.get<Blocker[]>('Manager/Team-Blockers')
}

updateBlockerStatus(blockerId: number, status: number): Observable<any> {
  return this.apiService.patch(`Manager/Blocker-Status`, blockerId, { status: status });
}

}
