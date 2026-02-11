import { TestBed } from '@angular/core/testing';

import { TaskService } from './task';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TaskViewModel } from '../models/task.model';
import { firstValueFrom } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';

describe('Task', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  const databaseUrl = 'http://localhost:3000/tasks';

  const tasks: TaskViewModel[] = [
    {
      id: 1,
      title: 'exampleTitle',
      description: 'example description',
      priority: 'low',
      dueDate: '2026-02-20T00:00:00.000Z',
      createdAt: '2026-02-11T10:00:00.000Z',
      completed: false,
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loadTasks() should GET tasks and publish them', async () => {
    const promise = firstValueFrom(service.loadTasks());

    const req = httpMock.expectOne(databaseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(tasks);

    const list = await promise;
    expect(list.length).toBe(1);
    expect(list[0].id).toBe(1);
  });

  it('addTask() should POST and append to stream', async () => {
    // Initial load
    const loadPromise = firstValueFrom(service.loadTasks());
    httpMock.expectOne(databaseUrl).flush([]);
    await loadPromise;

    const NewTask = {
      title: 'new',
      description: 'desc',
      priority: 'medium' as const,
      dueDate: '2026-02-21T00:00:00.000Z',
      completed: false,
    };

    const addPromise = firstValueFrom(service.addTask(NewTask));

    const postReq = httpMock.expectOne(databaseUrl);
    expect(postReq.request.method).toBe('POST');
    postReq.flush({
      id: 99,
      ...NewTask,
      createdAt: '2026-02-11T12:00:00.000Z',
    });

    const created = await addPromise;
    expect(created.id).toBe(99);

    const currentTasks = await firstValueFrom(service.tasks$);
    expect(currentTasks.length).toBe(1);
    expect(currentTasks[0].id).toBe(99);
  });

  it('setCompleted() should PATCH and update item', async () => {
    // Initial load
    const loadPromise = firstValueFrom(service.loadTasks());
    httpMock.expectOne(databaseUrl).flush(tasks);
    await loadPromise;

    const updatePromise = firstValueFrom(service.setCompleted(1, true));

    const patchReq = httpMock.expectOne(`${databaseUrl}/1`);
    expect(patchReq.request.method).toBe('PATCH');
    patchReq.flush({ ...tasks[0], completed: true });

    const updated = await updatePromise;
    expect(updated.completed).toBe(true);

    const currentTasks = await firstValueFrom(service.tasks$);
    expect(currentTasks[0].completed).toBe(true);
  });
});
