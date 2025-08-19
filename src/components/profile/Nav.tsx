'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Edit, LogIn, LogOut, PlusCircle, Settings } from 'lucide-react';
import type { ProfileData, Collections } from '@/lib/types';
import EditProfileDialog from './EditProfileDialog';
import AddItemDialog from './AddItemDialog';
import {
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarSeparator,
    useSidebar,
    SidebarGroup,
    SidebarGroupLabel
} from '@/components/ui/sidebar';

interface NavProps {
  profile: ProfileData;
  onProfileUpdate: (newProfile: ProfileData) => void;
  collections: Collections;
  activeCollection: keyof Collections;
  onSetActiveCollection: (collection: keyof Collections) => void;
  onAddItem: (collection: keyof Collections, item: any) => void;
}

type CollectionKey = keyof Collections;

export default function Nav({ 
    profile, 
    onProfileUpdate, 
    collections, 
    activeCollection,
    onSetActiveCollection,
    onAddItem 
}: NavProps) {
  const { isLoggedIn, logout } = useAuth();
  const { state } = useSidebar();
  
  const publicCollections: CollectionKey[] = ['books', 'shows', 'actors', 'dialogues', 'ideas', 'notes', 'images'];
  const privateCollections: CollectionKey[] = ['hiddenBooks', 'hiddenShows', 'hiddenIdeas', 'hiddenImages'];

  return (
    <>
        <SidebarHeader>
             <div className="relative group/header mt-4">
                <h1 className="text-2xl md:text-3xl font-headline text-foreground text-center">{profile.title}</h1>
                <p className="mt-2 text-center text-sm text-muted-foreground font-body">{profile.description}</p>
                {isLoggedIn && (
                   <EditProfileDialog profile={profile} onProfileUpdate={onProfileUpdate}>
                     <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 text-muted-foreground hover:text-foreground opacity-0 group-hover/header:opacity-100 transition-opacity">
                       <Settings className="h-4 w-4" />
                     </Button>
                   </EditProfileDialog>
                )}
              </div>
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                <SidebarGroup>
                    <SidebarGroupLabel>Collections</SidebarGroupLabel>
                    {publicCollections.map(key => (
                         <SidebarMenuItem key={key}>
                            <SidebarMenuButton 
                                isActive={activeCollection === key}
                                onClick={() => onSetActiveCollection(key)}
                                className="capitalize"
                                tooltip={state === 'collapsed' ? key.replace(/([A-Z])/g, ' $1') : undefined}
                            >
                                <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarGroup>
                 {isLoggedIn && (
                    <>
                        <SidebarSeparator />
                        <SidebarGroup>
                            <SidebarGroupLabel>Private</SidebarGroupLabel>
                            {privateCollections.map(key => (
                                 <SidebarMenuItem key={key}>
                                    <SidebarMenuButton 
                                        isActive={activeCollection === key}
                                        onClick={() => onSetActiveCollection(key)}
                                        className="capitalize text-accent-foreground/80"
                                        tooltip={state === 'collapsed' ? key.replace('hidden', 'Private ') : undefined}
                                    >
                                        <span>{key.replace('hidden', 'Private ')}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarGroup>
                    </>
                 )}
            </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
            <div className="flex flex-col gap-2">
                 {isLoggedIn && (
                    <AddItemDialog collections={collections} onAddItem={onAddItem}>
                        <Button size="sm" variant="outline" className="w-full">
                           <PlusCircle className="mr-2 h-4 w-4" /> 
                           <span className={state === 'collapsed' ? 'hidden' : ''}>Add Item</span>
                        </Button>
                    </AddItemDialog>
                )}
                {isLoggedIn ? (
                  <Button variant="ghost" size="sm" onClick={logout} className="w-full justify-start">
                    <LogOut className="mr-2 h-4 w-4" /> 
                    <span className={state === 'collapsed' ? 'hidden' : ''}>Logout</span>
                  </Button>
                ) : (
                  <Button asChild variant="ghost" size="sm" className="w-full justify-start">
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" /> 
                      <span className={state === 'collapsed' ? 'hidden' : ''}>Admin Login</span>
                    </Link>
                  </Button>
                )}
            </div>
        </SidebarFooter>
    </>
  );
}
