import { createReducer, on } from '@ngrx/store';
import {Task} from '@nx-mini-task-manager/core'
import { addTask  , loadTasksSuccess} from './task.actions';


export interface taskState{
    tasks : Task[]
}


export const initialState : taskState = {tasks:[]}


export const taskReducer = createReducer(
    initialState,
    on(addTask , (state , {task}) => ( {...state , tasks : [...state.tasks , task]})), 
    on(loadTasksSuccess, (state, { tasks }) => ({ ...state, tasks })),
)