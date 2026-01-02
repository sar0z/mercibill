import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import type { Client } from '../types';
import ClientModal from './ClientModal';

export default function ClientsManagement() {
  const [clients, setClients] = useState<Client[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data = await api.getClients();
      setClients(data);
    } catch (error) {
      console.error('Error loading clients:', error);
    }
  };

  const handleAdd = () => {
    setEditingClient(null);
    setShowModal(true);
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this client?')) return;
    
    try {
      await api.deleteClient(id);
      loadClients();
    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  const handleSave = async () => {
    setShowModal(false);
    loadClients();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manage Clients</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          <Plus size={20} />
          Add Client
        </button>
      </div>

      <div className="space-y-3">
        {clients.map(client => (
          <div key={client.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg text-gray-900">{client.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{client.address}</p>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-semibold">Default Amount:</span> ${client.defaultAmount.toFixed(2)}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(client)}
                className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                <Edit size={18} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(client.id)}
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
        <ClientModal
          client={editingClient}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
