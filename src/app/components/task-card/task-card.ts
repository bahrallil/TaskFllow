import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Task } from '../../models/tasks';

@Component({
    selector: 'app-task-card',
    imports: [NgClass],
    templateUrl: './task-card.html',
    styleUrl: './task-card.css',
})
export class TaskCard {
    readonly task = input.required<Task>();
    readonly toggled = output<number>();
    readonly removed = output<number>();

    protected onToggle(): void {
        this.toggled.emit(this.task().id);
    }

    protected onRemove(): void {
        this.removed.emit(this.task().id);
    }
}