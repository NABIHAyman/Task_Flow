import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = [
    { id: 1, title: 'Lire le cours Angular' },
    { id: 2, title: 'Installer le CLI' },
    { id: 3, title: 'Créer TaskFlow' },
  ];

  clear() {
    this.tasks = [];
  }
}
