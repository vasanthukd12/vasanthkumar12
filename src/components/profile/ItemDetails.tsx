'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { initialCollections } from '@/lib/data';
import type { Collections } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';

export default function ItemDetails() {
  const searchParams = useSearchParams();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();
  
  const [collections, setCollections] = useState<Collections>(initialCollections);
  const [item, setItem] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState<any>(null);

  useEffect(() => {
    const collectionName = searchParams.get('collection') as keyof Collections;
    const itemId = searchParams.get('id');
    
    if (collectionName && itemId) {
      const collection = collections[collectionName];
      const foundItem = collection?.find(i => i.id === parseInt(itemId));
      setItem(foundItem);
      setEditedItem(foundItem);
    }
  }, [searchParams, collections]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setEditedItem({ ...editedItem, [id]: value });
  };
  
  const handleHashtagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedItem({ ...editedItem, hashtags: e.target.value.split(',').map((h:string) => h.trim()) });
  };

  const handleSave = () => {
     const collectionName = searchParams.get('collection') as keyof Collections;
     if (!collectionName || !editedItem) return;

     const updatedCollections = {
         ...collections,
         [collectionName]: collections[collectionName].map(i => i.id === editedItem.id ? editedItem : i)
     };

     // Note: In a real app, this would be a database call.
     // For this prototype, we are just updating the local state.
     // To make this feel more persistent across navigation, one could use localStorage or context.
     // But for now, this demonstrates the functionality.
     setCollections(updatedCollections);
     setItem(editedItem);
     setIsEditing(false);
     toast({ title: 'Success', description: 'Item updated successfully.'});
  };

  if (!item) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Item Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">The item you are looking for could not be found.</p>
            <Button asChild>
              <Link href="/">Return to Profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const collectionType = searchParams.get('collection');
  const isBook = collectionType === 'books' || collectionType === 'hiddenBooks';

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="relative">
          {isLoggedIn && (
            <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={() => setIsEditing(!isEditing)}>
              <Edit className="h-5 w-5" />
            </Button>
          )}
          {isEditing ? (
             <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={editedItem.title} onChange={handleInputChange} />
             </div>
          ) : (
             <CardTitle className="font-headline text-3xl">{item.title}</CardTitle>
          )}
          
          {item.author && (
            isEditing ? (
                <div className="grid gap-2 mt-2">
                    <Label htmlFor="author">Author</Label>
                    <Input id="author" value={editedItem.author} onChange={handleInputChange} />
                </div>
            ) : (
                <CardDescription>by {item.author}</CardDescription>
            )
          )}
          {item.year && <CardDescription>({item.year})</CardDescription>}
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            {item.imageUrl && (
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={400}
                height={600}
                className="rounded-lg shadow-lg object-cover w-full"
                data-ai-hint={item['data-ai-hint']}
              />
            )}
          </div>
          <div className="md:col-span-2">
            {isBook && (
              <div className="mb-6">
                <h3 className="font-headline text-xl mb-2">Read Online</h3>
                {isEditing ? (
                     <div className="grid gap-2">
                        <Label htmlFor="content">Book Content (placeholder)</Label>
                        <Textarea id="content" value={editedItem.content || 'Lorem ipsum...'} onChange={handleInputChange} rows={10} />
                    </div>
                ): (
                    <p className="text-muted-foreground whitespace-pre-wrap">
                    {item.content || `This is a placeholder for the book's content. In a real application, the full text of the book would be displayed here for the user to read. For now, enjoy this snippet of classic placeholder text:\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`}
                    </p>
                )}
              </div>
            )}
            {!isBook && item.content && (
                 isEditing ? (
                    <div className="grid gap-2">
                       <Label htmlFor="content">Content</Label>
                       <Textarea id="content" value={editedItem.content} onChange={handleInputChange} rows={5}/>
                   </div>
               ): (
                <p className="text-muted-foreground">{item.content}</p>
               )
            )}
            
            {isEditing && (
                <div className="grid gap-2 mt-4">
                    <Label htmlFor="hashtags">Hashtags (comma-separated)</Label>
                    <Input id="hashtags" value={Array.isArray(editedItem.hashtags) ? editedItem.hashtags.join(', ') : ''} onChange={handleHashtagsChange} />
                </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap gap-2">
                {(Array.isArray(item.hashtags) ? item.hashtags : []).map((tag: string) => (
                    <Badge key={tag} variant="secondary">{tag.startsWith('#') ? tag : `#${tag}`}</Badge>
                ))}
            </div>
            <div className="w-full flex justify-between items-center">
                <Button variant="outline" asChild>
                    <Link href="/">Back to Profile</Link>
                </Button>
                {isEditing && (
                    <Button onClick={handleSave}>Save Changes</Button>
                )}
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
