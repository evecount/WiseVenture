import { TaskManager } from "@/components/tasks/task-manager";

export default function TasksPage() {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Team Task Manager</h1>
                <p className="text-muted-foreground">
                    Organize your projects by generating tasks from a high-level description using AI.
                </p>
            </header>
            <TaskManager />
        </div>
    )
}
