import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.css'
})

export class UnauthorizedComponent implements OnInit{

  ngOnInit(): void {
      
  }

  constructor(private router: Router){}

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
  
  goBack() {
    window.history.back();
  }
  
  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
