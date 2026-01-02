import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import type { Bank } from '../types';
import BankModal from './BankModal';

export default function BanksManagement() {
  const [banks, setBanks] = useState<Bank[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBank, setEditingBank] = useState<Bank | null>(null);

  useEffect(() => {
    loadBanks();
  }, []);

  const loadBanks = async () => {
    try {
      const data = await api.getBanks();
      setBanks(data);
    } catch (error) {
      console.error('Error loading banks:', error);
    }
  };

  const handleAdd = () => {
    setEditingBank(null);
    setShowModal(true);
  };

  const handleEdit = (bank: Bank) => {
    setEditingBank(bank);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this bank?')) return;
    
    try {
      await api.deleteBank(id);
      loadBanks();
    } catch (error) {
      console.error('Error deleting bank:', error);
    }
  };

  const handleSave = async () => {
    setShowModal(false);
    loadBanks();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manage Banks</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          <Plus size={20} />
          Add Bank
        </button>
      </div>

      <div className="space-y-3">
        {banks.map(bank => (
          <div key={bank.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg text-gray-900">{bank.name}</h3>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-semibold">Account:</span> {bank.accountName} - {bank.accountNumber}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Bank:</span> {bank.bankName} ({bank.branch})
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">SWIFT:</span> {bank.swiftCode}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(bank)}
                className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                <Edit size={18} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(bank.id)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <BankModal
          bank={editingBank}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
