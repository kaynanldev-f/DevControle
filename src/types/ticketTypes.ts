export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  customerId: string;
  userId: string;
}
