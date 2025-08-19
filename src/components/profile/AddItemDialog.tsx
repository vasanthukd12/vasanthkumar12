'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { Collections } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AddItemDialogProps {
  children: React.ReactNode;
  collections: Collections;
  onAddItem: (collection: keyof Collections, item: any) => void;
}

export default function AddItemDialog({ children, collections, onAddItem }: AddItemDialogProps) {
  const [open, setOpen] = useState(false);
  const [collectionType, setCollectionType] = useState<keyof Collections | ''>('');
  const [formData, setFormData] = useState<any>({});
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  
  const handleCheckboxChange = (checked: boolean) => {
    setFormData({ ...formData, isPrivate: checked });
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result as string;
            setFormData({...formData, content});
        };
        reader.readAsText(file);
    } else if (file) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please upload a valid .txt file.' });
    }
  }

  const handleSave = () => {
    if (!collectionType) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a collection type.' });
      return;
    }
    if (!formData.title) {
        toast({ variant: 'destructive', title: 'Error', description: 'Title is required.' });
        return;
    }

    const newItem = {
      id: Date.now(),
      ...formData,
      hashtags: formData.hashtags ? formData.hashtags.split(',').map((h: string) => `#${h.trim()}`) : [],
    };
    
    let targetCollection = collectionType;
    // Remap to hidden collections if isPrivate is checked
    if (formData.isPrivate) {
        if(collectionType === 'books') targetCollection = 'hiddenBooks';
        if(collectionType === 'shows') targetCollection = 'hiddenShows';
        if(collectionType === 'ideas') targetCollection = 'hiddenIdeas';
        if(collectionType === 'images') targetCollection = 'hiddenImages';
    }


    onAddItem(targetCollection, newItem);
    toast({ title: 'Success', description: 'Item added to the collection.' });
    setOpen(false);
    setFormData({});
    setCollectionType('');
  };

  const collectionKeys = Object.keys(collections)
    .filter(key => !key.startsWith('hidden'))
    .sort();

  const renderFormFields = () => {
    switch (collectionType) {
      case 'books':
        return (
          <>
            <Label htmlFor="author">Author</Label>
            <Input id="author" onChange={handleInputChange} />
            <Label htmlFor="content">Book Content or Note</Label>
            <Textarea id="content" placeholder="Paste your book content or notes here..." value={formData.content || ''} onChange={handleInputChange} rows={8}/>
            <Label htmlFor="fileUpload" className="text-center text-sm text-muted-foreground">Or upload a .txt file</Label>
            <Input id="fileUpload" type="file" accept=".txt" onChange={handleFileChange} />
            <Label htmlFor="imageUrl">Image URL (Optional)</Label>
            <Input id="imageUrl" placeholder="https://placehold.co/300x450.png" onChange={handleInputChange} />
          </>
        );
      case 'shows':
        return (
          <>
            <Label htmlFor="year">Year</Label>
            <Input id="year" type="number" onChange={handleInputChange} />
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input id="imageUrl" placeholder="https://placehold.co/400x600.png" onChange={handleInputChange} />
          </>
        );
      case 'actors':
        return (
          <>
            <Label htmlFor="knownFor">Known For</Label>
            <Input id="knownFor" onChange={handleInputChange} />
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input id="imageUrl" placeholder="https://placehold.co/400x400.png" onChange={handleInputChange} />
          </>
        );
      case 'dialogues':
        return (
          <>
            <Label htmlFor="from">From</Label>
            <Input id="from" placeholder="Movie or Show Title" onChange={handleInputChange} />
          </>
        );
      case 'ideas':
      case 'notes':
        return (
          <>
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" onChange={handleInputChange} />
          </>
        );
      case 'images':
        return (
          <>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input id="imageUrl" placeholder="https://placehold.co/600x400.png" onChange={handleInputChange} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
          <DialogDescription>Add a new item to one of your collections.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
          <Label htmlFor="collectionType">Collection</Label>
          <Select onValueChange={(value: keyof Collections) => setCollectionType(value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a collection" />
            </SelectTrigger>
            <SelectContent>
              {collectionKeys.map(key => (
                <SelectItem key={key} value={key} className="capitalize">{key}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {collectionType && (
            <>
              <Label htmlFor="title">Title</Label>
              <Input id="title" onChange={handleInputChange} />
              {renderFormFields()}
              <Label htmlFor="hashtags">Hashtags (comma-separated)</Label>
              <Input id="hashtags" placeholder="thriller, mystery" onChange={handleInputChange} />
              {(collectionType === 'books' || collectionType === 'shows' || collectionType === 'ideas' || collectionType === 'images') && (
                <div className="flex items-center space-x-2">
                    <Checkbox id="isPrivate" onCheckedChange={handleCheckboxChange} />
                    <Label htmlFor="isPrivate">Make this item private</Label>
                </div>
              )}
            </>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
