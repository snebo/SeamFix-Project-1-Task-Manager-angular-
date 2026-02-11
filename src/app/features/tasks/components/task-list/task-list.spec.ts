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
    const mockTask = {
      id: 1,
      title: 'Test Task',
      description: 'Test Description',
      priority: 'low',
      dueDate: '2026-02-20T00:00:00.000Z',
      createdAt: '2026-02-11T10:00:00.000Z',
      completed: false,
    };

    mockTaskService = {
      getByIdFromCache: vi.fn().mockReturnValue(mockTask),
      getTaskById: vi.fn().mockReturnValue(of(mockTask)), // Add this method
      tasks$: of([]),
    };

    await TestBed.configureTestingModule({
      declarations: [TaskDetail],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => {
                  if (key === 'id') return '1';
                  return null;
                },
              },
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

  it('should load task from service', () => {
    expect(mockTaskService.getTaskById).toHaveBeenCalledWith(1);
    expect(component.task).toBeDefined();
    expect(component.task?.id).toBe(1);
  });
});
