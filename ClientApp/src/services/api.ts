import type { Invoice, Client, Bank, Service, Configuration, InvoiceFormData } from '../types';

const API_BASE = '/api';

export const api = {
  // Invoices
  async getInvoices(): Promise<Invoice[]> {
    const res = await fetch(`${API_BASE}/invoices`);
    return res.json();
  },
  
  async getInvoice(id: number): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/invoices/${id}`);
    return res.json();
  },
  
  async createInvoice(data: InvoiceFormData): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  async updateInvoice(id: number, data: Partial<Invoice>): Promise<void> {
    await fetch(`${API_BASE}/invoices/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },
  
  async deleteInvoice(id: number): Promise<void> {
    await fetch(`${API_BASE}/invoices/${id}`, { method: 'DELETE' });
  },
  
  async getNextInvoiceNumber(): Promise<{ invoiceNumber: string }> {
    const res = await fetch(`${API_BASE}/invoices/next-number`);
    return res.json();
  },
  
  // Clients
  async getClients(): Promise<Client[]> {
    const res = await fetch(`${API_BASE}/clients`);
    return res.json();
  },
  
  async createClient(data: Partial<Client>): Promise<Client> {
    const res = await fetch(`${API_BASE}/clients`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  async updateClient(id: number, data: Partial<Client>): Promise<void> {
    await fetch(`${API_BASE}/clients/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },
  
  async deleteClient(id: number): Promise<void> {
    await fetch(`${API_BASE}/clients/${id}`, { method: 'DELETE' });
  },
  
  // Banks
  async getBanks(): Promise<Bank[]> {
    const res = await fetch(`${API_BASE}/banks`);
    return res.json();
  },
  
  async createBank(data: Partial<Bank>): Promise<Bank> {
    const res = await fetch(`${API_BASE}/banks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  async updateBank(id: number, data: Partial<Bank>): Promise<void> {
    await fetch(`${API_BASE}/banks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },
  
  async deleteBank(id: number): Promise<void> {
    await fetch(`${API_BASE}/banks/${id}`, { method: 'DELETE' });
  },
  
  // Services
  async getServices(): Promise<Service[]> {
    const res = await fetch(`${API_BASE}/services`);
    return res.json();
  },
  
  async createService(data: Partial<Service>): Promise<Service> {
    const res = await fetch(`${API_BASE}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  async updateService(id: number, data: Partial<Service>): Promise<void> {
    await fetch(`${API_BASE}/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },
  
  async deleteService(id: number): Promise<void> {
    await fetch(`${API_BASE}/services/${id}`, { method: 'DELETE' });
  },
  
  // Configurations
  async getConfigurations(): Promise<Configuration[]> {
    const res = await fetch(`${API_BASE}/configurations`);
    return res.json();
  },
  
  async updateConfiguration(id: number, data: Configuration): Promise<void> {
    await fetch(`${API_BASE}/configurations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },
  
  async resetInvoiceCounter(): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/configurations/reset-invoice-counter`, {
      method: 'POST'
    });
    return res.json();
  }
};
