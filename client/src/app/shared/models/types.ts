export interface Issue {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  category: string;
  location: { lat: number; lng: number };
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Authority' | 'Citizen';
}

export interface Payment {
  id: string;
  amount: number;
  date: Date;
  status: 'Completed' | 'Pending';
  description: string;
}
