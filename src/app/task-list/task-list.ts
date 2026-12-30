import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Modal } from '../modal/modal';
import { TaskCard } from '../task-card/task-card';
import { TaskService } from '../task.service';

@Component({
  imports: [FormsModule, Modal, TaskCard],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;
  query = signal('');
  confirmClear = signal(false);
  count = computed(() => this.tasks().length);

  add() {
    this.taskService.add({
      id: Date.now(),
      title: 'Nouvelle tâche',
      completed: false,
      priority: 'medium',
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