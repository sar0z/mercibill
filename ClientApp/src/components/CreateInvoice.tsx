import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { amountToWords } from '../utils/numberToWords';
import type { Client, Bank, Service, Invoice } from '../types';
import InvoicePreview from './InvoicePreview';

export default function CreateInvoice() {
  const [clients, setClients] = useState<Client[]>([]);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [fromName, setFromName] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');
  const [billedMonth, setBilledMonth] = useState('');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedBankId, setSelectedBankId] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [clientsData, banksData, servicesData, configs, nextNum] = await Promise.all([
        api.getClients(),
        api.getBanks(),
        api.getServices(),
        api.getConfigurations(),
        api.getNextInvoiceNumber()
      ]);

      setClients(clientsData);
      setBanks(banksData);
      setServices(servicesData);
      setInvoiceNumber(nextNum.invoiceNumber);

      const fromNameConfig = configs.find(c => c.key === 'DefaultFromName');
      if (fromNameConfig) setFromName(fromNameConfig.value);

      const today = new Date().toISOString().split('T')[0];
      setInvoiceDate(today);

      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      setBilledMonth(lastMonth.toISOString().substring(0, 7));

      // Set first client, bank, and service as default
      if (clientsData.length > 0 && !selectedClientId) {
        const firstClient = clientsData[0];
        setSelectedClientId(firstClient.id.toString());
        setAmount(firstClient.defaultAmount.toString());
      }
      if (banksData.length > 0 && !selectedBankId) {
        setSelectedBankId(banksData[0].id.toString());
      }
      if (servicesData.length > 0 && !selectedServiceId) {
        setSelectedServiceId(servicesData[0].id.toString());
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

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

    const invoiceData = {
      fromName,
      invoiceNumber: invoiceNumber.trim(), // Send custom invoice number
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
      bankId: bank.id
    };

    try {
      const savedInvoice = await api.createInvoice(invoiceData);
      setCurrentInvoice({ ...savedInvoice, bank } as any);
      setShowPreview(true);
      await loadData();
    } catch (error) {
      console.error('Error creating invoice:', error);
      alert('Error creating invoice');
    }
  };

  const handleReset = () => {
    setDescription('');
    setAmount('');
    setSelectedClientId('');
    setSelectedBankId('');
    loadData();
  };

  if (showPreview && currentInvoice) {
    const selectedClient = clients.find(c => c.id === currentInvoice.clientId);
    return (
      <InvoicePreview
        invoice={currentInvoice}
        bank={banks.find(b => b.id === currentInvoice.bankId)!}
        client={selectedClient}
        fromName={fromName}
        onBack={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create Invoice</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm">
        <div className="grid grid-cols-2 gap-6 p-6">
          {/* Left Column: Basic Information, Client & Bank */}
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
                placeholder="Auto-generated if empty"
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all"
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

          {/* Right Column: Invoice Details */}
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
                className="flex-1 bg-primary-600 text-white px-4 py-2 text-sm rounded-md font-semibold hover:bg-primary-700 transition-colors"
              >
                Generate Invoice
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-sm border border-gray-300 rounded-md font-semibold hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
