import { inject, Injectable } from '@angular/core';
import { enviroment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {

  protected baseUrl = enviroment.apiUrl;

  private http = inject(HttpClient);

  //get request
  get<T>(endpoint:string):Observable<T>{
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`);
  }

  getById<T>(endpoint:string,id:number):Observable<T>{
    return this.http.get<T>(`${this.baseUrl}/${endpoint}/${id}`);
  }

  //post request
  post<T>(endpoint:string,data:any):Observable<T>{
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`,data);
  }

  //Put request
  put<T>(endpoint:string,id:number,data:any):Observable<T>{
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/${id}`,data);
  }
  
  //patch request
  patch<T>(endpoint:string,id:number,data:any):Observable<T>{
    return this.http.patch<T>(`${this.baseUrl}/${endpoint}/${id}`,data);
  }

  //delete request
  delete<T>(endpoint:string,id:number):Observable<T>{
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}/${id}`);
  }


}
