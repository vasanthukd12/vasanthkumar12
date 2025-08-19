
'use client';

import React, { useState, useEffect } from 'react';
import ContentTabs from '@/components/profile/ContentTabs';
import { initialProfileData, initialCollections } from '@/lib/data';
import type { ProfileData, Collections } from '@/lib/types';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import Nav from '@/components/profile/Nav';

export default function Home() {
  const [profile, setProfile] = useState<ProfileData>(initialProfileData);
  const [collections, setCollections] = useState<Collections>(initialCollections);
  const [isClient, setIsClient] = useState(false);
  const [activeCollection, setActiveCollection] = useState<keyof Collections>('books');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleProfileUpdate = (newProfileData: ProfileData) => {
    setProfile(newProfileData);
  };

  const handleAddItem = (collection: keyof Collections, item: any) => {
    setCollections((prevCollections) => {
      const targetCollection = prevCollections[collection] || [];
      return {
        ...prevCollections,
        [collection]: [...targetCollection, item],
      };
    });
  };
  
  if (!isClient) {
    return null; // or a loading spinner
  }

  const backgroundStyle: React.CSSProperties =
    profile.background.type === 'color'
      ? { backgroundColor: profile.background.value }
      : { backgroundImage: `url(${profile.background.value})`, backgroundSize: 'cover', backgroundPosition: 'center' };

  return (
    <SidebarProvider>
       <div style={backgroundStyle} className="min-h-screen transition-all duration-500">
        <div className="min-h-screen bg-background/80 backdrop-blur-sm">
            <Sidebar collapsible="offcanvas">
                <Nav 
                    profile={profile} 
                    onProfileUpdate={handleProfileUpdate}
                    collections={collections}
                    activeCollection={activeCollection}
                    onSetActiveCollection={setActiveCollection}
                    onAddItem={handleAddItem}
                />
            </Sidebar>
            <div className="relative flex min-h-svh flex-1 flex-col bg-transparent">
                <main className="container mx-auto px-4 py-8">
                    <ContentTabs 
                        collections={collections} 
                        onAddItem={handleAddItem} 
                        activeCollection={activeCollection}
                        onSetActiveCollection={setActiveCollection}
                    />
                </main>
            </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
