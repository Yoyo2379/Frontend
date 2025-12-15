import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Task, TaskStatus, TaskPriority, PagedResponse } from '../models';

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  projectId?: number;
  assigneeId?: number;
}

// DATOS MOCK PARA PRUEBAS
const MOCK_TASKS: Task[] = [
  { id: 1, title: 'Diseñar base de datos', description: 'Crear el modelo de datos', status: 'completed', priority: 'high', projectId: 1, assigneeId: 1, createdAt: new Date('2024-01-16') },
  { id: 2, title: 'Implementar API REST', description: 'Desarrollar endpoints del backend', status: 'in_progress', priority: 'high', projectId: 1, assigneeId: 2, createdAt: new Date('2024-01-17') },
  { id: 3, title: 'Crear interfaz de usuario', description: 'Diseñar y desarrollar el frontend', status: 'in_progress', priority: 'medium', projectId: 1, assigneeId: 1, createdAt: new Date('2024-01-18') },
  { id: 4, title: 'Configurar servidor', description: 'Preparar ambiente de producción', status: 'todo', priority: 'medium', projectId: 1, assigneeId: 3, createdAt: new Date('2024-01-19') },
  { id: 5, title: 'Pruebas de integración', description: 'Realizar pruebas completas del sistema', status: 'todo', priority: 'high', projectId: 1, createdAt: new Date('2024-01-20') },
  { id: 6, title: 'Diseño de mockups', description: 'Crear diseños de la app móvil', status: 'completed', priority: 'medium', projectId: 2, assigneeId: 2, createdAt: new Date('2024-02-02') },
  { id: 7, title: 'Desarrollo iOS', description: 'Implementar app para iOS', status: 'in_progress', priority: 'high', projectId: 2, assigneeId: 1, createdAt: new Date('2024-02-05') },
  { id: 8, title: 'Desarrollo Android', description: 'Implementar app para Android', status: 'todo', priority: 'high', projectId: 2, assigneeId: 2, createdAt: new Date('2024-02-06') },
  { id: 9, title: 'Documentación técnica', description: 'Escribir documentación del proyecto', status: 'todo', priority: 'low', projectId: 3, createdAt: new Date('2024-01-21') },
  { id: 10, title: 'Optimizar rendimiento', description: 'Mejorar velocidad de carga', status: 'in_progress', priority: 'medium', projectId: 3, assigneeId: 3, createdAt: new Date('2024-01-22') }
];

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tasks`;
  private useMockData = true; // Modo mock temporal para debug

  getAll(page = 0, size = 10, sort = 'createdAt,desc', filters?: TaskFilters): Observable<PagedResponse<Task>> {
    if (this.useMockData) {
      // Filtrar datos mock
      let filteredTasks = [...MOCK_TASKS];
      
      if (filters) {
        if (filters.status) {
          filteredTasks = filteredTasks.filter(t => t.status === filters.status);
        }
        if (filters.priority) {
          filteredTasks = filteredTasks.filter(t => t.priority === filters.priority);
        }
        if (filters.projectId) {
          filteredTasks = filteredTasks.filter(t => t.projectId === filters.projectId);
        }
        if (filters.assigneeId) {
          filteredTasks = filteredTasks.filter(t => t.assigneeId === filters.assigneeId);
        }
      }
      
      // Simular paginación
      const start = page * size;
      const end = start + size;
      const paginatedData = filteredTasks.slice(start, end);
      
      return of({
        content: paginatedData,
        totalElements: filteredTasks.length,
        totalPages: Math.ceil(filteredTasks.length / size),
        size: size,
        number: page
      });
    }
    
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    if (filters) {
      if (filters.status) params = params.set('status', filters.status);
      if (filters.priority) params = params.set('priority', filters.priority);
      if (filters.projectId) params = params.set('projectId', filters.projectId.toString());
      if (filters.assigneeId) params = params.set('assigneeId', filters.assigneeId.toString());
    }

    return this.http.get<PagedResponse<Task>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Task> {
    if (this.useMockData) {
      const task = MOCK_TASKS.find(t => t.id === id);
      return of(task || MOCK_TASKS[0]);
    }
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  create(task: Partial<Task>): Observable<Task> {
    if (this.useMockData) {
      const newTask: Task = {
        id: Math.max(...MOCK_TASKS.map(t => t.id)) + 1,
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        projectId: task.projectId || 1,
        assigneeId: task.assigneeId,
        createdAt: new Date()
      };
      MOCK_TASKS.push(newTask);
      return of(newTask);
    }
    return this.http.post<Task>(this.apiUrl, task);
  }

  update(id: number, task: Partial<Task>): Observable<Task> {
    if (this.useMockData) {
      const index = MOCK_TASKS.findIndex(t => t.id === id);
      if (index !== -1) {
        MOCK_TASKS[index] = { ...MOCK_TASKS[index], ...task };
        return of(MOCK_TASKS[index]);
      }
      return of(MOCK_TASKS[0]);
    }
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task);
  }

  delete(id: number): Observable<void> {
    if (this.useMockData) {
      const index = MOCK_TASKS.findIndex(t => t.id === id);
      if (index !== -1) {
        MOCK_TASKS.splice(index, 1);
      }
      return of(void 0);
    }
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTasksByStatus(): Observable<{ [key: string]: number }> {
    if (this.useMockData) {
      const stats = {
        todo: MOCK_TASKS.filter(t => t.status === 'todo').length,
        in_progress: MOCK_TASKS.filter(t => t.status === 'in_progress').length,
        completed: MOCK_TASKS.filter(t => t.status === 'completed').length
      };
      return of(stats);
    }
    return this.http.get<{ [key: string]: number }>(`${this.apiUrl}/stats/by-status`);
  }
}
