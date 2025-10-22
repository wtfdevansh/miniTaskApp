import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NxWelcomeComponent } from './nx-welcome.component';
import { StoreModule } from '@ngrx/store';
import {taskReducer} from '@nx-mini-task-manager/state'
import {TaskEffects} from '@nx-mini-task-manager/state'
import { appRoutingModule  } from './app.route.module';
import { EffectsModule } from '@ngrx/effects';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [AppComponent, NxWelcomeComponent],
  imports: [BrowserModule ,HttpClientModule , appRoutingModule  , StoreModule.forRoot({
    tasks: taskReducer,
   
  }), EffectsModule.forRoot([TaskEffects])],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
