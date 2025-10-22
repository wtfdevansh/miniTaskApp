import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TaskService } from '@nx-mini-task-manager/core';
import { loadTasks, loadTasksSuccess, addTask } from './task.actions';
import { mergeMap, map } from 'rxjs/operators';

@Injectable()
export class TaskEffects {
  constructor(private actions$: Actions, private taskService: TaskService) {}

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTasks),
      mergeMap(() =>
        this.taskService.getTasks().pipe(
          map(tasks => loadTasksSuccess({ tasks }))
        )
      )
    )
  );

  
  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addTask),
      mergeMap(({ task }) =>
        this.taskService.addTask(task).pipe(
          map(() => loadTasks()) 
        )
      )
    )
  );
}
