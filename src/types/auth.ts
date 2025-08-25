export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export type NavigationTab = 'news' | 'articles' | 'festivals' | 'about' | 'contact';