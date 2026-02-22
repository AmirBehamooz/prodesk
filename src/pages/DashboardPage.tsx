import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import { taskRepository } from "../data/taskRepository";
import TaskItem from "../components/TaskItem";


// این تابع فقط یک Task جدید می‌سازد
function createTask(): Task {
    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        title: "New task",
        status: "todo",
        createdAt: now,
        updatedAt: now
    };
}

function DashboardPage() {
    const [tasks, setTasks] = useState<Task[]>([]);

    // وقتی صفحه برای اولین بار باز شد، تسک‌ها را از localStorage بخوان
    useEffect(() => {
        setTasks(taskRepository.getAll());
    }, []);

    // وقتی روی دکمه کلیک شد، یک تسک جدید بساز و ذخیره کن
    const addTask = () => {
        const newTask = createTask();
        const updated = [...tasks, newTask];

        taskRepository.saveAll(updated); // ذخیره در localStorage
        setTasks(updated); // آپدیت UI
    };

    const deleteTask = (id: string) => {
        const updated = tasks.filter((t) => t.id !== id);

        taskRepository.saveAll(updated);
        setTasks(updated);
    };

    const updateTaskTitle = (id: string, title: string) => {
        const updated = tasks.map((t) =>
            t.id === id ? { ...t, title, updatedAt: new Date().toISOString() } : t
        );

        taskRepository.saveAll(updated);
        setTasks(updated);
    };

    const updateTaskStatus = (id: string, status: "todo" | "doing" | "done") => {
        const updated = tasks.map((t) =>
            t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t
        );

        taskRepository.saveAll(updated);
        setTasks(updated);
    };

    /* *************************************************** */

    return (
        <div>
            <h2>Dashboard</h2>

            <h3 style={{ marginTop: 16 }}>Tasks</h3>

            <button onClick={addTask} style={{ marginBottom: 12 }}>
                Add Task
            </button>

            {tasks.length === 0 ? (
                <p>No tasks yet.</p>
            ) : (
                <ul className="task-list">
                    {tasks.map((t) => (
                        <TaskItem
                            key={t.id}
                            task={t}
                            onTitleChange={updateTaskTitle}
                            onStatusChange={updateTaskStatus}
                            onDelete={deleteTask}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default DashboardPage;