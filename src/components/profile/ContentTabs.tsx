'use client';

import React, { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import CollectionGrid from './CollectionGrid';
import AddItemDialog from './AddItemDialog';
import IdeaGenerator from './IdeaGenerator';
import type { Collections } from '@/lib/types';

interface ContentTabsProps {
  collections: Collections;
  onAddItem: (collection: keyof Collections, item: any) => void;
}

type CollectionKey = keyof Collections;

export default function ContentTabs({ collections, onAddItem }: ContentTabsProps) {
  const { isLoggedIn } = useAuth();
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});

  const publicCollections: CollectionKey[] = ['books', 'shows', 'actors', 'dialogues', 'ideas', 'notes', 'images'];
  const privateCollections: CollectionKey[] = ['hiddenBooks', 'hiddenShows', 'hiddenIdeas', 'hiddenImages'];

  const allHashtags = useMemo(() => {
    const hashtagSet = new Set<string>();
    Object.values(collections).flat().forEach(item => {
      item.hashtags.forEach(tag => hashtagSet.add(tag));
    });
    return Array.from(hashtagSet).sort();
  }, [collections]);

  const toggleFilter = (tab: string, hashtag: string) => {
    setActiveFilters(prev => {
      const currentFilters = prev[tab] || [];
      const newFilters = currentFilters.includes(hashtag)
        ? currentFilters.filter(f => f !== hashtag)
        : [...currentFilters, hashtag];
      return { ...prev, [tab]: newFilters };
    });
  };

  const getFilteredData = (key: CollectionKey) => {
    const filters = activeFilters[key] || [];
    if (filters.length === 0) return collections[key];
    return collections[key].filter(item => filters.every(filter => item.hashtags.includes(filter)));
  };
  
  const renderTabContent = (key: CollectionKey) => (
    <TabsContent value={key} className="mt-6">
       <div className="flex flex-wrap gap-2 mb-6">
        {allHashtags.map(tag => (
          <Badge
            key={tag}
            variant={activeFilters[key]?.includes(tag) ? 'default' : 'secondary'}
            onClick={() => toggleFilter(key, tag)}
            className="cursor-pointer transition-colors"
          >
            {tag}
          </Badge>
        ))}
      </div>
      {key === 'ideas' && isLoggedIn && <IdeaGenerator />}
      <CollectionGrid items={getFilteredData(key)} collectionKey={key} />
    </TabsContent>
  );

  return (
    <Tabs defaultValue="books">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <TabsList>
          {publicCollections.map(key => <TabsTrigger key={key} value={key} className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</TabsTrigger>)}
          {isLoggedIn && privateCollections.map(key => <TabsTrigger key={key} value={key} className="capitalize text-accent">{key.replace('hidden', 'Hidden ')}</TabsTrigger>)}
        </TabsList>
        {isLoggedIn && (
           <AddItemDialog collections={collections} onAddItem={onAddItem}>
             <Button>
               <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
             </Button>
           </AddItemDialog>
        )}
      </div>

      {publicCollections.map(key => renderTabContent(key))}
      {isLoggedIn && privateCollections.map(key => renderTabContent(key))}
    </Tabs>
  );
}
