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
import { AddEditEmployeeComponent } from './components/add-edit-employee/add-edit-employee.component';
import { AddEditDepartmentComponent } from './components/add-edit-department/add-edit-department.component';
import { ListDepartmentComponent } from './components/list-department/list-department.component';
import { ListEmployeesSkillsComponent } from './components/list-employees-skills/list-employees-skills.component';
import { AddEditEmployeeSkillComponent } from './components/add-edit-employee-skill/add-edit-employee-skill.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';

import { ReactiveFormsModule } from '@angular/forms'


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    RouterOutlet,
    ReactiveFormsModule
  ]
})
export class AppComponent {
  title = 'frontend';
}
