export interface Movie {
  id: string;
  title: string;
  genre: string[];
  year: number;
  rating: number;
  duration: string;
  director: string;
  writers: string[];
  cast: string[];
  description: string;
  posterUrl: string;
  status: 'Published' | 'In Review' | 'Draft';
}

export type Page = 'landing' | 'library' | 'detail' | 'add' | 'admin' | 'login';
