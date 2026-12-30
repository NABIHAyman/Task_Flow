import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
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

  tasks = this.taskService.tasks;
  query = signal('');
  confirmClear = signal(false);
  count = computed(() => this.tasks().length);

  ngOnInit() {
    const tasks$ = this.taskService.getTasks();

    tasks$.subscribe({
      next: (tasks) => console.log('Tâches reçues :', tasks),
      error: (err) => console.error('Échec :', err),
      complete: () => console.log('Terminé'),
    });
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