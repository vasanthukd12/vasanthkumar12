import type { ProfileData, Collections, FooterData } from './types';

export const initialProfileData: ProfileData = {
  title: 'Vasanth Kumar',
  description: 'Welcome to my personal space. Here you will find a collection of things I love, ideas I am exploring, and moments I have captured.',
  background: {
    type: 'color',
    value: '#18181b', // A dark, modern background
  },
};

export const initialFooterData: FooterData = {
    contactEmail: 'vasanth.kumar@example.com',
    socialLinks: {
        twitter: 'https://twitter.com/example',
        github: 'https://github.com/example',
        linkedin: 'https://linkedin.com/in/example',
    },
    otherLinks: [
        { title: 'Portfolio', url: '#' },
        { title: 'Blog', url: '#' },
    ]
};


export const initialCollections: Collections = {
  books: [
    { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', imageUrl: 'https://placehold.co/300x450.png', hashtags: ['#thriller', '#mystery'], 'data-ai-hint': 'book cover', content: 'This is a placeholder for the book\'s content...' },
    { id: 2, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', imageUrl: 'https://placehold.co/300x450.png', hashtags: ['#non-fiction', '#history'], 'data-ai-hint': 'book cover', content: 'This is a placeholder for the book\'s content...' },
  ],
  hiddenBooks: [
    { id: 101, title: 'Project Hail Mary', author: 'Andy Weir', imageUrl: 'https://placehold.co/300x450.png', hashtags: ['#scifi', '#favorite'], isPrivate: true, 'data-ai-hint': 'book cover', content: 'This is a placeholder for the book\'s content...' },
  ],
  shows: [
    { id: 1, title: 'Breaking Bad', year: 2008, imageUrl: 'https://placehold.co/400x600.png', hashtags: ['#drama', '#crime'], 'data-ai-hint': 'tv series poster' },
    { id: 2, title: 'Fleabag', year: 2016, imageUrl: 'https://placehold.co/400x600.png', hashtags: ['#comedy', '#drama'], 'data-ai-hint': 'tv series poster' },
  ],
  hiddenShows: [
     { id: 101, title: 'Dark', year: 2017, imageUrl: 'https://placehold.co/400x600.png', hashtags: ['#scifi', '#mind-bending'], isPrivate: true, 'data-ai-hint': 'tv series poster' },
  ],
  actors: [
    { id: 1, title: 'Cillian Murphy', knownFor: 'Oppenheimer', imageUrl: 'https://placehold.co/400x400.png', hashtags: ['#versatile'], 'data-ai-hint': 'actor headshot' },
    { id: 2, title: 'Phoebe Waller-Bridge', knownFor: 'Fleabag', imageUrl: 'https://placehold.co/400x400.png', hashtags: ['#writer', '#actor'], 'data-ai-hint': 'actor headshot' },
  ],
  dialogues: [
    { id: 1, title: '"I am the one who knocks!"', from: 'Breaking Bad', hashtags: ['#iconic', '#power'] },
    { id: 2, title: '"Hair is everything."', from: 'Fleabag', hashtags: ['#funny', '#relatable'] },
  ],
  ideas: [
    { id: 1, title: 'Time-traveling historian app', content: 'An app that uses AR to show historical events in the location you are standing.', hashtags: ['#app-idea', '#history', '#tech'] },
  ],
  hiddenIdeas: [
     { id: 101, title: 'A novel about a sentient forest', content: 'The story would be told from the perspective of the forest itself, witnessing centuries of human change.', hashtags: ['#writing-idea', '#fantasy'], isPrivate: true },
  ],
  notes: [
    { id: 1, title: 'Recipe: Perfect Espresso', content: '18g finely ground coffee, 25-30 second extraction, yield 36g.', hashtags: ['#coffee', '#recipe'] },
  ],
  images: [
    { id: 1, title: 'Sunset over the mountains', imageUrl: 'https://placehold.co/600x400.png', hashtags: ['#travel', '#nature'], 'data-ai-hint': 'sunset mountains' },
    { id: 2, title: 'Urban exploration', imageUrl: 'https://placehold.co/600x400.png', hashtags: ['#city', '#photography'], 'data-ai-hint': 'city street' },
  ],
  hiddenImages: [
    { id: 101, title: 'My secret garden', imageUrl: 'https://placehold.co/600x400.png', hashtags: ['#personal', '#garden'], isPrivate: true, 'data-ai-hint': 'secret garden' },
  ]
};
