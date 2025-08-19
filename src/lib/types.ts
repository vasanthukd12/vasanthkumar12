export interface ProfileData {
  title: string;
  description: string;
  background: {
    type: 'color' | 'image';
    value: string;
  };
}

export interface FooterData {
    contactEmail: string;
    socialLinks: {
        twitter: string;
        github: string;
        linkedin: string;
    },
    otherLinks: {
        title: string;
        url: string;
    }[]
}

interface ContentItem {
  id: number;
  title: string;
  hashtags: string[];
  isPrivate?: boolean;
}

export interface Book extends ContentItem {
  author: string;
  imageUrl: string;
  content?: string;
}

export interface Show extends ContentItem {
  year: number;
  imageUrl: string;
}

export interface Actor extends ContentItem {
  knownFor: string;
  imageUrl: string;
}

export interface Dialogue extends ContentItem {
  from: string;
}

export interface Idea extends ContentItem {
  content: string;
}

export interface Note extends ContentItem {
  content: string;
}

export interface ImageItem extends ContentItem {
  imageUrl: string;
}

export interface Collections {
  books: Book[];
  hiddenBooks: Book[];
  shows: Show[];
  hiddenShows: Show[];
  actors: Actor[];
  dialogues: Dialogue[];
  ideas: Idea[];
  hiddenIdeas: Idea[];
  notes: Note[];
  images: ImageItem[];
  hiddenImages: ImageItem[];
}
