export interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  billedMonth: string;
  fromName: string;
  clientId?: number;
  billToName: string;
  billToAddress: string;
  serviceId?: number;
  serviceName: string;
  description: string;
  amount: number;
  amountInWords: string;
  bankId?: number;
  createdAt: string;
}

export interface Client {
  id: number;
  name: string;
  address: string;
  billingContactName: string;
  billingContactEmail: string;
  defaultAmount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Bank {
  id: number;
  name: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  branch: string;
  swiftCode: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Configuration {
  id: number;
  key: string;
  value: string;
  updatedAt: string;
}

export interface InvoiceFormData {
  fromName: string;
  invoiceNumber?: string;
  invoiceDate: string;
  billedMonth: string;
  clientId: number;
  billToName: string;
  billToAddress: string;
  serviceId: number;
  serviceName: string;
  description: string;
  amount: number;
  amountInWords: string;
  bankId: number;
}
