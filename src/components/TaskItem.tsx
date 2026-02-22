import type { Task } from "../types/task";

type Props = {
    task: Task;
    onTitleChange: (id: string, title: string) => void;
    onStatusChange: (id: string, status: Task["status"]) => void;
    onDelete: (id: string) => void;
};

function TaskItem({
    task,
    onTitleChange,
    onStatusChange,
    onDelete
}: Props) {
    return (
        <li className="task-item">
            <input
                value={task.title}
                onChange={(e) => onTitleChange(task.id, e.target.value)}
            />

            <select
                value={task.status}
                onChange={(e) =>
                    onStatusChange(task.id, e.target.value as Task["status"])
                }
            >
                <option value="todo">Todo</option>
                <option value="doing">Doing</option>
                <option value="done">Done</option>
            </select>

            <button onClick={() => onDelete(task.id)}>Delete</button>
        </li>
    );
}

export default TaskItem;