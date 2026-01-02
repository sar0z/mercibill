import { useState, useEffect } from 'react';
import { Printer, ArrowLeft, Mail } from 'lucide-react';
import type { Invoice, Bank, Client } from '../types';
import EmailModal from './EmailModal';

interface Props {
  invoice: Invoice;
  bank: Bank;
  client?: Client;
  fromName: string;
  onBack: () => void;
}

export default function InvoicePreview({ invoice, bank, client, fromName, onBack }: Props) {
  const [showEmailModal, setShowEmailModal] = useState(false);

  // Set page title to Invoice-[Month]-[Year]
  useEffect(() => {
    const originalTitle = document.title;
    const monthYear = invoice.billedMonth.replace(' ', '-');
    document.title = `Invoice-${monthYear}`;

    // Restore original title when component unmounts
    return () => {
      document.title = originalTitle;
    };
  }, [invoice.billedMonth]);

  const handlePrint = () => {
    window.print();
  };

  const handleGenerateEmail = () => {
    setShowEmailModal(true);
  };

  const formattedDate = new Date(invoice.invoiceDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Remove prefix separator if no prefix exists
  const displayInvoiceNumber = invoice.invoiceNumber.startsWith('-') 
    ? invoice.invoiceNumber.substring(1) 
    : invoice.invoiceNumber;

  return (
    <div className="p-8">
      <div className="no-print mb-6 flex gap-3">
        <button
          onClick={handleGenerateEmail}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Mail size={20} />
          Generate Email
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <Printer size={20} />
          Print Invoice
        </button>
        <button
          onClick={onBack}
          className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      <div className="max-w-4xl mx-auto bg-white print:p-8 p-12">
        {/* Header with INVOICE title on right - lighter border */}
        <div className="flex justify-between items-start mb-6 pb-4 border-b-2 border-gray-300">
          <div className="flex-1">
            <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Bill From</h3>
            <p className="font-semibold text-gray-900">{invoice.fromName}</p>
            
            {/* Bill To - moved below Bill From */}
            <div className="mt-4">
              <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Bill To</h3>
              <p className="font-semibold text-gray-900">{invoice.billToName}</p>
              <p className="text-sm text-gray-600 whitespace-pre-line">{invoice.billToAddress}</p>
            </div>
          </div>
          
          <div className="text-right">
            <h1 className="text-5xl font-bold text-gray-900 mb-2">INVOICE</h1>
            <p className="text-lg text-gray-600 mb-4">#{displayInvoiceNumber}</p>
            
            {/* Date below invoice number */}
            <div className="text-sm space-y-1 mt-4">
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-gray-700">Date:</span>
                <span className="text-gray-900">{formattedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Table with light background header */}
        <div className="mb-4">
          <table className="w-full border-collapse invoice-table">
            <thead>
              <tr className="print-bg-gray">
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider p-3 border-b border-gray-400">Description</th>
                <th className="text-right text-xs font-bold text-gray-700 uppercase tracking-wider p-3 w-32 border-b border-gray-400">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 pb-0 text-sm font-semibold text-gray-900">
                  {invoice.serviceName} ({invoice.billedMonth})
                </td>
                <td className="p-3 pb-0 text-sm text-right"></td>
              </tr>
              <tr>
                <td className="p-3 pt-1 ps-6 text-sm italic whitespace-pre-wrap align-top border-b border-gray-300">{invoice.description}</td>
                <td className="p-3 pt-1 text-sm text-right font-semibold align-top border-b border-gray-300">${invoice.amount.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="p-3 text-base font-bold text-gray-900 border-b-2 border-gray-400">Total</td>
                <td className="p-3 text-base text-right font-bold text-gray-900 border-b-2 border-gray-400">${invoice.amount.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="p-3 text-sm text-gray-900" colSpan={2}>
                  <span className="font-bold">In Words:</span> <span>{invoice.amountInWords}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Banking Details - At bottom of page with bold labels */}
        <div className="mt-auto pt-6 border-t border-gray-200">
          <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-4">Banking Details</h3>
          <table className="w-full text-sm">
            <tbody>
              <tr>
                <td className="py-1 font-bold text-gray-900 w-40">Account Name:</td>
                <td className="py-1 text-gray-900">{bank.accountName}</td>
              </tr>
              <tr>
                <td className="py-1 font-bold text-gray-900">Account Number:</td>
                <td className="py-1 text-gray-900">{bank.accountNumber}</td>
              </tr>
              <tr>
                <td className="py-1 font-bold text-gray-900">Bank Name:</td>
                <td className="py-1 text-gray-900">{bank.bankName}</td>
              </tr>
              <tr>
                <td className="py-1 font-bold text-gray-900">Branch:</td>
                <td className="py-1 text-gray-900">{bank.branch}</td>
              </tr>
              <tr>
                <td className="py-1 font-bold text-gray-900">SWIFT Code:</td>
                <td className="py-1 text-gray-900">{bank.swiftCode}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {showEmailModal && client && (
        <EmailModal
          invoice={invoice}
          clientName={client.billingContactName || client.name}
          clientEmail={client.billingContactEmail || ''}
          fromName={fromName}
          onClose={() => setShowEmailModal(false)}
        />
      )}
    </div>
  );
}
