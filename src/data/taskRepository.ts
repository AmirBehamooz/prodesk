import type { Task } from "../types/task";

const STORAGE_KEY = "prodesk_tasks";

function read(): Task[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    try {
        const parsed = JSON.parse(raw) as Task[];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function write(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export const taskRepository = {
    getAll(): Task[] {
        return read();
    },

    saveAll(tasks: Task[]) {
        write(tasks);
    },

    clear() {
        localStorage.removeItem(STORAGE_KEY);
    }
};