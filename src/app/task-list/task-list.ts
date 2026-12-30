import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { interval, map } from 'rxjs';
import { Modal } from '../modal/modal';
import { TaskCard } from '../task-card/task-card';
import { TaskForm } from '../task-form/task-form';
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
  confirmClear = signal(false);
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
    this.taskService.complete(id);
  }

  onRemoved(id: number) {
    this.taskService.remove(id);
  }

  clear() {
    this.taskService.clear();
    this.confirmClear.set(false);
  }
}