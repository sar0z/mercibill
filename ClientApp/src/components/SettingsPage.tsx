import { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { api } from '../services/api';
import type { Configuration } from '../types';

export default function SettingsPage() {
  const [fromName, setFromName] = useState('');
  const [invoicePrefix, setInvoicePrefix] = useState('');
  const [configs, setConfigs] = useState<Configuration[]>([]);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await api.getConfigurations();
      setConfigs(data);

      const fromNameConfig = data.find(c => c.key === 'DefaultFromName');
      const prefixConfig = data.find(c => c.key === 'InvoiceNumberPrefix');

      if (fromNameConfig) setFromName(fromNameConfig.value);
      if (prefixConfig) setInvoicePrefix(prefixConfig.value);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const fromNameConfig = configs.find(c => c.key === 'DefaultFromName');
      const prefixConfig = configs.find(c => c.key === 'InvoiceNumberPrefix');

      if (fromNameConfig) {
        await api.updateConfiguration(fromNameConfig.id, {
          ...fromNameConfig,
          value: fromName
        });
      }

      if (prefixConfig) {
        await api.updateConfiguration(prefixConfig.id, {
          ...prefixConfig,
          value: invoicePrefix
        });
      }

      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings');
    }
  };

  const handleResetCounter = async () => {
    if (!confirm('Are you sure you want to reset the invoice counter? The next invoice will start from 01.')) {
      return;
    }

    try {
      await api.resetInvoiceCounter();
      alert('Invoice counter reset successfully! Next invoice will be 01.');
    } catch (error) {
      console.error('Error resetting counter:', error);
      alert('Error resetting invoice counter');
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Default From Name</label>
          <input
            type="text"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Invoice Number Prefix</label>
          <input
            type="text"
            value={invoicePrefix}
            onChange={(e) => setInvoicePrefix(e.target.value)}
            placeholder="Leave empty for no prefix"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
        >
          Save Settings
        </button>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Counter</h2>
        <p className="text-sm text-gray-600 mb-4">
          Reset the invoice counter to start numbering from 01 again. This action cannot be undone.
        </p>
        <button
          type="button"
          onClick={handleResetCounter}
          className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
        >
          <RotateCcw size={20} />
          Reset Invoice Counter
        </button>
      </div>
    </div>
  );
}
