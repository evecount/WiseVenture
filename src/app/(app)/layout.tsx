import type { ReactNode } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { redirect } from 'next/navigation';
import { ProjectProvider } from '@/context/project-context';

export default function AppLayout({ children }: { children: ReactNode }) {
  // This layout is for the main application, which requires authentication.
  // For this prototype, we'll just check for a simulated session.
  // In a real app, you would have proper authentication logic here.
  const isUserAuthenticated = true; // Simulate authenticated user

  if (!isUserAuthenticated) {
    redirect('/'); // Redirect to landing page if not authenticated
  }

  return (
    <ProjectProvider>
      <SidebarProvider>
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <SidebarInset>
            <Header />
          </SidebarInset>
          <SidebarInset>
            <main className="p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ProjectProvider>
  );
}
