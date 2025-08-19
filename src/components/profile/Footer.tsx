'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { FooterData } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import EditFooterDialog from './EditFooterDialog';
import { Github, Linkedin, Twitter, Mail, Edit } from 'lucide-react';

interface FooterProps {
    footerData: FooterData;
    onFooterUpdate: (newFooter: FooterData) => void;
}

export default function Footer({ footerData, onFooterUpdate }: FooterProps) {
    const { isLoggedIn } = useAuth();
    
    return (
        <footer className="bg-background/50 mt-16 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h3 className="font-headline text-lg text-foreground">User Profile</h3>
                        <p className="text-sm text-muted-foreground mt-2">© {new Date().getFullYear()} All Rights Reserved</p>
                    </div>
                    <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="font-semibold text-foreground">Quick Links</h4>
                            <ul className="mt-4 space-y-2">
                                {footerData.otherLinks.map(link => (
                                     <li key={link.title}>
                                        <Link href={link.url} legacyBehavior>
                                            <a className="text-muted-foreground hover:text-primary transition-colors">{link.title}</a>
                                        </Link>
                                     </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                             <h4 className="font-semibold text-foreground">Connect</h4>
                             <div className="flex items-center gap-4 mt-4">
                                <a href={footerData.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
                                <a href={footerData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
                                <a href={footerData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
                                <a href={`mailto:${footerData.contactEmail}`} className="text-muted-foreground hover:text-primary transition-colors"><Mail size={20} /></a>
                             </div>
                        </div>
                    </div>
                </div>

                {isLoggedIn && (
                     <EditFooterDialog footerData={footerData} onFooterUpdate={onFooterUpdate}>
                        <Button variant="ghost" size="icon" className="absolute top-0 right-4">
                            <Edit className="h-4 w-4" />
                        </Button>
                     </EditFooterDialog>
                )}
            </div>
        </footer>
    )
}
