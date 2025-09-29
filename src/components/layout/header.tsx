'use client';

import { Bell, Search, ChevronsUpDown, Check, Rocket, FileCode } from 'lucide-react';
import Image from 'next/image';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import placeholderData from '@/lib/placeholder-images.json';
import { useProject } from '@/context/project-context';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../ui/command';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';
import { useState } from 'react';
import Link from 'next/link';

const userAvatar = placeholderData.placeholderImages.find(p => p.id === 'user-avatar');

export function Header() {
  const { opportunities, submissions, selectedProject, setSelectedProjectId } = useProject();
  const [open, setOpen] = useState(false);

  const allProjects = [
    { label: 'Opportunities', items: opportunities },
    { label: 'Submissions', items: submissions },
  ];

  const handleSelect = (id: string) => {
    setSelectedProjectId(id);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[250px] justify-between text-muted-foreground"
          >
            {selectedProject
              ? selectedProject.name
              : "Select a project..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[250px] p-0">
          <Command>
            <CommandInput placeholder="Search projects..." />
            <CommandList>
                <ScrollArea className="h-72">
                    <CommandEmpty>No project found.</CommandEmpty>
                     <CommandItem onSelect={() => handleSelect('all')}>
                        <Check className={cn("mr-2 h-4 w-4", selectedProject?.id === 'all' || !selectedProject ? "opacity-100" : "opacity-0")} />
                        View All Projects
                    </CommandItem>

                    {allProjects.map(group => (
                        <CommandGroup key={group.label} heading={group.label}>
                            {group.items.map(item => (
                                <CommandItem
                                key={item.id}
                                value={item.name}
                                onSelect={() => handleSelect(item.id)}
                                >
                                <Check className={cn("mr-2 h-4 w-4", selectedProject?.id === item.id ? "opacity-100" : "opacity-0")} />
                                 {group.label === 'Opportunities' ? <Rocket className="mr-2 h-4 w-4" /> : <FileCode className="mr-2 h-4 w-4" />}
                                {item.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
                </ScrollArea>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>


      <div className="relative flex-1 ml-auto">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                {userAvatar && (
                    <Image 
                        src={userAvatar.imageUrl} 
                        alt={userAvatar.description} 
                        width={36} 
                        height={36} 
                        data-ai-hint={userAvatar.imageHint}
                    />
                )}
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link href="/settings">Profile</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link href="/settings">Settings</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
