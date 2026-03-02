import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/config';
import { Department } from '../interfaces/department';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  private myAppUrl: string;
  private myApiUrl: string;

  constructor(private http: HttpClient) {
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/departamentos/';
  }

  getListDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.myAppUrl}${this.myApiUrl}`);
  }

  deleteDepartments(id: number): Observable<void> {
    return this.http.delete<void>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  addDepartment(skill: Department): Observable<void> {
    return this.http.post<void>(`${this.myAppUrl}${this.myApiUrl}`, skill);
  }

  getDepartment(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  updateDepartment(id: number, department: Department): Observable<void> {
    return this.http.put<void>(`${this.myAppUrl}${this.myApiUrl}${id}`, department);
  }
}
