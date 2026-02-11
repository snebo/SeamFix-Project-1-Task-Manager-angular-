import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, tap } from 'rxjs';
import { NewTask, TaskViewModel } from '../models/task.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly databaseUrl = 'http://localhost:3000/tasks';

  private readonly _tasks = new BehaviorSubject<TaskViewModel[]>([]);
  readonly tasks$ = this._tasks.asObservable();

  constructor(private http: HttpClient) {}

  loadTasks(): Observable<TaskViewModel[]> {
    return this.http
      .get<TaskViewModel[]>(this.databaseUrl)
      .pipe(tap((tasks) => this._tasks.next(tasks)));
  }

  addTask(payload: NewTask): Observable<TaskViewModel> {
    const createdAt = new Date().toISOString();
    const body: Partial<TaskViewModel> = {
      ...payload,
      createdAt,
      completed: payload.completed ?? false,
    };

    return this.http
      .post<TaskViewModel>(this.databaseUrl, body)
      .pipe(tap((created) => this._tasks.next([...this._tasks.value, created])));
  }

  setCompleted(id: number, completed: boolean): Observable<TaskViewModel> {
    return this.http.patch<TaskViewModel>(`${this.databaseUrl}/${id}`, { completed }).pipe(
      tap((updated) => {
        const next = this._tasks.value.map((t) => (t.id === id ? updated : t));
        this._tasks.next(next);
      }),
    );
  }

  getByIdFromCache(id: number): TaskViewModel | undefined {
    return this._tasks.value.find((t) => t.id == id);
  }
  getTaskById(id: number): Observable<TaskViewModel | undefined> {
    const cached = this.getByIdFromCache(id);
    console.log('cached:', cached);
    if (cached) return of(cached);

    return this.http.get<TaskViewModel>(`${this.databaseUrl}/${id}`).pipe(
      tap((task) => {
        if (task) {
          const exists = this._tasks.value.some((t) => t.id == task.id);
          console.log('exists: ', exists);
          if (!exists) {
            this._tasks.next([...this._tasks.value, task]);
          }
        }
      }),
      catchError(() => of(undefined)),
    );
  }
}
