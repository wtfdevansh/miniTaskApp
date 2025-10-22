import { createAction , props } from "@ngrx/store";
import {Task} from '@nx-mini-task-manager/core'


export const addTask = createAction('[Task] Add Task' , props<{task: Task}>())

export const loadTasks = createAction('[Task] Load Tasks');

export const loadTasksSuccess = createAction('[Task] Load Tasks Success',props<{ tasks: Task[] }>());