import { Component, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private authService = inject(Auth);

  getUserName():string{
    return this.authService.getUserNmae() || "User";
  }
  getUserRole():string{
    return this.authService.getUserRole() || " ";
  }
  logout():void{
    const confirmed = confirm('Are you sure you want to logout?');
    if(confirmed){
    this.authService.logout();
    }
  }
}
