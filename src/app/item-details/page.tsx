'use client';

import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { initialCollections } from '@/lib/data';
import type { Collections } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, ArrowLeft } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

function ItemDetailsComponent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();
  
  // In a real app, you'd fetch this from a DB or global state management
  const [collections, setCollections] = React.useState<Collections>(initialCollections);
  const [item, setItem] = React.useState<any>(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedItem, setEditedItem] = React.useState<any>(null);

  React.useEffect(() => {
    const collectionName = searchParams.get('collection') as keyof Collections;
    const itemId = searchParams.get('id');
    
    if (collectionName && itemId) {
      // For this prototype, we simulate finding the item.
      const rawCollection = (initialCollections as any)[collectionName.replace('hidden', '').toLowerCase() + 's'] || (initialCollections as any)[collectionName];
      const hiddenCollection = (initialCollections as any)['hidden' + collectionName.charAt(0).toUpperCase() + collectionName.slice(1)];
      
      const allItems = [...(rawCollection || []), ...(hiddenCollection || [])];
      const foundItem = allItems?.find(i => i.id.toString() === itemId);

      setItem(foundItem);
      setEditedItem(foundItem ? { ...foundItem } : null);
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setEditedItem({ ...editedItem, [id]: value });
  };
  
  const handleHashtagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedItem({ ...editedItem, hashtags: e.target.value.split(',').map((h:string) => h.trim()) });
  };

  const handleSave = () => {
     if (!editedItem) return;
     // This is where you would typically save to a database.
     // For the prototype, we'll just update the local state and show a toast.
     setItem(editedItem);
     setIsEditing(false);
     toast({ title: 'Success', description: 'Item updated successfully. (Prototype: changes are not saved)'});
  };

  const handleDelete = () => {
    if (!item) return;
    // This is where you would typically delete from a database.
    // For this prototype, we just show a toast and redirect.
    toast({ title: 'Success', description: 'Item deleted successfully. (Prototype: changes are not saved)'});
    router.push('/');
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
              <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Return to Profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const collectionType = searchParams.get('collection');
  const isBook = collectionType?.toLowerCase().includes('book');

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
       <Button variant="outline" asChild className="absolute top-4 left-4">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Profile</Link>
        </Button>
      <Card className="w-full max-w-4xl mx-auto mt-16">
        <CardHeader className="relative">
          {isLoggedIn && (
            <div className="absolute top-4 right-4 flex items-center gap-2">
                <Button variant={isEditing ? 'default' : 'ghost'} size="sm" onClick={() => setIsEditing(!isEditing)}>
                    <Edit className="h-4 w-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit'}
                </Button>
                {!isEditing && (
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" /> Delete
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                )}
            </div>
          )}
          {isEditing ? (
             <div className="grid gap-2 pr-40">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={editedItem.title} onChange={handleInputChange} className="text-3xl font-headline h-auto py-2"/>
             </div>
          ) : (
             <CardTitle className="font-headline text-3xl pr-40">{item.title}</CardTitle>
          )}
          
          {item.author && (
            isEditing ? (
                <div className="grid gap-2 mt-2 pr-40">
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
                        <Textarea id="content" value={editedItem.content || ''} onChange={handleInputChange} rows={10} placeholder="Enter book content..."/>
                    </div>
                ): (
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                    {item.content || `This is a placeholder for the book's content. In a real application, the full text of the book would be displayed here for the user to read.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit...`}
                    </p>
                )}
              </div>
            )}
            {!isBook && item.content !== undefined && (
                 isEditing ? (
                    <div className="grid gap-2">
                       <Label htmlFor="content">Content</Label>
                       <Textarea id="content" value={editedItem.content} onChange={handleInputChange} rows={5}/>
                   </div>
               ): (
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{item.content}</p>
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
                    <Badge key={tag} variant="secondary">{tag.startsWith('#') ? tag : `${tag}`}</Badge>
                ))}
            </div>
             {isEditing && (
                <div className="w-full flex justify-end items-center mt-4">
                    <Button onClick={handleSave}>Save Changes</Button>
                </div>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}

export default function ItemDetailsPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
            <ItemDetailsComponent />
        </Suspense>
    );
}
