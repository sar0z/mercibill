import { useState } from 'react';
import { X, Mail } from 'lucide-react';
import type { Invoice } from '../types';

interface Props {
  invoice: Invoice;
  clientName: string;
  clientEmail: string;
  fromName: string;
  onClose: () => void;
}

export default function EmailModal({ invoice, clientName, clientEmail, fromName, onClose }: Props) {
  const [subject, setSubject] = useState(`Invoice for ${invoice.billedMonth}`);
  const [body, setBody] = useState(
    `Hi ${clientName || '[Client Name]'},\n\nPlease find attached my invoice for the period ${invoice.billedMonth}.\n\nKindly let me know if any additional information is required from my side.\n\nBest regards,\n${fromName}`
  );

  const handleCopy = () => {
    const emailText = `To: ${clientEmail}\nSubject: ${subject}\n\n${body}`;
    navigator.clipboard.writeText(emailText);
    alert('Email content copied to clipboard!');
  };

  const handleMailTo = () => {
    const mailtoLink = `mailto:${clientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Mail className="text-primary-600" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Generate Email</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">To:</label>
            <input
              type="email"
              value={clientEmail}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject:</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message:</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={12}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 font-mono text-sm resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={handleMailTo}
            className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-700 transition-colors"
          >
            <Mail size={18} />
            Open in Email Client
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 border border-gray-300 rounded-md font-semibold hover:bg-gray-50 transition-colors"
          >
            Copy to Clipboard
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md font-semibold hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
