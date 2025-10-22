import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[nxMiniTaskManagerAppHighlightDone]'
})
export class HighlightDoneDirective implements OnChanges {

  @Input('nxMiniTaskManagerAppHighlightDone') appHighlightDone = false;

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    if (this.appHighlightDone) {
      this.el.nativeElement.style.backgroundColor = '#d4edda'; // light green
      this.el.nativeElement.style.color = 'green';
    } else {
      this.el.nativeElement.style.backgroundColor = '';
      this.el.nativeElement.style.color = '';
    }
  }
}
