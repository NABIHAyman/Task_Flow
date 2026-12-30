import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Task } from '../task.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink, UpperCasePipe],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  task = input.required<Task>();
  completed = output<number>();
  removed = output<number>();

  markDone() {
    this.completed.emit(this.task().id);
  }

  remove() {
    this.removed.emit(this.task().id);
  }
}