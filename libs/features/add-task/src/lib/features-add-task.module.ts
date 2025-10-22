import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddTaskComponent } from './add-task/add-task.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '@nx-mini-task-manager/shared';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: AddTaskComponent }
];

@NgModule({
  imports: [CommonModule , RouterModule.forChild(routes) , ReactiveFormsModule, SharedModule],
  declarations: [AddTaskComponent],
})
export class FeaturesAddTaskModule {}
