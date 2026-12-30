import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskCard } from '../task-card/task-card';
import { Task } from '../task.model';
import { Modal } from '../modal/modal';

@Component({
  imports: [FormsModule, Modal, TaskCard],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = signal<Task[]>([
    { id: 1, title: 'Lire le cours Angular', completed: true, priority: 'high', dueDate: '2026-12-30' },
    { id: 2, title: 'Installer le CLI', completed: true, priority: 'medium', dueDate: '2026-12-31' },
    { id: 3, title: 'Créer TaskFlow', completed: false, priority: 'low' },
  ]);

  query = signal('');
  confirmClear = signal(false);
  count = computed(() => this.tasks().length);

  add() {
    const task: Task = {
      id: Date.now(),
      title: 'Nouvelle tâche',
      completed: false,
      priority: 'medium',
    };
    this.tasks.update((items) => [...items, task]);
  }

  onCompleted(id: number) {
    this.tasks.update((items) =>
      items.map((task) => (task.id === id ? { ...task, completed: true } : task)),
    );
  }

  clear() {
    this.tasks.set([]);
    this.confirmClear.set(false);
  }
}