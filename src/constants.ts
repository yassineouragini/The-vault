import { Movie } from './types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    genre: ['Sci-Fi', 'Action'],
    year: 2024,
    rating: 8.9,
    duration: '2h 15m',
    director: 'Alex Rivers',
    writers: ['Alex Rivers'],
    cast: ['Elena Vance', 'Marcus Thorne'],
    description: 'A futuristic journey through a neon-drenched city where memories are the ultimate currency.',
    posterUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDAm4A6xJ2_VowUCL7VoELIHYZ1Sub6IYbDjmzkN4sVpEIv8q7EMZEi2TYGaQjKi-ZcV943xt3Q2LNCgw7YW5nl-wmYw9IY3qiwfaxpbJvLwdxDFSrsILT0gOyxKohAvt0XUaDHAJdjkMwqiCR_miUMuvdbMENv98_VMpPESSUfVwvJuiMImQD74bd8TZjhpTmCGfBOaA-IhKk1imKd3i-dD3Vt6trv38KArUz0aOVTE8pc9FxrE9glp7PdXQbBhNmYfmWsykV9FEE',
    status: 'Published'
  },
  {
    id: '2',
    title: 'The Architect',
    genre: ['Drama', 'Thriller'],
    year: 2023,
    rating: 9.2,
    duration: '2h 30m',
    director: 'Christopher Nolan',
    writers: ['Christopher Nolan'],
    cast: ['Cillian Murphy', 'Emily Blunt'],
    description: 'The story of a man who builds worlds within worlds, only to find himself trapped in his own creation.',
    posterUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOiECESwU8lghj-iPDrG6MSwJnY_kYaN4GEqcMx8g21OyH2euL_eVoAOLwyJPbw_rceD-iJE-CbCp-QfGe18PxhAufX4nAnHPt40dfYgOhyjRqpeBzh5DjfWn69eMIop-Nux0KCwu4TSC_tb8SOQX_o8ccHhlJDa4IHOlrH7OS1dl285x2SRsRx3Xkwto-D4BLkCblXLI9RjxCze3ikdVAWq5Sy0AvTvI3pWA7vQvbbn3g-WrGlfiMmNIh7Q8gLS1VhIc4rR81ku58',
    status: 'Published'
  },
  {
    id: '3',
    title: 'Velocity',
    genre: ['Action'],
    year: 2024,
    rating: 7.5,
    duration: '1h 55m',
    director: 'Justin Lin',
    writers: ['Chris Morgan'],
    cast: ['Vin Diesel', 'Michelle Rodriguez'],
    description: 'High-speed chases and explosive action in the heart of the desert.',
    posterUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-WZLHYPB5DEwie-zVWhRRgdHlOT47D7wFPpB0ZYnnINdXZT1LCNxEE-ZHU0jtZoM6B2EzYy7fMC6AQe9b6-BftnOrUjnaeSSpym_g-rzXuVwKp5tcVR7Kj96JcgvcbuOSWFvOYvEWgXspMLHlWFwG3YQgz8P29g6-GCbwGsaVuX6sjrur4sQj5cNMnLKcW-Conj1P7t0RcDQb5gT77rN4ZuQubAJ4WWXEcWZWR_UjtQJJyIzVoJG2NQIgBdbr8sHNqkC4-CCDJ88P',
    status: 'Published'
  },
  {
    id: '4',
    title: 'Silent Shadow',
    genre: ['Thriller', 'Noir'],
    year: 2022,
    rating: 8.1,
    duration: '2h 05m',
    director: 'David Fincher',
    writers: ['Andrew Kevin Walker'],
    cast: ['Brad Pitt', 'Morgan Freeman'],
    description: 'A detective hunts a killer who leaves no trace, only shadows.',
    posterUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBySIUybwNTaTb8SQtueZ8ad3rXsygFsrn7X4vFPRvRkHFnJ1jtbrcrr8mtU6VPeHN18Oi9nosZSu8vZ73Vwg1S7n0A_dmdtV_ilNrUAabwh3ksMXs9g66-_ZKlF3uQGuCjpml_0u2WRCUZ6QBbtIl_gKtxx-GF1mMeOrjKo9bCR0mwZw9aMWXMBpSr74MJ561ERndRprUuGGY7hkv6iKvmkImZTy3mXYGybNraq40dS0Bi7-LII9nXoXRL72_ZUCZrGfjUTqQlzsgr',
    status: 'Published'
  },
  {
    id: '5',
    title: 'The Eternal Void',
    genre: ['Action', 'Sci-Fi'],
    year: 2024,
    rating: 8.9,
    duration: '2h 45m',
    director: 'Christopher Nolan',
    writers: ['Jonathan Nolan', 'Ava DuVernay'],
    cast: ['Christian Bale', 'Cillian Murphy', 'Florence Pugh', 'Robert Downey Jr.', 'Jessica Chastain'],
    description: 'When a temporal rift threatens the fabric of reality, a disgraced physicist must journey into the deepest reaches of cosmic silence to confront the ghost of his future self.',
    posterUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArin7fDHqpFA7FeB4qDEre3zsmC-Sv-5SL1d50nUrxZDaI2WM7ORkFyTb0jk-xOErhf9BX8MyLwvoDUDNx9CMl6cGigeAnXdh_hT4wx4irEjS5erYDEcYd1dMrbhNbejlh8osiL0Ln1ULq2EfaLZmQb-tu0v0fEqKOg9sXQKOHKasPVXwD4lzzAZfsc5vsrbbl2uRwTTdkJcDLJWJIrdSC_oytTCeEsxYpkT5JToapWAUNCmLCY5_yjqNIV29Ujs0tN7ucIj4oiR9Y',
    status: 'Published'
  }
];
