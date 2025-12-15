import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.interface';

export const MOCK_USERS: User[] = [
    { id: 1, name: 'Juan Perez', email: 'juan@example.com' },
    { id: 2, name: 'Maria Lopez', email: 'maria@example.com' },
    { id: 3, name: 'Carlos Gomez', email: 'carlos@example.com' }
];

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/users`;

    // Método para obtener usuarios del backend
    getAll(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    getById(id: number): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    // Método mock para desarrollo (puedes usar este si el backend no está listo)
    getUsers(): Observable<User[]> {
        return of(MOCK_USERS);
    }
}
