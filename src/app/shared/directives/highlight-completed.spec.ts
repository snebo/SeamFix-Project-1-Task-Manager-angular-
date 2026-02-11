import { Component } from '@angular/core';
import { HighlightCompleted } from './highlight-completed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: `<div [appHighlightCompleted]="done">Task</div>`,
  standalone: true,
  imports: [HighlightCompleted],
})
class HostComponent {
  done = false;
}

describe('HighlightCompleted', () => {
  let fixture: ComponentFixture<HostComponent>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HostComponent], // Import the standalone host component
    });
    fixture = TestBed.createComponent(HostComponent);
  });

  it('should add "completed" class when true', () => {
    fixture.componentInstance.done = true;
    fixture.detectChanges();

    const element = fixture.debugElement.query(By.css('div')).nativeElement as HTMLElement;
    expect(element.classList.contains('completed')).toBe(true);
  });
});
