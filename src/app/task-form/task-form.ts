import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-task-form',
  styleUrl: './task-form.scss',
  templateUrl: './task-form.html',
})
export class TaskForm {
  private taskService = inject(TaskService);

  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    priority: new FormControl<Task['priority']>('medium', { nonNullable: true }),
  });

  save() {
    if (this.form.invalid) return;

    this.taskService
      .createTask({ ...this.form.getRawValue(), completed: false })
      .subscribe(() => this.form.reset());
  }
}