export type PaymentMethod = 'fawry' | 'card' | 'wallet' | 'instapay';

export interface TuitionInvoice {
  invoiceNumber: string;
  semester: string;
  academicYear: string;
  issueDate: string;
  dueDate: string;
  items: {
    description: string;
    amount: number;
  }[];
  totalAmount: number;
  currency: string;
  status: 'Unpaid' | 'Paid' | 'Processing';
  fawryRefCode?: string;
  transactionId?: string;
  paidAt?: string;
}

export interface PaymentTransaction {
  id: string;
  referenceNumber: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
  receiptUrl?: string;
}

