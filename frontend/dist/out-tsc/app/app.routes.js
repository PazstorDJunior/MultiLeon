import { ListSkillsComponent } from './components/list-skills/list-skills.component';
import { AddEditSkillComponent } from './components/add-edit-skill/add-edit-skill.component';
import { ListUsersComponent } from './components/list-users/list-users.component';
import { LoginComponent } from './components/login/login.component';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddEditUserComponent } from './components/add-edit-user/add-edit-user.component';
import { ListEmployeesComponent } from './components/list-employees/list-employees.component';
import { ListDepartmentComponent } from './components/list-department/list-department.component';
import { AddEditEmployeeComponent } from './components/add-edit-employee/add-edit-employee.component';
import { AddEditDepartmentComponent } from './components/add-edit-department/add-edit-department.component';
import { ListEmployeesSkillsComponent } from './components/list-employees-skills/list-employees-skills.component';
import { AddEditEmployeeSkillComponent } from './components/add-edit-employee-skill/add-edit-employee-skill.component';
import { ListPuestosComponent } from './components/list-puestos/list-puestos.component';
import { AddEditPuestosComponent } from './components/add-edit-puestos/add-edit-puestos.component';
import { AuthGuard } from './utils/auth.guard';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { StructureComponent } from './components/structure/structure.component';
export const routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'signIn', component: SignInComponent },
    { path: 'unauthorized', component: UnauthorizedComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
    { path: 'skill', component: ListSkillsComponent, canActivate: [AuthGuard] },
    { path: 'add', component: AddEditSkillComponent, canActivate: [AuthGuard] },
    { path: 'edit/:id', component: AddEditSkillComponent, canActivate: [AuthGuard] },
    { path: 'editUser/:id', component: AddEditUserComponent, canActivate: [AuthGuard] },
    { path: 'users', component: ListUsersComponent, canActivate: [AuthGuard] },
    { path: 'employees', component: ListEmployeesComponent, canActivate: [AuthGuard] },
    { path: 'departments', component: ListDepartmentComponent, canActivate: [AuthGuard] },
    { path: 'addEmployee', component: AddEditEmployeeComponent, canActivate: [AuthGuard] },
    { path: 'editEmployee/:id', component: AddEditEmployeeComponent, canActivate: [AuthGuard] },
    { path: 'editDep/:id', component: AddEditDepartmentComponent, canActivate: [AuthGuard] },
    { path: 'addDepartment', component: AddEditDepartmentComponent, canActivate: [AuthGuard] },
    { path: 'employeesSkills', component: ListEmployeesSkillsComponent, canActivate: [AuthGuard] },
    { path: 'addEmployeeSkill', component: AddEditEmployeeSkillComponent, canActivate: [AuthGuard] },
    { path: 'editEmployeeSkill/:id', component: AddEditEmployeeSkillComponent, canActivate: [AuthGuard] },
    { path: 'puestos', component: ListPuestosComponent, canActivate: [AuthGuard] },
    { path: 'addPuestos', component: AddEditPuestosComponent, canActivate: [AuthGuard] },
    { path: 'editPuesto/:id', component: AddEditPuestosComponent, canActivate: [AuthGuard] },
    { path: 'structurs', component: StructureComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: 'login', pathMatch: 'full' }
];
