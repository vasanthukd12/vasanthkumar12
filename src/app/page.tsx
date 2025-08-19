'use client';

import React, { useState, useEffect } from 'react';
import ContentTabs from '@/components/profile/ContentTabs';
import { initialProfileData, initialCollections, initialFooterData } from '@/lib/data';
import type { ProfileData, Collections, FooterData } from '@/lib/types';
import TopNav from '@/components/profile/TopNav';
import ProfileHeader from '@/components/profile/ProfileHeader';
import Footer from '@/components/profile/Footer';
import { Card } from '@/components/ui/card';

export default function Home() {
  const [profile, setProfile] = useState<ProfileData>(initialProfileData);
  const [collections, setCollections] = useState<Collections>(initialCollections);
  const [footerData, setFooterData] = useState<FooterData>(initialFooterData);
  const [isClient, setIsClient] = useState(false);
  const [activeCollection, setActiveCollection] = useState<keyof Collections>('books');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleProfileUpdate = (newProfileData: ProfileData) => {
    setProfile(newProfileData);
  };
  
  const handleFooterUpdate = (newFooterData: FooterData) => {
    setFooterData(newFooterData);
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
    <div className="min-h-screen bg-page-gradient text-foreground flex flex-col">
      <TopNav profile={profile} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 flex-grow">
        <ProfileHeader profile={profile} onProfileUpdate={handleProfileUpdate} />
        
        <div className="lg:col-span-2 space-y-8 -mt-16">
          <Card className="bg-card text-card-foreground p-4 sm:p-6">
              <ContentTabs 
                  collections={collections} 
                  onAddItem={handleAddItem} 
                  activeCollection={activeCollection}
                  onSetActiveCollection={setActiveCollection}
              />
          </Card>
        </div>
      </main>
      <Footer footerData={footerData} onFooterUpdate={handleFooterUpdate} />
    </div>
  );
}
