import { Component, computed, signal } from '@angular/core';
import { Task, TaskStatus } from '../../models/tasks';
import { TaskCard } from '../task-card/task-card';

type Filter = 'all' | TaskStatus;


const SEED: Task[] = [
    {
        id: 1,
        title: 'Design the login page',
        description: 'Sketch the layout.',
        status: 'todo',
        priority: 'high',
        dueDate: '2026-12-20',
    },
    {
        id: 2,
        title: 'Set up the project',
        description: 'Install Node and the CLI.',
        status: 'done',
        priority: 'medium',
        dueDate: '2026-12-01',
    },
    {
        id: 3,
        title: 'Write the README',
        description: 'Explain how to run the app.',
        status: 'doing',
        priority: 'low',
        dueDate: '2026-12-28',
    },
    {
        id: 4,
        title: 'Fix the navbar bug',
        description: 'Menu overlaps on mobile.',
        status: 'doing',
        priority: 'high',
        dueDate: '2026-12-12',
    },
    {
        id: 5,
        title: 'Plan the sprint',
        description: 'Pick tasks for next week.',
        status: 'todo',
        priority: 'medium',
        dueDate: '2026-12-15',
    },
];

@Component({
    selector: 'app-task-list',
    imports: [TaskCard],
    templateUrl: './task-list.html',
    styleUrl: './task-list.css',
})
export class TaskList {
    protected readonly tasks = signal<Task[]>(SEED);
    protected readonly filter = signal<Filter>('all');
    protected readonly filters: Filter[] = ['all', 'todo', 'doing', 'done'];

    protected readonly visibleTasks = computed(() => {
        const current = this.filter();
        const all = this.tasks();
        return current === 'all' ? all : all.filter((t) => t.status === current);
    });

    protected readonly doneCount = computed(
        () => this.tasks().filter((t) => t.status === 'done').length,
    );

    protected setFilter(value: Filter): void {
        this.filter.set(value);
    }

    protected toggle(id: number): void {
        this.tasks.update((list) =>
            list.map((t) =>
                t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t,
            ),
        );
    }
    protected remove(id: number): void {
        this.tasks.update((list) =>  
                 list.filter((t) => t.id !== id));
    }
}