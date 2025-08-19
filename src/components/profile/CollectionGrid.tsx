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
    return <p className="text-center text-muted-foreground mt-8">No items in this collection yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.map(item => (
        <Link key={item.id} href={`/item-details?collection=${collectionKey}&id=${item.id}`} className="block">
          <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full">
            {item.imageUrl && (
              <div className="relative w-full h-48">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={item['data-ai-hint']}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
              {item.author && <CardDescription>by {item.author}</CardDescription>}
              {item.year && <CardDescription>({item.year})</CardDescription>}
              {item.knownFor && <CardDescription>Known for: {item.knownFor}</CardDescription>}
              {item.from && <CardDescription>From: {item.from}</CardDescription>}
            </CardHeader>
            {item.content && (
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{item.content}</p>
              </CardContent>
            )}
            <CardFooter className="flex flex-wrap gap-2 mt-auto pt-4">
              {item.hashtags.map((tag: string) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
}
