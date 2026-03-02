import { ListSkillsComponent } from './components/list-skills/list-skills.component';
import { AddEditSkillComponent } from './components/add-edit-skill/add-edit-skill.component';
import { ListUsersComponent } from './components/list-users/list-users.component';
import { LoginComponent } from './components/login/login.component';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddEditUserComponent } from './components/add-edit-user/add-edit-user.component';
import { ListEmployeesComponent } from './components/list-employees/list-employees.component';
export const routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'signIn', component: SignInComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'skill', component: ListSkillsComponent },
    { path: 'add', component: AddEditSkillComponent },
    { path: 'edit/:id', component: AddEditSkillComponent },
    { path: 'editUser/:id', component: AddEditUserComponent },
    { path: 'users', component: ListUsersComponent },
    { path: 'employees', component: ListEmployeesComponent },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
