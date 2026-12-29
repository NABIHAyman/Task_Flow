import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Task } from '../task.model';

@Component({
  imports: [DatePipe, UpperCasePipe],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks: Task[] = [
    { id: 1, title: 'Lire le cours Angular', completed: true, priority: 'high', dueDate: '2026-12-30' },
    { id: 2, title: 'Installer le CLI', completed: true, priority: 'medium', dueDate: '2026-12-31' },
    { id: 3, title: 'Créer TaskFlow', completed: false, priority: 'low' },
  ];

  clear() {
    this.tasks = [];
  }
}