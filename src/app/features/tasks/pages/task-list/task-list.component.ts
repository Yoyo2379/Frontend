import { Component, OnInit, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { TaskService, TaskFilters } from '../../../../core/services/task.service';
import { ProjectService } from '../../../../core/services/project.service';
import { Task, Project } from '../../../../core/models';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatChipsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTooltipModule,
    LoadingComponent
  ],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  private projectService = inject(ProjectService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  displayedColumns: string[] = ['title', 'description', 'status', 'priority', 'project', 'assignee', 'actions'];
  dataSource = new MatTableDataSource<Task>();
  projects: Project[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  sortField = 'createdAt';
  sortDirection = 'desc';
  loading = false;
  filters: TaskFilters = {};

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadProjects();
    this.loadTasks();
  }

  loadProjects(): void {
    this.projectService.getAll(0, 100).subscribe({
      next: (response) => {
        this.projects = response.content;
      }
    });
  }

  loadTasks(): void {
    this.loading = true;
    const sort = `${this.sortField},${this.sortDirection}`;
    
    this.taskService.getAll(this.pageIndex, this.pageSize, sort, this.filters).subscribe({
      next: (response) => {
        this.dataSource.data = response.content;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadTasks();
  }

  onSortChange(sort: Sort): void {
    this.sortField = sort.active || 'createdAt';
    this.sortDirection = sort.direction || 'desc';
    this.pageIndex = 0;
    this.loadTasks();
  }

  onFilterChange(): void {
    this.pageIndex = 0;
    this.loadTasks();
  }

  clearFilters(): void {
    this.filters = {};
    this.pageIndex = 0;
    this.loadTasks();
  }

  onCreate(): void {
    this.router.navigate(['/tasks/new']);
  }

  onEdit(task: Task): void {
    this.router.navigate(['/tasks', task.id, 'edit']);
  }

  onDelete(task: Task): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Eliminar Tarea',
        message: `¿Está seguro de eliminar la tarea "${task.title}"?`,
        confirmText: 'Eliminar'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.delete(task.id).subscribe(() => {
          this.loadTasks();
        });
      }
    });
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'todo': 'warn',
      'in_progress': 'primary',
      'completed': 'accent'
    };
    return colors[status] || 'primary';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'todo': 'Por Hacer',
      'in_progress': 'En Progreso',
      'completed': 'Completado'
    };
    return labels[status] || status;
  }

  getPriorityColor(priority: string): string {
    const colors: { [key: string]: string } = {
      'low': 'accent',
      'medium': 'primary',
      'high': 'warn'
    };
    return colors[priority] || 'primary';
  }

  getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      'low': 'Baja',
      'medium': 'Media',
      'high': 'Alta'
    };
    return labels[priority] || priority;
  }
}
