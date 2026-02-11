import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { TaskService } from '../../../../core/services/task';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { TaskDetail } from '../task-detail/task-detail';

describe('TaskDetail', () => {
  let component: TaskDetail;
  let fixture: ComponentFixture<TaskDetail>;
  let mockTaskService: any;

  beforeEach(async () => {
    mockTaskService = {
      getByIdFromCache: vi.fn().mockReturnValue({
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        priority: 'low',
        dueDate: '2026-02-20T00:00:00.000Z',
        createdAt: '2026-02-11T10:00:00.000Z',
        completed: false,
      }),
      tasks$: of([]),
    };

    await TestBed.configureTestingModule({
      declarations: [TaskDetail],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '1' }),
            },
          },
        },
        { provide: TaskService, useValue: mockTaskService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
