import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private http = inject(HttpClient);
    private apiUrl = '/api/tasks';
    private state = signal<Task[]>([
        { id: 1, title: 'Lire le cours Angular', completed: true, priority: 'high', dueDate: '2026-12-30' },
        { id: 2, title: 'Installer le CLI', completed: true, priority: 'medium', dueDate: '2026-12-31' },
        { id: 3, title: 'Créer TaskFlow', completed: false, priority: 'low' },
    ]);

    readonly tasks = this.state.asReadonly();

    getTasks() {
        return this.http.get<Task[]>(this.apiUrl);
    }

    add(task: Omit<Task, 'id'>) {
        this.state.update((items) => [...items, { ...task, id: Date.now() }]);
    }

    complete(id: number) {
        this.state.update((items) =>
            items.map((task) => (task.id === id ? { ...task, completed: true } : task)),
        );
    }

    remove(id: number) {
        this.state.update((items) => items.filter((task) => task.id !== id));
    }

    clear() {
        this.state.set([]);
    }
}