import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Project, PagedResponse } from '../models';

// DATOS MOCK PARA PRUEBAS
const MOCK_PROJECTS: Project[] = [
  { id: 1, name: 'Sistema de Gestión', description: 'Proyecto principal del sistema', startDate: new Date('2024-01-15'), status: 'active' },
  { id: 2, name: 'App Móvil', description: 'Desarrollo de aplicación móvil', startDate: new Date('2024-02-01'), status: 'active' },
  { id: 3, name: 'Portal Web', description: 'Portal web corporativo', startDate: new Date('2024-01-20'), status: 'active' },
  { id: 4, name: 'API REST', description: 'Desarrollo de API REST', startDate: new Date('2024-03-01'), status: 'completed' },
  { id: 5, name: 'Dashboard Analytics', description: 'Dashboard de análisis de datos', startDate: new Date('2024-02-15'), status: 'on_hold' }
];

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/projects`;
  private useMockData = true; // Modo mock temporal para debug

  getAll(page = 0, size = 10, sort = 'name,asc'): Observable<PagedResponse<Project>> {
    if (this.useMockData) {
      // Simular paginación con datos mock
      const start = page * size;
      const end = start + size;
      const paginatedData = MOCK_PROJECTS.slice(start, end);
      
      return of({
        content: paginatedData,
        totalElements: MOCK_PROJECTS.length,
        totalPages: Math.ceil(MOCK_PROJECTS.length / size),
        size: size,
        number: page
      });
    }
    
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);
    return this.http.get<PagedResponse<Project>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Project> {
    if (this.useMockData) {
      const project = MOCK_PROJECTS.find(p => p.id === id);
      return of(project || MOCK_PROJECTS[0]);
    }
    return this.http.get<Project>(`${this.apiUrl}/${id}`);
  }

  create(project: Partial<Project>): Observable<Project> {
    if (this.useMockData) {
      const newProject: Project = {
        id: Math.max(...MOCK_PROJECTS.map(p => p.id)) + 1,
        name: project.name || '',
        description: project.description || '',
        startDate: project.startDate || new Date(),
        status: project.status || 'active'
      };
      MOCK_PROJECTS.push(newProject);
      return of(newProject);
    }
    return this.http.post<Project>(this.apiUrl, project);
  }

  update(id: number, project: Partial<Project>): Observable<Project> {
    if (this.useMockData) {
      const index = MOCK_PROJECTS.findIndex(p => p.id === id);
      if (index !== -1) {
        MOCK_PROJECTS[index] = { ...MOCK_PROJECTS[index], ...project };
        return of(MOCK_PROJECTS[index]);
      }
      return of(MOCK_PROJECTS[0]);
    }
    return this.http.put<Project>(`${this.apiUrl}/${id}`, project);
  }

  delete(id: number): Observable<void> {
    if (this.useMockData) {
      const index = MOCK_PROJECTS.findIndex(p => p.id === id);
      if (index !== -1) {
        MOCK_PROJECTS.splice(index, 1);
      }
      return of(void 0);
    }
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
