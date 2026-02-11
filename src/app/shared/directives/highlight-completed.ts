import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appHighlightCompleted]',
  standalone: true,
})
export class HighlightCompleted {
  constructor() {}
  @Input() appHighlightCompleted = false;

  @HostBinding('class.completed')
  get completedClass() {
    return this.appHighlightCompleted;
  }
}
