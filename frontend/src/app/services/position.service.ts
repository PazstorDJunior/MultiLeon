import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/config';
import { Puesto } from '../interfaces/position';

@Injectable({
  providedIn: 'root'
})
export class PositionService {
  private myAppUrl: string;
  private myApiUrl: string;

  constructor(private http: HttpClient) {
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/puestos/';
  }

  getListPositions(): Observable<Puesto[]> {
    return this.http.get<Puesto[]>(`${this.myAppUrl}${this.myApiUrl}`);
  }

  addPuesto(puesto: Puesto): Observable<void> {
    return this.http.post<void>(`${this.myAppUrl}${this.myApiUrl}`, puesto);
  }

  getPuesto(id: number): Observable<Puesto> {
      return this.http.get<Puesto>(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }

  updatePuesto(id: number, puesto: Puesto): Observable<void> {
      return this.http.put<void>(`${this.myAppUrl}${this.myApiUrl}${id}`, puesto);
    }

  deletePuestos(id: number): Observable<void> {
    return this.http.delete<void>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }
}
