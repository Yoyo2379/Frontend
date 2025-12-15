import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Project } from '../../../core/models/project.interface';

const MOCK_PROJECTS: Project[] = [
    { id: 1, name: 'Website Redesign', description: 'Redesign company website', startDate: new Date('2023-01-01'), status: 'active' },
    { id: 2, name: 'Mobile App', description: 'Develop iOS app', startDate: new Date('2023-02-15'), status: 'on_hold' },
    { id: 3, name: 'Marketing Campaign', description: 'Q4 Marketing', startDate: new Date('2023-10-01'), status: 'completed' },
    { id: 4, name: 'Cloud Migration', description: 'Migrate legacy systems', startDate: new Date('2023-05-20'), status: 'active' },
    { id: 5, name: 'Internal Audit', description: 'Yearly financial audit', startDate: new Date('2023-06-01'), status: 'completed' }
];

@Injectable({
    providedIn: 'root'
})
export class ProjectService {

    constructor() { }

    getProjects(): Observable<Project[]> {
        return of([...MOCK_PROJECTS]).pipe(delay(500)); // Simulate latency
    }

    getProject(id: number): Observable<Project | undefined> {
        const project = MOCK_PROJECTS.find(p => p.id === id);
        return of(project).pipe(delay(300));
    }

    createProject(project: Project): Observable<Project> {
        project.id = MOCK_PROJECTS.length + 1; // Simple ID generation
        MOCK_PROJECTS.push(project);
        return of(project).pipe(delay(500));
    }

    updateProject(project: Project): Observable<Project> {
        const index = MOCK_PROJECTS.findIndex(p => p.id === project.id);
        if (index !== -1) {
            MOCK_PROJECTS[index] = project;
        }
        return of(project).pipe(delay(500));
    }

    deleteProject(id: number): Observable<boolean> {
        const index = MOCK_PROJECTS.findIndex(p => p.id === id);
        if (index !== -1) {
            MOCK_PROJECTS.splice(index, 1);
            return of(true).pipe(delay(500));
        }
        return of(false);
    }
}
