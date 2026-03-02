import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/config';
import { Employee } from '../interfaces/employee';
import { EmployeeAdd } from '../interfaces/employeeAdd';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private myAppUrl: string;
  private myApiUrl: string;


  constructor(private http: HttpClient) {
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/empleados/';
  }

  getListEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.myAppUrl}${this.myApiUrl}`);
  }

  getEmployee(id: number): Observable<Employee> {
      return this.http.get<Employee>(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  addEmployee(employee: FormData): Observable<void> {
    return this.http.post<void>(`${this.myAppUrl}${this.myApiUrl}`, employee);
  }

  updateEmployee(id: number, employee: FormData): Observable<void> {
    return this.http.put<void>(`${this.myAppUrl}${this.myApiUrl}${id}`, employee);
  }
}
