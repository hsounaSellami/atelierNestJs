export interface User {
  id: number;
  username: string;
  email: string;
  status: string;
}

export let users: User[] = [
  { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
  { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
  { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
  { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
];
