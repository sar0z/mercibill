import { useState, useEffect } from 'react';
import { Eye, Trash2, Edit } from 'lucide-react';
import { api } from '../services/api';
import type { Invoice, Bank, Client, Service } from '../types';
import InvoicePreview from './InvoicePreview';
import EditInvoice from './EditInvoice';

type ViewMode = 'list' | 'view' | 'edit';

export default function InvoiceHistory() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [invoicesData, banksData, clientsData, servicesData] = await Promise.all([
        api.getInvoices(),
        api.getBanks(),
        api.getClients(),
        api.getServices()
      ]);
      setInvoices(invoicesData);
      setBanks(banksData);
      setClients(clientsData);
      setServices(servicesData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this invoice?')) return;
    
    try {
      await api.deleteInvoice(id);
      loadData();
    } catch (error) {
      console.error('Error deleting invoice:', error);
    }
  };

  const handleView = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setViewMode('view');
  };

  const handleEdit = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setViewMode('edit');
  };

  const handleSaveEdit = () => {
    setViewMode('list');
    setSelectedInvoice(null);
    loadData();
  };

  const handleCancelEdit = () => {
    setViewMode('list');
    setSelectedInvoice(null);
  };

  if (viewMode === 'view' && selectedInvoice) {
    const bank = banks.find(b => b.id === selectedInvoice.bankId);
    const client = clients.find(c => c.id === selectedInvoice.clientId);
    if (!bank) return null;
    
    return (
      <InvoicePreview
        invoice={selectedInvoice}
        bank={bank}
        client={client}
        fromName={selectedInvoice.fromName}
        onBack={() => {
          setViewMode('list');
          setSelectedInvoice(null);
        }}
      />
    );
  }

  if (viewMode === 'edit' && selectedInvoice) {
    return (
      <EditInvoice
        invoice={selectedInvoice}
        clients={clients}
        banks={banks}
        services={services}
        onSave={handleSaveEdit}
        onCancel={handleCancelEdit}
      />
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Invoice History</h1>

      {invoices.length === 0 ? (
        <p className="text-gray-500">No invoices found.</p>
      ) : (
        <div className="space-y-3">
          {invoices.map(invoice => (
            <div key={invoice.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{invoice.invoiceNumber}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-semibold">Date:</span> {new Date(invoice.invoiceDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Bill To:</span> {invoice.billToName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Amount:</span> ${invoice.amount.toFixed(2)}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleView(invoice)}
                  className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
                >
                  <Eye size={18} />
                  View
                </button>
                <button
                  onClick={() => handleEdit(invoice)}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  <Edit size={18} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(invoice.id)}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
