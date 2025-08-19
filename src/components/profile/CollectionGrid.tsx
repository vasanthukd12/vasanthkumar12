'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CollectionGridProps {
  items: any[];
  collectionKey: string;
}

export default function CollectionGrid({ items, collectionKey }: CollectionGridProps) {
  if (!items || items.length === 0) {
    return <p className="text-center text-card-foreground/60 mt-8">No items in this collection yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map(item => (
        <Link key={item.id} href={`/item-details?collection=${collectionKey}&id=${item.id}`} className="block group">
          <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full bg-card/80 group-hover:bg-card border-none">
            {item.imageUrl && (
              <div className="relative w-full h-48">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={item['data-ai-hint']}
                />
              </div>
            )}
            <CardHeader className="pb-4">
              <CardTitle className="font-headline text-lg leading-tight text-card-foreground">{item.title}</CardTitle>
              {item.author && <CardDescription>by {item.author}</CardDescription>}
              {item.year && <CardDescription>({item.year})</CardDescription>}
              {item.knownFor && <CardDescription>Known for: {item.knownFor}</CardDescription>}
              {item.from && <CardDescription>From: {item.from}</CardDescription>}
            </CardHeader>
            {item.content && (
              <CardContent className="flex-grow text-sm text-card-foreground/80">
                <p className="line-clamp-3">{item.content}</p>
              </CardContent>
            )}
            {item.hashtags && item.hashtags.length > 0 && (
                <CardFooter className="flex flex-wrap gap-2 pt-4">
                {item.hashtags.map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
                </CardFooter>
            )}
          </Card>
        </Link>
      ))}
    </div>
  );
}
