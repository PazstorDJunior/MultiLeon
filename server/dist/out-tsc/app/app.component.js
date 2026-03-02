import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ListSkillsComponent } from './components/list-skills/list-skills.component';
import { AddEditSkillComponent } from './components/add-edit-skill/add-edit-skill.component';
import { ListUsersComponent } from './components/list-users/list-users.component';
import { LoginComponent } from './components/login/login.component';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddEditUserComponent } from './components/add-edit-user/add-edit-user.component';
import { ListEmployeesComponent } from './components/list-employees/list-employees.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
let AppComponent = class AppComponent {
    title = 'frontend';
};
AppComponent = __decorate([
    Component({
        selector: 'app-root',
        standalone: true,
        templateUrl: './app.component.html',
        styleUrls: ['./app.component.css'],
        imports: [
            RouterOutlet,
            NavbarComponent,
            ListSkillsComponent,
            AddEditSkillComponent,
            ListUsersComponent,
            LoginComponent,
            SignInComponent,
            AddEditUserComponent,
            DashboardComponent,
            ListEmployeesComponent,
            ReactiveFormsModule,
            HttpClientModule
        ]
    })
], AppComponent);
export { AppComponent };
