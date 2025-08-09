export interface User {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  isAdmin: boolean;
}

export interface Room {
  _id: string;
  title: string;
  description: string;
  bhk: string;
  rent: number;
  brokerage: number;
  location: string;
  photos: string[];
  createdAt: string;
}

export interface Visit {
  _id: string;
  user: User;
  room: Room;
  scheduledAt: string;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  mobile: string;
}

export interface RoomFormData {
  title: string;
  description: string;
  bhk: string;
  rent: number;
  brokerage: number;
  location: string;
  photos: FileList;
}

export interface VisitFormData {
  scheduledAt: string;
}