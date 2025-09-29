import { SettingsForm } from "@/components/settings/settings-form";

export default function SettingsPage() {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your profile and investment mandate.
                </p>
            </header>
            <SettingsForm />
        </div>
    );
}
