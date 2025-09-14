export interface Revenue {
  id: string;
  source: string;
  amount: number;
  date: Date;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: Date;
}

export interface Appointment {
  id: string;
  date: Date;
  time: string;
  description: string;
}
