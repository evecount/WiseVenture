'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AreaChart,
  Briefcase,
  Calendar,
  FileText,
  LayoutDashboard,
  ListTodo,
  Rocket,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/investments', label: 'Investments', icon: Briefcase },
  { href: '/opportunity', label: 'Opportunity', icon: Rocket },
  { href: '/tasks', label: 'Tasks', icon: ListTodo },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/meetings', label: 'Meetings', icon: Calendar },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="group-data-[collapsible=icon]:justify-center">
        <Link href="/dashboard" className="flex items-center gap-2 font-headline text-lg font-semibold">
          <AreaChart className="h-6 w-6 text-primary" />
          <span className="group-data-[collapsible=icon]:hidden">Investor's Dash</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
