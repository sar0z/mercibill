import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { api } from '../services/api';
import { amountToWords } from '../utils/numberToWords';
import type { Invoice, Client, Bank, Service } from '../types';

interface Props {
  invoice: Invoice;
  clients: Client[];
  banks: Bank[];
  services: Service[];
  onSave: () => void;
  onCancel: () => void;
}

export default function EditInvoice({ invoice, clients, banks, services, onSave, onCancel }: Props) {
  const [fromName, setFromName] = useState(invoice.fromName);
  const [invoiceNumber, setInvoiceNumber] = useState(invoice.invoiceNumber);
  const [invoiceDate, setInvoiceDate] = useState(invoice.invoiceDate.split('T')[0]);
  const [billedMonth, setBilledMonth] = useState('');
  const [selectedClientId, setSelectedClientId] = useState(invoice.clientId?.toString() || '');
  const [selectedServiceId, setSelectedServiceId] = useState(invoice.serviceId?.toString() || '');
  const [description, setDescription] = useState(invoice.description);
  const [amount, setAmount] = useState(invoice.amount.toString());
  const [selectedBankId, setSelectedBankId] = useState(invoice.bankId?.toString() || '');

  useEffect(() => {
    // Parse billed month from text format (e.g., "December 2024" to "2024-12")
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    const parts = invoice.billedMonth.split(' ');
    if (parts.length === 2) {
      const monthIndex = monthNames.indexOf(parts[0]);
      if (monthIndex !== -1) {
        setBilledMonth(`${parts[1]}-${String(monthIndex + 1).padStart(2, '0')}`);
      }
    }
  }, [invoice.billedMonth]);

  const handleClientChange = (clientId: string) => {
    setSelectedClientId(clientId);
    const client = clients.find(c => c.id === parseInt(clientId));
    if (client) {
      setAmount(client.defaultAmount.toString());
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const client = clients.find(c => c.id === parseInt(selectedClientId));
    const bank = banks.find(b => b.id === parseInt(selectedBankId));
    const service = services.find(s => s.id === parseInt(selectedServiceId));
    if (!client || !bank || !service) return;

    const [year, month] = billedMonth.split('-');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    const billedMonthText = `${monthNames[parseInt(month) - 1]} ${year}`;

    const updatedInvoice = {
      id: invoice.id,
      fromName,
      invoiceNumber,
      invoiceDate,
      billedMonth: billedMonthText,
      clientId: client.id,
      billToName: client.name,
      billToAddress: client.address,
      serviceId: service.id,
      serviceName: service.name,
      description,
      amount: parseFloat(amount),
      amountInWords: amountToWords(parseFloat(amount)),
      bankId: bank.id,
      createdAt: invoice.createdAt
    };

    try {
      await api.updateInvoice(invoice.id, updatedInvoice);
      alert('Invoice updated successfully!');
      onSave();
    } catch (error) {
      console.error('Error updating invoice:', error);
      alert('Error updating invoice');
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Invoice</h1>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
        >
          <X size={18} />
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm">
        <div className="grid grid-cols-2 gap-6 p-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">From</label>
              <input
                type="text"
                value={fromName}
                onChange={(e) => setFromName(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Invoice #</label>
              <input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Date</label>
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Billed Month</label>
              <input
                type="month"
                value={billedMonth}
                onChange={(e) => setBilledMonth(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Client</label>
              <select
                value={selectedClientId}
                onChange={(e) => handleClientChange(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              >
                <option value="">Select Client</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Service</label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              >
                <option value="">Select Service</option>
                {services.map(service => (
                  <option key={service.id} value={service.id}>{service.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Bank Account</label>
              <select
                value={selectedBankId}
                onChange={(e) => setSelectedBankId(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              >
                <option value="">Select Bank</option>
                {banks.map(bank => (
                  <option key={bank.id} value={bank.id}>{bank.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={10}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 text-lg font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 text-sm rounded-md font-semibold hover:bg-green-700 transition-colors"
              >
                <Save size={18} />
                Save Changes
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-sm border border-gray-300 rounded-md font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
