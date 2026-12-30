import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { interval, map } from 'rxjs';
import { Modal } from '../modal/modal';
import { TaskCard } from '../task-card/task-card';
import { TaskForm } from '../task-form/task-form';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  imports: [FormsModule, Modal, TaskCard, TaskForm],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList implements OnInit {
  private taskService = inject(TaskService);
  private destroyRef = inject(DestroyRef);

  tasks = this.taskService.tasks;
  query = signal('');
  taskToDelete = signal<Task | null>(null);
  count = computed(() => this.tasks().length);

  ngOnInit() {
    this.loadTasks();

    interval(30_000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadTasks());
  }

  loadTasks() {
    this.taskService
      .getTasks()
      .pipe(map((tasks) => tasks.filter((task) => !task.completed)))
      .subscribe((tasks) => this.taskService.setTasks(tasks));
  }

  onCompleted(id: number) {
    this.taskService.updateTask(id, { completed: true }).subscribe();
  }

  confirmDelete(id: number) {
    this.taskService.deleteTask(id).subscribe(() => this.taskToDelete.set(null));
  }
}