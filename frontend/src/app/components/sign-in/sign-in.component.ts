import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { User } from '../../interfaces/user';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ErrorService } from '../../services/error.service';

@Component({
  selector: 'app-sign-in',
  imports: [RouterModule, FormsModule],
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent implements OnInit {
  name: string = '';
  rol: string = '';
  password: string = '';
  confirmPassword: string = '';
  loading: boolean = false;
  passwordStrength: number = 0;
  passwordStrengthClass: string = 'strength-weak';

  constructor(private toastr: ToastrService,
    private _userService: UserService,
    private router: Router,
    private _errorService: ErrorService) { }

  ngOnInit(): void { }

  checkPasswordStrength(event: any): void {
    const password = event.target.value;
    let strength = 0;

    if (password.length >= 6) strength += 25;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
    if (password.match(/\d/)) strength += 25;
    if (password.match(/[^a-zA-Z\d]/)) strength += 25;

    this.passwordStrength = strength;
    if (strength < 50) {
      this.passwordStrengthClass = 'strength-weak';
    } else if (strength < 75) {
      this.passwordStrengthClass = 'strength-medium';
    } else {
      this.passwordStrengthClass = 'strength-strong';
    }
  }

  isFormValid(): boolean {
    return !!(
      this.name.trim() &&
      this.rol &&
      this.password &&
      this.confirmPassword &&
      this.password === this.confirmPassword &&
      this.password.length >= 6
    );
  }

  addUser() {
    //validacion
    if (this.name == '' || this.rol == '' || this.password == '' || this.confirmPassword == '') {
      this.toastr.error("Todos los campos son obligatorios", 'Error');
      return;
    }

    if (this.password != this.confirmPassword) {
      this.toastr.error('Las contraseñas ingresadas no coinciden', 'Error')
      return;
    }

    const user: User = {
      name: this.name,
      rol: this.rol,
      password: this.password
    }

    this.loading = true;
    this._userService.signIn(user).subscribe({
      next: (v) => {
        this.loading = false;
        this.toastr.success(`El usuario ${this.name} fue registrado con exito`, 'Usuario registrado');
        //this.router.navigate(['/login']);
        this.resetForm();
      },
      error: (e: HttpErrorResponse) => {
        this.loading = false;
        this._errorService.msjError(e);
      }
    });
  }

  private resetForm(): void {
    this.name = '';
    this.rol = '';
    this.password = '';
    this.confirmPassword = '';
    this.passwordStrength = 0;
    this.passwordStrengthClass = 'strength-weak';
  }
}
