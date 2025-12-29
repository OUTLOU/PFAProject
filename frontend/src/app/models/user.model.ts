export interface User {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role?: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

