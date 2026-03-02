import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Skill } from '../interfaces/skill';
import { SkillPost } from '../interfaces/skillPost';

@Injectable({
  providedIn: 'root'
})
export class SkillService {
  private myAppUrl: string;
  private myApiUrl: string;

  constructor(private http: HttpClient) {
    this.myAppUrl = environment.endpoint;
    this.myApiUrl = 'api/funciones/';
  }

  getListSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.myAppUrl}${this.myApiUrl}`);
  }

  deleteSkill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  saveSkill(skill: SkillPost): Observable<void> {
    return this.http.post<void>(`${this.myAppUrl}${this.myApiUrl}`, skill);
  }

  getSkill(id: number): Observable<SkillPost> {
    return this.http.get<SkillPost>(`${this.myAppUrl}${this.myApiUrl}${id}`);
  }

  updateSkill(id: number, skill: SkillPost): Observable<void> {
    return this.http.put<void>(`${this.myAppUrl}${this.myApiUrl}${id}`, skill);
  }
}
