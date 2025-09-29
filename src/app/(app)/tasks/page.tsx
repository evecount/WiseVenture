import { TaskManager } from '@/components/tasks/task-manager';

export default function TasksPage() {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Task Management</h1>
                <p className="text-muted-foreground">
                    Generate and manage tasks for your venture opportunities.
                </p>
            </header>
            <TaskManager />
        </div>
    );
}
