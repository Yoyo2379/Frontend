export type ProjectStatus = 'active' | 'completed' | 'on_hold';

export interface Project {
    id: number;
    name: string;
    description: string;
    startDate: Date;
    status: ProjectStatus;
}
