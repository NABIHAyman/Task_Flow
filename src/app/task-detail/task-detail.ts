import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../task.service';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-task-detail',
  styleUrl: './task-detail.scss',
  templateUrl: './task-detail.html',
})
export class TaskDetail {
  private taskService = inject(TaskService);

  id = input.required<string>();

  task = computed(() => this.taskService.tasks().find((task) => task.id === Number(this.id())));
}