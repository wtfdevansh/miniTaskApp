import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '@nx-mini-task-manager/shared';



const routes: Routes = [
  { path: '', component: DashboardComponent } 
];


@NgModule({
  imports: [CommonModule , RouterModule.forChild(routes)  , FormsModule , SharedModule],
  declarations: [DashboardComponent ],
})
export class FeaturesDashboardModule {}
