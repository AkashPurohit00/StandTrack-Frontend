import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Employee } from '../../../core/services/employee';
import { Router } from '@angular/router';
import { Blocker } from '../../../shared/models/blocker.model';

@Component({
  selector: 'app-blocker-history',
  imports: [NgIf,NgFor],
  templateUrl: './blocker-history.html',
  styleUrl: './blocker-history.css',
})
export class BlockerHistory implements OnInit {
  ngOnInit(): void {
    this.loadBlockerHistory();
  }
  private employeeService = inject(Employee);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  blocker:Blocker[]=[];
  loading:boolean=false;
  errorMessage:string='';

  loadBlockerHistory():void{
    this.loading=true;
    this.errorMessage='';
    this.cdr.detectChanges();
    this.employeeService.getBlockerHistory().subscribe({
      next:(data:Blocker[])=>{
        this.blocker=data;
        console.log(data);
        this.loading=false;
        this.cdr.detectChanges();
      },
      error:(error)=>{
        this.errorMessage=error.error?.message || "Failed to load blocker history";
        this.loading=false;
        this.cdr.detectChanges()
      }
    })
  }
  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
