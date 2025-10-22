import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '@nx-mini-task-manager/core';
import { loadTasks } from '@nx-mini-task-manager/state';
import { selectsAllTasks } from '@nx-mini-task-manager/state';


@Component({
  selector: 'nx-mini-task-manager-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  tasks$: Observable<Task[]>;

  searchTerm = ''

  constructor(private store: Store) {
    this.tasks$ = this.store.select(selectsAllTasks);
  }

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
  }
}
