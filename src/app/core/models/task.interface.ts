import { Project } from './project.interface';
import { User } from './user.interface';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    projectId: number;
    assigneeId?: number;
    project?: Project;
    assignee?: User;
    createdAt: Date;
}
