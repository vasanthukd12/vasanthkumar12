import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function ItemDetailsPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Item Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">This is a placeholder page for item details. In a real application, you would fetch and display the specific details for the selected item here.</p>
          <Button asChild>
            <Link href="/">Return to Profile</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
