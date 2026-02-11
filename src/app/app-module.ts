import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import {
  HttpClient,
  HttpClientModule,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Home } from './home/home';
import { TaskList } from './features/tasks/components/task-list/task-list';
import { TaskDetail } from './features/tasks/components/task-detail/task-detail';
import { TruncatePipe } from './shared/pipes/truncate-pipe';
import { HighlightCompleted } from './shared/directives/highlight-completed';

@NgModule({
  declarations: [App, Home, TaskList, TaskDetail, TruncatePipe, HighlightCompleted],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient(withInterceptorsFromDi())],
  bootstrap: [App],
})
export class AppModule {}
