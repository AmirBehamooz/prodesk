export type TaskStatus = "todo" | "doing" | "done";

export type Task = {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
};