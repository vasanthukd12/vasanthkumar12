'use client';

import React, { useState, useEffect } from 'react';
import ContentTabs from '@/components/profile/ContentTabs';
import { initialProfileData, initialCollections } from '@/lib/data';
import type { ProfileData, Collections } from '@/lib/types';
import TopNav from '@/components/profile/TopNav';
import ProfileHeader from '@/components/profile/ProfileHeader';
import ProfileCard from '@/components/profile/ProfileCard';
import { Card } from '@/components/ui/card';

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

  return (
    <div className="min-h-screen bg-page-gradient text-foreground">
      <TopNav profile={profile} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ProfileHeader profile={profile} onProfileUpdate={handleProfileUpdate} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start -mt-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-card text-card-foreground p-4 sm:p-6">
                <ContentTabs 
                    collections={collections} 
                    onAddItem={handleAddItem} 
                    activeCollection={activeCollection}
                    onSetActiveCollection={setActiveCollection}
                />
            </Card>
          </div>
          
          {/* Side Card */}
          <div className="lg:col-span-1 sticky top-24">
             <ProfileCard collections={collections} />
          </div>
        </div>
      </main>
      <footer className="py-8">
        {/* Footer content can go here */}
      </footer>
    </div>
  );
}
