import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Task } from '../../../core/models/task.interface';

const MOCK_TASKS: Task[] = [
    {
        id: 1,
        title: 'Analyze Requirements',
        description: 'Analyze the business requirements',
        status: 'completed',
        priority: 'high',
        projectId: 1,
        assigneeId: 1,
        createdAt: new Date('2023-01-02')
    },
    {
        id: 2,
        title: 'Design DB Schema',
        description: 'Create ERD diagram',
        status: 'in_progress',
        priority: 'high',
        projectId: 1,
        assigneeId: 2,
        createdAt: new Date('2023-01-05')
    },
    {
        id: 3,
        title: 'Setup Environment',
        description: 'Install dependencies',
        status: 'todo',
        priority: 'medium',
        projectId: 2,
        assigneeId: 3,
        createdAt: new Date('2023-02-15')
    }
];

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    constructor() { }

    getTasks(): Observable<Task[]> {
        return of([...MOCK_TASKS]).pipe(delay(500));
    }

    getTask(id: number): Observable<Task | undefined> {
        const task = MOCK_TASKS.find(t => t.id === id);
        return of(task).pipe(delay(300));
    }

    createTask(task: Task): Observable<Task> {
        task.id = MOCK_TASKS.length + 1;
        task.createdAt = new Date();
        MOCK_TASKS.push(task);
        return of(task).pipe(delay(500));
    }

    updateTask(task: Task): Observable<Task> {
        const index = MOCK_TASKS.findIndex(t => t.id === task.id);
        if (index !== -1) {
            MOCK_TASKS[index] = task;
        }
        return of(task).pipe(delay(500));
    }

    deleteTask(id: number): Observable<boolean> {
        const index = MOCK_TASKS.findIndex(t => t.id === id);
        if (index !== -1) {
            MOCK_TASKS.splice(index, 1);
            return of(true).pipe(delay(500));
        }
        return of(false);
    }
}
