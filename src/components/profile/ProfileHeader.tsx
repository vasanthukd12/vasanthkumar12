// This is a new file

'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import type { ProfileData } from '@/lib/types';
import EditProfileDialog from './EditProfileDialog';

interface ProfileHeaderProps {
    profile: ProfileData;
    onProfileUpdate: (newProfile: ProfileData) => void;
}

export default function ProfileHeader({ profile, onProfileUpdate }: ProfileHeaderProps) {
    const { isLoggedIn } = useAuth();
    
    return (
        <section 
            className="relative h-[450px] w-full rounded-2xl overflow-hidden mb-24 flex items-center"
        >
            <div 
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: "url('https://placehold.co/1200x450.png')",
                 // In a real app, this would come from profile data
                }}
                data-ai-hint="female model hair"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-left">
                <div className="max-w-xl">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline text-foreground mb-4">
                        Hello {profile.title.split(' ')[0]}
                    </h1>
                    <p className="text-lg text-foreground/80 mb-8">
                        {profile.description}
                    </p>
                    {isLoggedIn && (
                        <EditProfileDialog profile={profile} onProfileUpdate={onProfileUpdate}>
                             <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-3 text-base font-semibold">
                                Edit Profile
                             </Button>
                        </EditProfileDialog>
                    )}
                </div>
            </div>
        </section>
    );
}
