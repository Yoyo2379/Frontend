import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { TaskService } from '../../../tasks/services/task.service';
import { Task } from '../../../../core/models/task.interface';

@Component({
    selector: 'app-dashboard-home',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        RouterLink
    ],
    templateUrl: './dashboard-home.component.html',
    styleUrl: './dashboard-home.component.scss'
})
export class DashboardHomeComponent implements OnInit {
    stats = {
        total: 0,
        todo: 0,
        inProgres: 0,
        completed: 0
    };

    recentTasks: Task[] = [];

    constructor(private taskService: TaskService) { }

    ngOnInit(): void {
        this.taskService.getTasks().subscribe(tasks => {
            this.stats.total = tasks.length;
            this.stats.todo = tasks.filter(t => t.status === 'todo').length;
            this.stats.inProgres = tasks.filter(t => t.status === 'in_progress').length;
            this.stats.completed = tasks.filter(t => t.status === 'completed').length;

            // Get last 5 tasks
            this.recentTasks = tasks.sort((a, b) => b.id - a.id).slice(0, 5);
        });
    }
}
