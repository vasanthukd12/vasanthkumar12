'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateIdeaPrompts } from '@/ai/flows/generate-idea-prompts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  hashtags: z.string().min(2, {
    message: 'Please enter at least one hashtag.',
  }),
});

export default function IdeaGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [prompts, setPrompts] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hashtags: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setPrompts([]);
    try {
      const result = await generateIdeaPrompts(values);
      if (result && result.prompts) {
        setPrompts(result.prompts);
      } else {
        setError('Failed to generate prompts. The AI returned an unexpected response.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating prompts. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="mb-8 border-primary/20 bg-background/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="text-primary" />
          Idea Generation Assistant
        </CardTitle>
        <CardDescription>
          Stuck on an idea? Provide some comma-separated hashtags and let AI generate some creative prompts for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="hashtags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hashtags</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., sci-fi, dystopia, rebellion" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Prompts'
              )}
            </Button>
          </form>
        </Form>
        
        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {prompts.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><Sparkles className="h-5 w-5 text-accent"/>Generated Prompts:</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
              {prompts.map((prompt, index) => (
                <li key={index}>{prompt}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
