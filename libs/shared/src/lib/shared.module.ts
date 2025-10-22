import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDoneDirective } from './highlight-done.directive';
import { FilterPipe } from './filter.pipe';

@NgModule({
  imports: [CommonModule],
  declarations: [
    HighlightDoneDirective,
    FilterPipe
  ],
  exports: [HighlightDoneDirective, FilterPipe]
})
export class SharedModule {}
