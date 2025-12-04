export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  userId?: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
