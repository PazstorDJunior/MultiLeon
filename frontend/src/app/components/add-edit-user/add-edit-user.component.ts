import { Component, OnInit } from '@angular/core';
import { User } from '../../interfaces/user';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorService } from '../../services/error.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-edit-user',
  imports: [NavbarComponent, FormsModule, RouterModule],
  templateUrl: './add-edit-user.component.html',
  styleUrls: ['./add-edit-user.component.css']
})
export class AddEditUserComponent implements OnInit{
  listUsers: User[] = [];
  id: number | undefined;
  name: string = '';
  rol: string = '';
  password: string = '';
  loading: boolean = false;
  showPassword: boolean = false;

  constructor(
    private _toastr: ToastrService,
    private _userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private _errorService: ErrorService){}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = parseInt(params.get('id') || '0', 10);

      if(this.id){
        this.loadUserData();
      }
    });
  }

  loadUserData() {
    if (this.id === undefined) {
      return;
    }
  
    this._userService.getByIdUser(this.id).subscribe({
      next: (user: User) => {
        this.name = user.name;
        this.rol = user.rol || '';
        this.password = user.password;
      },
      error: (e: HttpErrorResponse) => {
        this._errorService.msjError(e);
      },
    });
  }

  editUser(){
    if(this.name == '' || this.rol == '' || this.password == ''){
      this._toastr.error('Todos los campos son obligatorios', 'Error');
      return;
    }

    if(this.id == undefined){
      this._toastr.error('ID de usuario no valido');
      return;
    }

    const user: User = {
      name: this.name,
      rol: this.rol,
      password: this.password
    }

    this.loading = true;
    this._userService.updateUser(this.id, user).subscribe({
      next: () => {
        this.loading = false;
        this._toastr.success(`El usuario ${this.name} fue editado con exito`);
        this.router.navigate(['/users']);
      },
      error: (e: HttpErrorResponse) => {
        this.loading = false;
        this._errorService.msjError(e);
      }
    });
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
