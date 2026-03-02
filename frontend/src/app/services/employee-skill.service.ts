import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/config';
import { EmployeeSkill } from '../interfaces/employeeSkill';

@Injectable({
  providedIn: 'root'
})
export class EmployeeSkillService {
  private myAppUrl: string;
  private myApiUrl: string;

  constructor(private http: HttpClient) { 
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/empleadosSkill/';
  }

  getListEmpleadosSkills(): Observable<EmployeeSkill[]> {
    return this.http.get<EmployeeSkill[]>(`${this.myAppUrl}${this.myApiUrl}`);
  }

  getEmployeeSkill(id: number): Observable<EmployeeSkill> {
    return this.http.get<EmployeeSkill>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  addEmployeeSkill(employeeSkill: EmployeeSkill): Observable<void> {
    return this.http.post<void>(`${this.myAppUrl}${this.myApiUrl}`, employeeSkill);
  }

  updateEmployeeSkill(id: number, employeeSkill: EmployeeSkill): Observable<void> {
    return this.http.put<void>(`${this.myAppUrl}${this.myApiUrl}${id}`, employeeSkill);
  }

  deleteEmployeeSkill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }
}
