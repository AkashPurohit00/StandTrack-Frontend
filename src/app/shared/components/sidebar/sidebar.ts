import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule,RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
 private authService=inject(Auth);

 get menuItems(){
  const role=this.authService.getUserRole();

  if(role === "Admin"){
    return [
      { icon: '📊', label: 'Dashboard', route: '/admin/dashboard' },
      { icon: '🏢', label: 'Departments', route: '/admin/departments' },
      { icon: '👥', label: 'Users', route: '/admin/users' },
      { icon: '🚫', label: 'Blockers', route: '/admin/blockers' }
    ];
  }
  if(role === "Manager"){
    return [
      { icon: '📊', label: 'Dashboard', route: '/manager/dashboard' },
      { icon: '📋', label: 'Team Standups', route: '/manager/team-standups' },
      { icon: '🚫', label: 'Team Blockers', route: '/manager/team-blockers' }
    ]
  }
  if(role === "Employee"){
    return[
      { icon: '📊', label: 'Dashboard', route: '/employee/dashboard' },
      { icon: '📝', label: 'Submit Standup', route: '/employee/submit-standup' },
      { icon: '📋', label: 'StandUp History', route: '/employee/my-history' },
      { icon: '📋', label: 'Blocker History', route: '/employee/Blocker-History' }
    ]
  }
  return [];
 }
}
