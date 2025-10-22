import { createSelector , createFeatureSelector, State } from "@ngrx/store";
import { taskState } from "./task.reducer";


export const selectTaskState = createFeatureSelector<taskState>('tasks')

export const selectsAllTasks = createSelector(
    selectTaskState,
    (state) => (state.tasks)
)
