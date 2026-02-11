import { Component, OnInit } from '@angular/core';
import { NewTask, TaskViewModel } from '../../../../core/models/task.model';
import { TaskService } from '../../../../core/services/task';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  tasks$: Observable<TaskViewModel[]>;

  newTask: NewTask = {
    title: '',
    description: '',
    priority: 'low',
    dueDate: new Date().toISOString(),
    completed: false,
  };

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  ngOnInit(): void {
    this.taskService.loadTasks().subscribe();
  }

  create(): void {
    if (!this.newTask.title.trim()) return;

    this.taskService.addTask(this.newTask).subscribe(() => {
      this.newTask = {
        title: '',
        description: '',
        priority: 'low',
        dueDate: new Date().toISOString(),
        completed: false,
      };
    });
  }

  toggleCompleted(id: number, current: boolean): void {
    this.taskService.setCompleted(id, !current).subscribe();
  }
}
