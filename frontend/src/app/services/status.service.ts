import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/config';
import { Observable } from 'rxjs';
import { Estado } from '../interfaces/status';

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  private myAppUrl: string;
  private myApiUrl: string;

  constructor(private http: HttpClient) { 
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/estados/';
  }

  getListEstados(): Observable<Estado[]> {
        return this.http.get<Estado[]>(`${this.myAppUrl}${this.myApiUrl}`);
      }
}
