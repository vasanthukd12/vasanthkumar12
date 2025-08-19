// This is a new file

'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, LogIn, LogOut } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TopNavProps {
  profile: ProfileData;
}

export default function TopNav({ profile }: TopNavProps) {
    const { isLoggedIn, logout } = useAuth();
  
    const getInitials = (name: string) => {
        const names = name.split(' ');
        if (names.length > 1) {
            return names[0][0] + names[names.length - 1][0];
        }
        return name.substring(0, 2);
    }

    return (
        <header className="sticky top-0 z-40 bg-transparent">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="text-lg font-bold tracking-wider uppercase">
                    User Profile
                </div>
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input 
                            placeholder="Search"
                            className="w-full rounded-full bg-background/50 border-border pl-10 pr-4 py-2 text-foreground placeholder:text-muted-foreground focus:bg-background/70 focus:ring-primary"
                        />
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                           <Avatar>
                                <AvatarImage src="https://placehold.co/100x100.png" alt={profile.title} data-ai-hint="profile avatar" />
                                <AvatarFallback>{getInitials(profile.title)}</AvatarFallback>
                           </Avatar>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56" align="end" forceMount>
                          <DropdownMenuLabel className="font-normal">
                              <div className="flex flex-col space-y-1">
                                  <p className="text-sm font-medium leading-none">{profile.title}</p>
                                  <p className="text-xs leading-none text-muted-foreground">jesse@example.com</p>
                              </div>
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {isLoggedIn ? (
                                <DropdownMenuItem onClick={logout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem asChild>
                                <Link href="/login">
                                    <LogIn className="mr-2 h-4 w-4" />
                                    <span>Admin Login</span>
                                </Link>
                            </DropdownMenuItem>
                          )}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <div className="hidden md:flex items-center gap-2">
                        <span className="font-semibold">{profile.title}</span>
                    </div>

                </div>
            </div>
        </header>
    );
}
