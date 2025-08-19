'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Edit, LogIn, LogOut } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import EditProfileDialog from './EditProfileDialog';

interface HeaderProps {
  profile: ProfileData;
  onProfileUpdate: (newProfile: ProfileData) => void;
}

export default function Header({ profile, onProfileUpdate }: HeaderProps) {
  const { isLoggedIn, logout } = useAuth();

  return (
    <header className="container mx-auto p-4 md:p-8 text-center border-b border-border/50 relative">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        {isLoggedIn ? (
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        ) : (
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">
              <LogIn className="mr-2 h-4 w-4" /> Admin Login
            </Link>
          </Button>
        )}
      </div>
      
      <div className="relative inline-block group">
        <h1 className="text-4xl md:text-6xl font-headline text-foreground">{profile.title}</h1>
        {isLoggedIn && (
           <EditProfileDialog profile={profile} onProfileUpdate={onProfileUpdate}>
             <Button variant="ghost" size="icon" className="absolute -top-2 -right-10 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
               <Edit className="h-5 w-5" />
             </Button>
           </EditProfileDialog>
        )}
      </div>

      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground font-body">{profile.description}</p>
    </header>
  );
}
