import { inject, Injectable } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiService = inject(Api);

  private readonly TOKEN_KEY = "token";
  private readonly USER_ID_KEY = "userId";
  private readonly USER_NAME_KEY = "userName";
  private readonly USER_ROLE_KEY = "userrole";
  private readonly USER_EMAIL_KEY = "userEmail";
  private readonly USER_DEPARTMENT_KEY = "userDepartment";

 //login
  login(credentials:LoginRequest):Observable<LoginResponse>{
    return this.apiService.post<LoginResponse>('Auth/login',credentials);
  }

  //register only by admin 
  register(userData:RegisterRequest):Observable<User>{
    return this.apiService.post<User>(`Auth/register`,userData)
  }

  //store user data in localstorage
  StoreSession(authresult:LoginResponse):void{
    localStorage.setItem(this.TOKEN_KEY, authresult.token);
    localStorage.setItem(this.USER_ID_KEY, authresult.id.toString());
    localStorage.setItem(this.USER_NAME_KEY, authresult.name);
    localStorage.setItem(this.USER_EMAIL_KEY, authresult.email);
    localStorage.setItem(this.USER_ROLE_KEY, authresult.role);
    localStorage.setItem(this.USER_DEPARTMENT_KEY, authresult.departmentName);
  }
 
  //clear all stored data
  ClearSession():void{
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_ID_KEY);
    localStorage.removeItem(this.USER_NAME_KEY);
    localStorage.removeItem(this.USER_EMAIL_KEY);
    localStorage.removeItem(this.USER_ROLE_KEY);
    localStorage.removeItem(this.USER_DEPARTMENT_KEY);
  }
  
  //getters
  getToken():string|null{
    return localStorage.getItem(this.TOKEN_KEY);
  }
 
  getUserId():string|null{
    return localStorage.getItem(this.USER_ID_KEY);
  }

  getUserNmae():string|null{
    return localStorage.getItem(this.USER_NAME_KEY);
  }

  getUserEmail():string|null{
    return localStorage.getItem(this.USER_EMAIL_KEY);
  }

  getUserRole():string|null{
    return localStorage.getItem(this.USER_ROLE_KEY);
  }

  getUserDepartment():string|null{
    return localStorage.getItem(this.USER_DEPARTMENT_KEY);
  }

  hasRole(role:string):boolean{
    const userRole = this.getUserRole();
    return userRole==role;
  }

  isAdmin():boolean{
    const userRole = this.getUserRole();
    return userRole=='Admin';
  }

  isManager():boolean{
    const userRole = this.getUserRole();
    return userRole=='Manager';
  }

  isEmployee():boolean{
    const userRole = this.getUserRole();
    return userRole=='Employee';
  }

  isLoggedIn():boolean{
    const token=this.getToken();
    return token!==null && token.length>0
  }

  //for logout
  logout():void{
    this.ClearSession();
    window.location.href='/login';
  }
}
