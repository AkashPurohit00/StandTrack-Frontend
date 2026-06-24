import { inject, Injectable } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { AdminDashBoard } from '../../shared/models/dashboard.model';
import { Department } from '../../shared/models/department.model';
import { User } from '../../shared/models/user.model';
import { Blocker } from '../../shared/models/blocker.model';

@Injectable({
  providedIn: 'root',
})
export class Admin {

  private apiService = inject(Api);

  //DashBoard Managment
  getDashBoard():Observable<AdminDashBoard>{
    return this.apiService.get<AdminDashBoard>('Admin/dashboard');
  }

  //Department Managment
  getDepartments():Observable<Department[]>{
    return this.apiService.get<Department[]>('Admin/departments')
  }

  getDepartmentById(id:number):Observable<Department>{
    return this.apiService.getById('Admin/department',id);
  }

  addDepartment(name: string): Observable<Department> {
  return this.apiService.post<Department>('Admin/AddDepartment', JSON.stringify(name));
}

  deleteDepartment(id: number): Observable<any> {
    return this.apiService.delete('Admin/department', id);
  }

  getOpenBlockers():Observable<Blocker[]>{
    return this.apiService.get('Admin/OpenBlockers')
  }

  //user Managment
getUsers():Observable<User[]>{
  return this.apiService.get('Admin/users');
}

getUserById(id:number):Observable<User>{
  return this.apiService.getById('Admin/user',id);
}

deleteUser(id:number):Observable<any>{
  return this.apiService.delete('Admin/user',id);
}

promoteToManager(userId:number):Observable<any>{
  return this.apiService.patch('Admin/Promote',userId,{});
}

demoteToEmployee(userId:number):Observable<any>{
  return this.apiService.patch('Admin/Demote',userId,{});
}
}
