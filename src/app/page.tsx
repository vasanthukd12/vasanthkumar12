'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/profile/Header';
import ContentTabs from '@/components/profile/ContentTabs';
import { initialProfileData, initialCollections } from '@/lib/data';
import type { ProfileData, Collections } from '@/lib/types';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  const { isLoggedIn } = useAuth();
  const [profile, setProfile] = useState<ProfileData>(initialProfileData);
  const [collections, setCollections] = useState<Collections>(initialCollections);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleProfileUpdate = (newProfileData: ProfileData) => {
    setProfile(newProfileData);
  };

  const handleAddItem = (collection: keyof Collections, item: any) => {
    setCollections((prevCollections) => ({
      ...prevCollections,
      [collection]: [...prevCollections[collection], item],
    }));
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
          <Header profile={profile} onProfileUpdate={handleProfileUpdate} />
          <main className="container mx-auto px-4 py-8">
            <ContentTabs collections={collections} onAddItem={handleAddItem} />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
