import { useState } from 'react';
import { FileText, History, Users, Building2, Briefcase, Settings } from 'lucide-react';
import CreateInvoice from './components/CreateInvoice';
import InvoiceHistory from './components/InvoiceHistory';
import ClientsManagement from './components/ClientsManagement';
import BanksManagement from './components/BanksManagement';
import ServicesManagement from './components/ServicesManagement';
import SettingsPage from './components/SettingsPage';

type Tab = 'create' | 'history' | 'clients' | 'banks' | 'services' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('create');

  const tabs = [
    { id: 'create' as Tab, label: 'Create Invoice', icon: FileText },
    { id: 'history' as Tab, label: 'History', icon: History },
    { id: 'clients' as Tab, label: 'Clients', icon: Users },
    { id: 'banks' as Tab, label: 'Banks', icon: Building2 },
    { id: 'services' as Tab, label: 'Services', icon: Briefcase },
    { id: 'settings' as Tab, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col no-print">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-primary-600">Mercibill</h1>
        </div>
        <nav className="flex-1 px-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {activeTab === 'create' && <CreateInvoice />}
        {activeTab === 'history' && <InvoiceHistory />}
        {activeTab === 'clients' && <ClientsManagement />}
        {activeTab === 'banks' && <BanksManagement />}
        {activeTab === 'services' && <ServicesManagement />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}

export default App;
