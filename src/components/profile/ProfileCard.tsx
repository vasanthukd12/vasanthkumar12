// This is a new file
'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Collections } from '@/lib/types';

interface ProfileCardProps {
    collections: Collections;
}

export default function ProfileCard({ collections }: ProfileCardProps) {
    const friendsCount = 22; // Placeholder
    const photosCount = Object.values(collections).flat().filter(item => 'imageUrl' in item).length;
    const commentsCount = 89; // Placeholder

    return (
        <Card className="overflow-hidden text-center bg-card text-card-foreground shadow-lg">
            <div className="relative h-24 bg-gradient-to-r from-cyan-400 to-blue-500">
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                    <div className="relative w-24 h-24 rounded-full border-4 border-card bg-card p-1">
                        <Image 
                            src="https://placehold.co/100x100.png"
                            alt="Profile"
                            width={100}
                            height={100}
                            className="rounded-full"
                            data-ai-hint="profile avatar"
                        />
                         <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-card" />
                    </div>
                </div>
            </div>
            
            <CardContent className="pt-16 pb-6">
                <h3 className="text-xl font-bold text-card-foreground">Jessica Jones</h3>
                <p className="text-sm text-muted-foreground">@lucky.jesse</p>

                <div className="mt-6 flex justify-center gap-4">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full flex-1">Connect</Button>
                    <Button variant="secondary" className="rounded-full flex-1">Message</Button>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <p className="font-bold text-lg text-card-foreground">{friendsCount}</p>
                        <p className="text-muted-foreground">Friends</p>
                    </div>
                     <div>
                        <p className="font-bold text-lg text-card-foreground">{photosCount}</p>
                        <p className="text-muted-foreground">Photos</p>
                    </div>
                     <div>
                        <p className="font-bold text-lg text-card-foreground">{commentsCount}</p>
                        <p className="text-muted-foreground">Comments</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
