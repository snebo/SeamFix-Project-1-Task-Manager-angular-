import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { TaskList } from './features/tasks/components/task-list/task-list';
import { TaskDetail } from './features/tasks/components/task-detail/task-detail';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'task', component: TaskList },
  { path: 'task/:id', component: TaskDetail },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
