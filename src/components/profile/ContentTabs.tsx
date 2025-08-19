'use client';

import React, { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, SlidersHorizontal, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import CollectionGrid from './CollectionGrid';
import AddItemDialog from './AddItemDialog';
import IdeaGenerator from './IdeaGenerator';
import type { Collections } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface ContentTabsProps {
  collections: Collections;
  onAddItem: (collection: keyof Collections, item: any) => void;
}

type CollectionKey = keyof Collections;

export default function ContentTabs({ collections, onAddItem }: ContentTabsProps) {
  const { isLoggedIn } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('books');
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [showFilters, setShowFilters] = useState(false);

  const publicCollections: CollectionKey[] = ['books', 'shows', 'actors', 'dialogues', 'ideas', 'notes', 'images'];
  const privateCollections: CollectionKey[] = ['hiddenBooks', 'hiddenShows', 'hiddenIdeas', 'hiddenImages'];

  const allHashtags = useMemo(() => {
    const hashtagSet = new Set<string>();
    Object.values(collections).flat().forEach(item => {
      if (item.hashtags) {
        item.hashtags.forEach(tag => hashtagSet.add(tag));
      }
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
  
  const clearFilters = (tab: string) => {
    setActiveFilters(prev => ({...prev, [tab]: []}));
  }

  const getFilteredData = (key: CollectionKey) => {
    const filters = activeFilters[key] || [];
    if (filters.length === 0) return collections[key];
    return collections[key].filter(item => 
        filters.every(filter => Array.isArray(item.hashtags) && item.hashtags.includes(filter))
    );
  };
  
  const renderTabContent = (key: CollectionKey) => (
    <TabsContent value={key} className="mt-6 focus-visible:ring-0">
      {key === 'ideas' && isLoggedIn && <IdeaGenerator />}
      <CollectionGrid items={getFilteredData(key)} collectionKey={key} />
    </TabsContent>
  );
  
  const currentFilters = activeFilters[activeTab] || [];

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <TabsList className="overflow-x-auto max-w-full">
          {publicCollections.map(key => <TabsTrigger key={key} value={key} className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</TabsTrigger>)}
          {isLoggedIn && privateCollections.map(key => <TabsTrigger key={key} value={key} className="capitalize text-accent-foreground/80">{key.replace('hidden', 'Private ')}</TabsTrigger>)}
        </TabsList>
        <div className="flex items-center gap-2">
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        Filter
                        {currentFilters.length > 0 && (
                            <Badge variant="secondary" className="ml-2 rounded-full h-5 w-5 p-0 flex items-center justify-center">{currentFilters.length}</Badge>
                        )}
                    </Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Filter by Hashtag</SheetTitle>
                        <SheetDescription>
                            Select hashtags to filter the items in the &quot;{activeTab}&quot; collection.
                        </SheetDescription>
                    </SheetHeader>
                    <div className="py-4">
                        <div className="flex flex-wrap gap-2">
                            {allHashtags.map(tag => (
                            <Badge
                                key={tag}
                                variant={currentFilters.includes(tag) ? 'default' : 'secondary'}
                                onClick={() => toggleFilter(activeTab, tag)}
                                className="cursor-pointer transition-colors"
                            >
                                {tag}
                            </Badge>
                            ))}
                        </div>
                        {currentFilters.length > 0 && (
                             <Button variant="ghost" size="sm" onClick={() => clearFilters(activeTab)} className="mt-4 text-destructive hover:text-destructive">
                                <X className="mr-2 h-4 w-4" />
                                Clear Filters
                            </Button>
                        )}
                    </div>
                </SheetContent>
            </Sheet>
            {isLoggedIn && (
            <AddItemDialog collections={collections} onAddItem={onAddItem}>
                <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                </Button>
            </AddItemDialog>
            )}
        </div>
      </div>

      {publicCollections.map(key => renderTabContent(key))}
      {isLoggedIn && privateCollections.map(key => renderTabContent(key))}
    </Tabs>
  );
}
