import { Component, OnInit } from '@angular/core';
import { NgFor} from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { User } from '../../interfaces/user';
import { UserService } from '../../services/user.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [NgFor, RouterModule, NavbarComponent],
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.css']
})
export class ListUsersComponent implements OnInit {
  listUsers: User[] = [];
  loading: boolean = false;

  constructor(
    private _userService: UserService, 
    private _router: Router,
    private toastr: ToastrService){

  }

  ngOnInit(): void {
    this.getListUsers();
    
}
 getListUsers() {
  this._userService.getListUsers().subscribe(data => {
    this.listUsers = data;
  });
  }

  editUser(id: number | undefined) {
    if (id !== undefined) {
      this._router.navigate([`editUser/${id}`])
    }
  }

  deleteUser(id: number | undefined){
    if(id !== undefined){
      if(confirm('¿Estás seguro de eliminar este usuario')){
        this.loading = true;
        this._userService.deleteUser(id).subscribe({
          next: () => {
            this.getListUsers();
            this.toastr.success('El usuario fue eliminado con éxito', 'Usuario eliminado');
            this.loading = false;
          },
          error: (error) => {
            this.toastr.error('Ocurrio un error al eliminar el usuario', 'Error');
            this.loading = false;
          }
        });
      }
    }
  }
}
