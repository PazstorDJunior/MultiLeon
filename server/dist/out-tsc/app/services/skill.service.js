import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let SkillService = class SkillService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/funciones/';
    }
    getListSkills() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    deleteSkill(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    saveSkill(skill) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, skill);
    }
    getSkill(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    updateSkill(id, skill) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}${id}`, skill);
    }
};
SkillService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], SkillService);
export { SkillService };
