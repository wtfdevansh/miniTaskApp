import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '@nx-mini-task-manager/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(tasks: Task[] | null | undefined , searchTerm: string): Task[] {
    if (!tasks) return []; 
    if (!searchTerm) return tasks;
    return tasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
