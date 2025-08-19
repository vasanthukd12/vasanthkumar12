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
import type { FooterData } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface EditFooterDialogProps {
  children: React.ReactNode;
  footerData: FooterData;
  onFooterUpdate: (newFooter: FooterData) => void;
}

export default function EditFooterDialog({ children, footerData, onFooterUpdate }: EditFooterDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(footerData);
  const { toast } = useToast();

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
        ...prev,
        socialLinks: {
            ...prev.socialLinks,
            [id]: value
        }
    }));
  };
  
  const handleLinkChange = (index: number, field: 'title' | 'url', value: string) => {
    const newLinks = [...formData.otherLinks];
    newLinks[index] = {...newLinks[index], [field]: value};
    setFormData(prev => ({...prev, otherLinks: newLinks}));
  };
  
  const addLink = () => {
    setFormData(prev => ({...prev, otherLinks: [...prev.otherLinks, {title: '', url: ''}]}));
  };
  
  const removeLink = (index: number) => {
    const newLinks = formData.otherLinks.filter((_, i) => i !== index);
    setFormData(prev => ({...prev, otherLinks: newLinks}));
  };


  const handleSave = () => {
    onFooterUpdate(formData);
    toast({ title: 'Success', description: 'Footer updated successfully.'});
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Footer</DialogTitle>
          <DialogDescription>Update your contact information and links.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4 max-h-[60vh] overflow-y-auto pr-4">
            <div className="grid gap-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input id="contactEmail" value={formData.contactEmail} onChange={(e) => setFormData({...formData, contactEmail: e.target.value})} />
            </div>
            
            <h4 className="font-semibold text-foreground border-b pb-2">Social Links</h4>
            <div className="grid gap-2">
                <Label htmlFor="twitter">Twitter URL</Label>
                <Input id="twitter" value={formData.socialLinks.twitter} onChange={handleSocialChange} />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="github">GitHub URL</Label>
                <Input id="github" value={formData.socialLinks.github} onChange={handleSocialChange} />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="linkedin">LinkedIn URL</Label>
                <Input id="linkedin" value={formData.socialLinks.linkedin} onChange={handleSocialChange} />
            </div>
            
             <h4 className="font-semibold text-foreground border-b pb-2">Other Links</h4>
             {formData.otherLinks.map((link, index) => (
                <div key={index} className="grid grid-cols-12 items-center gap-2 border p-3 rounded-md">
                    <div className="col-span-5">
                         <Label htmlFor={`link-title-${index}`}>Title</Label>
                         <Input id={`link-title-${index}`} value={link.title} onChange={(e) => handleLinkChange(index, 'title', e.target.value)} />
                    </div>
                    <div className="col-span-6">
                        <Label htmlFor={`link-url-${index}`}>URL</Label>
                        <Input id={`link-url-${index}`} value={link.url} onChange={(e) => handleLinkChange(index, 'url', e.target.value)} />
                    </div>
                    <div className="col-span-1 self-end">
                         <Button variant="destructive" size="sm" onClick={() => removeLink(index)}>X</Button>
                    </div>
                </div>
             ))}
             <Button variant="outline" onClick={addLink}>Add Link</Button>

        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
