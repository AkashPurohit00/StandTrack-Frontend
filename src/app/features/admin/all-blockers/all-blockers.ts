import { CommonModule } from '@angular/common';
import {  ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Admin } from '../../../core/services/admin';
import { Blocker } from '../../../shared/models/blocker.model';


@Component({
  selector: 'app-all-blockers',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './all-blockers.html',
  styleUrl: './all-blockers.css',
})
export class AllBlockers implements OnInit {
  private adminService = inject(Admin);
  private cdr = inject(ChangeDetectorRef)

  blockers:Blocker[]=[];
  loading:boolean=false;
  errorMessage:string='';

  ngOnInit(): void {
    this.loadBlockers();7
  }

  loadBlockers():void{
    this.loading=true;
    this.adminService.getOpenBlockers().subscribe({
      next:(data:Blocker[])=>{
        this.blockers=data;
        this.loading=false;
        this.cdr.detectChanges();
      },
      error:(error)=>{
        this.errorMessage=error.error?.message || "Failed to load blockers";
        this.loading=false;
        this.cdr.detectChanges();
      }
    })
  }
}
