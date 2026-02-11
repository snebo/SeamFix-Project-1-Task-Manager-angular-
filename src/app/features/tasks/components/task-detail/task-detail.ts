import { Component, OnInit } from '@angular/core';
import { TaskViewModel } from '../../../../core/models/task.model';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../../../../core/services/task';

@Component({
  selector: 'app-task-detail',
  standalone: false,
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail implements OnInit {
  task?: TaskViewModel;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('taskId: ', id);
    // this.task = this.taskService.getByIdFromCache(id);
    this.taskService.getTaskById(id).subscribe((task) => {
      this.task = task;
      console.log('task after fetch: ', this.task);
    });
  }
}
