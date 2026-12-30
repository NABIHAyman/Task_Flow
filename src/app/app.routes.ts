import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { TaskDetail } from './task-detail/task-detail';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
  { path: 'tasks', component: TaskList },
  { path: 'tasks/:id', component: TaskDetail },
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: '**', component: NotFound },
];