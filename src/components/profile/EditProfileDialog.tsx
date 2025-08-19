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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { ProfileData } from '@/lib/types';

interface EditProfileDialogProps {
  children: React.ReactNode;
  profile: ProfileData;
  onProfileUpdate: (newProfile: ProfileData) => void;
}

export default function EditProfileDialog({ children, profile, onProfileUpdate }: EditProfileDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(profile.title);
  const [description, setDescription] = useState(profile.description);
  const [backgroundType, setBackgroundType] = useState<'color' | 'image'>(profile.background.type);
  const [backgroundValue, setBackgroundValue] = useState(profile.background.value);

  const handleSave = () => {
    onProfileUpdate({
      title,
      description,
      background: {
        type: backgroundType,
        value: backgroundValue,
      },
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Background</Label>
            <RadioGroup
              defaultValue={backgroundType}
              onValueChange={(value: 'color' | 'image') => setBackgroundType(value)}
              className="col-span-3 flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="color" id="r-color" />
                <Label htmlFor="r-color">Color</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="image" id="r-image" />
                <Label htmlFor="r-image">Image</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="background-value" className="text-right">
              Value
            </Label>
            {backgroundType === 'color' ? (
              <Input
                id="background-value"
                type="color"
                value={backgroundValue}
                onChange={(e) => setBackgroundValue(e.target.value)}
                className="col-span-3"
              />
            ) : (
              <Input
                id="background-value"
                placeholder="https://example.com/image.png"
                value={backgroundValue}
                onChange={(e) => setBackgroundValue(e.target.value)}
                className="col-span-3"
              />
            )}
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
