import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TaskService } from '../../../../core/services/task.service';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';

interface TaskStats {
  todo: number;
  in_progress: number;
  completed: number;
  total: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule,
    LoadingComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  loading = false;
  stats: TaskStats = {
    todo: 0,
    in_progress: 0,
    completed: 0,
    total: 0
  };

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;
    this.taskService.getTasksByStatus().subscribe({
      next: (data) => {
        this.stats = {
          todo: data['todo'] || 0,
          in_progress: data['in_progress'] || 0,
          completed: data['completed'] || 0,
          total: (data['todo'] || 0) + (data['in_progress'] || 0) + (data['completed'] || 0)
        };
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  navigateToTasks(status?: string): void {
    this.router.navigate(['/tasks'], { queryParams: status ? { status } : {} });
  }

  navigateToProjects(): void {
    this.router.navigate(['/projects']);
  }
}
