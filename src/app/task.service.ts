import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = '/api/tasks';
  private state = signal<Task[]>([]);

  readonly tasks = this.state.asReadonly();

  getTasks() {
    return this.http.get<Task[]>(this.apiUrl);
  }

  setTasks(tasks: Task[]) {
    this.state.set(tasks);
  }

  createTask(task: Omit<Task, 'id'>) {
    return this.http
      .post<Task>(this.apiUrl, task)
      .pipe(tap((created) => this.state.update((items) => [...items, created])));
  }

  updateTask(id: number, changes: Partial<Omit<Task, 'id'>>) {
    return this.http
      .patch<Task>(`${this.apiUrl}/${id}`, changes)
      .pipe(
        tap((updated) =>
          this.state.update((items) => items.map((task) => (task.id === id ? updated : task))),
        ),
      );
  }

  deleteTask(id: number) {
    return this.http
      .delete<void>(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.state.update((items) => items.filter((task) => task.id !== id))));
  }
}