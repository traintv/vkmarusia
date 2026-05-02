export interface AuthInfo {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  surname: string;
}

export interface User {
  email: string;
  name: string;
  surname: string;
  favorites: string[];
}
