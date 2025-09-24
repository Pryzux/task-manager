import { useState, useEffect } from "react";
import Task from "./Task";
import type { TaskData } from "./tasks";

export type TaskListProps = { tasks: TaskData[] }

export function TaskList({ tasks }: TaskListProps) {

    const [taskList, setTaskList] = useState<TaskData[]>([])

    useEffect(() => { setTaskList(tasks) }, [tasks])

    const toggleTask = (id: number) => {
        setTaskList(prev => prev.map(task => task.id === id ? { ...task, is_checked: !task.is_checked } : task))
    }

    const sortedTasks = [...taskList].sort((a, b) => (b.is_checked ? 1 : 0) - (a.is_checked ? 1 : 0))

    return (
        <div>
            {sortedTasks.map((task) => (<Task key={task.id} {...task} onToggle={() => toggleTask(task.id)} />))}
        </div>
    )
}


