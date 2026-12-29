import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [DatePipe, UpperCasePipe],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = [
    { id: 1, title: 'Lire le cours Angular', dueDate: '2026-12-30' },
    { id: 2, title: 'Installer le CLI', dueDate: '2026-12-31' },
    { id: 3, title: 'Créer TaskFlow', dueDate: '2027-01-02' },
  ];

  clear() {
    this.tasks = [];
  }
}